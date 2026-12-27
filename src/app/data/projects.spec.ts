import en from '../../../public/i18n/en.json';
import es from '../../../public/i18n/es.json';
import { PROJECTS } from './projects';

/** Every leaf key of a translation tree, as a dotted path. */
const paths = (node: object, prefix = ''): string[] =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object' ? paths(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  );

describe('PROJECTS', () => {
  const spanish = paths(es.projects);

  it('has the same project texts in both languages', () => {
    expect(paths(en.projects)).toEqual(spanish);
  });

  it('has every text that its page needs', () => {
    for (const { key, kind, highlights, appDemo } of PROJECTS) {
      const base = `items.${key}`;
      const needed = [
        `kind.${kind}`,
        ...['title', 'summary', 'coverAlt', 'problem', 'role', 'scope'].map((t) => `${base}.${t}`),
        ...highlights.map((point) => `${base}.highlights.${point}`),
        ...(appDemo ? [`${base}.demo.text`] : []),
        ...(appDemo?.screens ?? []).flatMap((id) => [
          `${base}.demo.screens.${id}.title`,
          `${base}.demo.screens.${id}.text`,
        ]),
      ];
      expect(needed.filter((path) => !spanish.includes(path))).toEqual([]);
    }
  });
});
