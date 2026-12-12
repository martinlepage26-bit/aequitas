# Compliance pack / Dossier de conformité

Milestone M6 of `aequitas-implementation-handoff.md` (sections 14 and 19). These files are **drafts and templates**. None of them is legal advice, a completed assessment, or an approval. Each one needs review by Québec counsel and the program's person in charge of the protection of personal information before live personal data enters a deployment.

Le jalon M6 de `aequitas-implementation-handoff.md` (sections 14 et 19). Ces fichiers sont des **ébauches et des gabarits**. Aucun ne constitue un avis juridique, une évaluation complétée ni une approbation. Chacun doit être revu par un avocat ou une avocate du Québec et par la personne responsable de la protection des renseignements personnels du programme avant que des renseignements personnels réels n'entrent dans un déploiement.

| English | Français | Purpose / Objet |
| --- | --- | --- |
| [pia-template.md](pia-template.md) | [pia-template.fr-CA.md](pia-template.fr-CA.md) | Privacy impact assessment template / Gabarit d'évaluation des facteurs relatifs à la vie privée (ÉFVP) |
| [breach-runbook.md](breach-runbook.md) | [breach-runbook.fr-CA.md](breach-runbook.fr-CA.md) | Confidentiality incident runbook / Procédure en cas d'incident de confidentialité |
| [privacy-policy-draft.md](privacy-policy-draft.md) | [privacy-policy-draft.fr-CA.md](privacy-policy-draft.fr-CA.md) | Party-facing privacy policy draft / Ébauche de politique de confidentialité |

## What the code already provides / Ce que le code fournit déjà

- Consent records bound to a statement version, locale and authentication context (salted IP hash, hashed session id, authentication method).
- Hash-chained, append-only event log per case; `npm run verify:events` checks it.
- Reviewed retention: first-anniversary closure review, holds, explicit per-case disposal, whole-case purge, and a restore-suppression ledger. See `docs/retention-deletion-design.md`. This replaces the handoff's seven-year automatic anonymization (`DECISIONS.md`, 2026-11-12).
- Sealed, bilingual, tagged PDF and JSON exports for party access.
- Human issuance of recommendations on the manual path. The optional case agent is a documented exception that is off by default; see `docs/case-agent-prototype.md` and launch gate 3 in `docs/paid-pilot-readiness.md`.

## Human tasks these files support / Tâches humaines que ces fichiers soutiennent

Handoff appendix B: counsel review of consent wording, completing the PIA, a manual screen-reader pass, designating the privacy officer and the breach-runbook owner. Fill every `[TO COMPLETE]` / `[À COMPLÉTER]` field. Do not remove the draft banner until counsel has signed off.
