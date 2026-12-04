# ATD Helpdesk continuation prompt

Continue the ATD Helpdesk project only. Before changing code, read these canonical live files in order:

1. docs/ATD_HELPDESK_NEW_CONVERSATION_CONTEXT.md
2. docs/ATD_HELPDESK_DEVELOPMENT_TRACKER.md
3. docs/ATD_HELPDESK_MILESTONE_TRACKER.md
4. The latest relevant report under reports/

Current focus is Finance Workspace employee and manager access, followed by SharePoint-backed submission, first review, manager sign-off, Quality rating, provisional on-time Timeliness 50%, direct email links, and employee submission tracking.

Important current rules:
- Finance employees and Finance managers remain global portal users.
- FIN workspace role is agent for Finance employees and manager for active Finance managers.
- Finance staff land in Finance Workspace. Finance employees must not see IT Operations Dashboard or Ticket Workspace.
- Finance managers may switch to IT Helpdesk Employee View and must appear there as ordinary users.
- KPI items and weights are undeclared. Do not apply KPI weighting and do not weaken self-scoring prevention.
- SharePoint is the governed Finance evidence store. Preserve versions and link every file to the Finance task/submission/review.
- jeffreym@atdalliance.co.za remains platform superadmin with all-workspace governance.
- Use four tightly related functions per major batch.
- Every implementation must include its paired preflight, backup, rollback, tests, tracker updates, consolidated UTF-8 report, and current-source anchors.
- Never rerun superseded Scripts 1074-1085.
- Script 1086 is current. Inspect its latest report. If no PASS report exists, continue from its exact blocker.
- Do not use nested Git repositories under Batch backups as the live repository. The live root is C:\Users\jeffrey.motepe\OneDrive - ATD-Alliance\Documents\atd-helpdesk-deployment\atd-helpdesk.
- Do not create a standalone preflight. Use the existing reports and include any required checks inside the next implementation.
- Preserve canonical tracker filenames, structure and history. Never update historical copies.

Proceed directly with the next safe implementation batch after reading the canonical files and latest report. Explain the four functions and impacts, then implement. Record files, database changes, tests, runtime results, risks, Git scope, commit/deployment status, and exact next work.

Current completed local batch: Script 1099 Finance submission/review/sign-off. Next: lifecycle reminder hardening, role tests, then controlled deployment.


Latest production state: Script 1114 restored Finance identity/membership and Finance access auditing, with production health and protected routes verified.


## 2026-11-27 - Finance membership and manager authority release gate
- Production Finance membership repair completed: 25 active Finance employees now have active FIN workspace membership.
- Finance employees keep global role user; workspace role uses the existing employee-equivalent role agent without granting Helpdesk Operations access.
- Exact Finance managers aligned by authoritative email: bonganit@atdalliance.co.za, suphapornp@atdalliance.co.za, theeraphat@atdalliance.co.za, and jeffreym@atdalliance.co.za.
- Existing Finance manager ATD-Wilawan Suwannasri was preserved.
- Live Script 1125 gate passed: MISSING_FIN_MEMBERSHIP=0, Finance route present, IT Helpdesk jump present, API healthy.
- Rollback snapshots: /tmp/atd1126_finance_membership_backup_20261127_125240.json and /tmp/atd1127_finance_manager_backup_20261127_125718.json.
- Next: implement review authority/timestamps, countdown/absence/reminders, collaboration/multi-KPI, and email/form/mojibake batches.

## 2026-11-28 10:50:34 - Finance dashboard and KPI compatibility activated
- Finance dashboard period query aligned with the live finance_close_periods.period schema.
- Finance extension dependency compatibility applied.
- Finance KPI reviews, KPI objectives, performance snapshots, and team administration audit foundations restored.
- Finance Manager Dashboard source installed.
- Production API confirmed active and healthy after restart.
- PostgreSQL and Microsoft Graph health passed.
- Production backup: /var/www/atd-helpdesk/backups/manual-1139-20261128_095406.
- Outstanding validation: Manager Dashboard warning removal, KPI selector, Add KPI, Medium-priority Finance ticket creation, and review-authority role tests.

## 20261129_235846 - Runtime, Finance routing and catalogue stabilization batch
- Marker: SCRIPT_1143_RUNTIME_FINANCE_CATALOGUE_DEPLOYMENT_20261129_235846
- Hardened ticket-participation reads against optional/mismatched schema without hiding genuine server failures.
- Separated people-directory and participation loading so one optional panel cannot break ticket controls.
- Canonicalized Finance ticket creation to workspace code FIN and aligned requester priority choices with backend governance.
- Added a browser session-expired event for true 401 responses while preserving legitimate 403 account-state errors.
- Finance membership lifecycle functions were confirmed already present and were not duplicated.
- GitLab and production deployment evidence follows in the Script 1143 report.

## Finance workspace, monthly KPI and runtime stabilisation checkpoint - 1 December 2026

### Completed
- Finance default landing source committed as `6efb2dfee65a2b0a45cb2ff3fb8a1b06443c7a9d` and selectively deployed without a production Git pull.
- Finance membership repair verified 23 qualifying corporate Finance users, 28 active Finance workspace memberships and zero qualifying Finance users missing membership.
- Monthly KPI database foundation created: `finance_monthly_kpi_reviews` and `finance_kpi_work_links`.
- Monthly KPI source foundation committed and pushed as `2f93bb1954f7db10d55b2251e6b04e7794ccd2a5`.
- Production Month-End contract repaired from `period_key` to `period`, with `close_deadline` and `created_by` compatibility.
- KPI ticket scoring repaired to use `finance_ticket_operations` instead of nonexistent `tickets.kpi_objective`.
- Ticket participation migration applied for `ticket_participants` and `ticket_forwarding_events`.
- KPI item-score compatibility schema applied.
- `pm2-atdadmin.service` restarted and production health passed after seven retries; API, PostgreSQL and Microsoft Graph were healthy.

### Business contract
- Finance KPIs are reviewed month by month.
- Journal, reconciliation, month-end close, Finance task and Finance ticket evidence must contribute to monthly scoring.
- Employees may link a submission to one active employee KPI for the month or choose `None applicable`.
- Finance management scores achievement against allocations, timeliness, approvals, returns, rework, evidence and overdue work.
- Approved monthly results are locked; reopening requires a reason and audit trail; approved scores accumulate into YTD reporting.

### Active blockers and incomplete implementation
- KPI commit `2f93bb1` is not deployed to production.
- Resolve the `finance_kpis` versus `finance_kpi_objectives` identity/foreign-key model before deploying the monthly KPI route.
- Add visible KPI selectors and automatic work-link creation to Journal, Reconciliation and Month-End submission flows.
- Reconcile `All Finance Employee KPIs.xlsx` employees to exact production user IDs before KPI import.
- Complete post-restart acceptance for Month-End HTTP 200, KPI recalculation and ticket participation APIs.
- Employee IT catalogue remains restricted to a Network subset for some employee accounts.
- Production tracked-source drift remains critical; do not use `git pull`, `git clean`, `git reset --hard` or `git restore .`.
- Bedliner scheduler still reports `getaddrinfo EAI_AGAIN atd-sql01`; track as a separate infrastructure defect.

### Required continuation sequence
1. Verify the Script 1154 production source markers and participation tables using an uploaded Node helper.
2. Test `GET /api/finance-workspace/month-end/2026-12` through a clean authenticated browser session and confirm HTTP 200.
3. Run KPI recalculation and verify no `t.kpi_objective` or KPI score schema errors.
4. Smoke-test ticket participation read/write and forwarding-event creation.
5. Correct the canonical KPI entity model and add integration tests.
6. Add Journal, Reconciliation and Month-End KPI selectors plus `None applicable`.
7. Reconcile and import the approved Finance KPI workbook.
8. Selectively deploy the corrected KPI release, then validate monthly lock, reopening and YTD accumulation.
9. Resume employee IT catalogue visibility repair.
10. Reconcile local, GitLab and production tracked source into an authoritative release baseline.
## ATD-CHECKPOINT-1161-DUAL-LOGIN-KPI-DASHBOARD

- Date: 2026-12-02
- Dual-login account administration was implemented locally and validated. Administrators can add/reset a local password for person accounts, keep Microsoft SSO available, and disable local-password access through governed endpoints. Password hashes are never returned.
- Finance monthly KPI references were corrected locally from generic objective foreign keys to employee-owned finance_kpis through migration backend/src/db/migrations/2026-12-02-finance-monthly-kpi-employee-model.sql.
- Validation: backend syntax PASS, frontend Vite production build PASS, password-disclosure guard PASS, scoped whitespace PASS.
- Release decision: commit and push to GitLab and GitHub only. No production deployment and no migration application in this batch.
- Next active work: inspect and complete Finance employee/manager dashboards, Journal/Reconciliation/Month-End KPI selectors, monthly lock/reopen/YTD reporting, workbook reconciliation, and employee IT catalogue repair.
- Continuity: preserve production drift; do not use production git pull, git clean, reset --hard, restore ., or checkout ..

## ATD-CHECKPOINT-1175-UNIFIED-ERROR-LOGGER-AUTH-AVATAR

- Added unified governed error lifecycle foundation, immutable lifecycle events, recurrence reopening, fixed/accepted-risk evidence fields, and indexed status reporting.
- Hardened missing profile-media files to return 404 and preserve initials fallback instead of HTTP 500.
- Preserved and validated the local User Administration Password tab and dual-login API methods.
- Production deployment and database migration remain gated after commit/push verification.

