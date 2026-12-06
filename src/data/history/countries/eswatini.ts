import type { CountryData } from '../types';

export const eswatiniData: CountryData = {
  id: 'eswatini',
  name: 'Eswatini',
  shortName: 'Eswatini',
  flagEmoji: '🇸🇿',
  flagUrl: '/images/flags/eswatini.svg',
  coverImage: '/images/history/eswatini.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1968 to Present',
  capital: 'Mbabane / Lobamba',
  keyLeaders: [
    'Ambrose Zwane',
    'King Sobhuza II',
    'King Mswati III',
    'Mario Masuku (PUDEMO)',
    'Thulani Maseko',
  ],
  governingParty: 'Absolute Monarchy (Tinkhundla System)',
  governingIdeology: 'Capitalism (Feudal-Capitalist Monarchy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.sz/',
  overviewText: `Eswatini (formerly Swaziland) is Africa's last absolute monarchy, where feudal royal land control merges seamlessly with South African and British corporate sugar, timber, and mining capital, sparking heroic working-class and youth resistance led by **PUDEMO** and the **TUCOSWA** trade union federation.

Placed under British protectorate rule in 1903 after Boer and British land speculators carved up Swazi grazing lands, Swaziland gained independence in 1968 under **King Sobhuza II**. When the progressive **Ngwane National Liberatory Congress (NNLC)** led by **Ambrose Zwane** won seats in the 1972 election, Sobhuza II suspended the constitution in April 1973, banned all political parties, and imposed absolute royal decree.

Under **King Mswati III** (1986 to present), the royal investment conglomerate **Tibiyo TakaNgwane** holds vast untaxed stakes in sugar plantations, soft-drink bottling, and telecoms alongside foreign agribusiness while most citizens live in poverty and battle one of the world's highest HIV burdens. In June 2021, mass pro-democracy strikes and protests erupted nationwide, met with live army fire killing dozens; human rights lawyer **Thulani Maseko** was assassinated in January 2023.`,

  contradictions: [
    'King Mswati III\'s absolute monarchy and royal holding company Tibiyo TakaNgwane accumulate vast wealth while over half the population lives below the poverty line.',
    'The 1973 royal decree continues to ban political parties from contesting elections under the Tinkhundla system.',
    'Sugar and timber plantation workers face low wages and police crackdowns on TUCOSWA union strikes.',
    'Economic dependence on South African customs revenue (SACU) and electricity imports leaves Eswatini structurally tied to regional capital.'
  ],

  quickFacts: [
    { label: '1973 Royal Decree', value: 'King Sobhuza II repealed the constitution and banned all political parties after NNLC gains [1]' },
    { label: 'Tibiyo TakaNgwane', value: 'Royal conglomerate owns lucrative shares in sugar, timber, and mining corporations [2]' },
    { label: 'PUDEMO and TUCOSWA', value: 'Proscribed democratic movement and trade unions lead anti-monarchy general strikes [2]' },
    { label: '2021 Pro-Democracy Uprising', value: 'Army crushed nationwide protests with live ammunition, killing dozens [3]' },
  ],

  timeline: [
    {
      id: 'eswatini-1903-land-1973-decree',
      title: '1. 1903 to 1973: Colonial Land Partition, Independence, and the 1973 Royal Coup',
      period: '1903 to 1973',
      categoryTag: 'pre-revolution',
      summary: 'British concessions strip two-thirds of Swazi land; 1968 independence; 1973 royal decree bans parties.',
      details: `Under British protectorate rule, two-thirds of Swaziland's land was alienated to European settlers, timber firms, and South African mining concessions, forcing Swazis into migrant labor. In the 1960s, sugarcane and asbestos strikes fueled **Ambrose Zwane's NNLC**. [1]

After independence in 1968, the NNLC won three parliamentary seats in 1972. Fearing progressive labor politics, **King Sobhuza II** staged a royal self-coup in April 1973, abolishing the constitution, outlawing all political parties, and detaining opposition leaders without trial. [1]`,
      keyFigures: ['Ambrose Zwane', 'King Sobhuza II'],
      citationIds: [1],
    },
    {
      id: 'eswatini-1986-mswati-pudemo-unions',
      title: '2. 1986 to 2020: King Mswati III, Tibiyo Monopolies, and Union Strikes',
      period: '1986 to 2020',
      categoryTag: 'challenges',
      summary: 'Mswati III rules by decree through Tibiyo TakaNgwane while PUDEMO and unions wage general strikes.',
      details: `Crowned in 1986, **King Mswati III** preserved the 1973 ban on parties while expanding the royal **Tibiyo TakaNgwane** conglomerate's tax-exempt joint ventures with British and South African sugar and beverage firms. [2]

Workers and students formed the **People's United Democratic Movement (PUDEMO)** in 1983 under **Mario Masuku**, launching repeated general strikes in the 1990s and 2000s alongside **COSATU** solidarity blockades at the South African border. [2]`,
      keyFigures: ['King Mswati III', 'Mario Masuku'],
      citationIds: [2],
    },
    {
      id: 'eswatini-2021-uprising-present',
      title: '3. 2021 to Present: The 2021 Uprising and Assassination of Thulani Maseko',
      period: '2021 to Present',
      categoryTag: 'challenges',
      summary: '2021 pro-democracy protests met with lethal army repression; 2023 murder of Thulani Maseko.',
      details: `In June 2021, following police brutality and economic despair, youth, bus drivers, and workers launched the largest uprising in Eswatini's history, demanding an elected prime minister and the end of absolute monarchy. Security forces fired live rounds across Manzini and Mbabane, killing dozens and arresting pro-democracy MPs. [3]

In January 2023, prominent human rights lawyer and Multi-Stakeholder Forum chair **Thulani Maseko** was assassinated at his home hours after Mswati III threatened critics, yet unions and PUDEMO continue organizing for a democratic republic. [3]`,
      keyFigures: ['Thulani Maseko', 'Bacede Mabuza'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Hugh Macmillan, Swaziland: Decolonisation and the Triumph of "Tradition"',
      publisher: 'Journal of Modern African Studies',
      year: '1985',
      excerpt: 'Analyzes colonial land concessions, NNLC labor politics, and the 1973 royal decree.',
    },
    {
      id: 2,
      label: 'John Daniel and Marisha Maré, Swaziland: Tibiyo TakaNgwane and Labor Resistance',
      publisher: 'South African Labour Bulletin / ROAPE',
      year: '2007',
      excerpt: 'Documents royal corporate holdings, PUDEMO, and TUCOSWA union struggles.',
    },
    {
      id: 3,
      label: 'Amnesty International and Human Rights Watch: Eswatini\'s 2021 Crackdown and Thulani Maseko',
      url: 'https://www.amnesty.org/',
      publisher: 'Amnesty International',
      year: '2024',
      excerpt: 'Covers the June 2021 lethal army crackdown and the 2023 assassination of Thulani Maseko.',
    },
  ],
};
