import { ACTIVITIES, ActivityItem, AGENCY_CONTACT, TRANSLATIONS, TranslationDictionary } from '../data/tours';
import { supabase } from './supabase';

// Every editable text of one language as "key" -> value.
export function flatTexts(t: TranslationDictionary): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(t)) {
    if (typeof value === 'string' && key !== 'langLabel') out[key] = value;
  }
  t.expItems.forEach((item, i) => {
    out[`exp.${i}.title`] = item.title;
    out[`exp.${i}.body`] = item.body;
  });
  return out;
}

function applyText(t: TranslationDictionary, key: string, value: string) {
  const [group, i, field] = key.split('.');
  if (group === 'exp') {
    const item = t.expItems[Number(i)];
    if (item) item[field as 'title' | 'body'] = value;
  } else {
    (t as unknown as Record<string, string>)[key] = value;
  }
}

// Replaces the built-in content with what is saved in Supabase.
// If Supabase is unreachable, the site keeps the built-in content.
export async function loadContent() {
  if (!supabase) return;
  const signal = AbortSignal.timeout(4000);
  const [acts, settings] = await Promise.all([
    supabase.from('activities').select('*').order('price_eur', { ascending: false }).abortSignal(signal),
    supabase.from('settings').select('*').abortSignal(signal).maybeSingle(),
  ]);

  const rows = acts.data?.filter((r) => r.active) ?? [];
  if (rows.length) {
    const visible: ActivityItem[] = rows.map((r, i) => {
      const base = ACTIVITIES.find((a) => a.id === r.id);
      for (const [lang, t] of Object.entries(TRANSLATIONS)) {
        t.descriptions[r.id] = r.description[lang] ?? t.descriptions[r.id] ?? '';
        t.includedShort[r.id] = r.included[lang] ?? t.includedShort[r.id] ?? '';
      }
      return {
        id: r.id,
        title: r.title,
        priceEur: Number(r.price_eur),
        image: r.image_url || base?.image || '',
        category: r.category,
        capacityKey: r.capacity,
        terrainKey: r.terrain,
        indexLabel: String(i + 1).padStart(2, '0'),
      };
    });
    ACTIVITIES.splice(0, ACTIVITIES.length, ...visible);

    const prices = visible.map((a) => a.priceEur);
    for (const t of Object.values(TRANSLATIONS)) {
      t.statToursCount = String(visible.length).padStart(2, '0');
      t.statPriceRange = `${Math.min(...prices)}€ – ${Math.max(...prices)}€`;
    }
  }

  if (!settings.data) return;
  AGENCY_CONTACT.whatsappNumber = settings.data.whatsapp;
  if (settings.data.hero_url) AGENCY_CONTACT.heroUrl = settings.data.hero_url;
  for (const [lang, saved] of Object.entries(settings.data.texts as Record<string, Record<string, string>>)) {
    const t = TRANSLATIONS[lang as keyof typeof TRANSLATIONS];
    if (t) Object.entries(saved).forEach(([key, value]) => applyText(t, key, value));
  }
}
