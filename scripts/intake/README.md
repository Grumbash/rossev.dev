# Advisory intake

The two static forms post to the Vercel function at /api/submit-form. Workspace owns the private request ledger and sends plain text mail to advisory@rossev.dev. Do not give visitors access to the ledger. Store descriptions only, never traces or attachments.

1. In a standalone Apps Script project owned by the work account, enable the manifest in project settings and use the two files in this directory. Run setup once. Approve file access limited to this app and email sending. The log links to the new sheet. The BOOK script property identifies it.
2. Generate independent 32-byte random hex tokens for production and an explicitly trusted preview branch. Put the tokens in sensitive ADVISORY_TOKEN environment variables on Vercel, never in the site build or client. Set the script properties production and preview to the corresponding lowercase SHA-256 digests of the hex strings, without newlines.
3. Deploy a versioned web app executing as the owner with anonymous POST access. Only requests with a matching token can write or send. There is no read endpoint. Set ADVISORY_WORKSPACE_URL to its HTTPS /exec URL in the same Vercel environments. Redeploy. Update the web app version when changing the adapter.
4. Test with synthetic data. Look for the preview label, one new row, and matching email. Check the Inbox. Workspace sends from its notification address so self-addressed messages reach the Inbox. Use the applicant’s email in the first line to reply. The function only reports success after a matching write receipt. Identical resubmissions reuse the row. Failed or Pending notifications need a manual inbox check. Filter by Follow-up to track open requests. Retain the ID column when sorting and sort entire rows only.

To disable intake revoke the deployment or remove the token digests. The email templates remain available. Never log request bodies or include the tokens in URLs.

## First touch and payment checks

For an existing ledger, save the new Code.gs in the same Apps Script project and run
`addAttributionColumns` once before updating the versioned deployment. It checks K:M,
refuses to overwrite occupied N:T and is safe to repeat. Keep A:M, the deployment URL
and the tokens unchanged. Deploy the adapter first. Old clients continue to work.
A previous adapter will save the inquiry but ignore the new attribution fields.

The first eligible page in the current tab supplies source, medium, campaign slug and
canonical path. Missing evidence stays unknown. With storage unavailable only the current
page is available. No cookies, visitor IDs, full referrer URLs or search terms are added.
Treat tags as self-reported. For Cal.com, read the booking's standard UTM fields.
Term holds the entry path and content holds the button location. Research, QR and
the confirmation redirect use their original flow. Email-only inquiries have no automatic attribution.

Check a trusted preview with synthetic data and verify N:Q and the notification.
Retry the same answers and verify one row. On a confirmed opportunity mark R manually.
Enter the actual USD received and date in S:T only after reconciling payment with the
request. A booking, notification or invoice alone is insufficient. Never send amounts,
contact details, answers or booking identifiers to analytics.
