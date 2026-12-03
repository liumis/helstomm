import React from 'react';

export const NEWS_CONSENT_LABEL =
  'Sutinku gauti Helstomm naujienas ir techninius straipsnius el. paštu';

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
};

export const NewsConsentField: React.FC<Props> = ({
  checked,
  onChange,
  className = '',
}) => (
  <div className={`relative ${className}`.trim()}>
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label>
        Svetainė
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
    <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
      <input
        type="checkbox"
        name="newsConsent"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 shrink-0"
      />
      <span>
        {NEWS_CONSENT_LABEL}.{' '}
        <a href="/privatumas" className="underline font-medium text-slate-800">
          Privatumo politika
        </a>
      </span>
    </label>
  </div>
);
