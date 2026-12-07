
import React from 'react';
import { useTranslation } from 'react-i18next';

function AboutCharter() {
  const { t } = useTranslation();

  return (
    <section className="about-charter">
      <h2>{t('aboutTitle')}</h2>

      <p>{t('aboutPara1')}</p>

      <p>{t('aboutPara2')}</p>

      <p>{t('aboutPara3')}</p>
    </section>
  );
}

export default AboutCharter;
