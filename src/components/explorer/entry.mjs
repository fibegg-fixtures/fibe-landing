export const sections = ['Bridge', 'Hosts', 'Repositories', 'Templates', 'Specs', 'Playgrounds', 'Tasks', 'Audit Logs', 'Teams', 'Admin', 'Settings'];

export function entryFromSearch(search) {
  const page = new URLSearchParams(search).get('demo');
  const section = sections.find(s => s.toLowerCase().replace(' ', '-') === page);
  return section && {section};
}

// Demo launchers opt in explicitly. The same file in a guide is an ordinary screenshot.
const screens = {playgrounds: 'Playgrounds', service: 'Configuration', agent: 'Bridge'};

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

export function entryFor(target, event) {
  const name = target.dataset?.fibeDemo;
  if (!Object.hasOwn(screens, name)) return null;
  const section = screens[name];
  if (section === 'Playgrounds' && event) {
    const row = listRow(target, event);
    if (row !== null) return {section: 'Configuration', row};
  }
  if (name === 'service' && event) {
    const scale = Math.max(target.clientWidth / 2205, target.clientHeight / 1146);
    const x = event.offsetX / (scale * 2205);
    const y = event.offsetY / (scale * 1146);
    const node = nodes.find(([, cx, cy]) => Math.abs(cx - x) <= 0.07 && Math.abs(cy - y) <= 0.05);
    if (node) return {section, service: node[0]};
  }
  return {section};
}
