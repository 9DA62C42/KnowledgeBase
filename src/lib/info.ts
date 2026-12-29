export type InfoLang = 'en' | 'zh-Hans';

export type InfoSectionKey =
  | 'overview'
  | 'token-usage'
  | 'contributors'
  | 'contribute'
  | 'agent-guide'
  | 'changelog'
  | 'license';

export interface InfoSectionDefinition {
  key: InfoSectionKey;
  slug: string;
  label: Record<InfoLang, string>;
}

export const infoSections: InfoSectionDefinition[] = [
  { key: 'overview', slug: '', label: { en: 'Overview', 'zh-Hans': '概览' } },
  {
    key: 'token-usage',
    slug: 'token-usage',
    label: { en: 'AI Token Usage', 'zh-Hans': 'AI Token 用量' },
  },
  {
    key: 'contributors',
    slug: 'contributors',
    label: { en: 'Contributors', 'zh-Hans': '贡献者' },
  },
  {
    key: 'contribute',
    slug: 'contribute',
    label: { en: 'How to Contribute', 'zh-Hans': '如何贡献' },
  },
  {
    key: 'agent-guide',
    slug: 'agent-guide',
    label: { en: 'Agent Guide', 'zh-Hans': 'Agent 指引' },
  },
  {
    key: 'changelog',
    slug: 'changelog',
    label: { en: 'Changelog', 'zh-Hans': '更新日志' },
  },
  {
    key: 'license',
    slug: 'license',
    label: { en: 'License', 'zh-Hans': '许可证' },
  },
];

export function otherInfoLang(lang: InfoLang): InfoLang {
  return lang === 'en' ? 'zh-Hans' : 'en';
}

/** Root-relative Info path without the configured base, e.g. /info/zh/contributors/. */
export function infoPath(lang: InfoLang, section: InfoSectionKey): string {
  const entry = infoSections.find((item) => item.key === section);
  const slug = entry?.slug ?? '';
  const suffix = slug ? `${slug}/` : '';
  return lang === 'en' ? `/info/${suffix}` : `/info/zh/${suffix}`;
}
