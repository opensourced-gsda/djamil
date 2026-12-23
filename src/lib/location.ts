import { getLocales } from 'expo-localization';
import * as Location from 'expo-location';
import { Lang, translate } from './i18n';
import { CITIES, methodForCountry } from './prayer';
import { SavedLocation, Settings } from './settings';

export type LocateResult =
  | { ok: true; location: SavedLocation }
  | { ok: false; reason: 'denied' | 'error' };

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const r = (d: number) => (d * Math.PI) / 180;
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lon2 - lon1) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

/** Nearest city of the bundled list — fully offline, nothing leaves the phone. */
export function nearestCity(lat: number, lon: number) {
  let best = 0;
  let bestKm = Infinity;
  CITIES.forEach((c, i) => {
    const km = distanceKm(lat, lon, c.lat, c.lon);
    if (km < bestKm) {
      best = i;
      bestKm = km;
    }
  });
  return { index: best, km: bestKm };
}

/** Human label for a saved location, in the current language. */
export function locationLabel(lang: Lang, loc: SavedLocation): string {
  if (loc.source === 'manual' && loc.cityIndex != null && CITIES[loc.cityIndex]) return CITIES[loc.cityIndex].name[lang];
  if (loc.cityIndex != null && CITIES[loc.cityIndex] && (loc.cityKm ?? 999) < 40) return CITIES[loc.cityIndex].name[lang];
  if (loc.cityIndex != null && CITIES[loc.cityIndex] && (loc.cityKm ?? 999) < 250) {
    return `${translate(lang, 'near')} ${CITIES[loc.cityIndex].name[lang]}`;
  }
  return loc.label || translate(lang, 'my_position');
}

export async function locateDevice(): Promise<LocateResult> {
  try {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (!perm.granted) return { ok: false, reason: 'denied' };

    const pos =
      (await Location.getLastKnownPositionAsync({ maxAge: 30 * 60 * 1000, requiredAccuracy: 5000 })) ??
      (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));

    const { latitude, longitude } = pos.coords;
    const near = nearestCity(latitude, longitude);
    // Country for the default calculation method: nearest bundled city if close, else the phone's region setting.
    const countryCode = near.km < 300 ? CITIES[near.index].cc : getLocales()[0]?.regionCode ?? undefined;
    return {
      ok: true,
      location: {
        latitude,
        longitude,
        label: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
        countryCode,
        cityIndex: near.index,
        cityKm: near.km,
        source: 'gps',
      },
    };
  } catch {
    return { ok: false, reason: 'error' };
  }
}

/** Settings patch for a new location (auto-selects the local calculation method). */
export function patchForLocation(settings: Settings, location: SavedLocation): Partial<Settings> {
  const patch: Partial<Settings> = { location };
  if (!settings.methodChosenByUser && location.countryCode) {
    patch.method = methodForCountry(location.countryCode);
  }
  return patch;
}
