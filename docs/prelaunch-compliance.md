# Earth Odometer — mandatory pre-launch compliance checklist

Status: OPEN. This is a release gate, not a representation of compliance or legal advice. The public release must not be submitted or promoted until each applicable item has evidence and review, the owner has approved any material decisions, and Matt explicitly approves the public release. Recheck requirements in the intended launch jurisdictions and Apple guidelines at the time of release. Private TestFlight continues independently with appropriate safeguards.

## 1. Privacy and data governance (highest priority)
- [ ] Inventory data collected, processed on device, transmitted and stored by the production iOS/watch app, site, Jotform, Apple, support email, maps links, backup/export, sharing, crash reporting and other services; identify purpose, recipients, retention, security, and deletion.
- [ ] Verify precise/background location, Motion & Fitness, HealthKit, photo access, journey photos, exports, support attachments and device permissions. Keep collection minimal; no advertising use or sharing of HealthKit information. Verify permission refusal and revocation paths without losing existing miles.
- [ ] Draft and publish accurate privacy policy and terms of use; use a confirmed business identity, contact, jurisdiction and effective date. Link from app Profile & settings, website, beta/launch forms, purchase UI and App Store metadata as appropriate. Review legal text before publication; do not invent legal or business facts.
- [ ] Verify privacy manifest and required-reason API declarations, third-party SDKs and Apple App Privacy answers against final binary and data flows; include off-device data only as applicable. Check current health/location/fitness, contact, purchases and user-content disclosures. Do not declare "Data Not Collected" without evidence.
- [ ] Establish clear data retention/deletion and access/correction request handling (including beta forms and support inbox); document any user-controlled backup deletion limits. If account creation is added, verify in-app account deletion as applicable.
- [ ] Check security controls, data minimization, access, secret management, breach-response and vendor terms/agreements; evaluate US state laws and international GDPR/UK privacy requirements for real launch markets. Assess whether consent/cookie choices are needed based on actual services.

## 2. Age eligibility and children's privacy
- [ ] Determine intended audience and launch regions; review applicable children's privacy laws, including COPPA and state/international age requirements. Choose owner-approved eligibility rules and consistent App Store age rating. Consider neutral age screening where appropriate; do not assume every app requires a birthdate or collect extra child data unnecessarily.
- [ ] If necessary, implement neutral age-screening before any applicable data collection, appropriate blocking or verified parental consent, and test child/adult/unknown cases, beta enrollment and support forms. No child-directed marketing without review.

## 3. Website privacy, fonts and analytics
- [ ] Confirm production website, preview, beta and launch forms, and embedded services have no unexpected external tracking, session replay, recording, pixels or unnecessary third-party calls. Audit source, runtime network traffic, cookies and storage with clean mobile/desktop sessions; check Jotform and other vendors separately.
- [ ] Self-host DM Sans and Manrope, retain their original open-font license files, and compare website visually and inspect network to ensure no request to Google Fonts servers. Source fix deployed; live DOM confirmed local font declarations. Clean runtime network/visual verification still required.
- [ ] Keep session replay disabled by default. If considering it in future, obtain legal/privacy review, meaningful consent where required, masking and exclusion of sensitive fields and data; make user choice effective. Do not enable replay merely for launch.
- [ ] Review accessibility (VoiceOver, screen readers, Dynamic Type, contrast, keyboard/input and touch targets), permission text and responsive rendering before public launch.

## 4. Commercial emails and forms
- [ ] Distinguish transactional TestFlight/invite messages from promotional launch/news emails. Review the Jotform opt-in language and records, notice, vendors, sender details and mailing list retention. Do not silently repurpose beta emails.
- [ ] Every applicable promotional email must have accurate sender/subject, valid confirmed business postal address (registered PO box/private mailbox may be appropriate), functional opt-out and prompt suppression. Test unsubscribe end-to-end and prevent re-addition. Assess opt-in requirements in launch markets. Obtain owner approval and never expose home address by default.

## 5. Subscription and purchase transparency
- [ ] Verify StoreKit production product, intended price ($1.99/month target; use localized StoreKit price as authoritative), billed interval, renewal and cancellation terms, premium features, links to terms/privacy, restore purchases, and manage subscription. Disclosures should be clear by the purchase control; check relevant automatic-renewal and consumer protection rules.
- [ ] Test sandbox purchase, cancellation, restore, upgrade/downgrade if applicable, failed payment, expiry, and non-premium behavior without INTERNAL_PREMIUM_PREVIEW. Never charge a real customer for a test.

## 6. Content rights and DMCA
- [ ] Audit ownership/licensing for artwork, stamps, photographs, route descriptions/GPX sources, fonts, music, videos, trademarks and website materials. Keep source/license records and required attributions. Avoid third-party copyrighted imagery without permission.
- [ ] Determine whether users upload or store content on our servers versus locally on their devices or through Apple's share sheet. If hosting user content is introduced or already exists, review DMCA safe harbor eligibility, designated agent registration, notice/takedown/counter-notice and repeat infringer policy; review costs and ownership first. Do not register or publish personal details without owner approval. Check user-generated-content moderation requirements if public sharing is offered.

## 7. Final approval and evidence
- [ ] Record final app commit/build, website deployment commit/URL, date, intended territories, each checked item's evidence link and owner, unresolved gaps/decision, and applicable legal review.
- [ ] Verify public privacy and terms links on real devices, App Store Connect age rating, privacy labels, review notes, subscriptions, support and metadata; confirm launch packaging excludes internal premium overrides and tester-only configurations.
- [ ] Confirm no blocker remains or has been silently waived; obtain Matt's explicit approval before public submission/promotion.
- [ ] Schedule post-launch re-audit after material changes to tracking, account creation, uploads, analytics, marketing, subscriptions, third-party services or new jurisdictions.

### Reference sources (recheck before launch)
- FTC COPPA FAQ: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- FTC CAN-SPAM guide: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- Apple App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apple App Privacy Details: https://developer.apple.com/app-store/app-privacy-details/
- Apple subscriptions: https://developer.apple.com/app-store/subscriptions/
- US Copyright Office DMCA agent directory: https://www.copyright.gov/dmca-directory/

## Phase 1 status — December 22, 2026
Initial scope: United States, ages 13+. The legal identity is confirmed in the private app repository. The local font deployment, user-facing beta form notice, and source privacy-manifest work are complete; final binary, traffic, vendor settings, policies, privacy labels, age screening, purchase testing, content licensing and accessibility remain open. Detailed technical evidence and working legal drafts are kept in the private app repository. Public submission and marketing remain blocked pending verification and owner approval.

## Phase 2 status — December 23, 2026
Individual developer confirmed; a separate business correspondence address has been selected privately. ZIP has been verified privately; verify mail receipt before commercial email and test suppression/unsubscribe. The first full native QA run passed core mileage and Watch/iPhone build checks but failed UI onboarding; subscription validation timed out. Simulator test fixes are committed and require a successful rerun. No new TestFlight release or public submission was initiated.

## Phase 3 status — December 23, 2026
- [ ] Verify U.S. state-specific age assurance obligations before nationwide launch, including Apple’s current Texas, Utah and Louisiana requirements (https://developer.apple.com/support/age-assurance/). A simple 13+ checkbox or App Store content rating does not establish compliance. Evaluate Declared Age Range, parental significant-update consent, revocation, age rating, sandbox tests and older OS behavior; verify neutral age screening before personal data is collected via third-party forms. Do not silently change the user’s approved launch market or device support.
- [ ] Verify new individual journey photo removal in the actual native build, preserving original Photos assets, stamps, mileage and shared copies. Guide and website route instructions are synchronized for the change; feature is not yet in TestFlight.
- [ ] Revisit DMCA applicability based on actual developer-hosted content and service activity, separate from ordinary asset rights audit. On-device photos and system sharing do not by themselves demonstrate developer-hosted public content.

## Phase 4 status — December 23, 2026
- The existing launch-update signup now has a privacy notice, a required affirmative unselected marketing consent choice, and optional first name. The separate beta invitation does not enroll testers in marketing. Jotform confirmed the form edit; a live form usability and consent-storage check, neutral age-screening review, unsubscribe and suppression test, retention/vendor review, and postal receipt confirmation still remain. No promotional email sent.
- The second simulator run passed core mileage/Watch builds and eight of thirteen interface tests. Walkthrough replay was corrected so it does not request tracking permission again; catalog, passport-map and date-control regression tests were updated for current accessibility behavior. Native and website guides are synchronized; full retest is in progress. Older supported iOS and real-device verification remain open.
- A private TestFlight update was explicitly authorized and started with all mandatory mileage/privacy gates intact. Public App Store release is not authorized. Distribution must be verified separately for each tester group; successful upload alone is not shipment. Previous external group assignment was blocked by Apple API authorization.

### Profile and mileage widget display addition (December 24, 2026)
- [ ] Verify the selected profile picture is resized and re-encoded locally, excluded from app backup, privately replaceable/removable, and never transferred or displayed to other users. The web demo keeps its optional photo in browser storage only. No leaderboard, account or photo upload is authorized by this change.
- [ ] Verify the optional app icon badge and Home and Lock Screen widget families use the same recorded Today miles, independent opt-ins, badge-only permission and midnight clearing. Medium Home widgets optionally show lifetime totals only after explicit opt-in; Lock Screen widgets show Today only. Test circular number fit at zero, 12.84, 999.99, and large values, including small device layouts and privacy redaction. Widget uses an app-group-local snapshot only, no network or Health/location access, does not show old-day or timezone-mismatched mileage, and reports the latest recorded update time where space permits. Verify the embedded widget privacy manifest, updated app-group provisioning, final actual data flows, and real-device background behavior before shipping.


## Experimental transport launch scope (December 26, 2026)
- [ ] Train and cruise remain private TestFlight experiments. Verify production archive has neither BETA_TRANSPORT_TRACKING nor INTERNAL_PREMIUM_PREVIEW enabled; check no automatic train/cruise detection, review prompts, creation/editing controls, permission claims or new corrections to those modes. Confirm flights remain available and previous beta mileage remains included without reset. Verify native/web guide and public marketing parity, native simulator and real-device switching. Future Premium transport modes and separate medals remain deferred until tested and explicitly approved.
