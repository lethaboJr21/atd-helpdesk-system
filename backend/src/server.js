require("dotenv").config();

const path = require("path");
const http = require("http");
const cors = require("cors");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { Server } = require("socket.io");

const pool = require("./db/pool");
const auth = require("./middleware/auth");
const jsonErrorHandler = require("./middleware/jsonErrorHandler");
const pulse = require("./middleware/atd-pulse-node");

const authRoutes = require("./routes/auth");
const lineIntakeRoutes = require("./routes/lineIntake");
const ticketRoutes = require("./routes/tickets");
const statsRoutes = require("./routes/stats");
const productionRoutes = require("./routes/production");
const logRoutes = require("./routes/logs");
const notificationRoutes = require("./routes/notifications");
const groupRoutes = require("./routes/groups");
const azureRoutes = require("./routes/azure");
const userRoutes = require("./routes/users");
const settingsRoutes = require("./routes/settings");
const adminControlsRoutes = require("./routes/adminControls");
const assetRoutes = require("./routes/assets");
const archiveRoutes = require("./routes/archive");
const currentTicketArchiveRoutes = require("./routes/currentTicketArchive");
const catalogRoutes = require("./routes/catalog");
const emailIntakeRoutes = require("./routes/emailIntake");
const productionSyncRoutes = require("./routes/productionSync");
const productionEventRoutes = require("./routes/productionEvents");
const workspaceRoutes = require("./routes/workspaces"); // BATCH1_WORKSPACE_ROUTE_REQUIRE
const workspaceCatalogueRoutes = require("./routes/workspaceCatalogue");
const financeWorkspaceRoutes = require("./routes/financeWorkspace");
const processEngineeringWorkspaceRoutes = require("./routes/processEngineeringWorkspace");
const companyCommunicationsRoutes = require("./routes/companyCommunications");
const termsRoutes = require("./routes/terms");
const employeeExperienceRoutes = require("./routes/employeeExperience");
const requestRoutingRoutes = require("./routes/requestRouting");
const assignmentAcceptanceRoutes = require("./routes/assignmentAcceptance");
const ticketParticipationRoutes = require("./routes/ticketParticipation");
const operationalMonitorRoutes = require("./routes/operationalMonitor");
const accessRequestRoutes = require("./routes/accessRequests");
const profileMediaRoutes = require("./routes/profileMedia");
const archiveRuleRoutes = require("./routes/archiveRules");
const { startTicketReminderJob } = require("./services/ticketReminders");
const { startCompanyCommunicationsScheduler } = require("./services/companyCommunications");
const { startFinanceTaskReminderScheduler } = require("./services/financeTaskReminders");
const { startScheduledReportScheduler } = require("./services/financeScheduledReportService");
const { startProductionSyncScheduler } = require("./services/productionSyncScheduler");
const { EMAIL_PROVIDER, verifyEmailProvider } = require("./services/email");
const { startEmailTicketIntakeScheduler } = require("./services/emailTicketIntake");
const { startCrossWorkspacePurgeScheduler } = require("./services/crossWorkspaceAccess");

const app = express();
const server = http.createServer(app);
const PORT = Number.parseInt(process.env.PORT || "3001", 10);

function normalizeOrigin(value) {
  const origin = String(value || "").trim().replace(/\/$/, "");
  return origin || null;
}

const configuredOrigins = String(
  process.env.CORS_ORIGIN || "https://portal.atdalliance.co.za,http://localhost:5173"
).split(",").map(normalizeOrigin).filter(Boolean);
const allowedOrigins = new Set(configuredOrigins);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  return allowedOrigins.has(normalizeOrigin(origin));
}

const corsOptions = {
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) return callback(null, true);
    const error = new Error("The request origin is not allowed by CORS.");
    error.status = 403;
    error.code = "CORS_ORIGIN_DENIED";
    return callback(error);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  exposedHeaders: ["X-Request-Id"],
  maxAge: 86400,
};

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.set("json charset", "utf-8");

const io = new Server(server, { cors: corsOptions, transports: ["websocket", "polling"] });
app.set("io", io);
io.on("connection", (socket) => socket.on("disconnect", () => {}));

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json({ limit: process.env.JSON_BODY_LIMIT || "2mb" }));
app.use(express.urlencoded({ extended: true, limit: process.env.URLENCODED_BODY_LIMIT || "2mb" }));
app.use(pulse.requestTracker());

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.LOGIN_RATE_LIMIT || 20),
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again later.", code: "LOGIN_RATE_LIMITED" },
});
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.API_RATE_LIMIT || 300),
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again shortly.", code: "API_RATE_LIMITED" },
});
const lineIntakeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.LINE_INTAKE_RATE_LIMIT || 12),
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many line-intake attempts. Please try again later.", code: "LINE_INTAKE_RATE_LIMITED" },
});

app.use("/api/auth/login", loginLimiter);
app.use("/api", apiLimiter);
app.use("/api/line-intake", lineIntakeLimiter, lineIntakeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/terms", termsRoutes);
app.use("/api/employee-experience", employeeExperienceRoutes);
app.use("/api/request-routing", requestRoutingRoutes);
app.use("/api/assignment-acceptance", assignmentAcceptanceRoutes);
app.use("/api/ticket-participation", ticketParticipationRoutes);
app.use("/api/operational-monitor", operationalMonitorRoutes);
app.use("/api/access-requests", accessRequestRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/azure", azureRoutes);
app.use("/api/users", userRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/admin-controls", adminControlsRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/workspace-catalogue", workspaceCatalogueRoutes);
app.use("/api/finance-workspace", financeWorkspaceRoutes);
app.use("/api/process-engineering-workspace", processEngineeringWorkspaceRoutes);
app.use("/api/company-communications", companyCommunicationsRoutes);
app.use("/api/catalog", catalogRoutes);
app.use("/api/email-intake", emailIntakeRoutes);
app.use("/api/archive", archiveRoutes);
app.use("/api/current-ticket-archive", currentTicketArchiveRoutes);
app.use("/api/archive-rules", archiveRuleRoutes);
app.use("/api/production", productionRoutes);
app.use("/api/production/sync", productionSyncRoutes);
app.use("/api/production/events", productionEventRoutes);

app.use("/api/knowledge", require("./routes/knowledge"));
app.use("/api/profile-media", auth, profileMediaRoutes);
app.use("/api/pulse", require("./routes/pulse"));
app.use("/api/it-dashboard", require("./routes/itDashboard"));
app.use("/api/hr-workspace", require("./routes/hrWorkspace"));
app.use("/api/project-management", require("./routes/projectManagement"));
app.use("/api/project-review", require("./routes/projectReview"));
app.use("/api/dashboard-standardisation", require("./routes/dashboardStandardisation"));
app.use("/api/cross-workspace-access", auth, require("./routes/crossWorkspaceAccess"));

app.get("/api", (_request, response) => response.json({
  ok: true,
  message: "ATD Helpdesk API is running",
  environment: process.env.NODE_ENV || "development",
  emailProvider: EMAIL_PROVIDER,
  timestamp: new Date().toISOString(),
}));

app.get("/api/health", async (_request, response) => {
  let database = "unknown";
  try { await pool.query("SELECT 1"); database = "healthy"; }
  catch (_error) { database = "unhealthy"; }
  const healthy = database === "healthy";
  return response.status(healthy ? 200 : 503).json({
    ok: healthy,
    service: "ATD Helpdesk API",
    status: healthy ? "healthy" : "degraded",
    database,
    emailProvider: EMAIL_PROVIDER,
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/pulse-test-error", (request, response, next) => {
  const err = new Error("Simulated Diagnostic Error: ATD Helpdesk Database Pool Latency Spike");
  err.status = 500;
  err.code = "PULSE_DIAGNOSTIC_TEST";
  next(err);
});

app.use(jsonErrorHandler);
app.use((error, request, response, next) => {
  if (response.headersSent) return next(error);

  // Dispatch snapshot to ATD Pulse
  try {
    const pulseHubUrl = process.env.PULSE_HUB_URL || "http://127.0.0.1:3099/api/errors/ingest";
    pulse.dispatchSnapshot(pulseHubUrl, "atd-helpdesk", error, request, error.status >= 500 ? "CRITICAL" : "ERROR");
  } catch (_e) {}

  console.error("Unhandled API error:", {
    method: request.method,
    path: request.originalUrl,
    userId: request.user?.id || null,
    message: error.message,
    code: error.code || null,
  });
  return response.status(error.status || 500).json({
    error: process.env.NODE_ENV === "production" && !error.status
      ? "An unexpected server error occurred."
      : error.message,
    code: error.code || "UNEXPECTED_API_ERROR",
  });
});

if (process.env.NODE_ENV === "production" && process.env.SERVE_FRONTEND_FROM_NODE === "true") {
  const distPath = path.join(__dirname, "../../frontend/dist");
  app.get("/helpdesk", (request, response) => {
    const queryIndex = request.originalUrl.indexOf("?");
    const query = queryIndex >= 0 ? request.originalUrl.slice(queryIndex) : "";
    response.redirect(308, `/helpdesk/${query}`);
  });
  app.use("/helpdesk", express.static(distPath));
  app.get("/helpdesk/*", (request, response, next) => {
    if (request.path.startsWith("/helpdesk/api/")) return next();
    return response.sendFile(path.join(distPath, "index.html"));
  });
  app.use(express.static(distPath));
  app.get("*", (_request, response) => response.sendFile(path.join(distPath, "index.html")));
}

function startBackgroundJobs() {
  if (process.env.DISABLE_BACKGROUND_JOBS === "1") {
    console.log("Background jobs disabled (DISABLE_BACKGROUND_JOBS=1).");
    return;
  }
  try { startTicketReminderJob(); }
  catch (error) { console.error("Ticket reminder scheduler startup failed:", error.message); }
  try { startProductionSyncScheduler(); }
  catch (error) { console.error("Production sync scheduler startup failed:", error.message); }
  try { startEmailTicketIntakeScheduler(); }
  catch (error) { console.error("Email-to-ticket scheduler startup failed:", error.message); }
  try { startFinanceTaskReminderScheduler(); }
catch (error) { console.error("Finance task reminder scheduler startup failed:", error.message); }
try { startCompanyCommunicationsScheduler(); }
  catch (error) { console.error("Company communications scheduler startup failed:", error.message); }
  try { startCrossWorkspacePurgeScheduler(); }
  catch (error) { console.error("Cross-workspace purge scheduler startup failed:", error.message); }
  try { startScheduledReportScheduler(); }
  catch (error) { console.error("Scheduled report scheduler startup failed:", error.message); }
}

server.listen(PORT, "127.0.0.1", async () => {
  console.log(`ATD Helpdesk API running on port ${PORT}`);
  console.log(`ENV: ${process.env.NODE_ENV || "development"}`);
  console.log(`Email provider: ${EMAIL_PROVIDER}`);
  console.log("CORS origins:", configuredOrigins);
  startBackgroundJobs();
  try { await verifyEmailProvider(); }
  catch (error) { console.error("Email verification startup failure:", error.message); }
});

function shutdown(signal) {
  console.log(`${signal} received. Closing ATD Helpdesk API.`);
  server.close(async () => {
    await pool.end().catch(() => {});
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

module.exports = app;
