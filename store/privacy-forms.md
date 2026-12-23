# Formulaires de confidentialité — réponses prêtes

Ces réponses correspondent au code tel qu’il est livré : aucune donnée ne quitte le téléphone
(pas de serveur, pas d’analytics, pas de publicité, nom de ville trouvé hors ligne).
Si vous ajoutez un jour un SDK (Firebase, AdMob, Sentry…), ces réponses changent.

## Google Play — « Sécurité des données » (Data safety)

| Question | Réponse |
|---|---|
| Votre app collecte-t-elle ou partage-t-elle des données utilisateur des types requis ? | **Non** |
| Toutes les données collectées sont-elles chiffrées en transit ? | Sans objet (aucune collecte) |
| Proposez-vous un moyen de demander la suppression des données ? | Sans objet — les données restent sur l’appareil et sont supprimées à la désinstallation |

Remarque : la position est **traitée uniquement sur l’appareil** et n’est jamais transmise ; selon les règles de Google, cela ne compte pas comme une « collecte ».

### Autres déclarations Play Console
- **Publicités** : l’app ne contient pas de publicité.
- **Accès à l’app** : toutes les fonctionnalités sont accessibles sans identifiants.
- **Public cible** : 13 ans et plus (ou « tous publics » ; l’app ne vise pas spécifiquement les enfants — éviter « conçue pour les enfants », qui impose le programme Familles).
- **Classification du contenu (IARC)** : catégorie Référence/Style de vie ; violence, sexe, langage, drogues : non ; interactions entre utilisateurs : non ; partage de position avec d’autres utilisateurs : non ; achats : non. Résultat attendu : PEGI 3 / Tout public.
- **Application gouvernementale / financière / santé** : non.
- **Politique de confidentialité (URL)** : `https://<votre-compte>.github.io/djamil/privacy.html`

### Permission « Alarmes exactes » (SCHEDULE_EXACT_ALARM)
Play Console → Contenu de l’app → **Autorisations d’alarme exacte** :
> « Djamil est une application d’horaires de prière. Sa fonction principale est d’avertir l’utilisateur à l’heure exacte de chacune des cinq prières quotidiennes (adhan). Un retard de plusieurs minutes fausserait l’heure de la prière. »

Choisir la catégorie **« Réveil / alarme et minuterie »** ou **« Calendrier »** selon ce que propose la console. Si Google refuse, retirer `android.permission.SCHEDULE_EXACT_ALARM` de `app.json` : les rappels resteront fonctionnels mais Android pourra les retarder de quelques minutes.

## Apple — « Confidentialité de l’app » (App Privacy)

| Question | Réponse |
|---|---|
| Collectez-vous des données à partir de cette app ? | **Non, nous ne collectons pas de données à partir de cette app** |
| Suivi (tracking / ATT) | Non |

- **Manifeste de confidentialité** (`PrivacyInfo.xcprivacy`) : généré automatiquement depuis `app.json → ios.privacyManifests` (aucune donnée collectée, pas de suivi, raisons d’API déclarées).
- **Chiffrement à l’export** : `ITSAppUsesNonExemptEncryption = false` (déjà dans `app.json`) — pas de document à fournir.
- **Classification d’âge** : 4+ (aucun contenu sensible).
- **Catégorie** : principale « Style de vie » (ou « Livres »), secondaire « Référence ».
- **URL de confidentialité** : `https://<votre-compte>.github.io/djamil/privacy.html`
- **URL d’assistance** : `https://<votre-compte>.github.io/djamil/`

## Notes pour l’équipe de vérification (App Review / Play)

> Djamil is an Islamic prayer companion. No account or login is required.
> On first launch, the app explains why it needs the location (prayer times and Qibla, computed on the device) and offers to pick a city manually instead. Notification permission is requested only after the user taps “Enable reminders”.
> All content (Qur’an, adhkar, duas, hadiths) is bundled; the app works fully offline and makes no network requests.
> To test notifications quickly: Settings → Notifications → choose “Reminder before prayer: 5 min”.
