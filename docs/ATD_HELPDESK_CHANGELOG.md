# ATD Helpdesk Changelog
## 2026-11-23 - Employee catalogue ticket recovery
- Incident and Service Request submissions now default to the governed support-group queue.
- Employees no longer need to select an individual IT agent.
- IT operations can still explicitly propose an assignee.
- Updated Incident guidance to describe support-group routing and agent acceptance.
- Production catalogue-category mapping migration had already been restored.


## 2026-11-23 - Incident catalogue and optional agent recovery
- Restored the live Incident catalogue from the validated local managed Incident catalogue.
- Agent selection is optional for employees. Choosing an agent proposes that agent; leaving it blank uses the support-group queue.
- Service Request and Incident routing continue to use managed catalogue IDs.
- Production rows are backed up before catalogue synchronization.


## 2026-11-23 - Final optional Agent selector recovery
- Preferred IT Agent dropdown is now visible on auto-routed Incident and Service Request forms.
- Blank selection uses the support-group queue; selecting an eligible agent uses proposed-assignee routing.
- Production Incident catalogue remains 25 active unique items with one canonical Other.


## 2026-11-24 - Employee form final repair v2
- Preferred Agent selector retained for auto-routed tickets.
- Employee Impact and Urgency are disabled and calculated from Priority.
- Backend canonicalizes employee Impact and Urgency from governed Priority.


## 2026-11-24 - Ticket submission runtime contract recovery
- Root cause: production tickets.js imported resolveUserWorkspace from financeAccess.js, but production financeAccess.js did not export the function.
- Restore the matching financeAccess.js contract and validate POST /api/tickets route loading before restart.
- Public Apache frontend root is /var/www/helpdesk; validated build source is /var/www/atd-helpdesk/frontend/dist.
- Employee form now includes optional Preferred IT Agent and disabled Priority-calculated Impact/Urgency.
- Incident catalogue is restored to 25 active unique items with one canonical Other.
- Next programme: superadmin-only platform layout, authorized workspace navigation, IT management dashboard first, leadership account matching, reporting registry, then remaining departmental dashboards.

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
## 2026-11-30 - Mojibake remediation: local surfaces clean, standing gate verified
- Spec .codeartsdoer/specs/mojibake_remediation Groups 1-7 DONE: detection core (signatureLibrary, decodeEngine), surface adapters, scanner, repairer, hardening, Jest guard and gate evaluator under scripts/support/mojibake/.
- File surface: 182 baseline findings remediated (179 reversible decodes with round-trip validation + 3 dismissed specimen literals in historical collection scripts); 55 BOMs stripped; knowledge.js ENTITIES restored to intended characters; backend/package.json parses BOM-free.
- Report artifacts: 52,959 corrupted lines and 429 BOMs repaired across 677 files; 934 remaining occurrences flagged non-reversible (multi-lineage and historical evidence) in reports/mojibake-remediation/artifact-cleanup/artifactCleanupSummary.json; decoded evidence beforeValues reconstructed under strict corrupt^passes verification.
- Local database: backup-gated repair verified idempotent no-op (164 tables, 0 findings); refused-no-backup path enforced.
- Hardening: pool.js client_encoding=UTF8 (live round-trip verified), server.js explicit charset=utf-8 (live Content-Type verified), .editorconfig and .gitattributes at repo root, .backup-before-script-* excluded from release packaging.
- Guard: backend/tests/unit/mojibakeRegressionGuard.test.js passes via npm test, fail-closed on unreadable guarded files; hardened-tree scan shows only the 3 dismissed specimen findings.
- Gate: mojibakeGate.cjs verified fail-closed (missing inventory = failure); passes on hardened tree and release surfaces including frontend dist; blocks BOMs on parsed-consumer types and undisposed findings with locations.
- Evidence: atd-helpdesk/reports/mojibake-remediation/ (baseline-files-v3, baseline-localdb-v2, postrepair-files-v2, hardened-files-v1, artifact-cleanup).
- Next: script_980 orchestrator (Group 8), full suite + production deployment + production DB repair (Group 9), four-surface zero-mojibake closeout (Group 10). No credentials in any artifact.

## 2026-11-30 - Mojibake remediation: orchestrator built, extended gate OPEN

- Group 8 complete: scripts/script_980_mojibake_remediation_pipeline.ps1 (496 lines) + scripts/support/mojibake/dispositionController.cjs built and self-tested; PS parse + node --check verified.
- Stage machine: fixed order (scan, review, repairFiles, repairLocalDb, harden, gate, deploy, repairProductionDb, verify, trackers), failure short-circuit, BLOCKED(surface) escalation, runManifest.json rewritten per stage; deploy stage invokes deploy-to-10.0.0.12.ps1 unchanged.
- Self-test evidence: stamps 980-selftest-1..5 and 980-selftest-missing under reports/mojibake-remediation/ (selective re-runs DONE; gate FAIL fast -> deploy SKIPPED -> exit 1; unknown stage -> exit 1).
- Defects caught by the pipeline's own self-tests and fixed: script header BOM (byte-level strip); dispositionController sync main() escaping .catch() (now Promise.resolve().then(main)); PS 5.1 $ErrorActionPreference=Stop + 2>&1 stderr-terminating gotcha in Invoke-NodeCli/Invoke-NpmCli (EAP=Continue wrappers; would have broken the gate since jest writes stderr); decideAction dismissal precedence (explicitly dismissed reversible finding 623:29 was improperly decoded - restored from inventory beforeValue; dismissals now win over auto-decode); repairLocalDb empty-repairs write clobbering files evidence (length guard + per-surface copies remediationRecords-{files,localdb}.json).
- Extended gate OPEN on stamp 980-run-20261130: unit + integration suites pass, demo data validates, frontend Vite build ok, mojibakeGate pass (release findings=0, blocking=0, distScanned=true) - gateResult.json.
- Disclosure: one pre-existing stale test literal corrected in backend/tests/integration/kpiScoreQueryTypeConsistency.test.js (RC-1 expected "WHERE s.period_key=$1"; route had deliberately evolved to "WHERE s.period_key=ANY($1::text[])" via containedMonthlyKeys - still fully parameterized $1/$2, guard intent preserved, no test deleted, unrelated to mojibake repairs).
- Cross-spec dependencies: script_979 and trackerSync.cjs (finance_test_deploy) not implemented; the gate is wired into script_980 and tracker entries are recorded directly per the designed contract, flagged in runManifest.crossSpecDependencies.
- Next: deploy via script_980 deploy stage (interactive OpenSSH), production DB repair, four-surface verification, tracker closeout. No credentials in any artifact.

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

