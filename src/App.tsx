import { useEffect, useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import Navbar from './components/Navbar';
import ActivityCard from './components/ActivityCard';
import BookingSection from './components/BookingSection';
import {
  ACTIVITIES,
  AGENCY_CONTACT,
  ActivityCategory,
  LanguageCode,
  TRANSLATIONS,
} from './data/tours';

const LANG_STORAGE_KEY = 'medkech_language';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
    if (saved && TRANSLATIONS[saved]) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'ar';
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(getInitialLanguage);
  const [activeFilter, setActiveFilter] = useState<ActivityCategory>('all');
  const [selectedActivityId, setSelectedActivityId] = useState<string>('quad-simple');
  const [heroImgError, setHeroImgError] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const filteredActivities = useMemo(() => {
    if (activeFilter === 'all') return ACTIVITIES;
    return ACTIVITIES.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleSelectActivity = (id: string) => {
    setSelectedActivityId(id);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSpanClass = (index: number, total: number): string => {
    if (activeFilter === 'all' && total === 5) {
      if (index === 0) return 'md:col-span-6 lg:col-span-7';
      if (index === 1) return 'md:col-span-6 lg:col-span-5';
      return 'md:col-span-4 lg:col-span-4';
    }
    if (total === 2) {
      return 'md:col-span-6 lg:col-span-6';
    }
    return 'md:col-span-6 lg:col-span-6';
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413]">
      <Navbar lang={lang} onChangeLang={setLang} t={t} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-[#121210] text-white overflow-hidden">
          <div className="relative min-h-[540px] lg:min-h-[620px] flex items-end">
            {/* Background Hero Photography with Measured Scrim */}
            {!heroImgError ? (
              <img
                src={AGENCY_CONTACT.heroUrl}
                alt={t.heroTitle}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-[#271C14] to-[#4A2511]" />
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-[#121210]/95 via-[#121210]/60 to-[#121210]/35"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 py-16 sm:py-24">
              <div className="max-w-3xl">
                {/* Unboxed metadata eyebrow */}
                <p className="text-sm font-medium text-[#E9A84A] mb-4">
                  {t.heroLocation}
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-white mb-5">
                  {t.heroTitle}
                </h1>

                <p className="text-base sm:text-lg text-stone-200 max-w-2xl leading-relaxed mb-8">
                  {t.heroSubtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#activities"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#C26D1F] text-white rounded-lg hover:bg-[#A65A16] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>{t.heroCtaPrimary}</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <a
                    href="#booking"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-white/30 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    {t.heroCtaSecondary}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 3-column Key Facts Strip below Hero */}
          <div className="bg-[#191815] border-t border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/10 rtl:sm:divide-x-reverse">
              <div className="sm:pe-8">
                <div className="font-display text-2xl font-bold text-[#E9A84A] tabular-nums" dir="ltr">
                  {t.statToursCount}
                </div>
                <div className="text-sm text-stone-300 mt-0.5">{t.statToursLabel}</div>
              </div>
              <div className="sm:px-8">
                <div className="font-display text-2xl font-bold text-white tabular-nums" dir="ltr">
                  {t.statPriceRange}
                </div>
                <div className="text-sm text-stone-300 mt-0.5">{t.statPriceLabel}</div>
              </div>
              <div className="sm:ps-8">
                <div className="font-display text-2xl font-bold text-white tabular-nums" dir="ltr">
                  {t.statSchedule}
                </div>
                <div className="text-sm text-stone-300 mt-0.5">{t.statScheduleLabel}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Activities & Rates Section (Asymmetric Bento Grid) */}
        <section id="activities" className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-[#B45309] mb-2">
                  {t.sectionActivitiesKicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141413] tracking-tight mb-3">
                  {t.sectionActivitiesTitle}
                </h2>
                <p className="text-base text-stone-600 leading-relaxed">
                  {t.sectionActivitiesDesc}
                </p>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter activities"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
              >
                {(
                  [
                    { key: 'all', label: t.filterAll },
                    { key: 'quad', label: t.filterQuad },
                    { key: 'buggy', label: t.filterBuggy },
                    { key: 'camel', label: t.filterCamel },
                  ] as const
                ).map((tab) => {
                  const isActive = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.key)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                        isActive
                          ? 'bg-white text-[#141413] shadow-xs'
                          : 'text-stone-600 hover:text-[#141413]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {filteredActivities.map((activity, idx) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  t={t}
                  lang={lang}
                  isSelected={selectedActivityId === activity.id}
                  spanClass={getSpanClass(idx, filteredActivities.length)}
                  onSelect={handleSelectActivity}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Numbered Experience & Safety Standards Section */}
        <section id="experience" className="py-20 border-t border-stone-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#B45309] mb-2">
                {t.sectionExpKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141413] tracking-tight">
                {t.sectionExpTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {t.expItems.map((item) => (
                <div
                  key={item.num}
                  className="pt-6 border-t border-stone-200 flex flex-col gap-3"
                >
                  <span className="font-display text-sm font-bold text-[#B45309] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#141413]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking & Social Channels Section */}
        <BookingSection
          t={t}
          lang={lang}
          selectedActivityId={selectedActivityId}
          onSelectActivityId={setSelectedActivityId}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#121210] text-stone-300 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-display text-lg font-bold text-white mb-1" dir="ltr">
              Med kech activités
            </div>
            <p className="text-sm text-stone-400">{t.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#activities" className="hover:text-white transition-colors">
              {t.navActivities}
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              {t.navExperience}
            </a>
            <a href="#booking" className="hover:text-white transition-colors">
              {t.navBooking}
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <p>{t.footerRights}</p>
            <div className="flex items-center gap-4" dir="ltr">
              {(['ar', 'fr', 'en', 'es', 'de'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`uppercase transition-colors cursor-pointer ${
                    lang === code ? 'text-[#E9A84A] font-semibold' : 'hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
