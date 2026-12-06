import type { CountryData } from '../types';

export const falklandIslandsData: CountryData = {
  id: 'falkland-islands',
  name: 'Falkland Islands (Islas Malvinas)',
  shortName: 'Falkland Islands',
  flagEmoji: '🇫🇰',
  flagUrl: '/images/flags/falkland-islands.svg',
  coverImage: '/images/history/falkland-islands.jpg',
  category: 'global-north',
  categories: ['global-north', 'global-south'],
  continent: 'South America',
  era: '1833 to Present',
  capital: 'Stanley',
  keyLeaders: [
    'Luis Vernet (1829 Argentine Settlement)',
    'Margaret Thatcher (1982 UK War)',
    'Leopoldo Galtieri (1982 Junta)',
  ],
  governingParty: 'British Overseas Territory (Claimed by Argentina)',
  governingIdeology: 'British Colonial Territory',
  isHistoricState: false,
  officialGovUrl: 'https://www.falklands.gov.fk/',
  overviewText: `The **Falkland Islands (Islas Malvinas)** are a British-controlled South Atlantic archipelago claimed by **Argentina** and listed by the United Nations Special Committee on Decolonization, famous for the **1982 Falklands/Malvinas War**, a conflict exploited by both Margaret Thatcher's crisis-ridden neoliberal government and Argentina's US-backed military junta.

Following Spanish rule and an early Argentine settlement under Luis Vernet in the 1820s, Britain expelled Argentine officials by naval force in **1833** and established a sheep-ranching colony dominated for over a century by the London-based **Falkland Islands Company**, alongside coaling stations for the Royal Navy.

In April 1982, facing mass labor strikes and economic collapse at home, Argentina's **Leopoldo Galtieri** military junta seized the islands to rally nationalist distraction. British Prime Minister **Margaret Thatcher** (whose approval ratings had plunged over deindustrialization and mass unemployment) dispatched a massive Royal Navy task force (aided by US intelligence and Ascension Island logistics), sinking the *ARA General Belgrano* and retaking Stanley in June 1982, cementing Thatcher's neoliberal dominance in Britain while accelerating the junta's fall in Argentina. Today, Britain maintains the heavily fortified **RAF Mount Pleasant** military base alongside squid-fishing and offshore oil licensing.`,

  contradictions: [
    'Listed by the UN as a Non-Self-Governing Territory with an unresolved sovereignty dispute between Britain and Argentina.',
    'Britain maintains the fortified RAF Mount Pleasant garrison, projecting NATO-aligned naval power over South Atlantic sea lanes and Antarctic claims.',
    'British unilateral licensing of squid fisheries and offshore oil exploration (Sea Lion field) clashes with Argentine and South American regional sovereignty.',
    'For over a century, the London-owned Falkland Islands Company monopolized sheep land, shipping, and retail.'
  ],

  quickFacts: [
    { label: '1833 British Seizure', value: 'Royal Navy expelled Argentine authorities and established a British sheep-farming colony [1]' },
    { label: '1982 War', value: '74-day war killed 649 Argentine and 255 British personnel, boosting Thatcher and toppling Galtieri [2]' },
    { label: 'RAF Mount Pleasant', value: 'Heavily fortified British military airbase and garrison guarding South Atlantic sea lanes [2]' },
    { label: 'UN Decolonization List', value: 'Remains on the UN Special Committee on Decolonization list of disputed territories [3]' },
  ],

  timeline: [
    {
      id: 'malvinas-1833-falkland-company',
      title: '1. 1833 to 1981: British Seizure and the Falkland Islands Company',
      period: '1833 to 1981',
      categoryTag: 'pre-revolution',
      summary: 'Britain expels Argentine settlement in 1833; London-based Falkland Islands Company monopolizes sheep and shipping.',
      details: `After Spanish withdrawal, Buenos Aires appointed Luis Vernet as governor in 1829 before the British sloop *HMS Clio* expelled Argentine officials in January **1833** and planted British settlers. For more than a century, the London-chartered **Falkland Islands Company** owned most sheep pasture, controlled local retail, and shipped wool solely to Britain while London ignored Argentine protests. [1]`,
      keyFigures: ['Luis Vernet', 'Antonio "El Gaucho" Rivero'],
      citationIds: [1],
    },
    {
      id: 'malvinas-1982-war-thatcher-galtieri',
      title: '2. 1982: The Falklands/Malvinas War and Imperialist Politics',
      period: '1982',
      categoryTag: 'challenges',
      summary: 'Galtieri\'s failing junta seizes islands; Thatcher uses war (with US backing) to revive neoliberal hegemony.',
      details: `In April 1982, Argentina's hated **Operation Condor** military junta under **Leopoldo Galtieri** (reeling from CGT general strikes) occupied the islands. British Prime Minister **Margaret Thatcher** seized the opportunity to project imperial nostalgia amid mass British unemployment, deploying a Royal Navy armada backed by US Sidewinder missiles and satellite intelligence. [2]

After the British submarine sinking of the *ARA General Belgrano* outside the exclusion zone (killing 323 Argentine sailors) and fierce fighting on East Falkland, Argentine forces surrendered in June 1982. The defeat hastened the collapse of Argentina's dictatorship while handing Thatcher the patriotic wave used to crush the 1984 to 1985 UK Miners' Strike. [2]`,
      keyFigures: ['Margaret Thatcher', 'Leopoldo Galtieri'],
      citationIds: [2],
    },
    {
      id: 'malvinas-1983-mount-pleasant-present',
      title: '3. 1983 to Present: Militarized Garrison, Squid Fisheries, and Oil Claims',
      period: '1983 to Present',
      categoryTag: 'challenges',
      summary: 'RAF Mount Pleasant base built; 2013 settler referendum; ongoing Argentine and UN decolonization dispute.',
      details: `Following 1982, London built the giant **RAF Mount Pleasant** military base and licensed lucrative South Atlantic squid fisheries alongside offshore oil exploration. While island residents voted 99.8 percent to remain a British Overseas Territory in a 2013 referendum, Argentina, Mercosur, CELAC, and the African Union continue backing peaceful diplomatic negotiations over decolonization and Malvinas sovereignty. [3]`,
      keyFigures: ['Margaret Thatcher'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Lawrence Freedman, The Official History of the Falklands Campaign (1833 Seizure and Sovereignty Dispute)',
      publisher: 'Routledge',
      year: '2005',
      excerpt: 'Covers the 1833 British seizure, the Falkland Islands Company, and 1960s UN Resolution 2065.',
    },
    {
      id: 2,
      label: 'Anthony Barnett, Iron Britannia (Thatcher\'s 1982 War and Neoliberalism)',
      publisher: 'Allison and Busby',
      year: '1982',
      excerpt: 'Classic British socialist analysis of how Thatcher weaponized the 1982 war to consolidate neoliberalism.',
    },
    {
      id: 3,
      label: 'United Nations Special Committee on Decolonization: Question of the Falkland Islands (Malvinas)',
      url: 'https://www.un.org/dppa/decolonization/',
      publisher: 'United Nations',
      year: '2024',
      excerpt: 'Annual UN decolonization resolutions calling for bilateral sovereignty negotiations.',
    },
  ],
};
