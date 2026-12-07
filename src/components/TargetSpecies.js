
import React from 'react';
import { useTranslation } from 'react-i18next';

const species = [
  'speciesBlueMarlin',
  'speciesMahiMahi',
  'speciesTuna',
  'speciesWahoo',
  'speciesSailfish',
  'speciesBarracuda',
  'speciesMackerel',
  'speciesSnapper'
];

function FishIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ff7900"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.5 12c3-5 8-6 13-2l2 2-2 2c-5 4-10 3-13-2Z" />
      <path d="m6.5 12-4-4v8l4-4" />
      <circle cx="16" cy="11" r="1" />
      <path d="M10 8 8 5l5 2" />
    </svg>
  );
}

function TargetSpecies() {
  const { t } = useTranslation();

  return (
    <section className="target-species">
      <h2>{t('speciesTitle')}</h2>

      <div className="species-grid">
        {species.map((fish) => (
          <div className="species-card" key={fish}>
            <FishIcon />
            <span>
              <span style={{ fontSize: '13px', fontWeight: 500 }}>
                {t(fish)}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TargetSpecies;
