import type { CountryData } from '../types';

export const namibiaData: CountryData = {
  id: 'namibia',
  name: 'Namibia',
  shortName: 'Namibia',
  flagEmoji: '🇳🇦',
  flagUrl: '/images/flags/namibia.svg',
  coverImage: '/images/history/namibia.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1990 to Present',
  capital: 'Windhoek',
  keyLeaders: [
    'Hendrik Witbooi',
    'Samuel Maharero',
    'Sam Nujoma',
    'Andimba Toivo ya Toivo',
    'Netumbo Nandi-Ndaitwah',
  ],
  governingParty: 'SWAPO (South West Africa People\'s Organization)',
  governingIdeology: 'Social Democracy (Liberation Movement)',
  isHistoricState: false,
  officialGovUrl: 'https://opm.gov.na/',
  overviewText: `Namibia's history is marked by the twentieth century's first genocide under **German imperialism** (1904 to 1908), decades of **South African apartheid occupation** and foreign uranium and diamond plunder, and the victorious **SWAPO** liberation war backed decisively by Angola, Cuba, and the Soviet Union, winning independence in 1990.

Between 1904 and 1908, Imperial Germany crushed anti-colonial uprisings by the **Herero and Nama** peoples with extermination orders (*Vernichtungsbefehl*), concentration camps such as Shark Island, and mass starvation in the Omaheke Desert, murdering roughly 80 percent of the Herero and half of the Nama population. After World War I, South Africa seized Namibia and imposed apartheid pass laws, contract labor (*SWANLA*), and land theft.

Founded in 1960 by **Sam Nujoma** and **Andimba Toivo ya Toivo**, **SWAPO** launched armed liberation struggle (PLAN) in 1966. Following Cuba's historic victory alongside Angolan FAPLA and SWAPO fighters at **Cuito Cuanavale** in 1988, apartheid South Africa was forced to withdraw, granting Namibia independence in March 1990. Today, Namibia confronts deep colonial-era land inequality while charting resource sovereignty and **ICJ** solidarity with Palestine.`,

  contradictions: [
    'White commercial farmers and foreign landowners still control roughly 70 percent of arable agricultural land under the post-1990 "willing-buyer, willing-seller" compromise.',
    'Transnational mining corporations (De Beers/Namdeb, Rio Tinto, and foreign uranium firms) extract diamonds and uranium while urban youth unemployment remains high.',
    'Germany long resisted full bilateral reparations to Herero and Nama descendants for the 1904 to 1908 genocide.',
    'Severe climate droughts strain rural pastoralist and smallholder communities across southern and central Namibia.'
  ],

  quickFacts: [
    { label: '1904 to 1908 German Genocide', value: 'Imperial Germany exterminated up to 80 percent of Herero and 50 percent of Nama people [1]' },
    { label: 'SWAPO Liberation War (1966 to 1989)', value: 'PLAN guerrillas fought apartheid occupation alongside MPLA Angola and Cuban forces [2]' },
    { label: '1988 Battle of Cuito Cuanavale', value: 'Cuban-Angolan victory broke apartheid military invincibility, forcing Namibian independence [2]' },
    { label: 'Land Inequality Legacy', value: 'Roughly 70 percent of commercial farmland remains concentrated in white settler hands [3]' },
  ],

  timeline: [
    {
      id: 'namibia-1884-german-genocide',
      title: '1. 1884 to 1915: German Colonization and the Herero and Nama Genocide',
      period: '1884 to 1915',
      categoryTag: 'pre-revolution',
      summary: 'German settlers seize cattle and land; 1904 to 1908 extermination order and Shark Island concentration camp.',
      details: `Declared "German South West Africa" in 1884, Berlin's colonial troops seized grazing land and cattle for German settlers. When **Samuel Maharero** (Herero) and **Hendrik Witbooi** (Nama) rose up in 1904, General Lothar von Trotha issued an explicit extermination order (*Vernichtungsbefehl*), poisoning waterholes and driving families into the Kalahari desert. [1]

Survivors were forced into railway and dock slave labor at death camps including **Shark Island** in Lüderitz, where German race scientists shipped human skulls back to Berlin. Up to 80,000 Herero and 10,000 Nama perished in the twentieth century's first genocide. [1]`,
      keyFigures: ['Samuel Maharero', 'Hendrik Witbooi', 'Jacob Morenga'],
      citationIds: [1],
    },
    {
      id: 'namibia-1915-apartheid-swapo-war',
      title: '2. 1915 to 1990: Apartheid Occupation, Contract Labor, and the SWAPO Liberation War',
      period: '1915 to 1990',
      categoryTag: 'revolution',
      summary: 'South African apartheid extracts diamonds and uranium; SWAPO launches armed struggle (1966); Cuito Cuanavale wins 1990 freedom.',
      details: `Replacing German rule after 1915, South Africa extended full **apartheid** to Namibia, confining Black workers to overcrowded northern reserves and exporting them via the **SWANLA** contract labor system to De Beers diamond mines and Rio Tinto's Rössing uranium mine. Out of militant contract-worker strikes grew **SWAPO** in 1960 under **Sam Nujoma** and **Andimba Toivo ya Toivo**. [2]

In 1966, SWAPO's People's Liberation Army of Namibia (PLAN) launched armed struggle, backed by the Soviet Union, GDR, and frontline African states. After Angola's 1975 independence, **Cuban internationalist troops** helped shield SWAPO bases and decisively defeated the South African Defence Force at **Cuito Cuanavale** in 1988, forcing Pretoria to accept UN Resolution 435 and Namibian independence on March 21, 1990. [2]`,
      keyFigures: ['Sam Nujoma', 'Andimba Toivo ya Toivo', 'Fidel Castro (Internationalist Ally)'],
      citationIds: [2],
    },
    {
      id: 'namibia-1990-land-mineral-present',
      title: '3. 1990 to Present: Post-Independence Contradictions, Land Reform, and Anti-Imperialism',
      period: '1990 to Present',
      categoryTag: 'challenges',
      summary: 'SWAPO expands schools and clinics, yet "willing-buyer, willing-seller" slows land reform; historic 2024 female president.',
      details: `Under **SWAPO** since 1990, Namibia expanded public healthcare, primary schooling, and basic pensions, while reclaiming Walvis Bay from South Africa in 1994. However, constitutional protection of settler property ("willing-buyer, willing-seller") left roughly 70 percent of commercial farmland in white minority hands, fueling sharp class and land tensions. [3]

In 2024, Namibia condemned Germany's support for Israel at the International Court of Justice by invoking its own 1904 to 1908 genocide history, and elected **Netumbo Nandi-Ndaitwah** as the country's first female president while pressing for local value-addition in uranium, green hydrogen, and offshore oil. [3]`,
      keyFigures: ['Sam Nujoma', 'Hage Geingob', 'Netumbo Nandi-Ndaitwah'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'David Olusoga and Casper W. Erichsen, The Kaiser\'s Holocaust: Germany\'s Forgotten Genocide',
      publisher: 'Faber and Faber',
      year: '2010',
      excerpt: 'Documents the 1904 to 1908 Herero and Nama genocide and Shark Island concentration camp.',
    },
    {
      id: 2,
      label: 'Piero Gleijeses, Visions of Freedom (Cuba, Angola, and Namibian Independence at Cuito Cuanavale)',
      publisher: 'University of North Carolina Press',
      year: '2013',
      excerpt: 'Details Cuban and Angolan military solidarity with SWAPO leading to Namibia\'s 1990 independence.',
    },
    {
      id: 3,
      label: 'Henning Melber, Understanding Namibia: The Trials of Independence',
      publisher: 'Oxford University Press',
      year: '2014',
      excerpt: 'Analyzes post-1990 land reform limits, mineral extraction, and SWAPO governance.',
    },
  ],
};
