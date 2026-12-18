import React from 'react';
import DemoDialog from '@site/src/components/DemoDialog';
import ScreenshotLightbox from '@site/src/components/ScreenshotLightbox';

export default function Root({children}) {
  return (
    <>
      {children}
      <DemoDialog />
      <ScreenshotLightbox />
    </>
  );
}
