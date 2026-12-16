export const sections = ['Bridge', 'Hosts', 'Repositories', 'Templates', 'Specs', 'Playgrounds', 'Tasks', 'Audit Logs', 'Teams', 'Admin', 'Settings'];

export function entryFromSearch(search) {
  const page = new URLSearchParams(search).get('demo');
  const section = sections.find(s => s.toLowerCase().replace(' ', '-') === page);
  return section && {section};
}

const screens = {
  'host-autoconnect.jpg': 'Hosts',
  'hosts-machines.jpg': 'Hosts',
  'hosts-detail.jpg': 'Hosts',
  'attach-github.jpg': 'Repositories',
  'configure-agent.jpg': 'Bridge',
  'opencode.jpg': 'Bridge',
  'inbox.jpg': 'Settings',
  'schedule.jpg': 'Tasks',
  'launch.jpg': 'Launch',
  'api-key.jpg': 'Settings',
  'webhook-setup.jpg': 'Settings',
  'playgrounds-list.jpg': 'Playgrounds',
  'playgrounds-960.webp': 'Playgrounds',
  'playgrounds-1600.webp': 'Playgrounds',
  'open-service.jpg': 'Configuration',
  'service-settings.jpg': 'Configuration',
  'spec.jpg': 'Specs',
  'spec-mobile.jpg': 'Specs',
  'checkout-agent.jpg': 'Bridge',
  'agents-rich.jpg': 'Bridge',
  'agents-list.jpg': 'Bridge',
  'agents-manage.jpg': 'Bridge',
};

export function destination(img) {
  const name = img.src.split('/').pop();
  return Object.hasOwn(screens, name) ? screens[name] : null;
}

// The two list exports use the same 1344 × 660 frame. offsetX/Y follow the
// unrotated image, including when the right edge of the hero is clipped.
export function listRow(img, event) {
  if (event.offsetX / img.clientWidth < 0.2 || event.offsetX / img.clientWidth > 0.97) return null;
  const row = Math.floor((event.offsetY / img.clientHeight * 660 - 191) / 41);
  return row >= 0 && row < 9 ? row : null;
}

export function rowTop(row) {
  return (191 + row * 41) / 660 * 100 + '%';
}

// Normalized centers in open-service.jpg. The smaller hero crops from top left.
const nodes = [
  ['db', 0.275, 0.445], ['cache', 0.275, 0.73], ['api', 0.455, 0.465],
  ['worker', 0.455, 0.73], ['web', 0.635, 0.545],
];

export function entryFor(img, event) {
  const section = destination(img);
  if (!section) return null;
  if (/\/(checkout-agent|configure-agent|opencode|agents-manage)\.jpg$/.test(img.src)) {
    return {section, tab: 'Agent settings'};
  }
  if (img.src.endsWith('/inbox.jpg')) return {section, tab: 'Inbox'};
  if (img.src.endsWith('/schedule.jpg')) return {section, tab: 'Schedule & Triggers'};
  if (img.src.endsWith('/webhook-setup.jpg')) return {section, tab: 'Webhooks'};
  if (section === 'Playgrounds' && event) {
    const row = listRow(img, event);
    if (row !== null) return {section: 'Configuration', row};
  }
  if (img.src.endsWith('/open-service.jpg') && event) {
    const scale = Math.max(img.clientWidth / 2205, img.clientHeight / 1146);
    const x = event.offsetX / (scale * 2205);
    const y = event.offsetY / (scale * 1146);
    const node = nodes.find(([, cx, cy]) => Math.abs(cx - x) <= 0.07 && Math.abs(cy - y) <= 0.05);
    if (node) return {section, service: node[0]};
  }
  return {section};
}
