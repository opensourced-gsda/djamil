# Third-party notices

Djamil uses the following third-party works. Each keeps its own licence.

| Component | Use in the app | Licence |
|---|---|---|
| [quran-json](https://github.com/risan/quran-json) — Risan Bagja Pradana | Qur'an text (Uthmani script) and surah names, in `src/data/quran-text.json` and `src/data/surahs.json` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [Amiri](https://github.com/aliftype/amiri) and Amiri Quran — Khaled Hosny | Arabic and Qur'anic typefaces, in `assets/fonts/` | [SIL Open Font License 1.1](https://openfontlicense.org) |
| [adhan-js](https://github.com/batoulapps/adhan-js) — Batoul Apps | Astronomical prayer-time and Qibla calculation | MIT |
| [Expo](https://expo.dev) / [React Native](https://reactnative.dev) | App framework | MIT |

Changes made to third-party data: in `quran-text.json`, the open-tanween marks of the
source encoding (U+0656, U+0657, U+065E) were mapped to their standard Unicode code
points (U+08F2, U+08F0, U+08F1) so they display correctly with the Amiri Quran font.
The text itself is otherwise unchanged.

Adhkar, duas and hadith texts are classical Islamic texts (Qur'an and hadith collections,
cited with their source in the app). French and English renderings were written for Djamil.

The notification sound `assets/sounds/chime.wav` was synthesised for Djamil.
