# Release readiness
Do not change production DNS until all gates pass.
## Preview host
Update the installed deploy script from develop/website-v3 using the existing read-only deploy key. Validate with bash -n before replacing it. Run it manually and check the deployed-run marker and HTTPS health endpoint. The health endpoint must match the deployed commit SHA.
## Runtime configuration
Set WINFLY_ADMIN_ACCESS_TOKEN to a unique random secret of at least 32 characters. Set WINFLY_ADMIN_DATA_DIR to a private absolute directory outside the application and document roots, with mode 700. Never commit credentials. Set GROWTHOS_LEAD_ENDPOINT to the verified HTTPS public-lead endpoint and GROWTHOS_WORKSPACE_ID to the approved workspace. Keep WINFLY_PUBLIC_INDEXING disabled on preview.
## Acceptance gates
- Review dependency audit findings and remediate applicable high/critical vulnerabilities before launch.
- Verify admin sign-in, draft, publish, version restoration and logout; back up private CMS data.
- Submit an explicitly consented test lead and confirm it in GrowthOS. Verify repeated independent leads work; investigate upstream rate limiting if not.
- Test all public pages, calculators, mobile navigation, legal disclosures and accessibility on real devices.
- Protect preview access without breaking deployment health checks.
- Record existing DNS and rollback values; preserve MX, TXT, mail and other application records.
- Configure production application, SSL, runtime secrets and storage; validate before switching root/www.
- Enable production indexing only after successful production smoke tests.
