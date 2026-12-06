import type { CountryData } from '../types';

export const westernSaharaData: CountryData = {
  id: 'western-sahara',
  name: 'Western Sahara (Sahrawi Arab Democratic Republic)',
  shortName: 'Western Sahara',
  flagEmoji: '🇪🇭',
  flagUrl: '/images/flags/western-sahara.svg',
  coverImage: '/images/history/western-sahara.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1976 to Present',
  capital: 'El Aaiún (claimed) / Tifariti',
  keyLeaders: [
    'El-Ouali Mustapha Sayed',
    'Mohamed Abdelaziz',
    'Brahim Ghali',
    'Aminatou Haidar',
  ],
  governingParty: 'Polisario Front (SADR)',
  governingIdeology: 'Anti-Colonial National Liberation',
  isHistoricState: false,
  officialGovUrl: 'https://www.spsrasd.info/',
  overviewText: `Western Sahara (Africa's last UN-listed non-self-governing territory awaiting decolonization) is the homeland of the Sahrawi people, whose **Polisario Front** has waged a five-decade anti-colonial liberation struggle against Spanish imperialism and subsequent Moroccan annexation of their phosphate- and fishery-rich territory.

Claimed by Spain in 1884, Spanish Sahara remained sparsely exploited until the discovery of massive **Bou Craa phosphate deposits** in the 1940s and 1960s. After Spanish troops massacred peaceful protesters at Zemla in 1970, **El-Ouali Mustapha Sayed** founded the **Polisario Front** in 1973 to fight for total independence. Despite the 1975 International Court of Justice ruling rejecting Moroccan and Mauritanian sovereignty claims, Madrid signed the illegal Madrid Accords partitioning the territory as King Hassan II launched the "Green March."

On February 27, 1976, Polisario proclaimed the **Sahrawi Arab Democratic Republic (SADR)**, supported diplomatically and educationally by **Algeria** and **Cuba**. While Mauritania withdrew in 1979, Morocco built a 2,700-kilometer mined **Sand Wall (Berm)** dividing the occupied coast from Polisario's liberated eastern zone and refugee camps in Tindouf, blocking the UN-promised independence referendum since 1991.`,

  contradictions: [
    'Moroccan state conglomerate OCP and foreign buyers extract Bou Craa phosphates and Atlantic fish from occupied Western Sahara in violation of international decolonization law.',
    'The 1991 UN MINURSO ceasefire promised a self-determination referendum that has been blocked for over three decades, leading to renewed armed conflict since 2020.',
    'US (2020) and French (2024) diplomatic backing for Moroccan occupation rewards colonial annexation in exchange for regional alignment.',
    'Over 170,000 Sahrawi refugees live in desert camps near Tindouf, Algeria while Sahrawi activists inside occupied cities face arrests and surveillance.'
  ],

  quickFacts: [
    { label: '1973 Polisario Founding', value: 'El-Ouali Mustapha Sayed launched the anti-colonial front against Spanish rule [1]' },
    { label: '1975 ICJ Ruling', value: 'International Court of Justice affirmed the Sahrawi people\'s right to self-determination [1]' },
    { label: '2,700 km Moroccan Berm', value: 'Fortified sand wall and millions of landmines partition Western Sahara\'s coast and interior [2]' },
    { label: 'SADR Refugee Education', value: 'Tindouf camps achieved near-universal literacy with Cuban and Algerian solidarity [2]' },
  ],

  timeline: [
    {
      id: 'western-sahara-1884-spanish-polisario',
      title: '1. 1884 to 1975: Spanish Colonization, Bou Craa Phosphates, and the Polisario Front',
      period: '1884 to 1975',
      categoryTag: 'pre-revolution',
      summary: 'Spain exploits Bou Craa phosphates; 1970 Zemla massacre; 1973 founding of the Polisario Front.',
      details: `Spain claimed the Sahrawi coast in 1884, later building a 100-kilometer conveyor belt to export vast **Bou Craa** phosphate reserves from the desert to the Atlantic port of El Aaiún. When peaceful nationalists led by Mohamed Bassiri demanded independence at Zemla in June 1970, Spanish legionnaires opened fire and disappeared Bassiri. [1]

In May 1973, young Sahrawi revolutionaries led by **El-Ouali Mustapha Sayed** founded the **Polisario Front**, waging guerrilla warfare that drove Spain to promise a decolonization referendum, until Madrid betrayed that pledge in the November 1975 Madrid Accords, handing the territory to Morocco and Mauritania. [1]`,
      keyFigures: ['Mohamed Bassiri', 'El-Ouali Mustapha Sayed'],
      citationIds: [1],
    },
    {
      id: 'western-sahara-1976-sadr-berm-ceasefire',
      title: '2. 1976 to 1991: Proclaiming the SADR, Desert War, and the Moroccan Berm',
      period: '1976 to 1991',
      categoryTag: 'revolution',
      summary: 'Polisario proclaims SADR (1976), forces Mauritania out (1979), and resists Morocco\'s US-backed Sand Wall.',
      details: `On February 27, 1976, the Polisario Front proclaimed the **Sahrawi Arab Democratic Republic (SADR)**, recognized by the African Union and over eighty states. Polisario guerrillas routed Mauritanian forces in 1979 and inflicted heavy defeats on Moroccan garrisons until Rabat (aided by US and French military advisors and Saudi financing) constructed the 2,700-kilometer mined **Berm** enclosing Bou Craa phosphates and the Atlantic coast. [1][2]

Meanwhile, in the Tindouf refugee camps in Algeria, the SADR built democratic camp councils, women-led local administration, and universal schooling aided by **Cuba** (which trained thousands of Sahrawi doctors and teachers). A 1991 UN ceasefire (**MINURSO**) promised an independence referendum that Morocco repeatedly stalled. [2]`,
      keyFigures: ['El-Ouali Mustapha Sayed', 'Mohamed Abdelaziz', 'Aminatou Haidar'],
      citationIds: [1, 2],
    },
    {
      id: 'western-sahara-2020-renewed-struggle-present',
      title: '3. 2020 to Present: Ceasefire Collapse, Resource Litigation, and Imperialist Backing',
      period: '2020 to Present',
      categoryTag: 'challenges',
      summary: '2020 Guerguerat clash ends 29-year ceasefire; EU courts annul illegal trade deals; US and France back Rabat.',
      details: `In November 2020, after Moroccan forces breached the Guerguerat buffer zone to open a commercial road, the **Polisario Front** declared the 1991 ceasefire void and resumed low-intensity armed resistance along the Berm. [3]

In 2020, the Trump administration recognized Moroccan annexation in exchange for Rabat normalizing ties with Israel, followed by French President Emmanuel Macron backing Moroccan "autonomy" in 2024. Conversely, the **European Court of Justice** repeatedly ruled in 2021 and 2024 that EU-Morocco trade deals covering Western Saharan fish and agriculture are illegal without explicit Sahrawi consent. [3]`,
      keyFigures: ['Brahim Ghali', 'Aminatou Haidar'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Tony Hodges, Western Sahara: The Roots of a Desert War',
      publisher: 'Lawrence Hill',
      year: '1983',
      excerpt: 'Foundational history of Spanish colonialism, Bou Craa phosphates, and the Polisario Front.',
    },
    {
      id: 2,
      label: 'Pablo San Martín, Western Sahara: The Refugee Nation (Tindouf Camps, SADR, and Cuban Solidarity)',
      publisher: 'University of Wales Press',
      year: '2010',
      excerpt: 'Documents SADR democratic camp governance, women\'s leadership, and Cuban medical/educational solidarity.',
    },
    {
      id: 3,
      label: 'MERIP and European Court of Justice: Western Sahara Resource Plunder and the 2020 Ceasefire Collapse',
      url: 'https://merip.org/',
      publisher: 'MERIP',
      year: '2024',
      excerpt: 'Analyzes post-2020 fighting, US/French diplomatic backing for Morocco, and ECJ rulings.',
    },
  ],
};
