
import React from 'react';
import { useTranslation } from 'react-i18next';

function YachtGallery() {
  const { t } = useTranslation();

  const images = [
    '/images/yacht-1.jpg',
    '/images/yacht-2.jpg',
    '/images/yacht-3.jpg',
    '/images/yacht-4.jpg'
  ];

  return (
    <div className="yacht-gallery">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={t('galleryView', { number: index + 1 })}
          className="yacht-thumbnail"
        />
      ))}
    </div>
  );
}

export default YachtGallery;
