import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Compass } from 'lucide-react';
import { ActivityItem, LanguageCode, TranslationDictionary } from '../data/tours';

interface ActivityCardProps {
  activity: ActivityItem;
  t: TranslationDictionary;
  lang: LanguageCode;
  isSelected: boolean;
  spanClass: string;
  onSelect: (id: string) => void;
}

export default function ActivityCard({
  activity,
  t,
  lang,
  isSelected,
  spanClass,
  onSelect,
}: ActivityCardProps) {
  const [imgError, setImgError] = useState(false);
  const isRtl = lang === 'ar';

  return (
    <article
      className={`${spanClass} group bg-white border transition-colors duration-200 flex flex-col overflow-hidden rounded-xl ${
        isSelected ? 'border-[#B45309]' : 'border-stone-200 hover:border-stone-300'
      }`}
    >
      {/* 4:3 Image Container with resilient styled fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
        {!imgError ? (
          <img
            src={activity.image}
            alt={`${activity.title} — ${t[activity.terrainKey]}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-stone-800 via-stone-900 to-[#4A2511] flex flex-col items-center justify-center p-6 text-stone-200 text-center">
            <Compass className="w-9 h-9 text-[#E9A84A] mb-3" />
            <span className="font-display text-lg font-bold" dir="ltr">
              {activity.title}
            </span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Zero-pill unboxed metadata */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-3 tabular-nums">
          <span>{activity.indexLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{t[activity.terrainKey]}</span>
          <span aria-hidden="true">·</span>
          <span>{t[activity.capacityKey]}</span>
        </div>

        {/* Title & Price Row */}
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h3
            className="font-display text-xl sm:text-2xl font-bold text-[#141413] tracking-tight"
            dir="ltr"
          >
            {activity.title}
          </h3>
          <div className="text-end shrink-0">
            <span
              className="font-display text-2xl font-extrabold text-[#B45309] tabular-nums"
              dir="ltr"
            >
              {activity.priceEur} €
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed mb-5 flex-1">
          {t.descriptions[activity.id]}
        </p>

        {/* Included text line */}
        <div className="text-xs text-stone-500 pb-4 mb-4 border-b border-stone-100">
          {t.includedShort[activity.id]}
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-stone-500">{t.unitPriceLabel}</span>
          <button
            type="button"
            onClick={() => onSelect(activity.id)}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${
              isSelected
                ? 'bg-[#B45309] text-white'
                : 'bg-[#141413] text-white hover:bg-[#B45309]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t.selectedActivityBtn}</span>
              </>
            ) : (
              <>
                <span>{t.selectActivityBtn}</span>
                {isRtl ? (
                  <ArrowLeft className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
