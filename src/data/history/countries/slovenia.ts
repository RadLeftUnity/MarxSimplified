import type { CountryData } from '../types';

export const sloveniaData: CountryData = {
  id: 'slovenia',
  name: 'Republic of Slovenia',
  shortName: 'Slovenia',
  flagEmoji: '🇸🇮',
  flagUrl: 'https://flagcdn.com/w320/si.png',
  category: 'global-north',
  continent: 'Europe',
  era: '1991 to Present',
  capital: 'Ljubljana',
  keyLeaders: ['Milan Kučan', 'Janez Drnovšek', 'Janez Janša', 'Borut Pahor', 'Robert Golob'],
  governingParty: 'Freedom Movement (Gibanje Svoboda) Coalition',
  governingIdeology: 'Social Liberalism and European Integration',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.si/en/',

  counterpartInfo: {
    id: 'yugoslavia',
    name: 'Socialist Federal Republic of Yugoslavia (1945-1992)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Socialist Yugoslavia (1945-1992) developed Slovenia into the federation\'s most industrialized republic with strong socialized enterprises and universal housing, whereas post-1991 capitalist Slovenia integrated into the EU and Eurozone, privatized major banks and manufacturers under troika pressure, and operates today as an export-oriented supplier to German industry.',
  },

  overviewText: `Slovenia was the wealthiest and most industrialized republic of the Socialist Federal Republic of Yugoslavia, benefiting from tariff-protected access to the entire Yugoslav internal market. In June 1991, backed by Germany and Austria, Ljubljana declared independence, triggering the brief Ten-Day War and initiating the broader breakup of Yugoslavia.

Unlike Eastern European states that underwent immediate shock therapy, Slovenia initially pursued a gradualist capitalist transition that preserved state stakes in key banks and enterprises. However, following its 2004 accession to NATO and the European Union and 2007 entry into the Eurozone, the 2008 global financial crisis exposed deep corporate debt. Under European Commission and ECB pressure in 2013, Slovenia executed sweeping privatizations, selling off national banks, airlines, and flagship manufacturers such as Gorenje to foreign capital.`,

  contradictions: [
    'Initial gradualist transition preserved state-owned enterprises until the 2013 banking crisis forced a wave of EU-mandated privatizations and austerity.',
    'Deep integration into German and Austrian manufacturing supply chains leaves Slovenian industrial workers vulnerable to Western European recessions.',
    'Speculative real estate investment and short-term tourist rentals in Ljubljana and coastal towns have created an acute housing affordability crisis for young workers.',
    'Recurring tension between progressive anti-austerity movements (such as Levica) and right-wing nationalist currents led by Janez Janša shapes domestic class politics.'
  ],

  geopolitics: {
    imperialismDetails: 'Slovenia is a member of the European Union, NATO, and the Eurozone, functioning as a high-value manufacturing subcontracting hub for German industrial capital while participating in NATO military missions.',
    imperialismLinks: [
      {
        label: 'Ministry of Defence of the Republic of Slovenia NATO Policy',
        url: 'https://www.gov.si/en/state-authorities/ministries/ministry-of-defence/',
        publisher: 'Government of the Republic of Slovenia',
        description: 'Official documentation of Slovenian NATO commitments, EU defense cooperation, and security policy.',
      },
    ],
    allies: ['European Union', 'Germany', 'Austria', 'United States', 'NATO Alliance'],
    enemies: ['Russian Federation'],
    regionalBlocs: ['European Union', 'Eurozone', 'NATO'],
  },

  quickFacts: [
    { label: '1991 Ten-Day War', value: 'First republic to secede from Yugoslavia in June 1991 with German diplomatic support [1]' },
    { label: '2004 EU and NATO Entry', value: 'Joined both blocs in 2004 and adopted the euro in 2007 [2]' },
    { label: '2013 Troika Privatization', value: 'EU pressure after the banking crisis forced the sale of Mercator, NKBM, and Gorenje [3]' },
  ],

  timeline: [
    {
      id: 'slovenia-1991-2003-gradualism',
      title: '1. 1991 to 2003: Secession from Yugoslavia and Gradualist Capitalist Transition',
      period: '1991 to 2003',
      categoryTag: 'collapse-or-transition',
      summary: 'June 1991 independence; Ten-Day War; gradualist privatization preserving domestic ownership.',
      details: `On June 25, 1991, Slovenia declared independence from the SFRY, resulting in the Ten-Day War against the Yugoslav People's Army before the Brioni Agreement brokered a withdrawal. Having lost its protected Yugoslav domestic market, Slovenia reoriented exports rapidly toward Germany, Austria, and Italy.

Under Prime Minister Janez Drnovšek, Ljubljana avoided immediate shock therapy, distributing ownership certificates to citizens while keeping major banks (NLB, NKBM), telecommunications, and energy utilities under state or domestic managerial control. This neo-corporatist model temporarily cushioned unemployment and preserved collective bargaining structures. [1]`,
      keyFigures: ['Milan Kučan', 'Janez Drnovšek', 'Lojze Peterle'],
      citationIds: [1],
    },
    {
      id: 'slovenia-2004-2013-eurozone-crisis',
      title: '2. 2004 to 2013: EU and NATO Integration, Banking Crisis, and Forced Privatization',
      period: '2004 to 2013',
      categoryTag: 'policies',
      summary: '2004 EU and NATO entry; 2007 Eurozone adoption; 2013 EU-mandated austerity and asset sales.',
      details: `Slovenia joined NATO and the European Union in 2004, becoming the first post-socialist state to adopt the euro in January 2007. Cheap credit from Eurozone banks fueled a domestic construction and management-buyout bubble that collapsed during the 2008 to 2012 global financial crisis.

To avoid a formal EU-IMF bailout in 2013, Ljubljana recapitalized its state banks at massive public cost, enacted austerity cuts, and agreed to European Commission demands to privatize 15 major state-owned companies. Flagship firms including retail giant Mercator, Elan, Adria Airways, and later appliance maker Gorenje were sold to foreign conglomerates. [2][3]`,
      keyFigures: ['Janez Janša', 'Borut Pahor', 'Alenka Bratušek'],
      citationIds: [2, 3],
    },
    {
      id: 'slovenia-2014-present-supply-chain-housing',
      title: '3. 2014 to Present: German Supply-Chain Integration and Cost-of-Living Pressures',
      period: '2014 to Present',
      categoryTag: 'challenges',
      summary: '2020-2022 anti-Janša protests; rise of Levica; housing crisis and industrial export dependency.',
      details: `Following the 2012 to 2013 anti-austerity Maribor and Ljubljana uprisings, the socialist party Levica (The Left) entered parliament and later joined Robert Golob's governing coalition in 2022 after mass bicycle protests ousted Janez Janša's right-wing government.

Despite relatively strong social protections compared to other post-Yugoslav states, Slovenia faces rising housing costs in Ljubljana, underfunded public healthcare, and tight dependence on German automotive and industrial demand. Labor shortages have increasingly been met by hiring workers from Bosnia and Herzegovina, Serbia, and Asia on precarious contracts. [2][3]`,
      keyFigures: ['Robert Golob', 'Janez Janša', 'Luka Mesec'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "economies-yugoslavias-breakup-and-slovenias-gradualist-transitio"
    },
    {
      "id": 2,
      "citationId": "critique-the-rise-and-fall-of-slovenian-neo-corporatism-under-eu"
    },
    {
      "id": 3,
      "citationId": "etui-foreign-capital-and-industrial-subcontracting-in-slovenia"
    }
  ],
};
