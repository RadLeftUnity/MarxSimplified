import type { CountryData } from '../types';

export const saoTomeAndPrincipeData: CountryData = {
  id: 'sao-tome-and-principe',
  name: 'São Tomé and Príncipe',
  shortName: 'São Tomé and Príncipe',
  flagEmoji: '🇸🇹',
  flagUrl: '/images/flags/sao-tome-and-principe.svg',
  coverImage: '/images/history/sao-tome-and-principe.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1975 to Present',
  capital: 'São Tomé',
  keyLeaders: [
    'Rei Amador (1595 Slave Revolt)',
    'Manuel Pinto da Costa (MLSTP)',
    'Miguel Trovoada',
    'Patrice Trovoada',
  ],
  governingParty: 'Independent Democratic Action (ADI)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.st/',
  overviewText: `São Tomé and Príncipe's history exemplifies Portuguese plantation colonialism (from the sixteenth-century **Rei Amador** enslaved uprising to the **1953 Batepá Massacre** on cocoa *roça* estates), followed by **Manuel Pinto da Costa's MLSTP** socialist-oriented independence in 1975 and subsequent 1990s IMF structural adjustment.

Colonized by Portugal in the late 1400s as the world's first major sugar-plantation slave colony, the islands became a giant cocoa exporter in the nineteenth century under brutal *roça* estates worked by coerced Angolan, Mozambican, and Cape Verdean *serviçais*. In February 1953, when Portuguese governor Carlos Gorgulho tried to force free native *Forros* into plantation labor, mass resistance erupted; colonial troops massacred hundreds in the **Batepá Massacre**.

Achieving independence in July 1975 under the **Movement for the Liberation of São Tomé and Príncipe (MLSTP)**, **Manuel Pinto da Costa** nationalized the Portuguese *roças*, expanded free schools and clinics with Cuban and Soviet solidarity, and resisted cocoa-price shocks until 1980s IMF debt forced multiparty privatization in 1990 to 1991.`,

  contradictions: [
    'Cocoa export dependency and imported food reliance expose working families to severe inflation and foreign-aid dependency.',
    'Privatization of the nationalized roça plantations after 1990 dismantled state agricultural support without building domestic food sovereignty.',
    'Hopes for offshore Gulf of Guinea oil reserves triggered foreign exploration deals without delivering sustained revenues.',
    'Frequent electricity blackouts and limited port/infrastructure capacity constrain local jobs and drive youth emigration.'
  ],

  quickFacts: [
    { label: '1595 Rei Amador Revolt', value: 'Enslaved Africans seized most of São Tomé island in a landmark anti-slavery uprising [1]' },
    { label: '1953 Batepá Massacre', value: 'Portuguese troops slaughtered hundreds of protesting islanders resisting forced roça labor [1]' },
    { label: '1975 MLSTP Independence', value: 'Manuel Pinto da Costa nationalized Portuguese cocoa plantations and expanded public literacy [2]' },
    { label: '1990s IMF Transition', value: 'Debt crisis forced privatization of state roças and reliance on cocoa and foreign aid [2]' },
  ],

  timeline: [
    {
      id: 'sao-tome-1595-roca-batepa',
      title: '1. 1595 to 1974: Slave Plantations, Cocoa Roças, and the 1953 Batepá Massacre',
      period: '1595 to 1974',
      categoryTag: 'pre-revolution',
      summary: 'Rei Amador\'s 1595 slave revolt; Portuguese cocoa roças exploit serviçais; 1953 Batepá Massacre.',
      details: `As Portugal's earliest sugar-slave laboratory, São Tomé saw **Rei Amador** lead a major enslaved insurrection in 1595. After sugar shifted to Brazil, nineteenth-century Portuguese planters built vast cocoa *roças* reliant on kidnapped and indentured *serviçais* from Angola and Cabo Verde, exposing a global scandal that prompted British chocolate boycotts in 1909. [1]

In February 1953, when Portuguese officials tried to force *Forro* citizens onto the *roças*, protests broke out at Batepá; colonial militias slaughtered hundreds, giving birth to the anti-colonial **MLSTP** movement. [1]`,
      keyFigures: ['Rei Amador', 'Alda Graça do Espírito Santo'],
      citationIds: [1],
    },
    {
      id: 'sao-tome-1975-mlstp-nationalizations',
      title: '2. 1975 to 1990: MLSTP Independence and Nationalized Roça Cooperatives',
      period: '1975 to 1990',
      categoryTag: 'revolution',
      summary: 'MLSTP nationalizes foreign cocoa plantations (1975), expands education and health with Cuban aid.',
      details: `Winning independence on July 12, 1975, President **Manuel Pinto da Costa** and the **MLSTP** nationalized the abandoned Portuguese *roças* into state agricultural enterprises, broadened access to schooling and healthcare with Cuban teachers and doctors, and included poet-activist **Alda Graça do Espírito Santo** in national leadership. [2]

However, departing Portuguese managers sabotaged machinery, global cocoa prices fell, and lack of agricultural inputs pushed the state into IMF structural adjustment by the late 1980s. [2]`,
      keyFigures: ['Manuel Pinto da Costa', 'Alda Graça do Espírito Santo'],
      citationIds: [2],
    },
    {
      id: 'sao-tome-1991-imf-present',
      title: '3. 1991 to Present: Privatization, Aid Dependency, and Energy Struggles',
      period: '1991 to Present',
      categoryTag: 'challenges',
      summary: 'Multiparty IMF reforms break up state roças; persistent poverty, power shortages, and cocoa vulnerability.',
      details: `Following 1991 multiparty elections, state *roças* were broken up and leased privately under World Bank programs. Hopes of an offshore oil bonanza in the Nigeria-São Tomé Joint Development Zone failed to materialize, leaving the islands heavily reliant on cocoa, foreign aid, and IMF credit facilities amid frequent fuel and electricity shortages. [2]`,
      keyFigures: ['Miguel Trovoada', 'Patrice Trovoada'],
      citationIds: [2],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Gerhard Seibert, Comrades, Clients and Cousins: Colonialism, Socialism and Democratization in São Tomé and Príncipe',
      publisher: 'Brill',
      year: '2006',
      excerpt: 'Comprehensive political economy of Portuguese cocoa roças, the 1953 Batepá Massacre, and MLSTP.',
    },
    {
      id: 2,
      label: 'Tony Hodges and Malyn Newitt, São Tomé and Príncipe: From Plantation Colony to Microstate',
      publisher: 'Westview Press',
      year: '1988',
      excerpt: 'Documents post-1975 roça nationalizations, Cuban solidarity, and 1980s cocoa-price crisis.',
    },
  ],
};
