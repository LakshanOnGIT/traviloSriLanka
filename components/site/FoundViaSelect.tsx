'use client';
import { FOUND_VIA, type FoundVia } from '@/lib/enquiry';
import { useI18n } from '@/lib/i18n/client';

/** Optional "How did you find us?" question, shared by the quote, transfer and party forms. */
export default function FoundViaSelect({
  value,
  onChange,
  className,
  labelClassName,
}: {
  value: FoundVia | '';
  onChange: (value: FoundVia | '') => void;
  className: string;
  labelClassName: string;
}) {
  const { t } = useI18n();
  return (
    <label className="grid gap-1.5">
      <span className={labelClassName}>
        {t('How did you find us?')} <span className="font-normal text-gray-500">({t('Optional')})</span>
      </span>
      <select name="foundVia" value={value} onChange={(e) => onChange(e.target.value as FoundVia | '')} className={className}>
        <option value="">{t('Choose one')}</option>
        {FOUND_VIA.map((o) => (
          <option key={o.id} value={o.id}>
            {t(o.label)}
          </option>
        ))}
      </select>
    </label>
  );
}
