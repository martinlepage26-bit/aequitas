# Évaluation des facteurs relatifs à la vie privée (ÉFVP) — déploiement d'Aequitas

> **Gabarit à l'état d'ébauche.** Ce document n'est ni un avis juridique ni une évaluation complétée. Remplissez chaque champ `[À COMPLÉTER]` pour un programme et un déploiement précis, puis faites-le revoir par un avocat ou une avocate du Québec et par la personne responsable de la protection des renseignements personnels. Aucun renseignement personnel réel ne doit entrer dans le déploiement avant la fin de cette évaluation (document de transfert, §14 et annexe B, point 2).

Version anglaise : [pia-template.md](pia-template.md).

## 1. Identification

| Champ | Valeur |
| --- | --- |
| Programme et organisation responsable | [À COMPLÉTER] |
| Régime applicable (Loi sur la protection des renseignements personnels dans le secteur privé, loi du secteur public, LPRPDE, autre) | [À COMPLÉTER — décision de l'avocat ou de l'avocate; voir `docs/paid-pilot-readiness.md`, condition 2] |
| Personne responsable de la protection des renseignements personnels (titre, coordonnées) | [À COMPLÉTER] |
| Version évaluée | [À COMPLÉTER — SHA exact indiqué par `/api/health`] |
| Lieu d'hébergement (application, base de données, stockage de la preuve, sauvegardes) | [À COMPLÉTER] |
| Auteur ou autrice de l'évaluation et date | [À COMPLÉTER] |
| Avocat ou avocate ayant revu l'évaluation et date | [À COMPLÉTER] |

## 2. Description du projet

Aequitas est un espace de travail pour les différends entre deux parties, géré par une personne gestionnaire de dossier. Les parties ouvrent un dossier, déposent de la preuve, des éléments de chronologie et leur position, reçoivent un résultat proposé, puis donnent, refusent ou retirent leur consentement. Les gestionnaires de dossier organisent les allégations et la preuve, et rédigent ou révisent une recommandation. Une personne approbatrice désignée peut l'approuver. Les dossiers fermés sont exportés, puis revus en vue de leur destruction.

Composantes facultatives, toutes inactives à moins d'être configurées :

- Rédaction de recommandations assistée par IA (API Anthropic, `ANTHROPIC_API_KEY`).
- Propositions du pipeline d'analyse (`AEQUITAS_PIPELINE_ENABLED`; Gemini, Vertex AI ou Workers AI).
- Agent de dossier pour les dossiers courants de commerce de détail (`AEQUITAS_CASE_AGENT_ENABLED` et paramètres de programme requis).
- Recherche de contexte juridique (`LEGIPRO_API_URL`).

Composantes actives dans ce déploiement : [À COMPLÉTER]

## 3. Inventaire des renseignements personnels

Vérifiez chaque ligne par rapport au schéma déployé (`prisma/schema.prisma`) et retirez les lignes des composantes inactives.

| Catégorie | Exemples dans Aequitas | Source | Fin | Qui peut y accéder |
| --- | --- | --- | --- | --- |
| Identité du compte | Courriel, nom affiché, langue, rôle | Utilisateur ou invitation de l'administration | Connexion, avis | La personne; le personnel au besoin |
| Authentification | Clés publiques des clés d'accès, jetons d'invitation et de récupération hachés, courriels chiffrés en attente d'envoi | Appareil de la personne; système | Connexion forte, récupération de compte | Système seulement |
| Détails du dossier | Catégorie, description, montant en jeu | Partie plaignante | Définir le différend | Parties, gestionnaire assigné |
| Preuve | Fichiers déposés, empreintes, texte extrait | L'une ou l'autre partie | Appuyer les positions | Selon les règles de visibilité : partie qui dépose, gestionnaire assigné, autre partie une fois la preuve partagée |
| Récit | Positions, éléments de chronologie | L'une ou l'autre partie | Exposer chaque version | Parties, gestionnaire assigné |
| Analyses | Allégations, sources, synthèse, recommandation, résultats par partie | Gestionnaire; modèle facultatif | Proposer un résultat | Gestionnaire; parties après l'émission |
| Consentement | État, version de l'énoncé, horodatage, adresse IP hachée avec sel, session hachée, méthode d'authentification | Geste de la partie | Prouver le consentement | Parties, gestionnaire, vérification |
| Journal | Événements chaînés par hachage, avec acteur et date | Système | Reddition de comptes | Selon le filtrage par rôle |
| Exportations | Paquets PDF et JSON scellés | Système | Accès des parties, trace de fermeture | Parties, gestionnaire |
| Preuves de destruction | Identifiants opaques du dossier et des acteurs, dates, décisions, nombres | Système | Prouver la destruction | Administration |

Renseignements sensibles susceptibles de figurer dans la preuve (santé, finances, emploi, logement, personnes mineures) : [À COMPLÉTER — selon la catégorie du programme]

## 4. Nécessité et proportionnalité

- Chaque catégorie est-elle nécessaire à la fin déclarée? [À COMPLÉTER]
- Le programme pourrait-il fonctionner avec moins de renseignements (par exemple, sans le montant en jeu, ou avec une preuve caviardée)? [À COMPLÉTER]
- Les parties sont-elles informées, au moment de la collecte, des fins, des moyens de collecte, de leurs droits et des personnes qui y auront accès (art. 8 de la loi du secteur privé, s'il y a lieu)? Vérifiez les écrans d'ouverture de dossier et de consentement dans les deux langues. [À COMPLÉTER]

## 5. Flux de données et tiers

Énumérez chaque endroit où l'information du dossier est transmise. Indiquez le lieu, l'entente et la durée de conservation pour chacun.

| Destinataire | Données transmises | Lieu | Entente | Conservation chez le destinataire |
| --- | --- | --- | --- | --- |
| Hébergeur (base de données, application) | Toutes | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Stockage objet (preuve, exportations) | Fichiers | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Sauvegardes et copies hors serveur | Toutes | [À COMPLÉTER] | [À COMPLÉTER] | 14 quotidiennes et 8 hebdomadaires par défaut (`deploy/ct920/backup.sh`); aucune purge des copies hors serveur |
| Fournisseur de courriel (Resend) | Courriel du destinataire, texte de l'avis, liens d'invitation et de récupération | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Fournisseur de modèle (s'il est actif) | Contenu du dossier dans les requêtes | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| Analyse antivirus (ClamAV) | Fichiers de preuve | Même serveur | s. o. | Non conservés |
| Recherche juridique (si active) | Requêtes de recherche | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |

Communication à l'extérieur du Québec (art. 17 de la loi du secteur privé, s'il y a lieu) : pour chaque destinataire hors Québec, consignez l'évaluation de la sensibilité, de la finalité, des mesures de protection et du régime juridique applicable, ainsi que l'entente écrite. Les conditions publiques examinées jusqu'ici pour Gemini et Workers AI n'établissent pas un traitement exclusivement au Québec ou au Canada (`docs/case-agent-prototype.md`). [À COMPLÉTER]

## 6. Traitement automatisé

- Une composante prend-elle une décision fondée exclusivement sur un traitement automatisé (art. 12.1)? Dans le parcours manuel, une personne gestionnaire nommée émet chaque recommandation. L'agent de dossier, s'il est actif, peut émettre un résultat proposé et, avec `AEQUITAS_CASE_AGENT_CONSENT_ONLY_RESOLUTION=true`, fermer le dossier sur le consentement des deux parties sans approbation indépendante. L'avocat ou l'avocate doit déterminer s'il s'agit d'une décision exclusivement automatisée. [À COMPLÉTER]
- Si oui : avis à la personne, renseignements utilisés, raisons et principaux facteurs, droit de rectification et accès à un membre du personnel qui peut réviser la décision. L'application offre un transfert « demander une personne » avant la fermeture; sa suffisance n'a pas été évaluée. [À COMPLÉTER]

## 7. Mesures de sécurité

Déjà présentes dans le code (à vérifier sur le serveur cible) :

- Connexion par clé d'accès seulement; sessions invalidées lors d'une récupération; rôles du personnel non accessibles par auto-inscription.
- Contrôles d'accès par dossier dans `src/domain/caseAccess.ts`; aucune lecture globale du contenu des dossiers par l'administration.
- Événements en ajout seulement, chaînés par hachage; des déclencheurs de base de données refusent les modifications et suppressions, sauf la procédure de purge provisionnée.
- Analyse antivirus avant l'affichage de la preuve; conteneur d'extraction distinct, sans réseau.
- Rôles de base de données distincts pour l'exécution, les migrations et la purge (`deploy/retention/`).
- File d'envoi chiffrée, avec une clé dédiée, pour les courriels d'invitation et de récupération.
- Adresses IP hachées avec sel, jamais en clair, dans les traces de consentement.

À confirmer pour ce déploiement : chiffrement des disques et des sauvegardes, TLS, liste d'accès au serveur, conservation des journaux, gestion des secrets, surveillance. [À COMPLÉTER]

## 8. Conservation et destruction

Par défaut, une revue a lieu au premier anniversaire de la fermeture, sans suppression automatique (`docs/retention-deletion-design.md`). Le programme doit fixer son propre calendrier. Si l'art. 11 s'applique, un renseignement utilisé pour prendre une décision au sujet d'une personne est conservé au moins un an après la décision.

- Calendrier de conservation du programme : [À COMPLÉTER]
- Qui autorise la destruction : [À COMPLÉTER]
- Traitement des copies dans les sauvegardes et chez les fournisseurs de courriel et de modèle : [À COMPLÉTER]

## 9. Droits des personnes

- Accès et portabilité : les parties peuvent télécharger les exportations scellées. Confirmez que cela répond aux demandes d'accès dans un format technologique structuré et couramment utilisé. [À COMPLÉTER]
- Rectification : [À COMPLÉTER]
- Demandes de suppression : `POST /api/cases/{caseId}/deletion` enregistre une demande; le personnel l'examine. [À COMPLÉTER — délai et processus de réponse]
- Traitement des plaintes : [À COMPLÉTER]

## 10. Risques et mesures d'atténuation

| Risque | Probabilité | Gravité | Atténuation | Responsable | Risque résiduel |
| --- | --- | --- | --- | --- | --- |
| Preuve montrée à la mauvaise partie | [À COMPLÉTER] | [À COMPLÉTER] | Règles de visibilité et tests | [À COMPLÉTER] | [À COMPLÉTER] |
| Contenu du dossier conservé par un fournisseur de modèle | [À COMPLÉTER] | [À COMPLÉTER] | Modèles inactifs ou conditions contractuelles | [À COMPLÉTER] | [À COMPLÉTER] |
| Prise de contrôle d'un compte par la récupération par courriel | [À COMPLÉTER] | [À COMPLÉTER] | Jetons à usage unique et à durée limitée; toutes les clés d'accès remplacées | [À COMPLÉTER] | [À COMPLÉTER] |
| Une sauvegarde restaurée fait réapparaître un dossier détruit | [À COMPLÉTER] | [À COMPLÉTER] | Le registre indépendant bloque le démarrage | [À COMPLÉTER] | [À COMPLÉTER] |
| [À COMPLÉTER] | | | | | |

## 11. Conclusion et approbation

- Recommandation (aller de l'avant, aller de l'avant sous conditions, ne pas aller de l'avant) : [À COMPLÉTER]
- Conditions : [À COMPLÉTER]
- Personne responsable de la protection des renseignements personnels : nom, date, signature [À COMPLÉTER]
- Avocat ou avocate : nom, date [À COMPLÉTER]
- Date de la prochaine revue, ou événement qui déclenche une revue (nouveau fournisseur, nouvelle composante, nouveau programme) : [À COMPLÉTER]
