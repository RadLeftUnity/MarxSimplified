import type { CountryData } from '../types';

export const croatiaData: CountryData = {
  id: 'croatia',
  name: 'Republic of Croatia',
  shortName: 'Croatia',
  flagEmoji: '🇭🇷',
  flagUrl: 'https://flagcdn.com/w320/hr.png',
  category: 'global-north',
  continent: 'Europe',
  era: '1991 to Present',
  capital: 'Zagreb',
  keyLeaders: ['Franjo Tuđman', 'Ivica Račan', 'Ivo Sanader', 'Zoran Milanović', 'Andrej Plenković'],
  governingParty: 'Croatian Democratic Union (HDZ)',
  governingIdeology: 'Neoliberalism and Atlanticism',
  isHistoricState: false,
  officialGovUrl: 'https://vlada.gov.hr/en',

  counterpartInfo: {
    id: 'yugoslavia',
    name: 'Socialist Federal Republic of Yugoslavia (1945-1992)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Socialist Yugoslavia (1945-1992) built Croatia into a diversified industrial powerhouse with major shipbuilding, petrochemical, and electronics sectors alongside guaranteed worker housing, whereas post-1991 capitalist Croatia privatized social property into tycoon hands, joined NATO and the EU, and shifted heavily toward seasonal tourism.',
  },

  overviewText: `The modern Republic of Croatia emerged from the 1991 dissolution of Yugoslavia under Franjo Tuđman and the right-wing Croatian Democratic Union (HDZ). While socialist Croatia had developed a robust industrial base including shipbuilding (Uljanik, 3. Maj), pharmaceuticals (Pliva), and electrical engineering (Končar), the 1990s transition replaced workers' self-management with crony privatization (*pretvorba i privatizacija*).

Integrated into NATO in 2009, the European Union in 2013, and the Eurozone and Schengen Area in 2023, Croatia today functions as a peripheral EU member state within the Global North. Its domestic banking, telecommunications, and retail sectors are dominated by Austrian, German, and Hungarian capital, while its economy relies heavily on coastal tourism and EU structural funds rather than sovereign industrial production.`,

  contradictions: [
    'Crony privatization during the 1990s war stripped socially owned factories of assets, creating a domestic tycoon class while decimating historic industrial hubs in Rijeka, Split, and Slavonia.',
    'Heavy dependence on seasonal Adriatic tourism inflates coastal housing prices and displaces local working-class residents into precarious, low-wage service labor.',
    'Eurozone adoption in 2023 accelerated price convergence toward Western European levels while Croatian wages remained significantly below the EU average.',
    'Joining the EU single market triggered large-scale emigration of younger workers to Germany and Ireland, prompting employers to import low-wage migrant labor from South and Southeast Asia.'
  ],

  geopolitics: {
    imperialismDetails: 'Croatia is a full member of NATO, the European Union, and the Eurozone, aligning its military and foreign policy with Washington and Brussels while hosting Western European banking and retail monopolies.',
    imperialismLinks: [
      {
        label: 'Ministry of Defence of the Republic of Croatia NATO Overview',
        url: 'https://www.morh.hr/en/',
        publisher: 'Ministry of Defence of the Republic of Croatia',
        description: 'Official documentation of Croatian NATO deployments, defense procurement, and Euro-Atlantic integration.',
      },
    ],
    allies: ['European Union', 'United States', 'Germany', 'NATO Alliance'],
    enemies: ['Russian Federation'],
    regionalBlocs: ['European Union', 'NATO', 'Three Seas Initiative'],
  },

  quickFacts: [
    { label: '1990s Tycoon Privatization', value: 'Dismantled Yugoslav social ownership, transferring banks and factories to HDZ-linked oligarchs [1]' },
    { label: 'NATO and EU Integration', value: 'Joined NATO in 2009 and the EU in 2013, opening domestic markets to Western capital [2]' },
    { label: '2023 Eurozone Entry', value: 'Adopted the euro in 2023 amid inflation spikes and deep reliance on coastal tourism [3]' },
  ],

  timeline: [
    {
      id: 'croatia-1991-1999-tudjman-privatization',
      title: '1. 1991 to 1999: Independence War and Tycoon Privatization',
      period: '1991 to 1999',
      categoryTag: 'collapse-or-transition',
      summary: '1991 secession from Yugoslavia; war destruction; HDZ-directed privatization of social property.',
      details: `In June 1991, Croatia declared independence from the Socialist Federal Republic of Yugoslavia with strong diplomatic backing from Germany and Austria, igniting a four-year war that devastated eastern Slavonia and the Krajina region. Alongside the conflict, Franjo Tuđman's HDZ government passed laws converting socially owned enterprises into state property for rapid sale.

Under the banner of creating "200 wealthy families," state banks issued loans to politically connected buyers who acquired factories, hotels, and retail networks like Agrokor without investing capital. Hundreds of thousands of industrial workers lost their jobs as enterprises were liquidated or stripped of real estate. [1]`,
      keyFigures: ['Franjo Tuđman', 'Ivica Todorić', 'Hrvoje Šarinić'],
      citationIds: [1],
    },
    {
      id: 'croatia-2000-2013-eu-nato-restructuring',
      title: '2. 2000 to 2013: Foreign Banking Takeover, NATO Entry, and EU Accession',
      period: '2000 to 2013',
      categoryTag: 'policies',
      summary: 'Sale of national banks and INA; 2009 NATO membership; 2013 European Union accession.',
      details: `Following Tuđman's death, successive center-left and center-right governments accelerated neoliberal restructuring to meet European Union accession criteria. Croatia sold off its major commercial banks (Zagrebačka banka, Privredna banka Zagreb) to Italian and Austrian groups, transferred Croatian Telecom to Deutsche Telekom, and sold a controlling stake in the national oil company INA to Hungary's MOL.

Croatia entered NATO in April 2009 and became the 28th member of the European Union in July 2013. As EU competition rules banned state subsidies to heavy industry, historic shipyards such as Uljanik and 3. Maj faced severe downsizing and eventual collapse. [2]`,
      keyFigures: ['Ivica Račan', 'Ivo Sanader', 'Jadranka Kosor'],
      citationIds: [2],
    },
    {
      id: 'croatia-2014-present-eurozone-tourism',
      title: '3. 2014 to Present: Eurozone Integration, Tourism Dependency, and Labor Exodus',
      period: '2014 to Present',
      categoryTag: 'policies',
      summary: '2017 Agrokor collapse; 2023 Eurozone and Schengen entry; inflation and demographic decline.',
      details: `In 2017, the debt-ridden Agrokor conglomerate collapsed, exposing the fragility of Croatia's post-socialist tycoon capitalism and prompting a state-managed restructuring backed by foreign bondholders. Under Prime Minister Andrej Plenković, Croatia adopted the euro and entered the Schengen Area in January 2023, deepening its integration into the Western European core.

Today, tourism accounts for roughly one-fifth of GDP, driving severe housing shortages in coastal cities and speculative short-term rentals. With over 400,000 citizens having emigrated since EU accession, employers increasingly rely on low-wage imported labor from Nepal, India, and the Philippines to staff hospitality and construction sectors. [2][3]`,
      keyFigures: ['Andrej Plenković', 'Zoran Milanović', 'Ivica Todorić'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "studies-crony-capitalism-and-privatization-in-post-socialist-cro"
    },
    {
      "id": 2,
      "citationId": "europe-croatia-in-the-european-union-dependent-development-and-d"
    },
    {
      "id": 3,
      "citationId": "zagreb-eurozone-accession-housing-financialization-and-labor-mig"
    }
  ],
};
