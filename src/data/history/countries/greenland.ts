import type { CountryData } from '../types';

export const greenlandData: CountryData = {
  id: 'greenland',
  name: 'Greenland (Kalaallit Nunaat)',
  shortName: 'Greenland',
  flagEmoji: '🇬🇱',
  flagUrl: '/images/flags/greenland.svg',
  coverImage: '/images/history/greenland.jpg',
  category: 'global-south',
  categories: ['global-south', 'global-north'],
  continent: 'North America',
  era: '1721 to Present',
  capital: 'Nuuk',
  keyLeaders: [
    'Jonathan Motzfeldt',
    'Lars-Emil Johansen',
    'Kuupik Kleist',
    'Múte Bourup Egede',
  ],
  governingParty: 'Inuit Ataqatigiit (IA) and Siumut Coalition',
  governingIdeology: 'Social Democracy',
  isHistoricState: false,
  officialGovUrl: 'https://naalakkersuisut.gl/',
  overviewText: `Greenland (Kalaallit Nunaat) is an Indigenous Inuit nation subjected to over three centuries of Danish colonialism and Cold War US military occupation, currently navigating struggles for full independence, resource sovereignty, and resistance against imperialist annexation pressure.

Danish-Norwegian colonization began in 1721, followed by the Royal Greenland Trading Department (KGH) monopoly that locked Inuit hunters and fishers into colonial price controls. In 1953, Denmark formally abolished Greenland's colonial status on paper to avoid UN decolonization oversight while pursuing forced assimilation, including separating Inuit children from families and subjecting thousands of Inuit women to involuntary birth control.

During the Cold War, Washington turned northern Greenland into a nuclear bomber and radar outpost under the 1951 US-Denmark Defense Agreement, forcibly evicting the Inughuit community from Uummannaq in 1953 to expand **Thule Air Base** (now Pituffik Space Base). Greenland won Home Rule in 1979, exited the European Economic Community in 1985 to protect its fisheries, and expanded Self-Government in 2009 while confronting Western mining corporations and renewed US imperial threats.`,

  contradictions: [
    'Denmark continues to control Greenland\'s foreign policy, defense, and monetary framework while an annual block grant maintains structural economic dependency.',
    'US military occupation at Pituffik Space Base and repeated US imperialist proposals to buy or annex Greenland threaten Indigenous sovereignty.',
    'Transnational mining corporations target Greenland\'s rare-earth minerals and uranium deposits, clashing with environmental protection and local communities.',
    'Rapid Arctic ice melt accelerates imperialist competition over northern shipping lanes and untapped fossil fuel reserves.'
  ],

  quickFacts: [
    { label: '1776 KGH Trade Monopoly', value: 'Danish Crown monopoly controlled all trade with Greenland until 1950 [1]' },
    { label: '1953 Thule Eviction', value: 'Inughuit families were forcibly relocated from Uummannaq for US nuclear airbase expansion [2]' },
    { label: '1985 EEC Exit', value: 'Greenland became the first territory to vote to leave the European Economic Community to defend fisheries [3]' },
    { label: '2009 Self-Government Act', value: 'Recognized Kalaallit as a distinct people with the legal right to full independence [3]' },
  ],

  timeline: [
    {
      id: 'greenland-1721-danish-colonial-monopoly',
      title: '1. 1721 to 1952: Danish Colonization and the Royal Trade Monopoly',
      period: '1721 to 1952',
      categoryTag: 'pre-revolution',
      summary: 'Danish mission and KGH monopoly extract surplus from Inuit seal and whale harvests.',
      details: `Following millennia of Inuit stewardship across Kalaallit Nunaat, Danish-Norwegian missionary Hans Egede established a colonial settlement near Nuuk in 1721. In 1776, Copenhagen established the Royal Greenland Trading Department (KGH), imposing a total state monopoly over imports and exports. [1]

Colonial administrators bought seal skins, whale blubber, and fish at fixed low prices while selling European goods at marked-up rates, keeping Inuit communities dependent on colonial trading posts. During World War II, US troops occupied Greenland after Nazi Germany invaded Denmark, establishing airfields and weather stations that permanently drew the island into Washington's strategic sphere. [2]`,
      keyFigures: ['Hans Egede', 'Hinrich Rink'],
      citationIds: [1, 2],
    },
    {
      id: 'greenland-1953-assimilation-thule-base',
      title: '2. 1953 to 1978: Forced Assimilation, Thule Eviction, and Cold War Militarization',
      period: '1953 to 1978',
      categoryTag: 'challenges',
      summary: 'Denmark integrates Greenland as a county to bypass UN decolonization; US expands Thule Air Base.',
      details: `In 1953, Denmark amended its constitution to declare Greenland an overseas county rather than a colony, shielding Copenhagen from United Nations decolonization mandates. Under the guise of modernization, Danish authorities launched aggressive assimilation programs, including the 1951 removal of Inuit children to Denmark and the 1960s to 1970s spiral campaign in which Danish doctors implanted intrauterine devices in thousands of Inuit women and girls without consent. [1]

Simultaneously, the 1951 US-Denmark Defense Agreement allowed Washington to build **Thule Air Base** in northern Greenland. In 1953, Danish authorities forcibly evicted the Inughuit population of Uummannaq at four days' notice to expand US missile and nuclear bomber runways, and in 1968 a US B-52 bomber carrying four hydrogen bombs crashed on sea ice near Thule, contaminating local workers and hunters. [2]`,
      keyFigures: ['Aleqa Hammond', 'Jonathan Motzfeldt'],
      citationIds: [1, 2],
    },
    {
      id: 'greenland-1979-home-rule-eec-exit',
      title: '3. 1979 to 2008: Home Rule, Socialist Organizing, and Exiting the EEC',
      period: '1979 to 2008',
      categoryTag: 'revolution',
      summary: '1979 Home Rule; founding of Inuit Ataqatigiit; 1985 withdrawal from the European Economic Community.',
      details: `Anti-colonial anger fueled the rise of Greenlandic left and nationalist movements, notably **Siumut** and the democratic socialist **Inuit Ataqatigiit (IA)**, founded in 1978 to demand full self-determination and an end to Danish economic control. Mass pressure forced Denmark to grant Home Rule in 1979. [3]

When Denmark joined the European Economic Community (EEC) in 1973, Greenland was pulled in against the wishes of over 70 percent of Greenlandic voters, exposing local waters to European industrial fishing fleets. After winning Home Rule, Greenland held a 1982 referendum and formally withdrew from the EEC in 1985, asserting sovereign control over its marine resources. [3]`,
      keyFigures: ['Jonathan Motzfeldt', 'Lars-Emil Johansen', 'Finn Lynge'],
      citationIds: [3],
    },
    {
      id: 'greenland-2009-self-government-arctic-imperialism',
      title: '4. 2009 to Present: Self-Government, Resource Struggles, and US Imperial Pressure',
      period: '2009 to Present',
      categoryTag: 'challenges',
      summary: '2009 Self-Government Act recognizes right to independence; resistance to uranium mining and US annexation threats.',
      details: `The 2009 Self-Government Act transferred control of policing, courts, and natural resources to Nuuk and recognized the Greenlandic people's right to independence under international law. However, Denmark retains authority over foreign affairs and defense, and the economy still relies on Copenhagen's annual block grant and public fishing revenues. [3]

In 2021, voters elected an **Inuit Ataqatigiit** government that halted the controversial Kvanefjeld uranium and rare-earth mining project over radioactive contamination concerns. Meanwhile, US imperialism has escalated pressure on the Arctic island, from expanding Pituffik Space Base to open statements by US leaders threatening to purchase or seize Greenland for strategic minerals and Arctic military dominance. [4]`,
      keyFigures: ['Kuupik Kleist', 'Múte Bourup Egede'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Søren Rud, Colonialism in Greenland: Tradition, Governance and Legacy',
      publisher: 'Palgrave Macmillan',
      year: '2017',
      excerpt: 'Examines the Royal Greenland Trading Department monopoly and twentieth-century Danish assimilation policies.',
    },
    {
      id: 2,
      label: 'Mikkel Runge Olesen, The History of US-Greenland Relations and Thule Air Base',
      publisher: 'Danish Institute for International Studies',
      year: '2018',
      excerpt: 'Documents the 1951 Defense Agreement, 1953 Inughuit eviction, and 1968 B-52 nuclear crash.',
    },
    {
      id: 3,
      label: 'Naalakkersuisut (Government of Greenland): Home Rule (1979), EEC Exit (1985), and Self-Government Act (2009)',
      url: 'https://naalakkersuisut.gl/',
      publisher: 'Government of Greenland',
      year: '2024',
      excerpt: 'Official constitutional milestones of Greenlandic self-determination and resource sovereignty.',
    },
    {
      id: 4,
      label: 'Mark Nuttall, Climate, Society and Subsurface Politics in Greenland',
      publisher: 'Routledge',
      year: '2017',
      excerpt: 'Analyzes rare-earth mining conflicts, Arctic geopolitics, and debates over full independence.',
    },
  ],
};
