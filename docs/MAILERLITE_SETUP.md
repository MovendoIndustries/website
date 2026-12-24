# MailerLite and STRATO launch setup

## 1. Mailbox and sender

1. Create `mart@movendo.net` in STRATO Mail Basic.
2. Confirm inbound and outbound mail before connecting MailerLite.
3. Add that address as the sender in MailerLite and complete sender verification.
4. Add the exact MailerLite authentication records shown in the account to STRATO DNS. Do not remove or replace STRATO MX records. Wait for MailerLite to show the domain as authenticated.

## 2. Audience and form

1. Create one dedicated group named `Movendo — confirmed field list`.
2. Create one embedded form connected only to that group.
3. Ask for email only and enable double opt-in.
4. Use a confirmation page/message that says: “Check your inbox and click the confirmation link to join.” Do not call an unconfirmed address a member.
5. Add links to `/privacy/` and an unsubscribe option to every marketing email.
6. Create a welcome automation triggered only when a subscriber joins the confirmed group. Ask: “What frustrates you most about your current bike computer?” Make clear that replying is optional.

## 3. Connect the Astro build

Copy the exact `<form action="…">` and email input `name="…"` values from MailerLite’s embedded form HTML. Set these Vercel build environment variables:

```text
PUBLIC_MAILERLITE_ENABLED=true
PUBLIC_MAILERLITE_FORM_ACTION=https://…exact MailerLite endpoint…
PUBLIC_MAILERLITE_EMAIL_FIELD=fields[email]
PUBLIC_SITE_URL=https://movendo.net
```

Never put an API key in a `PUBLIC_` variable. This implementation uses only MailerLite’s public embedded-form endpoint. Rebuild after changing variables.

## 4. Required private-preview test

Keep `PUBLIC_MAILERLITE_ENABLED=false` until all checks pass:

- Invalid email stays on-page and shows an accessible error.
- A valid test address receives the confirmation email.
- Before clicking the link, the address is pending and is excluded from the confirmed total.
- Clicking once adds one confirmed member to the Movendo group.
- Submitting the same address again does not increase the unique confirmed count.
- The welcome email is sent after confirmation, not before.
- A reply to the welcome question reaches `mart@movendo.net`.
- The unsubscribe link removes the test address from marketing.
- A simulated failed connection does not show success and a retry is possible.
- Test and pending addresses are tagged or removed and excluded from reporting.

MailerLite controls the hosted response and duplicate-handling behavior, so confirmation, welcome, reply and unsubscribe cannot be honestly marked as tested until the account and mailbox exist.

## 5. Launch boundary

This package does not publish or alter DNS. After separate launch approval, connect Vercel by changing only the web records for `movendo.net` and `www`. Record all existing records first, preserve STRATO mail/DKIM/SPF/DMARC records, verify HTTPS and redirects, then re-test inbound mail and the complete live signup flow.
