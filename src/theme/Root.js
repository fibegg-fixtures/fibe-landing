import React from 'react';
import DemoDialog from '@site/src/components/DemoDialog';

export default function Root({children}) {
  return (
    <>
      {children}
      <DemoDialog />
    </>
  );
}
