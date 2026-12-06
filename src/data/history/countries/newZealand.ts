import type { CountryData } from '../types';

export const newZealandData: CountryData = {
  id: 'new-zealand',
  name: 'New Zealand (Aotearoa)',
  shortName: 'New Zealand',
  flagEmoji: '🇳🇿',
  flagUrl: '/images/flags/new-zealand.svg',
  coverImage: '/images/history/new-zealand.jpg',
  category: 'global-north',
  continent: 'Oceania',
  era: '1840 to Present',
  capital: 'Wellington',
  keyLeaders: [
    'Te Kooti and King Tāwhiao (Māori Resistance)',
    'Michael Joseph Savage',
    'Fintan Patrick Walsh',
    'David Lange',
    'Jacinda Ardern',
  ],
  governingParty: 'National-ACT-NZ First Coalition',
  governingIdeology: 'Neoliberal Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.govt.nz/',
  overviewText: `New Zealand (Aotearoa) is a British settler-colonial capitalist state forged through the violent land confiscation of **Māori** *whenua* during the New Zealand Wars, later becoming famous both for its 1930s social welfare state and its sweeping 1984 **"Rogernomics"** neoliberal privatization experiment.

After the 1840 **Treaty of Waitangi** (*Te Tiriti o Waitangi*) promised Māori sovereignty (*tino rangatiratanga*) in its Māori text while asserting British Crown rule in English, colonial militias invaded the Waikato and Taranaki in the 1860s New Zealand Wars, confiscating millions of acres for sheep and dairy monopolies. Militant dockers, miners, and shearers organized the 1913 Great Strike and 1951 Waterfront Lockout, while the 1935 First Labour Government under **Michael Joseph Savage** built free hospitals, public housing, and social security.

In 1984, Finance Minister Roger Douglas unleashed **"Rogernomics"**, rapidly privatizing state railways, forests, banks, and telecoms, slashing top taxes, and crushing union bargaining via the 1991 Employment Contracts Act. At the same time, **David Lange's** government enacted New Zealand's historic **Nuclear-Free Zone** in 1984 to 1987, breaking with US ANZUS nuclear warship visits. Today, Aotearoa faces severe housing landlordism, Māori Treaty-rights battles, and Five Eyes alignment.`,

  contradictions: [
    'Extreme private housing speculation and landlordism have created high rents, homelessness, and household debt across Auckland and Wellington.',
    'Rogernomics privatizations dismantled public railways, forestry, and union bargaining, driving widening wealth inequality since the 1980s.',
    'Māori communities continue resisting attempts by right-wing coalitions to weaken Te Tiriti o Waitangi protections and Māori public services.',
    'Membership in the US-led Five Eyes intelligence network conflicts with New Zealand\'s popular nuclear-free and independent foreign-policy tradition.'
  ],

  quickFacts: [
    { label: '1840 Treaty and Land Wars', value: 'British militias confiscated millions of acres of Māori land in the 1860s New Zealand Wars [1]' },
    { label: '1935 Welfare State', value: 'First Labour Government built state housing, free hospital care, and universal pensions [2]' },
    { label: '1984 Rogernomics Shock', value: 'Radical neoliberal privatization of public assets and union-busting Employment Contracts Act [3]' },
    { label: '1987 Nuclear-Free Zone', value: 'Banned nuclear-armed and nuclear-powered US warships, suspending ANZUS military ties [2]' },
  ],

  timeline: [
    {
      id: 'nz-1840-waitangi-land-wars',
      title: '1. 1840 to 1934: Treaty of Waitangi, Land Confiscations, and Early Unions',
      period: '1840 to 1934',
      categoryTag: 'pre-revolution',
      summary: '1840 Treaty of Waitangi; 1860s New Zealand Wars seize Māori land; 1913 Great Strike.',
      details: `Following the 1840 **Treaty of Waitangi**, British settlers flooded into Aotearoa, demanding fertile farmland. In the 1860s **New Zealand Wars**, colonial troops invaded Waikato and Taranaki against Māori defenders including the Kīngitanga movement and Parihaka's peaceful resistance, confiscating millions of acres under the 1863 Land Settlements Act. [1]

Exporting frozen lamb and wool to Britain forged a militant working class of coal miners and watersiders, who launched the 1912 Waihi strike and 1913 Great Strike before founding the New Zealand Labour Party (1916) and Communist Party (1921). [2]`,
      keyFigures: ['King Tāwhiao', 'Te Whiti o Rongomai', 'Harry Holland'],
      citationIds: [1, 2],
    },
    {
      id: 'nz-1935-welfare-1951-waterfront',
      title: '2. 1935 to 1983: The Welfare State, 1951 Waterfront Lockout, and Land Rights',
      period: '1935 to 1983',
      categoryTag: 'policies',
      summary: '1935 Labour builds state housing and free healthcare; 1951 Waterfront Lockout; 1975 Māori Land March.',
      details: `Elected during the Great Depression in 1935, **Michael Joseph Savage** created a pioneering social-democratic welfare state with universal pensions, free hospitals, and thousands of state-built homes. In 1951, conservative Prime Minister Sidney Holland deployed troops to break the 151-day **Waterfront Lockout** of dockworkers and miners. [2]

In 1975, **Whina Cooper** led the historic **Māori Land March** from Te Hāpua to Parliament ("Not one more acre of Māori land"), winning the Waitangi Tribunal to investigate colonial land theft. [1]`,
      keyFigures: ['Michael Joseph Savage', 'Whina Cooper', 'Fintan Patrick Walsh'],
      citationIds: [1, 2],
    },
    {
      id: 'nz-1984-rogernomics-nuclear-free-present',
      title: '3. 1984 to Present: Rogernomics Neoliberalism, Nuclear-Free Policy, and Māori Resistance',
      period: '1984 to Present',
      categoryTag: 'challenges',
      summary: '1984 Rogernomics privatizes public assets; 1987 Nuclear-Free Act; 2024 Hīkoi defends Te Tiriti.',
      details: `In 1984, Finance Minister Roger Douglas launched **Rogernomics**, turning New Zealand into a laboratory of rapid deregulation, state asset sell-offs, and flat-tax neoliberalism, capped by the 1991 Employment Contracts Act that halved union membership. Simultaneously, **David Lange's** government passed the **1987 Nuclear-Free Zone Act**, defying Washington's ANZUS pressure (while French agents bombed Greenpeace's *Rainbow Warrior* in Auckland in 1985). [2][3]

In November 2024, tens of thousands marched in the **Hīkoi mō te Tiriti** to Parliament against right-wing coalition bills seeking to narrow Māori Treaty rights, alongside widespread strikes by nurses and teachers. [3]`,
      keyFigures: ['David Lange', 'Roger Douglas', 'Jacinda Ardern'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ranginui Walker, Ka Whawhai Tonu Matou: Struggle Without End (Māori Resistance and Te Tiriti)',
      publisher: 'Penguin',
      year: '1990',
      excerpt: 'Foundational Māori history of the Treaty of Waitangi, 1860s land confiscations, and modern activism.',
    },
    {
      id: 2,
      label: 'Michael King, The Penguin History of New Zealand',
      publisher: 'Penguin',
      year: '2003',
      excerpt: 'Documents the 1935 welfare state, 1951 Waterfront Lockout, and 1987 Nuclear-Free policy.',
    },
    {
      id: 3,
      label: 'Jane Kelsey, The New Zealand Experiment: A World Model for Structural Adjustment? (Rogernomics)',
      publisher: 'Auckland University Press',
      year: '1995',
      excerpt: 'Critical analysis of 1984 to 1994 neoliberal privatization, union collapse, and inequality.',
    },
  ],
};
