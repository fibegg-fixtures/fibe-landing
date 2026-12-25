import React from 'react';
import Link from '@docusaurus/Link';

export const ROADMAP = [
  {
    id: 'playground-sso',
    label: 'Playground SSO',
    title: 'SSO for Enterprise Playgrounds',
    released: (
      <>Protect internal services with Enterprise single sign-on. Members and approved work accounts can open a preview without sharing a password. <Link to="/concepts/playgrounds/#single-sign-on-in-enterprise">Read the guide</Link>.</>
    ),
  },
  {
    id: 'agent-instructions',
    label: 'Agent skills and prompts',
    title: 'Versioned Agent skills and prompts',
    released: (
      <>In both editions, reuse a skill or system prompt with project parameters. Choose when each Agent adopts a new version. <Link to="/concepts/agents/#reuse-versioned-skills-and-system-prompts">Read the guide</Link>.</>
    ),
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
      <>In Enterprise, joining a <Link to="/concepts/teams/">Team workspace</Link> grants access to every Host and Agent in that Team.</>
    ),
    planned: 'You’ll be able to let a Team member launch Playgrounds on a test Host without giving them access to production Hosts.',
  },
  {
    id: 'inbound-webhooks',
    label: 'Inbound webhooks',
    title: 'Inbound webhooks for Agents and Tasks',
    released: (
      <>Use signed HTTP requests to start or prompt an Agent in either edition, or run a Task on a selected Enterprise Host. <Link to="/advanced/webhooks/#incoming-webhooks">Read the guide</Link>.</>
    ),
  },
  {
    id: 'git-agent-triggers',
    label: 'Git triggers for Agents',
    title: 'Direct Git event triggers for Agents',
    released: (
      <>Choose which pushes, pull requests, comments or labels trigger an Agent in either edition. Limit who can trigger it by sender. <Link to="/concepts/agents/#trigger-an-agent">Read the guide</Link>.</>
    ),
  },
  {
    id: 'agent-wake-on-trigger',
    label: 'Wake and idle shutdown',
    title: 'Wake Agents on trigger and stop them when idle',
    released: (
      <>In either edition, opt in to wake an Agent on a prompt, stop it after an idle interval, or both. Each Agent keeps its current behavior until you choose. <Link to="/concepts/agents/#wake-and-idle-shutdown">Read the guide</Link>.</>
    ),
  },
];
