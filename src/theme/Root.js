import React from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import DemoDialog from '@site/src/components/DemoDialog';
import ScreenshotLightbox from '@site/src/components/ScreenshotLightbox';

export default function Root({children}) {
  const {pathname} = useLocation();
  const isListing = /^\/(search|tags)(\/|$)/.test(pathname);
  return (
    <>
      {children}
      {isListing && (
        <Head>
          <meta name="robots" content="noindex, follow" />
        </Head>
      )}
      <DemoDialog />
      <ScreenshotLightbox />
    </>
  );
}
