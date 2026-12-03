# ATD Helpdesk Continuation Prompt - 24 Nov 2026

Continue from this exact state. Do not restart discovery.

## Repository and production
- Local root: C:\Users\jeffrey.motepe\OneDrive - ATD-Alliance\Documents\atd-helpdesk-deployment\atd-helpdesk
- Production server: 10.0.0.12, SSH port 18922, deploy user atddev
- Production source: /var/www/atd-helpdesk
- Public Apache frontend root: /var/www/helpdesk
- Runtime service: pm2-atdadmin.service, runtime owner atdadmin
- API: http://127.0.0.1:3001
- Portal: https://portal.atdalliance.co.za/helpdesk/

## Safety
- Never use git clean, reset --hard, restore ., or checkout .
- Changed-files-only deployment with timestamped backups.
- Never invent user IDs, manager assignments, employee numbers, SharePoint IDs, or workspace grants.
- Match people by active users.id using corporate email or employee number.
- Push validated narrow commits to both GitHub and GitLab without force.
- Update changelog, development tracker, governance/handoff and this continuation prompt after every fix.

## Completed recovery
- Public frontend serving mismatch identified and corrected: Apache serves /var/www/helpdesk.
- Employee form source includes optional Preferred IT Agent.
- Agent blank uses group_queue; selected agent uses propose_assignee.
- Employee Impact and Urgency are disabled and calculated from Priority.
- Backend canonicalizes employee Impact/Urgency from governed Priority.
- Incident catalogue restored to 25 active unique items and one canonical Other.
- catalogue_category_mappings migration applied.
- Ticket dependencies restored: workspaceQueryService, pdmSupportAccess, catalogueLinkService, catalogueCategoryMappingService.
- Current ticket timeout root cause: production financeAccess.js lacks compatible resolveUserWorkspace export expected by tickets.js.

## Current recovery action
Deploy matching backend/src/middleware/financeAccess.js, validate:
- typeof resolveUserWorkspace === function
- require('./src/routes/tickets') succeeds
- pm2-atdadmin.service active
- /api/health healthy
Then test POST /api/tickets for Incident and Service Request with Agent blank and selected.

## Leadership and workspace dashboards
- IT: HOD Nattanon; Manager Neo Kgopa
- HR: HOD Sanjeev (Managing Director); Manager pending
- Commercial: HOD Robert Smith
- PDM: HOD Ryan Capitani
- IE: under PDM; Manager pending
- Maintenance: shared with IE; Manager Isaac Sheunyane
- Process: Manager Ayanda Nongenzi
- Project: Manager Christian Kroll
- Finance: HOD Theraphaa; Managers Suphaporn and Bongani Tshabalala
- SCM: HOD Belinda van Wyk; Manager Marcus Mthombeni
- Plant: HOD Belinda van Wyk; Production Manager Ashwin Govender
- Purchasing: HOD Jiraporn; Manager Wenny
- Quality: HOD Thabitha Joubert; HSE Manager Vishen; Quality Manager Vuyani

## Architecture decision
Keep one modular ATD Helpdesk platform with bounded workspace modules. Centralize authentication, employee directory, ticket core, catalogue, audit, notifications, assignment acceptance, workspace access, and reporting contracts. Split services later only for independent security, uptime, ownership, release cadence, regulatory, or technology boundaries.

## Dashboard programme
1. Superadmin-only platform base layout in sidebar.
2. Below IT options, show only workspaces authorized for the current user.
3. Superadmin tools: Workspace Access, Leadership Mapping, Dashboard Templates, Reporting Builder, Cross-workspace Reports, Platform Health.
4. IT Manager dashboard first: unassigned queue, agent workload, pending acceptance, SLA risk, overdue tickets, major incidents, catalogue demand, assets, recurring issues.
5. IT HOD dashboard: backlog ageing, SLA trend, service health, manager performance, escalations, recurring demand, cross-workspace dependencies.
6. Shared backend reporting registry combines Helpdesk data with governed workspace report providers. No direct frontend cross-database queries.
7. Match leadership accounts and review before any production membership writes.
8. Pending managers remain unassigned.
9. Continue HR, Commercial, Finance, PDM, IE, Maintenance, Process, Project, SCM, Plant/Production, Purchasing, Quality/HSE dashboards using the common shell.

## Authoritative tracking files
- docs/ATD_HELPDESK_DEVELOPMENT_TRACKER.md
- docs/ATD_HELPDESK_CHANGELOG.md
- docs/ATD_HELPDESK_GOVERNANCE_AND_HANDOFF.md
- docs/ATD_HELPDESK_NEW_CONVERSATION_CONTEXT.md
- docs/ATD_HELPDESK_CONTINUATION_PROMPT_2026-11-24.md
Merge duplicate backlog information into the main development tracker. Leave redirect notes in superseded tracker files.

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