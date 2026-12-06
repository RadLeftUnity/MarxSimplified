import type { CountryData } from '../types';

export const uzbekistanData: CountryData = {
  id: 'uzbekistan',
  name: 'Uzbekistan',
  shortName: 'Uzbekistan',
  flagEmoji: '🇺🇿',
  flagUrl: '/images/flags/uzbekistan.svg',
  coverImage: '/images/history/uzbekistan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Tashkent',
  keyLeaders: [
    'Islam Karimov',
    'Shavkat Mirziyoyev',
  ],
  governingParty: 'Uzbekistan Liberal Democratic Party (UzLiDeP)',
  governingIdeology: 'Capitalism (State-Guided Market Economy)',
  isHistoricState: false,
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 cotton-export labor migration and market privatization with the Uzbek SSR (1924 to 1991), which eliminated feudalism, launched the Hujum women\'s emancipation campaign, and built Tashkent\'s metro and aircraft industry.',
  },
  officialGovUrl: 'https://president.uz/',
  overviewText: `Uzbekistan is Central Asia's most populous nation, transitioning after the 1991 dissolution of the **Soviet Union** from the industrial, cotton, and aerospace hub of the **Uzbek SSR** into a post-Soviet authoritarian state under **Islam Karimov** and later a market-liberalizing export economy under **Shavkat Mirziyoyev**.

Within the USSR, Uzbekistan experienced sweeping social transformation: the 1927 **Hujum** campaign emancipated women from feudal seclusion into schools and factories, universal literacy and clinics were built, and Tashkent developed Central Asia's first metro system alongside aircraft and machinery plants, though Soviet central planning also locked rural Uzbekistan into heavy cotton monoculture that drained the **Aral Sea**. In March 1991, 93.7 percent of Uzbek voters backed preserving the Soviet Union.

After 1991, **Islam Karimov** maintained tight state control over cotton, gold (Muruntau), and gas while crushing independent unions and the 2005 **Andijan** uprising. Since 2016, **Shavkat Mirziyoyev** abolished forced state cotton picking (ending an international boycott), floated the currency, and courted IMF, Chinese, and European privatization while millions of Uzbek workers migrate to Russia for remittances.`,

  contradictions: [
    'Millions of Uzbek workers must migrate abroad (primarily to Russia) for construction and service wages due to insufficient domestic industrial jobs.',
    'Post-2016 neoliberal privatization of state banks, energy, and telecoms increases utility tariffs and living costs for working families.',
    'Legacy Aral Sea ecological desiccation and irrigation water scarcity threaten rural agriculture across Karakalpakstan.',
    'Strict controls on independent political parties, trade unions, and media limit working-class representation, as seen during 2022 Karakalpakstan protests.'
  ],

  quickFacts: [
    { label: '1991 USSR Referendum', value: '93.7 percent of voters in Uzbekistan backed preserving the Soviet Union [1]' },
    { label: 'Muruntau Gold and Cotton', value: 'State-controlled gold mining and cotton exports financed post-1991 patronage [2]' },
    { label: 'Abolition of Forced Cotton Labor', value: 'Post-2016 reforms ended state-mobilized student and teacher cotton harvests by 2022 [3]' },
    { label: 'Diaspora Remittances', value: 'Millions of migrant workers sustain household incomes across Uzbekistan [3]' },
  ],

  timeline: [
    {
      id: 'uzbekistan-1991-karimov-andijan',
      title: '1. 1991 to 2015: Post-Soviet Transition, Cotton State Monopolies, and Andijan',
      period: '1991 to 2015',
      categoryTag: 'collapse-or-transition',
      summary: '93.7% back USSR in 1991; Karimov keeps state cotton/gold control while crushing 2005 Andijan protests.',
      details: `Though 93.7 percent of voters backed preserving the Soviet Union in March 1991, **Islam Karimov** declared independence in August 1991 and banned opposition parties. Unlike Kazakhstan's wholesale 1990s sell-off, Tashkent initially retained gradual state control over **Muruntau** gold mines, state banks, and cotton procurement, continuing the coercive mobilization of teachers and students for annual cotton harvests. [1][2]

In May 2005, security forces opened fire on mass anti-poverty and anti-corruption demonstrators in **Andijan**, killing hundreds and prompting brief Western sanctions before Washington reopened transit cooperation for the Afghanistan war. [2]`,
      keyFigures: ['Islam Karimov'],
      citationIds: [1, 2],
    },
    {
      id: 'uzbekistan-2016-mirziyoyev-liberalization-present',
      title: '2. 2016 to Present: Market Liberalization, Ending Forced Cotton, and Karakalpakstan',
      period: '2016 to Present',
      categoryTag: 'policies',
      summary: 'Mirziyoyev ends forced cotton picking (2022) and opens privatization; 2022 Karakalpakstan autonomy protests.',
      details: `Taking office after Karimov's death in 2016, **Shavkat Mirziyoyev** liberalized currency exchange, eased regional borders with neighbors, invited IMF, Chinese, and Gulf investors into privatization, and abolished forced state cotton picking by 2022. [3]

Yet inflation, utility tariff hikes, and a 2022 proposal to strip autonomous status from **Karakalpakstan** (the arid region devastated by the Aral Sea disaster) sparked deadly protests in Nukus, forcing Tashkent to withdraw the amendment while maintaining tight political controls. [3]`,
      keyFigures: ['Shavkat Mirziyoyev'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Adeeb Khalid, Making Uzbekistan: Nation, Empire, and Revolution in the Early USSR',
      publisher: 'Cornell University Press',
      year: '2015',
      excerpt: 'Historical background on the Uzbek SSR, Hujum women\'s emancipation, and Soviet modernization.',
    },
    {
      id: 2,
      label: 'Human Rights Watch: "Bullets Were Falling Like Rain" (The 2005 Andijan Massacre)',
      url: 'https://www.hrw.org/',
      publisher: 'HRW',
      year: '2005',
      excerpt: 'Documents the May 2005 Andijan protests, forced cotton labor, and Karimov\'s police state.',
    },
    {
      id: 3,
      label: 'ILO and Eurasianet: Ending Forced Cotton Labor and 2022 Karakalpakstan Protests in Uzbekistan',
      url: 'https://www.ilo.org/',
      publisher: 'ILO / Eurasianet',
      year: '2023',
      excerpt: 'Covers the 2022 end of systemic forced cotton picking, market privatization, and Nukus protests.',
    },
  ],
};
