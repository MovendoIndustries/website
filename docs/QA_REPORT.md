# Pre-launch QA report

Completed 24 December 2026 against the production static build. The public integrations remain intentionally unverified until MailerLite and STRATO are available.

## Automated and visual checks

- `npm run build`: passed; 0 Astro/TypeScript errors, warnings or hints.
- Desktop viewport: 1440 × 1000, full-page screenshot captured.
- Small-phone viewport: 390 × 844, full-page screenshot captured.
- No horizontal overflow at either viewport.
- No page or console errors.
- Both waitlist forms present and have no `action` in preview mode.
- Invalid email displays an inline accessible error.
- Valid email in preview mode is not transmitted and explicitly says no address was submitted.
- Network-failure preview state and privacy route verified.
- Five unfinished product views carry a visible “Concept preview” label.
- Reduced-motion preference used during screenshot pass.
- All below-the-fold photographs were scrolled into view and loaded before final screenshots.

## Claim review

- No preorder or purchase flow.
- Offline navigation, battery life and durability are framed as goals or priorities, never final specifications.
- No battery-hour or weather-rating claim.
- Offline AI is presented as a development goal.
- Five unfinished views use labelled image placeholders.
- Priority ordering and an exclusive launch discount are promised to confirmed riders; no discount amount is stated.
- No testimonials, customer counts or fabricated rider quotes.

## Integration boundary

The preview validates email locally and blocks submission while disabled. MailerLite double opt-in, delivery, duplicates, welcome automation, replies and unsubscribe must be tested with the real account before enabling the build flag.
