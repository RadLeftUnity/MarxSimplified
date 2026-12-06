import type { CountryData } from '../types';

export const turkmenistanData: CountryData = {
  id: 'turkmenistan',
  name: 'Turkmenistan',
  shortName: 'Turkmenistan',
  flagEmoji: '🇹🇲',
  flagUrl: '/images/flags/turkmenistan.svg',
  coverImage: '/images/history/turkmenistan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Ashgabat',
  keyLeaders: [
    'Saparmurat Niyazov (Turkmenbashi)',
    'Gurbanguly Berdimuhamedow',
    'Serdar Berdimuhamedow',
  ],
  governingParty: 'Democratic Party of Turkmenistan',
  governingIdeology: 'Capitalism (Rentier Autocracy)',
  isHistoricState: false,
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 dynastic gas-rent autocracy and eliminated social subsidies with the Turkmen SSR (1924 to 1991), which built the Karakum Canal, universal education, and public healthcare.',
  },
  officialGovUrl: 'https://www.turkmenistan.gov.tm/',
  overviewText: `Turkmenistan holds some of the world's largest natural gas reserves, transitioning in 1991 from the **Turkmen SSR** into an isolated, dynastic petro-autocracy under **Saparmurat Niyazov ("Turkmenbashi")** and the **Berdimuhamedow** family.

In the **Soviet Union**, Turkmenistan industrialized around natural gas, oil refining, and irrigated cotton along the Karakum Canal, achieving universal literacy and free healthcare, and voting 97.9 percent in favor of preserving the USSR in March 1991. After independence, Niyazov kept Soviet-style free gas, water, and electricity subsidies for households temporarily while dismantling public academies, cutting pensions, and building a bizarre personality cult financed by gas exports.

Under **Gurbanguly Berdimuhamedow** (2006 to 2022) and his son **Serdar Berdimuhamedow** (2022 to present), Ashgabat shifted its gas pipeline exports overwhelmingly toward **China**, ended free household gas, electricity, and water subsidies in 2019 amid economic crisis, and maintained forced cotton-harvest labor alongside near-total censorship.`,

  contradictions: [
    'Vast natural gas revenues fund white-marble prestige monuments in Ashgabat while working families lost free utility subsidies in 2019 and face food shortages.',
    'Absolute ban on independent trade unions, opposition parties, and free press blocks working-class organization.',
    'Heavy dependence on a single buyer (China) for pipeline gas exports leaves state revenues exposed to price and debt terms.',
    'Systemic forced labor mobilization during the annual cotton harvest persists alongside severe desert water scarcity.'
  ],

  quickFacts: [
    { label: '1991 USSR Referendum', value: '97.9 percent of Turkmen voters supported preserving the Soviet Union in March 1991 [1]' },
    { label: 'World Top-Five Gas Reserves', value: 'Giant Galkynysh gas field supplies pipelines primarily to China [2]' },
    { label: '2019 Subsidy Repeal', value: 'Ended 25 years of free household gas, electricity, and water amid economic crisis [3]' },
    { label: 'Dynastic Presidency', value: 'Gurbanguly Berdimuhamedow transferred the presidency to his son Serdar in 2022 [3]' },
  ],

  timeline: [
    {
      id: 'turkmenistan-1991-niyazov-gas-cult',
      title: '1. 1991 to 2006: Niyazov\'s Autocracy and Post-Soviet Decay',
      period: '1991 to 2006',
      categoryTag: 'collapse-or-transition',
      summary: '97.9% back USSR (1991); Niyazov turns independent Turkmenistan into a closed gas-rent autocracy.',
      details: `Following the December 1991 collapse of the USSR, former republic party chief **Saparmurat Niyazov** ("Turkmenbashi") declared "permanent neutrality" and built an absolute dictatorship. While initially preserving free household gas and water, Niyazov slashed rural healthcare, abolished pensions for tens of thousands of elderly citizens in 2006, and dismantled Soviet scientific institutions while enriching foreign construction contractors in Ashgabat. [1][2]`,
      keyFigures: ['Saparmurat Niyazov'],
      citationIds: [1, 2],
    },
    {
      id: 'turkmenistan-2007-berdimuhamedow-china-gas-present',
      title: '2. 2007 to Present: Berdimuhamedow Dynasty, China Gas Pipeline, and Subsidy Cuts',
      period: '2007 to Present',
      categoryTag: 'challenges',
      summary: 'Central Asia-China gas pipeline opens (2009); 2019 end of free utilities; 2022 father-to-son succession.',
      details: `Taking power after Niyazov's death, **Gurbanguly Berdimuhamedow** opened the Central Asia-China gas pipeline in 2009, making Beijing Turkmenistan's dominant gas customer. When global energy prices dropped after 2014, Ashgabat abolished free household gas, water, and electricity in 2019, triggering bread lines and mass labor out-migration to Turkey. In 2022, power passed dynastically to **Serdar Berdimuhamedow**. [2][3]`,
      keyFigures: ['Gurbanguly Berdimuhamedow', 'Serdar Berdimuhamedow'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Adrienne Lynn Edgar, Tribal Nation: The Making of Soviet Turkmenistan',
      publisher: 'Princeton University Press',
      year: '2004',
      excerpt: 'Historical context on the Turkmen SSR, land/water transformation, and 1991 transition.',
    },
    {
      id: 2,
      label: 'Luca Anceschi, Turkmenistan\'s Foreign Policy: Positive Neutrality and the Gas Rentier State',
      publisher: 'Routledge',
      year: '2008',
      excerpt: 'Analyzes natural gas rents, authoritarian state control, and Niyazov-era social cuts.',
    },
    {
      id: 3,
      label: 'Human Rights Watch and Eurasianet: Turkmenistan\'s 2019 Subsidy Repeal and 2022 Succession',
      url: 'https://www.hrw.org/',
      publisher: 'HRW',
      year: '2024',
      excerpt: 'Documents the end of free utility subsidies, forced cotton labor, and the 2022 dynastic transfer.',
    },
  ],
};
