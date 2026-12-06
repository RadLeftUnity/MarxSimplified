import type { CountryData } from '../types';

export const papuaNewGuineaData: CountryData = {
  id: 'papua-new-guinea',
  name: 'Papua New Guinea',
  shortName: 'Papua New Guinea',
  flagEmoji: '🇵🇬',
  flagUrl: '/images/flags/papua-new-guinea.svg',
  coverImage: '/images/history/papua-new-guinea.jpg',
  category: 'global-south',
  continent: 'Oceania',
  era: '1975 to Present',
  capital: 'Port Moresby',
  keyLeaders: [
    'Michael Somare',
    'Francis Ona (Bougainville)',
    'James Marape',
  ],
  governingParty: 'Pangu Pati Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.pm.gov.pg/',
  overviewText: `Papua New Guinea (PNG) is Melanesia's largest nation, where over 800 Indigenous languages and customary communal land (*kastom* tenure covering 97 percent of territory) collide with **Australian, US, and transnational gold, copper, and LNG extraction**.

Partitioned between Imperial Germany (north) and Britain/Australia (south) in 1884, PNG was administered as an Australian colonial territory until 1975, supplying copra plantations and Wau-Bulolo gold mines under indentured labor. Following independence under **Michael Somare** in 1975, foreign mining giants (Rio Tinto/CRA, BHP, ExxonMobil, and Barrick) turned PNG into an extractive enclave.

When Rio Tinto's massive **Panguna copper mine** poisoned the Jaba River and displaced villagers on **Bougainville** while giving local landowners almost nothing, **Francis Ona** and the **Bougainville Revolutionary Army (BRA)** shut the mine down in 1989, fighting a ten-year war of self-determination against PNG troops and Australian helicopters. Today, ExxonMobil's PNG LNG project and foreign logging firms extract vast wealth while most citizens lack grid electricity or paved roads.`,

  contradictions: [
    'ExxonMobil LNG, Rio Tinto, Barrick Gold, and Ok Tedi mining extracted tens of billions in resources while leaving polluted rivers and poor rural health.',
    'Australian neo-colonial influence remains deep through aid strings, offshore asylum-seeker detention centers (Manus Island), and 2023 US defense base agreements.',
    'Around 97 percent of land remains under customary communal clan ownership, creating constant friction with foreign mining and logging leases.',
    'Bougainville\'s 2019 97.7 percent vote for independence awaits parliamentary ratification in Port Moresby.'
  ],

  quickFacts: [
    { label: 'Customary Communal Land', value: 'Roughly 97 percent of PNG land belongs collectively to Indigenous clans [1]' },
    { label: '1989 Bougainville Uprising', value: 'Francis Ona\'s BRA shut down Rio Tinto\'s Panguna copper mine over ecological ruin and plunder [2]' },
    { label: '2019 Bougainville Vote', value: '97.7 percent of Bougainvilleans voted for independence in a non-binding referendum [2]' },
    { label: '2023 US Defense Pact', value: 'Washington secured access to PNG ports and airfields amid Pacific military buildup [3]' },
  ],

  timeline: [
    {
      id: 'png-1884-australian-colonial-1975',
      title: '1. 1884 to 1975: German-Australian Colonization and Independence',
      period: '1884 to 1975',
      categoryTag: 'pre-revolution',
      summary: 'Colonial plantations and gold rushes; WWII Kokoda campaign; Michael Somare leads 1975 independence.',
      details: `Germany annexed northeastern New Guinea in 1884 while Britain claimed Papua, transferring control to Australia by 1914. Australian planters and gold companies relied on indentured village labor, and during WWII hundreds of thousands of Papua New Guineans served as wartime carriers under harsh conditions. [1]

In 1972, **Michael Somare's** Pangu Pati pushed for rapid self-government, achieving formal independence on September 16, 1975 while retaining Australian currency ties and foreign mining concessions. [1]`,
      keyFigures: ['Michael Somare', 'John Guise'],
      citationIds: [1],
    },
    {
      id: 'png-1988-bougainville-panguna-war',
      title: '2. 1988 to 2001: Bougainville Uprising Against Rio Tinto\'s Panguna Mine',
      period: '1988 to 2001',
      categoryTag: 'revolution',
      summary: 'Francis Ona shuts Rio Tinto\'s Panguna copper mine (1989); 10-year war leads to 2001 Peace Agreement.',
      details: `Opened in 1972 by Rio Tinto subsidiary BCL, the **Panguna copper mine** generated massive profits for London, Melbourne, and Port Moresby while dumping over a billion tons of toxic tailings into Bougainville's rivers. In 1988 to 1989, landowner **Francis Ona** and the **Bougainville Revolutionary Army (BRA)** blew up mine power pylons, permanently closing Panguna. [2]

Port Moresby imposed a deadly sea blockade and fought a nine-year war using Australian-supplied helicopters (and briefly hiring Sandline mercenaries in 1997, sparking an army mutiny) until the 2001 Bougainville Peace Agreement promised a future independence referendum. [2]`,
      keyFigures: ['Francis Ona', 'Joseph Kabui'],
      citationIds: [2],
    },
    {
      id: 'png-2014-lng-us-base-present',
      title: '3. 2014 to Present: ExxonMobil LNG, Bougainville Referendum, and US Military Basing',
      period: '2014 to Present',
      categoryTag: 'challenges',
      summary: 'ExxonMobil LNG exports fail to lift rural living standards; 2019 Bougainville 97.7% independence vote; 2023 US DCA.',
      details: `In 2014, **ExxonMobil** began exporting liquefied natural gas (PNG LNG), yet tax holidays and debt meant promised windfalls never reached village schools or clinics. Meanwhile, Australia ran a controversial offshore refugee detention camp on Manus Island (2012 to 2017). [3]

In 2019, Bougainville voted 97.7 percent for independence, still awaiting Port Moresby's ratification. In 2023, Prime Minister **James Marape** signed a sweeping US-PNG Defense Cooperation Agreement granting US forces access to Lombrum Naval Base and airports while also maintaining Chinese trade ties. [3]`,
      keyFigures: ['James Marape', 'Ishmael Toroama'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Hank Nelson and Donald Denoon, A Trial Separation: Australia and the Decolonisation of Papua New Guinea',
      publisher: 'ANU Press',
      year: '2005',
      excerpt: 'Covers Australian colonial administration, indentured labor, and 1975 independence.',
    },
    {
      id: 2,
      label: 'Kristian Lasslett, State Crime on the Margins of Empire (Rio Tinto and the Bougainville War)',
      publisher: 'Pluto Press',
      year: '2014',
      excerpt: 'Marxist criminological study of Rio Tinto\'s Panguna mine and the Bougainville liberation struggle.',
    },
    {
      id: 3,
      label: 'Jubilee Australia: On Shaky Ground (ExxonMobil PNG LNG) and 2023 US-PNG Defense Agreement',
      url: 'https://www.jubileeaustralia.org/',
      publisher: 'Jubilee Australia',
      year: '2023',
      excerpt: 'Documents how PNG LNG enriched foreign shareholders while leaving local communities impoverished.',
    },
  ],
};
