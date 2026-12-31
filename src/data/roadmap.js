import React from 'react';
import Link from '@docusaurus/Link';

export const ROADMAP = [
  {
    id: 'template-files',
    label: 'Template files',
    title: 'File attachments for Templates',
    today: (
      <>You attach configuration files and seed data to each <Link to="/concepts/specs/">Spec</Link> that uses a Template.</>
    ),
    planned: 'You’ll be able to attach files once to an Enterprise Template and reuse them across Specs.',
  },
  {
    id: 'host-permissions',
    label: 'Host permissions',
    title: 'Per-Host permissions',
    today: (
      <>In Enterprise, joining a <Link to="/concepts/teams/">Team workspace</Link> grants access to every Host and Agent in that Team.</>
    ),
    planned: 'You’ll be able to let a Team member launch Playgrounds on a test Host without giving them access to production Hosts.',
  },
];
