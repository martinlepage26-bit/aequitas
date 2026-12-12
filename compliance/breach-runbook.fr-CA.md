# Procédure en cas d'incident de confidentialité

> **Ébauche.** Ce document n'est pas un avis juridique. L'avocat ou l'avocate et la personne responsable de la protection des renseignements personnels doivent le revoir et en désigner la personne responsable avant toute donnée réelle (document de transfert, annexe B, point 4). Les renvois législatifs supposent que la loi québécoise du secteur privé s'applique; confirmez le régime applicable au programme.

Version anglaise : [breach-runbook.md](breach-runbook.md).

## Rôles

| Rôle | Personne | Remplaçant ou remplaçante | Coordonnées |
| --- | --- | --- | --- |
| Responsable de la procédure | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Personne responsable de la protection des renseignements personnels | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Exploitation du serveur (CT920 ou autre) | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Avocat ou avocate | [À COMPLÉTER] | | [À COMPLÉTER] |

## Ce qui constitue un incident

Un incident de confidentialité est l'accès, l'utilisation ou la communication non autorisés par la loi d'un renseignement personnel, sa perte, ou toute autre atteinte à sa protection. Dans Aequitas, cela comprend :

- Une partie ou un membre du personnel qui voit de la preuve, des positions ou des résultats qu'il ne devrait pas voir.
- Un paquet d'exportation, un lien d'invitation ou un lien de récupération divulgué ou mal acheminé.
- Un accès non autorisé au serveur, à la base de données, au stockage objet, aux sauvegardes ou au compte du fournisseur de courriel.
- Du contenu de dossier transmis à un fournisseur de modèle sans l'avis configuré et le choix de la partie.
- La perte ou le vol d'un appareil contenant des exportations.

## Étapes

### 1. Contenir (première heure)

- Notez qui a signalé l'incident, quand, et ce qui a été vu. Ouvrez la fiche d'incident (section « Inscription au registre » ci-dessous).
- Faites cesser l'exposition. Options, de la moins à la plus perturbatrice :
  - Révoquer les sessions d'une personne : incrémenter `User.sessionVersion` pour ce compte.
  - Révoquer les invitations ou liens de récupération en attente pour un compte.
  - Désactiver les composantes facultatives en retirant `AEQUITAS_CASE_AGENT_ENABLED`, `AEQUITAS_PIPELINE_ENABLED` ou `ANTHROPIC_API_KEY`, puis redéployer.
  - Remplacer `SESSION_SECRET` (met fin à toutes les sessions et invitations non réclamées), `AEQUITAS_EMAIL_OUTBOX_ENCRYPTION_KEY` (rend illisibles les courriels en attente), les clés de stockage ou les clés d'API des fournisseurs.
  - Arrêter l'application avec `docker compose -p aeq-prod stop app` en laissant la base de données active pour l'enquête.
- Ne supprimez ni événements, ni preuve, ni journaux. Le journal des événements constitue la preuve de ce qui s'est passé.

### 2. Évaluer (dans les 24 heures)

- Exécutez `npm run verify:events` pour vérifier qu'aucun historique de dossier n'a été modifié.
- Servez-vous du journal des événements pour établir qui a consulté ou modifié quoi, et quand.
- Déterminez les personnes concernées et les renseignements en cause.
- Évaluez le **risque qu'un préjudice sérieux soit causé**, en tenant compte de la sensibilité des renseignements, des conséquences appréhendées de leur utilisation et de la probabilité qu'ils soient utilisés à des fins préjudiciables (art. 3.7). Consignez le raisonnement.

### 3. Aviser (avec diligence, en cas de risque de préjudice sérieux)

S'il existe un risque de préjudice sérieux, la personne responsable doit aviser avec diligence :

- La Commission d'accès à l'information, au moyen de son formulaire d'avis d'incident en vigueur.
- Chaque personne dont les renseignements sont concernés, dans sa langue (le français par défaut). L'avis décrit les renseignements en cause, les circonstances, les mesures prises pour diminuer le risque, ce que la personne peut faire et comment joindre l'organisation.
- Toute personne ou tout organisme susceptible de diminuer le risque, en ne communiquant que ce qui est nécessaire à cette fin.

Rédigez les avis en français et en anglais, selon un libellé approuvé par l'avocat ou l'avocate : [À COMPLÉTER — joindre les modèles].

### 4. Corriger

- Corrigez la cause et ajoutez un test de non-régression si du code est en cause.
- Si des données de dossier ont été exposées à un tiers, demandez leur suppression et consignez la réponse.
- Réémettez les accès au besoin. Les personnes réinscrivent leurs clés d'accès par la récupération de compte.

### 5. Consigner

Chaque incident est inscrit au registre, y compris ceux qui ne présentent pas de risque de préjudice sérieux (art. 3.8). Tenez le registre à l'extérieur de la base de données des dossiers, afin que la destruction d'un dossier n'efface pas l'inscription de l'incident.

## Inscription au registre

| Champ | Valeur |
| --- | --- |
| Description des renseignements visés | |
| Nombre de personnes concernées, ou estimation | |
| Circonstances | |
| Date ou période de l'incident (ou estimation) | |
| Date à laquelle l'organisation en a pris connaissance | |
| Mesures prises pour diminuer le risque | |
| Évaluation du préjudice sérieux et raisonnement | |
| Avis transmis à la Commission et aux personnes concernées, avec les dates, ou motif de l'absence d'avis | |
| Emplacement du registre : [À COMPLÉTER] | Conservation : [À COMPLÉTER — l'avocat ou l'avocate confirme le minimum réglementaire] |

## Mettre la procédure à l'essai

Tenez un exercice de simulation avant toute donnée réelle et après tout changement important d'hébergement ou de fournisseur. Consignez la date et les constats : [À COMPLÉTER]
