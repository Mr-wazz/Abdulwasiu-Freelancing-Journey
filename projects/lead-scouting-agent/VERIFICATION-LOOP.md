# Lead pipeline v5 (volume + verification loop)

## Discovery (Composio, session id "barn")
GOOGLE_MAPS_TEXT_SEARCH, 20 places per call, about $0.035 each. Niches x cities, dedupe by place id, OPERATIONAL only.
Run all in the COMPOSIO_REMOTE_WORKBENCH (ThreadPoolExecutor). Keep runs under 55s per call: about 24 searches per call, then audit in a second call.

## Automatic audit flags
Not HTTPS, no viewport tag, placeholder text (lorem ipsum, coming soon), footer year 2023 or older, no booking or WhatsApp, no form.
Email must be on the page (skip sentry/wixpress), domain must have a real MX record (dns.google).

## Verification loop (every lead, before sending)
1. Dedupe against leads.csv (domain and email).
2. Re-fetch the site. Keep ONLY concrete, quotable problems: HTTP only, placeholder text visible, footer year old AND stale look, not mobile ready. Drop "no form" and "no booking" alone (too many false alarms). Drop footer years of 2024 or later.
3. Reject 4xx/5xx sites and free or social domains.
4. Send plain text, no attachment, includeSignature false, one quoted problem, calendar link https://calendar.app.google/twytvCCqGKoH9fQ68, sign "Best regards,\nAbdulwasiu", last line: If this is not relevant, just reply "no" and I will not write again.
5. Log the row in leads.csv with status sent and date.

## After sending (every run)
- Search Gmail for from:mailer-daemon newer_than:1d. Mark that lead bounced in leads.csv, never retry that domain.
- Search inbox for replies. Replies from leads: tell the user right away. "no" replies: mark opted out.
- Daily cap 15 sends. Stop and tell the user if Gmail quota or storage errors appear, or if bounces exceed 20 percent of sends in a run.
- Follow up once after 4 days, only if no reply and no bounce.
