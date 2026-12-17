import {list, graph} from './targets.mjs';
export const sections = ['Bridge', 'Hosts', 'Repositories', 'Templates', 'Specs', 'Playgrounds', 'Tasks', 'Audit Logs', 'Teams', 'Admin', 'Settings'];

export function entryFromSearch(search) {
  const page = new URLSearchParams(search).get('demo');
  const section = sections.find(s => s.toLowerCase().replace(' ', '-') === page);
  return section && {section};
}

// Demo launchers opt in explicitly. The same file in a guide is an ordinary screenshot.
const screens = {playgrounds: 'Playgrounds', service: 'Configuration', agent: 'Bridge'};

// Measurements are exported from the same DOM as the hero images.
function hit(frame, x, y) {
  return frame.targets.findIndex(([, left, top, width, height]) =>
    x >= left && x < left + width && y >= top && y < top + height);
}

export function listRow(img, event) {
  const row = hit(list, event.offsetX / img.clientWidth * list.width, event.offsetY / img.clientHeight * list.height);
  return row < 0 ? null : row;
}

export function rowStyle(row) {
  const [, x, y, w, h] = list.targets[row];
  return {left: x / list.width * 100 + '%', top: y / list.height * 100 + '%',
    width: w / list.width * 100 + '%', height: h / list.height * 100 + '%'};
}

export function entryFor(target, event) {
  const name = target.dataset?.fibeDemo;
  if (!Object.hasOwn(screens, name)) return null;
  const section = screens[name];
  if (section === 'Playgrounds' && event) {
    const row = listRow(target, event);
    if (row !== null) return {section: 'Configuration', row};
  }
  if (name === 'service' && event) {
    const scale = Math.max(target.clientWidth / graph.width, target.clientHeight / graph.height);
    const index = hit(graph, event.offsetX / scale, event.offsetY / scale);
    if (index >= 0) return {section, service: graph.targets[index][0]};
  }
  return {section};
}
