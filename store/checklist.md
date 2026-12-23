# Checklist de publication

## Avant la première publication
- [ ] Remplacer `CONTACT_EMAIL` dans `docs/index.html` et `docs/privacy.html` par une vraie adresse
- [ ] Créer le dépôt GitHub, activer **GitHub Pages** (Settings → Pages → branche `main`, dossier `/docs`)
- [ ] Mettre la vraie adresse des pages dans `src/lib/config.ts` (`SITE_URL`)
- [ ] Fixer définitivement l’identifiant `com.lignso.djamil` dans `app.json` (non modifiable après publication)
- [ ] Faire relire **tous les textes religieux** par un imam ou une personne qualifiée (`src/data/adhan.ts`, `adhkar.ts`, `duas.ts`, `names.ts`)
- [ ] Comparer les horaires avec le calendrier officiel (Ministère des Affaires religieuses pour l’Algérie) et régler les ajustements par défaut si besoin
- [ ] Tester sur un vrai Android et un vrai iPhone : position, Qibla, notifications, thème sombre, arabe

## Comptes
- [ ] Expo (gratuit) — https://expo.dev
- [ ] Google Play Console (25 $ une fois)
- [ ] Apple Developer Program (99 $/an)

## Visuels à préparer
- Icône : `assets/icon.png` (1024×1024, déjà fournie)
- Google Play : image de présentation 1024×500, au moins 2 captures téléphone (1080×1920 conseillé)
- App Store : captures iPhone 6,9" (1320×2868) et 6,5" (1284×2778) ; iPad 13" si `supportsTablet` reste à `true`
- Faire les captures dans les 3 langues pour les 3 fiches

## Builds
```bash
npx eas-cli@latest build --profile preview --platform android    # APK de test
npx eas-cli@latest build --profile production --platform android # .aab → Google Play
npx eas-cli@latest build --profile production --platform ios     # .ipa → App Store
npx eas-cli@latest submit --platform android
npx eas-cli@latest submit --platform ios
```

## À chaque nouvelle version
- [ ] Augmenter `version` dans `app.json` (ex. 1.0.1)
- [ ] Augmenter `ios.buildNumber` et `android.versionCode`
- [ ] Ne jamais réordonner la liste `CITIES` (`src/lib/prayer.ts`) : seulement ajouter à la fin
