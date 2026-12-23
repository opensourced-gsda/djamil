<p align="center">
  <img src="docs/icon.png" width="112" alt="Djamil">
</p>

<h1 align="center">Djamil — جميل</h1>

<p align="center">
  Horaires de prière · Rappels d’adhan · Qibla · Coran · Adhan et hadiths · Adhkar et invocations · 99 Noms d’Allah<br>
  Android et iOS · arabe, français, anglais · hors ligne · sans compte, sans publicité, sans suivi
</p>

---

## Fonctionnalités

| Écran | Contenu |
|---|---|
| **Accueil** | Prochaine prière avec compte à rebours et barre de progression, horaires du jour, cloche par prière, accès rapide, hadith du jour, invocation du jour |
| **Qibla** | Boussole animée vers la Kaaba, vibration à l’alignement, degrés et distance |
| **Coran** | 114 sourates (Mushaf uthmani, police Amiri Quran), recherche AR/FR/EN, taille du texte, marque-page |
| **Dîn** | Jeûne (rappels lundi/jeudi, jours blancs, ʿArafa, ʿÂchûrâ’, Chawwal, Ramadan, sahûr), sabha électronique (grains animés, tasbih de Fâtima, dhikr personnalisé), adhan et iqama (paroles, réponses, sunnas, hadiths), adhkar (matin, soir, après la prière, sommeil) avec compteurs, 60+ invocations en 12 catégories avec recherche, favoris et partage, 99 Noms d’Allah |
| **Réglages** | Langue, ville, 15 méthodes de calcul (Algérie par défaut en DZ), Asr hanafite, ajustements à la minute, décalage hégirien, notifications et rappel avant la prière, son, thème |

Premier lancement : un parcours d’accueil explique l’usage de la position et des notifications **avant** les demandes d’autorisation (exigence Apple/Google).

## Démarrer

```bash
npm install
npx expo start            # Expo Go ou development build
npm run check             # TypeScript + expo-doctor
```

La boussole et les notifications se testent sur un vrai téléphone :

```bash
npx eas-cli@latest build --profile preview --platform android   # APK à installer
```

## Déploiement GitHub et mises à jour OTA

Les branches `dev`, `staging` et `prod` lancent automatiquement les vérifications CI. Chaque push sur ces branches publie une mise à jour OTA avec EAS Update pour les applications déjà installées. Le workflow **EAS Update** peut aussi être lancé manuellement depuis GitHub Actions. Les mises à jour OTA ne remplacent pas une publication sur les stores : les changements natifs nécessitent un nouveau build EAS.

Après avoir créé le dépôt GitHub et lié le projet à EAS, créer les branches depuis la branche par défaut, puis promouvoir les changements par PR (`dev` → `staging` → `prod`) :

```bash
git switch -c dev
git push -u origin dev
git switch -c staging
git push -u origin staging
git switch -c prod
git push -u origin prod
```

Protéger la branche `prod`. Dans GitHub, ajouter le secret de dépôt `EXPO_TOKEN` (jeton d’accès Expo).

Le projet est lié à l’ID EAS `61b97f1c-6fe0-473c-abca-02d3892fce0b`. Dans GitHub, ajouter le secret de dépôt `EXPO_TOKEN` (jeton d’accès Expo) ; l’ID non secret est déjà dans `app.json`.

Créer une fois les branches et canaux EAS, puis les lier :

```bash
npx eas-cli@latest branch:create dev
npx eas-cli@latest branch:create staging
npx eas-cli@latest branch:create prod
npx eas-cli@latest channel:create dev
npx eas-cli@latest channel:edit dev --branch dev
npx eas-cli@latest channel:create staging
npx eas-cli@latest channel:edit staging --branch staging
npx eas-cli@latest channel:create prod
npx eas-cli@latest channel:edit prod --branch prod
```

Le workflow manuel **EAS build** permet de créer un build de développement, staging ou production sur les serveurs Expo. Les builds staging sont des APK internes ; les builds production Android sont des App Bundles. Le workflow OTA publie automatiquement sur la branche EAS correspondante. Un appareil ne reçoit ces mises à jour qu’après installation d’un build configuré avec le canal correspondant.

Chaque PR vers `staging` déclenche aussi un build Android APK avec le profil EAS `staging`. Le workflow attend la fin du build ; le lien de téléchargement apparaît dans les logs EAS du job GitHub. Les PR provenant d’un fork sont ignorées pour ne pas exposer le secret Expo.

## Publier sur les stores

Tout est prêt dans le dossier [`store/`](store/) :

- [`checklist.md`](store/checklist.md) — les étapes dans l’ordre (comptes, visuels, builds, envoi)
- [`listing-fr.md`](store/listing-fr.md), [`listing-ar.md`](store/listing-ar.md), [`listing-en.md`](store/listing-en.md) — nom, sous-titre, descriptions et mots-clés, aux limites de caractères des stores
- [`privacy-forms.md`](store/privacy-forms.md) — réponses « Sécurité des données » (Play) et « Confidentialité de l’app » (Apple), déclaration d’alarme exacte, notes pour la vérification

Pages publiques (GitHub Pages, dossier [`docs/`](docs/)) : page d’assistance et politique de confidentialité trilingue, exigées par les deux stores.
Activer : *Settings → Pages → Branch `main` → `/docs`*, puis reporter l’adresse dans `src/lib/config.ts`.

### Conformité intégrée
- **Permissions minimales** : position *pendant l’utilisation* uniquement, notifications, alarme exacte, vibration, redémarrage. Position en arrière-plan, micro, stockage, superposition et identifiant publicitaire sont explicitement bloqués (`android.blockedPermissions`).
- **Aucune donnée ne quitte le téléphone** : calculs locaux, nom de ville trouvé hors ligne (pas de géocodage en ligne), pas d’analytics ni de SDK publicitaire.
- **iOS** : textes d’autorisation traduits (`locales/`), manifeste de confidentialité (`ios.privacyManifests`), déclaration de chiffrement.
- **Notifications** : jamais demandées au lancement, seulement après une action de l’utilisateur ; limite iOS de 64 notifications respectée.
- **Accessibilité** : libellés sur les boutons-icônes, tailles de texte réglables pour le Coran.

## Structure

```
src/app/            écrans (Expo Router)
  (tabs)/           Accueil, Qibla, Coran, Dîn, Réglages
  adhan.tsx         adhan, iqama, sunnas et hadiths
  duas/             catégories d’invocations et recherche
  adhkar/[cat].tsx  adhkar avec compteurs
  names.tsx         99 Noms d’Allah
  onboarding.tsx    accueil et autorisations
src/components/     DhikrCard, motif géométrique, icônes, UI
src/data/           Coran, adhan, adhkar, invocations, 99 Noms
src/lib/            calculs (prière, hégire, Qibla), notifications, position, i18n, réglages
assets/             icônes, polices Amiri, son de notification
docs/               GitHub Pages : assistance + confidentialité
store/              fiches et formulaires des stores
.github/workflows/  CI (typecheck, doctor, bundles) et build EAS manuel
```

## Contenu religieux

- **Coran** : texte uthmani de [quran-json](https://github.com/risan/quran-json) (CC BY 4.0).
- **Adhan, adhkar, invocations, hadiths** : textes arabes du Coran et des recueils de hadiths, chacun avec sa source (Al-Bukhari, Muslim, Abu Dawud, At-Tirmidhi…). Traductions françaises et anglaises rédigées pour Djamil.
- **Horaires** : [adhan-js](https://github.com/batoulapps/adhan-js). Méthode Algérie : Fajr 18°, Isha 17°.

⚠️ **Faire relire l’ensemble des textes religieux par un imam ou une personne qualifiée avant chaque publication.**

### Ajouter un vrai adhan audio
La notification utilise le carillon Djamil (`assets/sounds/chime.wav`) ou le son du téléphone. Pour un enregistrement d’adhan dont vous détenez les droits :
1. Placer le fichier dans `assets/sounds/adhan.wav` (moins de 30 s pour iOS).
2. L’ajouter à `app.json → plugins → expo-notifications → sounds`.
3. Dans `src/lib/notifications.ts`, créer un canal Android avec `sound: 'adhan.wav'` et l’utiliser dans `content.sound`.
4. Refaire un build.

## Licence

Code propriétaire © 2026 Kara Mohamed Kenzi (Lignso / Epsilon digital) — voir [`LICENSE`](LICENSE).
Composants tiers : voir [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
