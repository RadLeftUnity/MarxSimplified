import type { CountryData } from '../types';

export const solomonIslandsData: CountryData = {
  id: 'solomon-islands',
  name: 'Solomon Islands',
  shortName: 'Solomon Islands',
  flagEmoji: '🇸🇧',
  flagUrl: '/images/flags/solomon-islands.svg',
  coverImage: '/images/history/solomon-islands.jpg',
  category: 'global-south',
  continent: 'Oceania',
  era: '1978 to Present',
  capital: 'Honiara',
  keyLeaders: [
    'Aliki Nono\'ohimae (Maasina Rule)',
    'Peter Kenilorea',
    'Manasseh Sogavare',
    'Jeremiah Manele',
  ],
  governingParty: 'OUR Party Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://solomons.gov.sb/',
  overviewText: `Solomon Islands' modern history spans the post-WWII **Maasina Rule** anti-colonial self-governance movement against British plantation exploitation, destructive foreign logging of Melanesian rainforests, the 2003 to 2017 **Australian-led RAMSI** intervention, and recent multipolar infrastructure partnerships with China that triggered intense US and Australian geopolitical pressure.

Colonized as a British protectorate in 1893, Solomon Islanders were coerced onto Lever Brothers' copra plantations and exported as *blackbirded* indentured laborers to Queensland, Australia. After World War II's devastating Guadalcanal campaign, Malaitan and Guadalcanal villagers launched **Maasina Rule** (1944 to 1952), organizing communal strikes, tax boycotts, and village courts against British colonial rule before London jailed hundreds of leaders.

Following independence in 1978, Malaysian and transnational logging firms stripped old-growth timber while uneven regional development sparked the 1998 to 2003 Guadalcanal-Malaita conflict. Australia's **RAMSI** mission policed Honiara for fourteen years, until Prime Minister **Manasseh Sogavare** switched diplomatic recognition to Beijing in 2019 and signed a 2022 security pact, prompting Washington to reopen its embassy to counter Chinese influence in the South Pacific.`,

  contradictions: [
    'Foreign logging corporations clear-cut old-growth rainforests at unsustainable rates, destroying village water sources while leaving minimal local revenue.',
    'Australian and US pressure over Honiara\'s 2019 diplomatic recognition of Beijing and 2022 security pact exposes the islands to great-power Pacific rivalry.',
    'Acute lack of rural roads, electricity, and clinics outside Honiara drives migration and uneven development.',
    'Sea-level rise and coral bleaching directly threaten low-lying atolls and coastal fishing livelihoods.'
  ],

  quickFacts: [
    { label: 'Maasina Rule (1944 to 1952)', value: 'Grassroots anti-colonial movement organized tax boycotts and communal courts against British rule [1]' },
    { label: 'RAMSI Intervention (2003 to 2017)', value: '14-year Australian-led regional police and military mission in Honiara [2]' },
    { label: 'Foreign Timber Extraction', value: 'Log exports account for over half of merchandise exports, depleting primary forests [2]' },
    { label: '2019 Beijing Recognition', value: 'Switched ties from Taiwan to the PRC and signed a 2022 security pact amid Western alarm [3]' },
  ],

  timeline: [
    {
      id: 'solomon-1893-maasina-independence',
      title: '1. 1893 to 1978: Blackbirding, Maasina Rule, and Independence',
      period: '1893 to 1978',
      categoryTag: 'pre-revolution',
      summary: 'Lever Brothers copra plantations; 1944 Maasina Rule anti-colonial tax boycott; 1978 independence.',
      details: `Following nineteenth-century *blackbirding* (kidnapping Melanesians for Queensland sugar plantations), Britain declared a protectorate in 1893 to protect **Lever Brothers** coconut plantations. During WWII, US and Japanese armies turned Guadalcanal into a battlefield using local scouts and carriers. [1]

Inspired by wartime exposure to anti-colonial ideas, **Maasina Rule** united tens of thousands in 1944 to 1952 in a mass boycott of plantation labor and colonial head taxes, building communal farms and people's courts until British arrests broke the movement, paving the path to 1978 independence. [1]`,
      keyFigures: ['Aliki Nono\'ohimae', 'Jonathan Fifi\'i', 'Peter Kenilorea'],
      citationIds: [1],
    },
    {
      id: 'solomon-1998-tensions-ramsi',
      title: '2. 1998 to 2017: Ethnic Tensions, Logging Plunder, and Australian RAMSI',
      period: '1998 to 2017',
      categoryTag: 'challenges',
      summary: '1998 to 2003 Guadalcanal-Malaita conflict; 14-year Australian RAMSI occupation; logging boom.',
      details: `Uneven concentration of plantations and jobs on Guadalcanal sparked armed clashes between Guadalcanal and Malaitan militias in 1998 to 2003, leading to a 2000 coup and economic collapse. In 2003, Australia launched **RAMSI**, deploying troops and advisors who ran police and treasury functions until 2017 while foreign logging firms continued stripping forests. [2]`,
      keyFigures: ['Manasseh Sogavare', 'Bartholomew Ulufa\'alu'],
      citationIds: [2],
    },
    {
      id: 'solomon-2019-china-pacific-present',
      title: '3. 2019 to Present: Multipolar Infrastructure and South Pacific Geopolitics',
      period: '2019 to Present',
      categoryTag: 'policies',
      summary: '2019 switch to Beijing funds Pacific Games stadium and ports; US and Australia push back.',
      details: `In 2019, Prime Minister **Manasseh Sogavare** established diplomatic ties with the People's Republic of China, securing Belt and Road stadium, telecom, and road projects and signing a 2022 policing agreement, prompting furious US and Australian warnings against Chinese influence in the South Pacific. [3]`,
      keyFigures: ['Manasseh Sogavare', 'Jeremiah Manele'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Judith Bennett, Wealth of the Solomons: A History of a Pacific Archipelago (Maasina Rule)',
      publisher: 'University of Hawaii Press',
      year: '1987',
      excerpt: 'Covers blackbirding, Lever Brothers plantations, and the 1944 to 1952 Maasina Rule movement.',
    },
    {
      id: 2,
      label: 'Tarcisius Tara Kabutaulaka, Beyond Ethnicity: Solomon Islands Tensions and RAMSI',
      publisher: 'ANU / USP',
      year: '2001',
      excerpt: 'Analyzes land, uneven development, foreign logging, and the Australian RAMSI intervention.',
    },
    {
      id: 3,
      label: 'The Diplomat and Lowy Institute: Solomon Islands, China, and US-Australian Pacific Rivalry',
      publisher: 'Lowy / The Diplomat',
      year: '2024',
      excerpt: 'Documents Honiara\'s 2019 diplomatic shift, infrastructure deals, and 2024 elections.',
    },
  ],
};
