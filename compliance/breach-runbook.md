# Confidentiality incident runbook

> **Draft.** Not legal advice. Counsel and the person in charge of the protection of personal information must review it and name an owner before live data (handoff appendix B item 4). Statutory references assume the Québec private-sector Act applies; confirm the regime for the program.

French version: [breach-runbook.fr-CA.md](breach-runbook.fr-CA.md).

## Roles

| Role | Person | Backup | Contact |
| --- | --- | --- | --- |
| Runbook owner | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Person in charge of the protection of personal information | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Host operator (CT920 or other) | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| Counsel | [TO COMPLETE] | | [TO COMPLETE] |

## What counts as an incident

A confidentiality incident is any access, use or communication of personal information not authorized by law, any loss of personal information, or any other breach of its protection. In Aequitas this includes:

- A party or staff member seeing evidence, positions or outcomes they should not see.
- A leaked or misdirected export bundle, invitation link or recovery link.
- Unauthorized access to the host, database, object storage, backups or email provider account.
- Case material sent to a model provider without the configured notice and party choice.
- A lost or stolen device holding exported bundles.

## Steps

### 1. Contain (first hour)

- Record who reported it, when, and what was seen. Start the incident record (section "Register entry" below).
- Stop the exposure. Options, from least to most disruptive:
  - Revoke a user's sessions: increment `User.sessionVersion` for that account.
  - Revoke pending invitations or recovery links for an account.
  - Disable optional components by unsetting `AEQUITAS_CASE_AGENT_ENABLED`, `AEQUITAS_PIPELINE_ENABLED` or `ANTHROPIC_API_KEY` and redeploying.
  - Rotate `SESSION_SECRET` (ends every session and every unclaimed invitation), `AEQUITAS_EMAIL_OUTBOX_ENCRYPTION_KEY` (makes queued emails unreadable), storage keys, or provider API keys.
  - Stop the app with `docker compose -p aeq-prod stop app` and keep the database running for investigation.
- Do not delete events, evidence or logs. The event log is evidence of what happened.

### 2. Assess (within 24 hours)

- Run `npm run verify:events` to check that no case history was altered.
- Use the event log to list who accessed or changed what, and when.
- Identify the people concerned and the information involved.
- Assess the **risk of serious injury**, considering the sensitivity of the information, the anticipated consequences of its use, and the likelihood that it will be used for injurious purposes (s. 3.7). Record the reasoning.

### 3. Notify (promptly, if risk of serious injury)

If there is a risk of serious injury, the person in charge must notify, promptly:

- The Commission d'accès à l'information, using its current incident notice form.
- Each person whose information is concerned, in their language (French by default). The notice describes the information involved, the circumstances, what was done to reduce the risk, what the person can do, and how to reach the organization.
- Any person or body that could reduce the risk, sharing only what is needed for that purpose.

Draft notices in both French and English. Use counsel-approved wording: [TO COMPLETE — attach templates].

### 4. Remedy

- Fix the cause and add a regression test where code was involved.
- If case data was exposed to a third party, request deletion and record the response.
- Reissue credentials as needed. Users re-enrol passkeys through account recovery.

### 5. Record

Every incident is recorded, including incidents with no risk of serious injury (s. 3.8). Keep the register outside the case database, so disposal of a case does not remove its incident entry.

## Register entry

| Field | Value |
| --- | --- |
| Description of the information concerned | |
| Number of people concerned, or an estimate | |
| Circumstances | |
| Date or period of the incident (or estimate) | |
| Date the organization became aware | |
| Measures taken to reduce the risk | |
| Serious-injury assessment and reasoning | |
| Notices sent to the Commission and to the people concerned, with dates, or reason none were sent | |
| Register location: [TO COMPLETE] | Retention: [TO COMPLETE — counsel confirms the regulatory minimum] |

## Test the runbook

Run a tabletop exercise before live data and after any major change to hosting or providers. Record the date and findings: [TO COMPLETE]
