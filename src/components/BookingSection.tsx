import { FormEvent, useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
} from 'lucide-react';
import {
  ACTIVITIES,
  AGENCY_CONTACT,
  LanguageCode,
  TranslationDictionary,
} from '../data/tours';

interface BookingSectionProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  selectedActivityId: string;
  onSelectActivityId: (id: string) => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookingSection({
  t,
  selectedActivityId,
  onSelectActivityId,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState(() => getTodayIso());
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPrepared, setIsPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedActivity = useMemo(
    () => ACTIVITIES.find((a) => a.id === selectedActivityId) ?? ACTIVITIES[0],
    [selectedActivityId]
  );

  const bookingMessage = useMemo(() => {
    const lines = [
      t.waMessageHeader,
      `- ${t.waFieldName}: ${name.trim()}`,
      `- ${t.waFieldActivity}: ${selectedActivity.title} (${selectedActivity.priceEur} €)`,
      `- ${t.waFieldDate}: ${date}`,
      `- ${t.waFieldGuests}: ${guests}`,
    ];
    if (notes.trim()) {
      lines.push(`- ${t.waFieldNotes}: ${notes.trim()}`);
    }
    return lines.join('\n');
  }, [t, name, selectedActivity, date, guests, notes]);

  const whatsappPreparedUrl = `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    bookingMessage
  )}`;

  const directWhatsappUrl = `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    t.waMessageHeader
  )}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg(t.validationNameError);
      return;
    }
    if (!date) {
      setErrorMsg(t.validationDateError);
      return;
    }
    setErrorMsg(null);
    setIsPrepared(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="booking" className="py-20 sm:py-24 border-t border-stone-200 bg-[#F4F2ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B45309] mb-2">
            {t.sectionBookingKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141413] tracking-tight mb-3">
            {t.sectionBookingTitle}
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">
            {t.sectionBookingDesc}
          </p>
        </div>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            {!isPrepared ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#141413] mb-1">
                    {t.formTitle}
                  </h3>
                  <p className="text-sm text-stone-500">{t.formSubtitle}</p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-[#141413] mb-1.5"
                  >
                    {t.labelName}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder={t.placeholderName}
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#141413] placeholder:text-stone-400 focus:bg-white focus:border-[#B45309] focus:outline-none transition-colors min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-activity"
                    className="block text-sm font-semibold text-[#141413] mb-1.5"
                  >
                    {t.labelActivity}
                  </label>
                  <select
                    id="booking-activity"
                    value={selectedActivity.id}
                    onChange={(e) => onSelectActivityId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#141413] focus:bg-white focus:border-[#B45309] focus:outline-none transition-colors min-h-[44px]"
                    dir="ltr"
                  >
                    {ACTIVITIES.map((act) => (
                      <option key={act.id} value={act.id}>
                        {act.title} — {act.priceEur} €
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-semibold text-[#141413] mb-1.5"
                    >
                      {t.labelDate}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIso()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#141413] tabular-nums focus:bg-white focus:border-[#B45309] focus:outline-none transition-colors min-h-[44px]"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#141413] mb-1.5">
                      {t.labelGuests}
                    </span>
                    <div className="flex items-center justify-between px-2 bg-[#FAF9F6] border border-stone-300 rounded-lg min-h-[44px]">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        aria-label="Decrease guests"
                        className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold text-[#141413] tabular-nums px-3">
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(20, g + 1))}
                        aria-label="Increase guests"
                        className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#141413] mb-1.5"
                  >
                    {t.labelNotes}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.placeholderNotes}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#141413] placeholder:text-stone-400 focus:bg-white focus:border-[#B45309] focus:outline-none transition-colors"
                  />
                </div>

                {/* Summary hairline footer inside form */}
                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-stone-500">{t.selectedRateSummary}</div>
                    <div className="font-display text-lg font-bold text-[#141413] tabular-nums" dir="ltr">
                      {selectedActivity.title} · {selectedActivity.priceEur} €
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-[#141413] text-white rounded-lg hover:bg-[#B45309] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                  >
                    {t.submitFormBtn}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 my-auto">
                <div className="border-b border-stone-200 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#141413] mb-1">
                    {t.readyPanelTitle}
                  </h3>
                  <p className="text-sm text-stone-600">{t.readyPanelDesc}</p>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm text-[#141413] bg-[#FAF9F6] border border-stone-200 rounded-lg p-4 leading-relaxed">
                  {bookingMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappPreparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#15803D] text-white rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>{t.openWhatsappBtn}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-stone-100 text-[#141413] border border-stone-200 rounded-lg hover:bg-stone-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" />
                        <span>{t.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t.copyDetailsBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPrepared(false)}
                    className="px-4 py-3 text-sm font-medium text-stone-600 hover:text-[#141413] underline underline-offset-4 cursor-pointer"
                  >
                    {t.editFormBtn}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Direct Social Booking Channels (WhatsApp, Facebook, Instagram) */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="border-b border-stone-100 pb-4 mb-6">
                <h3 className="font-display text-xl font-bold text-[#141413] mb-1">
                  {t.socialTitle}
                </h3>
                <p className="text-sm text-stone-500">{t.socialSubtitle}</p>
              </div>

              <div className="space-y-3">
                {/* WhatsApp */}
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-lg border border-stone-200 bg-[#FAF9F6] hover:border-[#15803D] hover:bg-emerald-50/40 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-lg bg-[#15803D] text-white flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M12.03 2c-5.51 0-9.98 4.47-9.98 9.98 0 1.76.46 3.48 1.33 4.99L2 22l5.16-1.35c1.47.8 3.13 1.23 4.87 1.23h.01c5.51 0 9.98-4.47 9.98-9.98C22.02 6.47 17.54 2 12.03 2zm5.81 14.17c-.24.68-1.41 1.31-1.95 1.39-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#141413]">
                        {t.waTitle}
                      </div>
                      <div className="text-xs text-stone-500 truncate">
                        {t.waSubtitle}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-[#15803D] shrink-0" />
                </a>

                {/* Facebook */}
                <a
                  href={AGENCY_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-lg border border-stone-200 bg-[#FAF9F6] hover:border-[#1D4ED8] hover:bg-blue-50/40 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#141413]">
                        {t.fbTitle}
                      </div>
                      <div className="text-xs text-stone-500 truncate">
                        {t.fbSubtitle}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-[#1D4ED8] shrink-0" />
                </a>

                {/* Instagram */}
                <a
                  href={AGENCY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-lg border border-stone-200 bg-[#FAF9F6] hover:border-[#BE185D] hover:bg-pink-50/40 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-lg bg-gradient-to-tr from-[#F59E0B] via-[#DC2626] to-[#9333EA] text-white flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#141413]">
                        {t.igTitle}
                      </div>
                      <div className="text-xs text-stone-500 truncate">
                        {t.igSubtitle}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-[#BE185D] shrink-0" />
                </a>
              </div>
            </div>

            {/* Clean Hairline Location & Hours Footer inside right column */}
            <div className="mt-8 pt-6 border-t border-stone-200 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-stone-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-[#141413]">{t.hoursTitle}: </span>
                  <span className="text-stone-600 tabular-nums">{t.hoursValue}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-stone-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-[#141413]">{t.locationTitle}: </span>
                  <span className="text-stone-600">{t.locationValue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
