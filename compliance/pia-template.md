# Privacy impact assessment (PIA) — Aequitas deployment

> **Draft template.** Not legal advice and not a completed assessment. Fill every `[TO COMPLETE]` field for one specific program and deployment, then have it reviewed by Québec counsel and the person in charge of the protection of personal information. Live personal data must not enter the deployment before this assessment is complete (handoff §14, appendix B item 2).

French version: [pia-template.fr-CA.md](pia-template.fr-CA.md).

## 1. Identification

| Field | Value |
| --- | --- |
| Program and responsible organization | [TO COMPLETE] |
| Applicable regime (Québec private-sector Act, public-sector Act, PIPEDA, other) | [TO COMPLETE — counsel decides; see `docs/paid-pilot-readiness.md` gate 2] |
| Person in charge of the protection of personal information (title, contact) | [TO COMPLETE] |
| Release commit assessed | [TO COMPLETE — exact SHA reported by `/api/health`] |
| Hosting location (application, database, evidence storage, backups) | [TO COMPLETE] |
| Assessment author and date | [TO COMPLETE] |
| Reviewing counsel and date | [TO COMPLETE] |

## 2. Project description

Aequitas is a case workspace for disputes between two parties, managed by a human case manager. Parties file a case, submit evidence, chronology entries and positions, receive a proposed outcome, and give, decline or revoke consent. Case managers organize claims and evidence and write or review a recommendation. A designated approver may sign off. Closed cases are exported and later reviewed for disposal.

Optional components, each off unless configured:

- AI recommendation drafting (Anthropic API, `ANTHROPIC_API_KEY`).
- Analysis pipeline proposals (`AEQUITAS_PIPELINE_ENABLED`; Gemini, Vertex AI or Workers AI).
- Case agent for routine retail cases (`AEQUITAS_CASE_AGENT_ENABLED` plus required program settings).
- Legal-context retrieval (`LEGIPRO_API_URL`).

Components enabled in this deployment: [TO COMPLETE]

## 3. Personal information inventory

Confirm each row against the deployed schema (`prisma/schema.prisma`) and remove rows for disabled components.

| Category | Examples in Aequitas | Source | Purpose | Who can read it |
| --- | --- | --- | --- | --- |
| Account identity | Email, display name, locale, role | User or administrator invitation | Sign-in, notices | The user; staff as needed |
| Authentication | Passkey public keys, hashed invitation and recovery tokens, encrypted email payloads awaiting delivery | User's device; system | Strong sign-in, account recovery | System only |
| Case details | Category, description, amount at stake | Complainant | Define the dispute | Parties, assigned manager |
| Evidence | Uploaded files, hashes, extracted text | Either party | Support positions | Per visibility rules: submitting party, assigned manager, other party once shared |
| Narrative | Positions, chronology entries | Either party | State each side | Parties, assigned manager |
| Assessments | Claims, sources, synthesis, recommendation, per-party outcomes | Case manager; optional model | Propose an outcome | Manager; parties after issuance |
| Consent | State, statement version, timestamps, salted IP hash, hashed session id, authentication method | Party action | Prove consent | Parties, manager, auditors |
| Audit | Hash-chained events with actor and time | System | Accountability | Per role filtering |
| Exports | Sealed PDF and JSON bundles | System | Party access, closure record | Parties, manager |
| Disposal receipts | Opaque case and actor ids, dates, decisions, counts | System | Prove disposal | Administrators |

Sensitive information likely to appear in evidence (health, financial, employment, housing, minors): [TO COMPLETE — depends on program category]

## 4. Necessity and proportionality

- Is each category necessary for the stated purpose? [TO COMPLETE]
- Could the program operate with less information (for example, without amount at stake, or with redacted evidence)? [TO COMPLETE]
- Are parties told, at collection, the purposes, the means of collection, their rights, and who will have access (s. 8 of the private-sector Act, if applicable)? Check the intake and consent screens in both locales. [TO COMPLETE]

## 5. Data flows and third parties

List every place case information goes. Record location, contract and retention for each.

| Recipient | Data sent | Location | Agreement | Retention at recipient |
| --- | --- | --- | --- | --- |
| Hosting provider (database, application) | All | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Object storage (evidence, exports) | Files | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Backups and off-box copies | All | [TO COMPLETE] | [TO COMPLETE] | 14 daily, 8 weekly by default (`deploy/ct920/backup.sh`); off-box pruning not implemented |
| Email provider (Resend) | Recipient email, notice text, invitation and recovery links | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Model provider (if enabled) | Case material in prompts | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Malware scanning (ClamAV) | Evidence files | Same host | n/a | Not retained |
| Legal-context retrieval (if enabled) | Search queries | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |

Communication outside Québec (s. 17 of the private-sector Act, if applicable): for each recipient outside Québec, record the assessment of sensitivity, purpose, protection measures and the applicable legal framework, and the written agreement. The public terms reviewed so far for Gemini and Workers AI do not establish Québec- or Canada-only processing (`docs/case-agent-prototype.md`). [TO COMPLETE]

## 6. Automated processing

- Does any component make a decision based exclusively on automated processing (s. 12.1)? On the manual path, a named case manager issues every recommendation. The case agent, if enabled, can issue a proposed outcome and, with `AEQUITAS_CASE_AGENT_CONSENT_ONLY_RESOLUTION=true`, close on both parties' consent without independent sign-off. Counsel must decide whether that is an exclusively automated decision. [TO COMPLETE]
- If yes: notice to the person, the information used, the reasons and principal factors, the right to correct, and the path to a staff member who can review. The app offers a "request a person" handoff before closure; its sufficiency is unreviewed. [TO COMPLETE]

## 7. Security measures

Already in the code (verify on the target host):

- Passkey-only sign-in; sessions invalidated on recovery; staff roles not self-registrable.
- Case-level access checks in `src/domain/caseAccess.ts`; no global admin read of case content.
- Append-only, hash-chained events; database triggers refuse updates and deletes except the provisioned purge procedure.
- Malware scanning before evidence is shown; separate, networkless parser container.
- Separate runtime, migration and purger database roles (`deploy/retention/`).
- Encrypted outbox for invitation and recovery emails with a dedicated key.
- Salted IP hashes, never raw IPs, in consent records.

To confirm for this deployment: disk and backup encryption, TLS, host access list, log retention, secret storage, monitoring. [TO COMPLETE]

## 8. Retention and disposal

The default is a review at the first anniversary of closure, with no automatic deletion (`docs/retention-deletion-design.md`). The program must set its own schedule. If s. 11 applies, information used to make a decision about a person is kept at least one year after the decision.

- Program retention schedule: [TO COMPLETE]
- Who authorizes disposal: [TO COMPLETE]
- How backups, email and model-provider copies are handled: [TO COMPLETE]

## 9. Individual rights

- Access and portability: parties can download sealed exports. Confirm this meets access requests in a structured, commonly used format. [TO COMPLETE]
- Correction: [TO COMPLETE]
- Deletion requests: `POST /api/cases/{caseId}/deletion` records a request; staff review it. [TO COMPLETE — response time and process]
- Complaints process: [TO COMPLETE]

## 10. Risks and mitigations

| Risk | Likelihood | Severity | Mitigation | Owner | Residual risk |
| --- | --- | --- | --- | --- | --- |
| Evidence shown to the wrong party | [TO COMPLETE] | [TO COMPLETE] | Visibility rules and tests | [TO COMPLETE] | [TO COMPLETE] |
| Case material retained by a model provider | [TO COMPLETE] | [TO COMPLETE] | Keep models off, or contract terms | [TO COMPLETE] | [TO COMPLETE] |
| Account takeover through email recovery | [TO COMPLETE] | [TO COMPLETE] | Single-use, expiring tokens; all passkeys replaced | [TO COMPLETE] | [TO COMPLETE] |
| Restored backup resurrects disposed case | [TO COMPLETE] | [TO COMPLETE] | Independent ledger blocks startup | [TO COMPLETE] | [TO COMPLETE] |
| [TO COMPLETE] | | | | | |

## 11. Conclusion and sign-off

- Recommendation (proceed, proceed with conditions, do not proceed): [TO COMPLETE]
- Conditions: [TO COMPLETE]
- Person in charge of the protection of personal information: name, date, signature [TO COMPLETE]
- Counsel: name, date [TO COMPLETE]
- Next review date, or event that triggers a review (new provider, new component, new program): [TO COMPLETE]
