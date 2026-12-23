// The key to this page's colors. One color, one meaning, everywhere on the page: orange for runs, blue for the law, green for the
// reader's own.

import { Key } from '../../ui/SmallPlot';
import { useTheme } from '../../ui/theme';
import { lawColor, mineColor, runColor } from './settings';

export function RunKey({ items }: { items: { label: string; kind: 'run' | 'law' | 'mine'; line?: boolean }[] }) {
  const theme = useTheme();
  const color = { run: runColor(theme), law: lawColor(theme), mine: mineColor(theme) };
  return <Key items={items.map((i) => ({ label: i.label, color: color[i.kind], line: i.line }))} />;
}
