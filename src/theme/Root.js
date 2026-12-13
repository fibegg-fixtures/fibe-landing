import React from 'react';
import ImageGalleryLightbox from '@site/src/components/ImageGalleryLightbox';

export default function Root({children}) {
  return (
    <>
      {children}
      <ImageGalleryLightbox />
    </>
  );
}
