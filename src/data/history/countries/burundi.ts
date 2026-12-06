import type { CountryData } from '../types';

export const burundiData: CountryData = {
  id: 'burundi',
  name: 'Burundi',
  shortName: 'Burundi',
  flagEmoji: '🇧🇮',
  flagUrl: '/images/flags/burundi.svg',
  coverImage: '/images/history/burundi.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1962 to Present',
  capital: 'Gitega',
  keyLeaders: [
    'Prince Louis Rwagasore',
    'Michel Micombero',
    'Melchior Ndadaye',
    'Pierre Nkurunziza',
    'Évariste Ndayishimiye',
  ],
  governingParty: 'CNDD-FDD',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.gov.bi/',
  overviewText: `Burundi's modern history was scarred early by the October 1961 colonial-era assassination of unifying nationalist **Prince Louis Rwagasore**, followed by decades of Belgian-seeded ethnicized military rule, the 1972 massacres, the 1993 assassination of democratically elected President **Melchior Ndadaye**, and a twelve-year civil war.

Colonized by Germany (1899) and Belgium (1916), Burundi was governed through indirect colonial rule and forced coffee cultivation, with Belgian administrators codifying fluid social roles into rigid Hutu and Tutsi identity categories. **Prince Louis Rwagasore**'s multi-ethnic UPRONA party won overwhelming victory in September 1961 promising genuine anti-colonial unity, only to be shot dead two weeks later in a plot involving Belgian colonial officials.

After independence in 1962, military regimes under Michel Micombero, Jean-Baptiste Bagaza, and Pierre Buyoya monopolized the state. In 1972, the army killed between 100,000 and 200,000 Hutu civilians and educated youth; in 1993, coup plotters murdered newly elected **Melchior Ndadaye**, unleashing a 1993 to 2005 civil war. Today, Burundi remains one of the world's most impoverished rural economies, heavily dependent on coffee and tea exports amid fuel and foreign-exchange shortages.`,

  contradictions: [
    'Smallholder coffee and tea farmers remain trapped in extreme poverty while foreign commodity buyers capture export value.',
    'Acute foreign currency and fuel shortages disrupt transport, small industry, and basic agricultural inputs.',
    'Decades of colonial-seeded ethnic polarization and civil war left deep rural trauma and weak public infrastructure.',
    'High population density and soil erosion strain food security for peasant households.'
  ],

  quickFacts: [
    { label: '1961 Rwagasore Assassination', value: 'Unifying anti-colonial leader Louis Rwagasore was murdered weeks after UPRONA\'s victory [1]' },
    { label: '1972 Massacres', value: 'Military regime slaughtered 100,000 to 200,000 Hutu civilians and intellectuals [2]' },
    { label: '1993 to 2005 Civil War', value: 'Triggered by the military assassination of Burundi\'s first elected Hutu president, Melchior Ndadaye [2]' },
    { label: 'Rural Agrarian Economy', value: 'Over 80 percent of the population relies on smallholder farming, coffee, and tea [3]' },
  ],

  timeline: [
    {
      id: 'burundi-1899-rwagasore-assassination',
      title: '1. 1899 to 1962: Belgian Colonialism and the Assassination of Rwagasore',
      period: '1899 to 1962',
      categoryTag: 'pre-revolution',
      summary: 'Belgian forced coffee quotas and ethnic ID cards; 1961 murder of unifying nationalist Prince Louis Rwagasore.',
      details: `Under German and Belgian colonial rule, Burundians were subjected to forced coffee planting, road corvée labor, and colonial identity cards that hardened social divisions. In 1958, **Prince Louis Rwagasore** founded **UPRONA** on a non-ethnic anti-colonial platform uniting Hutu and Tutsi peasants and workers, inspired by Julius Nyerere and Patrice Lumumba. [1]

UPRONA swept the September 1961 elections, but on October 13, 1961, Rwagasore was assassinated by a Greek gunman backed by Belgian colonial administrators and rival conservative elites, depriving Burundi of unifying leadership on the eve of 1962 independence. [1]`,
      keyFigures: ['Prince Louis Rwagasore'],
      citationIds: [1],
    },
    {
      id: 'burundi-1966-1972-1993-civil-war',
      title: '2. 1966 to 2005: Military Dictatorships, 1972 Massacres, and Civil War',
      period: '1966 to 2005',
      categoryTag: 'challenges',
      summary: '1972 army massacres; 1993 murder of Melchior Ndadaye sparks 12-year civil war until Arusha Accords.',
      details: `Captains **Michel Micombero** (1966), Jean-Baptiste Bagaza (1976), and Pierre Buyoya (1987) entrenched Tutsi-minority military domination. After a localized 1972 rebellion, Micombero's army murdered 100,000 to 200,000 Hutu civilians, teachers, and students. [2]

When **Melchior Ndadaye** won historic multiparty elections in June 1993, extremist officers assassinated him in October 1993, plunging Burundi into a twelve-year civil war that killed roughly 300,000 people before the Arusha Peace Agreement brought the **CNDD-FDD** to power in 2005. [2]`,
      keyFigures: ['Michel Micombero', 'Melchior Ndadaye', 'Pierre Nkurunziza'],
      citationIds: [2],
    },
    {
      id: 'burundi-2005-cndd-fdd-present',
      title: '3. 2005 to Present: Post-War Reconstruction and Agrarian Poverty',
      period: '2005 to Present',
      categoryTag: 'challenges',
      summary: 'CNDD-FDD expands primary schools and clinics, yet 2015 crisis, sanctions, and fuel shortages persist.',
      details: `Taking office in 2005, **Pierre Nkurunziza** abolished primary school fees and expanded maternal healthcare, yet political repression sharpened during the 2015 third-term crisis, triggering Western aid suspensions. [3]

Under President **Évariste Ndayishimiye**, Burundi restored regional ties with East African neighbors and China, yet acute foreign-exchange shortages, fuel lines, and low coffee export prices continue weighing heavily on rural workers and peasants. [3]`,
      keyFigures: ['Pierre Nkurunziza', 'Évariste Ndayishimiye'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'René Lemarchand, Burundi: Ethnic Conflict and Genocide (Louis Rwagasore and 1972)',
      publisher: 'Cambridge University Press',
      year: '1994',
      excerpt: 'Documents Rwagasore\'s anti-colonial UPRONA movement, Belgian colonial meddling, and 1972 massacres.',
    },
    {
      id: 2,
      label: 'Patricia Daley, Gender and Genocide in Burundi: The Search for Spaces of Peace',
      publisher: 'James Currey',
      year: '2008',
      excerpt: 'Analyzes the 1993 assassination of Melchior Ndadaye, civil war, and political economy.',
    },
    {
      id: 3,
      label: 'World Bank and ROAPE: Burundi\'s Agrarian Economy and Foreign-Exchange Crisis',
      url: 'https://roape.net/',
      publisher: 'ROAPE',
      year: '2024',
      excerpt: 'Covers coffee/tea export dependency, aid sanctions, and post-2015 economic pressures.',
    },
  ],
};
