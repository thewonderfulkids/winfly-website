# Release readiness gates

Production remains unchanged until all gates are verified and owner approval is recorded.

- Confirm branch HEAD and successful CI for that exact SHA. The one-time dependency persistence job may create a new SHA without triggering CI; validate that SHA before release.
- Verify zero production audit findings on committed manifests using npm ci and npm audit --omit=dev. Review full development audit separately.
- Verify preview /api/deploy-health equals the approved build SHA and validate the release archive SHA-256 before extraction.
- Confirm private persistent CMS data directory, permissions, shared enquiry throttling, admin login/logout, draft, publish and restore.
- Submit one explicitly authorized test enquiry and confirm its lead ID in GrowthOS; do not change GrowthOS configuration.
- Validate mobile and desktop navigation, calculators, forms, legal pages and accessibility.
- Back up current production application, persistent CMS data and configuration securely outside the public document root; verify restoration procedure.
- Record previous release SHA and artifact, then obtain owner approval before switching production. Roll back application and compatible data if smoke tests fail.
- Do not modify DNS, email or other WinFly applications as part of this release.
