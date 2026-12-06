# REL-02 production readiness runbook

This is a gated release procedure, not authorization to migrate production.

## Preview acceptance
- Confirm successful CI and artifact SHA. Run sha256sum -c preview.tar.gz.sha256 before extraction.
- Confirm https://preview.winflyindia.in/api/deploy-health returns the approved commit.
- Confirm CMS password configuration without printing secrets; use a rotated password and persistent private storage outside the application.
- Test login/logout, draft/publish/restore and restart persistence; approve desktop/mobile UI and legal copy.
- With owner authorization, submit a synthetic lead and verify the correct GrowthOS workspace. Never use real customer information for testing.

## Production preparation
- Record current production application, document root, runtime, release SHA, DNS and email configuration without changing them.
- Check disk quota and available space for the new release and rollback backup.
- Back up existing application and persistent CMS data separately, including protected configuration. Restrict backup access and verify readability and checksums.
- Prepare a separate production CMS directory and credentials. Never copy preview test data or passwords into production.
- Keep indexing disabled until the production hostname, canonical URLs and legal content are approved.
- Obtain explicit owner approval before switching production traffic.

## Rollback
- Retain the last known good application and configuration; do not overwrite the only backup.
- If health, core routes, CMS or enquiry checks fail, restore the previous application and configuration and restart only the affected website process.
- Verify the previous release and public routes. Restore CMS data only if necessary and after preserving newer data.
- Do not change DNS, email, GrowthOS or Viora as part of rollback.

## Evidence
Record approved SHA, CI run, artifact checksum, preview acceptance, backup location (no secrets), rollback rehearsal and owner approval. Unverified gates remain pending.
