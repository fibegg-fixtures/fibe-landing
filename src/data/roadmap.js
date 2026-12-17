import React from 'react';
import Link from '@docusaurus/Link';

export const ROADMAP = [
  {
    id: 'playground-sso',
    label: 'Playground SSO',
    title: 'SSO for Enterprise Playgrounds',
    today: (
      <>Internal Playground services use <Link to="/concepts/hosts/#routing-and-service-urls">HTTP Basic Auth</Link> to protect preview URLs.</>
    ),
    planned: 'Single sign-on will let reviewers open a preview with their work accounts, so you can share a link without sending a password.',
  },
  {
    id: 'push-notifications',
    label: 'Push notifications',
    title: 'Push notifications in Fibe Agents',
    today: (
      <>Enterprise supports <Link to="/advanced/notifications/#browser-push-notifications">browser push notifications</Link> for Agent messages.</>
    ),
    planned: 'Your self-hosted instance will alert you through the Fibe Agents app when an Agent needs a reply.',
  },
  {
    id: 'agent-instructions',
    label: 'Agent skills and prompts',
    title: 'Versioned Agent skills and prompts',
    today: (
      <>You can save skills and a system prompt together in an Enterprise <Link to="/concepts/agent-presets/">Agent Preset</Link> revision.</>
    ),
    planned: 'Parameters will let you reuse instructions across projects, with a separate version history for each skill and system prompt.',
  },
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
      <>In Enterprise, a member’s <Link to="/concepts/teams/">Team role</Link> applies across the workspace.</>
    ),
    planned: 'You’ll be able to let a Team member launch Playgrounds on a test Host without giving them access to production Hosts.',
  },
  {
    id: 'sso-providers',
    label: 'SSO providers',
    title: 'More SSO providers for Fibe',
    today: (
      <><Link to="/advanced/google-sign-in/">Google</Link> is the only single sign-on provider for Fibe Enterprise.</>
    ),
    planned: 'Support for more identity providers will let your team sign in to Fibe with the accounts they already use at work.',
  },
];
