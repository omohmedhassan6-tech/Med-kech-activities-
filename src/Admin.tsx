import { FormEvent, useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/tours';
import { flatTexts } from './lib/loadContent';
import { supabase } from './lib/supabase';

interface Row {
  id: string;
  title: string;
  price_eur: number | string;
  image_url: string | null;
  active: boolean;
  category: string;
  capacity: string;
  terrain: string;
  description: Record<string, string>;
  included: Record<string, string>;
}

const LANGS = ['ar', 'fr', 'en', 'es', 'de'] as const;
type Texts = Record<string, Record<string, string>>;

const input = 'w-full px-3 py-2.5 bg-white border border-stone-300 rounded-lg';
const button = 'w-full px-4 py-3 bg-[#141413] text-white font-semibold rounded-lg disabled:opacity-50';

export default function Admin() {
  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rows, setRows] = useState<Row[]>([]);
  const [whatsapp, setWhatsapp] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [lang, setLang] = useState<(typeof LANGS)[number]>('ar');
  const [texts, setTexts] = useState<Texts>({});
  const [heroUrl, setHeroUrl] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setLogged(!!s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !logged) return;
    supabase.from('activities').select('*').order('price_eur', { ascending: false })
      .then(({ data, error }) => (error ? setMsg(error.message) : setRows(data)));
    supabase.from('settings').select('*').single()
      .then(({ data }) => {
        if (!data) return;
        setWhatsapp(data.whatsapp);
        setTexts(data.texts);
        setHeroUrl(data.hero_url);
      });
  }, [logged]);

  if (!supabase) return <p className="p-6">Supabase غير مربوط (Environment Variables).</p>;
  const db = supabase;

  const login = async (e: FormEvent) => {
    e.preventDefault();
    const { error } = await db.auth.signInWithPassword({ email, password });
    setMsg(error ? 'الإيميل أو المودباس غير صحيح' : '');
  };

  const edit = (id: string, patch: Partial<Row>) =>
    setRows((all) => all.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const upload = async (name: string, done: (url: string) => void, file?: File) => {
    if (!file) return;
    setBusy(true);
    const path = `${name}-${Date.now()}.${file.name.split('.').pop()}`;
    const { error } = await db.storage.from('images').upload(path, file);
    setBusy(false);
    if (error) return setMsg(error.message);
    done(db.storage.from('images').getPublicUrl(path).data.publicUrl);
    setMsg('التصويرة طلعات، ضغط "حفظ"');
  };

  const add = () =>
    setRows((all) => [...all, {
      id: `item-${Date.now()}`, title: '', price_eur: '', image_url: null, active: true,
      category: 'other', capacity: 'cap_1_rider', terrain: 'terrain_agafay', description: {}, included: {},
    }]);

  const remove = (id: string) => {
    if (!window.confirm('متأكد بغيتي تمسح هاد الخدمة؟')) return;
    setRows((all) => all.filter((r) => r.id !== id));
    setRemoved((all) => [...all, id]);
  };

  const save = async () => {
    if (!rows.some((r) => r.active)) return setMsg('خاص نشاط واحد على الأقل يبقى ظاهر');
    if (rows.some((r) => !r.title.trim() || r.price_eur === '')) return setMsg('عمر السمية والثمن');
    setBusy(true);
    const results = await Promise.all([
      db.from('activities').upsert(rows).select(),
      db.from('settings').update({ whatsapp: whatsapp.replace(/\D/g, ''), texts, hero_url: heroUrl }).eq('id', 1).select(),
    ]);
    const gone = removed.length ? await db.from('activities').delete().in('id', removed) : null;
    if (gone?.error) results.push(gone as (typeof results)[number]);
    setBusy(false);
    const failed = results.find((r) => r.error || !r.data?.length);
    setMsg(failed ? failed.error?.message ?? 'ما عندكش الصلاحية' : 'تسجل ✅');
  };

  return (
    <main dir="rtl" className="max-w-md mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      {!logged ? (
        <form onSubmit={login} className="space-y-3">
          <input className={input} type="email" dir="ltr" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={input} type="password" dir="ltr" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className={button}>دخول</button>
          <p role="status">{msg}</p>
        </form>
      ) : (
        <>
          <label className="block">لغة النصوص
            <select className={input} value={lang} onChange={(e) => setLang(e.target.value as typeof lang)}>
              {LANGS.map((l) => <option key={l} value={l}>{TRANSLATIONS[l].langLabel}</option>)}
            </select>
          </label>
          <h2 className="text-xl font-bold">الخدمات والمنتوجات</h2>
          {rows.map((r) => (
            <div key={r.id} className="p-4 bg-white border border-stone-200 rounded-xl space-y-2">
              <label className="block">السمية
                <input className={input} dir="ltr" value={r.title} onChange={(e) => edit(r.id, { title: e.target.value })} />
              </label>
              <label className="block">الثمن (€)
                <input className={input} type="number" min="0" value={r.price_eur} onChange={(e) => edit(r.id, { price_eur: e.target.value })} />
              </label>
              {r.image_url && <img src={r.image_url} alt="" className="w-full rounded-lg" />}
              <label className="block">تصويرة جديدة
                <input className={input} type="file" accept="image/*" onChange={(e) => upload(r.id, (url) => edit(r.id, { image_url: url }), e.target.files?.[0])} />
              </label>
              <label className="block">الوصف
                <textarea className={input} rows={3} value={r.description[lang] ?? TRANSLATIONS[lang].descriptions[r.id] ?? ''}
                  onChange={(e) => edit(r.id, { description: { ...r.description, [lang]: e.target.value } })} />
              </label>
              <label className="block">شنو داخل فالثمن
                <input className={input} value={r.included[lang] ?? TRANSLATIONS[lang].includedShort[r.id] ?? ''}
                  onChange={(e) => edit(r.id, { included: { ...r.included, [lang]: e.target.value } })} />
              </label>
              <label className="block">النوع
                <select className={input} value={r.category} onChange={(e) => edit(r.id, { category: e.target.value })}>
                  <option value="quad">كواد</option>
                  <option value="buggy">بوغي</option>
                  <option value="camel">جمال</option>
                  <option value="other">آخر</option>
                </select>
              </label>
              <label className="block">عدد الأشخاص
                <select className={input} value={r.capacity} onChange={(e) => edit(r.id, { capacity: e.target.value })}>
                  {(['cap_1_rider', 'cap_2_riders', 'cap_2_seats'] as const).map((k) => <option key={k} value={k}>{TRANSLATIONS[lang][k]}</option>)}
                </select>
              </label>
              <label className="block">المكان
                <select className={input} value={r.terrain} onChange={(e) => edit(r.id, { terrain: e.target.value })}>
                  {(['terrain_palmeraie', 'terrain_agafay', 'terrain_canyon'] as const).map((k) => <option key={k} value={k}>{TRANSLATIONS[lang][k]}</option>)}
                </select>
              </label>
              <button className="text-red-700 underline" onClick={() => remove(r.id)}>مسح</button>
              <label className="flex gap-2">
                <input type="checkbox" checked={r.active} onChange={(e) => edit(r.id, { active: e.target.checked })} />
                ظاهر فالموقع
              </label>
            </div>
          ))}
          <button className="w-full py-3 border border-stone-300 rounded-lg" onClick={add}>+ زيد خدمة أو منتوج</button>
          <details className="space-y-2">
            <summary className="text-xl font-bold">نصوص الموقع</summary>
            {Object.entries(flatTexts(TRANSLATIONS[lang])).map(([key, original]) => (
              <textarea key={`${lang}.${key}`} className={input} rows={2} value={texts[lang]?.[key] ?? original}
                onChange={(e) => setTexts((all) => ({ ...all, [lang]: { ...all[lang], [key]: e.target.value } }))} />
            ))}
          </details>
          <label className="block">التصويرة الكبيرة الفوق
            {heroUrl && <img src={heroUrl} alt="" className="w-full rounded-lg" />}
            <input className={input} type="file" accept="image/*" onChange={(e) => upload('hero', setHeroUrl, e.target.files?.[0])} />
          </label>
          <label className="block">رقم واتساب
            <input className={input} dir="ltr" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
          </label>
          <p role="status">{msg}</p>
          <button className={button} disabled={busy || !rows.length} onClick={save}>حفظ</button>
          <button className="w-full underline" onClick={() => db.auth.signOut()}>خروج</button>
        </>
      )}
    </main>
  );
}
