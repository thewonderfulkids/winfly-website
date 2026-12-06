# Final acceptance gates

Production remains unchanged until the owner approves the preview and all applicable gates are recorded.

- Verify deployed SHA using /api/deploy-health against successful CI artifact.
- Confirm CMS environment variables agree without printing secrets. Rotate any previously exposed password; prefer a unique random long password.
- Verify login, incorrect password, rate limit, logout, draft save, publish, restore and persistence across restart. Existing sessions are invalidated by the HA-03 session proof change.
- Confirm one authorized test lead reaches the correct GrowthOS workspace; do not use real customer data for testing.
- Review desktop and mobile UI, accessibility, legal copy, calculator outputs and production dependency audit.
- Record backup and rollback verification, storage permissions, disk quota and deployment logs before production switch.
- No DNS, email or unrelated application changes are authorized by this checklist.

CI is not a substitute for live acceptance. Do not mark untested gates as passed.
