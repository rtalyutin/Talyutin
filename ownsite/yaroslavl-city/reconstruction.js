// Only identifiable landmarks and individual surveyed buildings can be ordered.
// A profile number alone can also point to a tree, a prop or a generic settlement model.
export function reconstructionKey(edition, profiles, row) {
  const item = profiles.objects[row];
  if (!item || profiles.redirects[row]) return;
  const key = item[0];
  if (edition.sites[key]?.row === row) return key;
  if (item[6] === 'survey' && /^[wr]\d+$/.test(item[8]) && key === 'house-' + item[8]) return key;
}
