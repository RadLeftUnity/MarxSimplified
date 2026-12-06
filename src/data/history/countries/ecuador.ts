import type { CountryData } from '../types';

export const ecuadorData: CountryData = {
  id: 'ecuador',
  name: 'Ecuador',
  shortName: 'Ecuador',
  flagEmoji: '🇪🇨',
  flagUrl: '/images/flags/ecuador.svg',
  coverImage: '/images/history/ecuador.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1830 to Present',
  capital: 'Quito',
  keyLeaders: [
    'Eloy Alfaro',
    'Dolores Cacuango',
    'Tránsito Amaguaña',
    'Rafael Correa',
    'Leonidas Iza',
  ],
  governingParty: 'National Democratic Action (ADN)',
  governingIdeology: 'Neoliberal Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidencia.gob.ec/',
  overviewText: `Ecuador's history reflects the clash between coastal export oligarchies, highland feudal landlords, and foreign oil monopolies against one of Latin America's most organized Indigenous and campesino movements, alongside the 2007 to 2017 **Citizens' Revolution**.

Following the 1895 Liberal Revolution led by **Eloy Alfaro**, Ecuador's economy remained locked in cacao and banana export dependency and semi-feudal *huasipungo* debt peonage in the Andes. In the 1920s and 1930s, Indigenous women leaders **Dolores Cacuango** and **Tránsito Amaguaña**, working alongside the **Communist Party of Ecuador**, founded the Ecuadorian Federation of Indians (FEI) to fight landlord serfdom and launch bilingual Indigenous schools.

In 2000, banking collapse led elites to abolish the national currency in favor of **US dollarization**, surrendering monetary sovereignty. From 2007 to 2017, **Rafael Correa** audited and defaulted on illegitimate foreign debt, closed the US Manta military base, and expanded public health and roads before right-wing governments restored IMF austerity, triggering historic 2019 and 2022 **CONAIE** general strikes.`,

  contradictions: [
    'US dollarization strips Ecuador of independent monetary policy, forcing reliance on foreign debt, IMF austerity, and raw oil exports.',
    'Foreign oil corporations (historically Texaco/Chevron) devastated the Amazon rainforest while leaving local Indigenous communities in poverty.',
    'Post-2017 neoliberal austerity dismantled public healthcare, education, and policing, fueling severe organized crime violence and mass emigration.',
    'US military cooperation agreements have returned foreign security forces to Ecuadorian territory despite constitutional anti-base traditions.'
  ],

  quickFacts: [
    { label: 'Dolores Cacuango and FEI (1944)', value: 'Indigenous communist organizer founded Ecuador\'s first national Indigenous federation against serfdom [1]' },
    { label: '2000 US Dollarization', value: 'Banking bailout crisis replaced the sucre with the US dollar, locking in monetary dependency [2]' },
    { label: '2008 Sovereign Debt Audit', value: 'Rafael Correa\'s government declared illegitimate foreign debt odious and closed the US Manta base [2]' },
    { label: '2019 and 2022 CONAIE Strikes', value: 'Indigenous and worker general strikes paralyzed the country against IMF fuel subsidy cuts [3]' },
  ],

  timeline: [
    {
      id: 'ecuador-1895-alfaro-cacuango',
      title: '1. 1895 to 1963: Liberal Revolution, Huasipungo Serfdom, and Indigenous Communist Organizing',
      period: '1895 to 1963',
      categoryTag: 'pre-revolution',
      summary: 'Eloy Alfaro curtails church estates; Dolores Cacuango and Communist allies organize against huasipungo.',
      details: `In 1895, **Eloy Alfaro** led the Liberal Revolution, separating church and state and building the Guayaquil-Quito railway before being assassinated by conservative elites in 1912. Across the Andean highlands, Indigenous peasants remained trapped in *huasipungo*, a semi-feudal system requiring unpaid labor for landlords in exchange for tiny subsistence plots. [1]

In the 1920s and 1930s, Kichwa leaders **Dolores Cacuango** and **Tránsito Amaguaña** allied with the **Communist Party of Ecuador** to lead the Cayambe agricultural strikes, founding the Ecuadorian Federation of Indians (FEI) in 1944 and establishing clandestine bilingual schools. [1]`,
      keyFigures: ['Eloy Alfaro', 'Dolores Cacuango', 'Tránsito Amaguaña'],
      citationIds: [1],
    },
    {
      id: 'ecuador-1972-oil-conaie-dollarization',
      title: '2. 1972 to 2006: Amazon Oil Boom, Birth of CONAIE, and 2000 Dollarization',
      period: '1972 to 2006',
      categoryTag: 'challenges',
      summary: 'Texaco oil extraction pollutes the Amazon; CONAIE rises (1986); 2000 banking crash imposes US dollarization.',
      details: `Large-scale Amazon oil drilling began in 1972, with US giant Texaco (later Chevron) dumping billions of gallons of toxic waste into Indigenous territories. In 1986, Indigenous nationalities united to form **CONAIE**, launching historic uprisings in 1990 and 2000 that toppled neoliberal presidents pushing IMF privatization. [2]

In 1999 to 2000, corrupt private banks collapsed and received massive state bailouts while freezing citizens' savings. President Jamil Mahuad abolished the sucre and imposed **US dollarization**, devastating working-class purchasing power and forcing hundreds of thousands to emigrate. [2]`,
      keyFigures: ['Nina Pacari', 'Luis Macas', 'Jamil Mahuad'],
      citationIds: [2],
    },
    {
      id: 'ecuador-2007-citizens-revolution',
      title: '3. 2007 to 2017: Citizens\' Revolution, Debt Audit, and Manta Base Closure',
      period: '2007 to 2017',
      categoryTag: 'successes',
      summary: 'Rafael Correa audits foreign debt, closes US Manta military base, and expands public infrastructure.',
      details: `Elected in 2006, **Rafael Correa** launched the **Citizens' Revolution**, convening a Constituent Assembly that adopted the progressive 2008 Constitution recognizing the Rights of Nature and plurinationality. His government audited foreign loans, defaulted on illegitimate debt bonds to save billions, renegotiated oil contracts to capture a larger state share, and refused to renew the lease on the US military airbase in Manta in 2009. [2]

Public investment tripled in highways, hydroelectric dams, universities, and hospitals, sharply cutting poverty. However, tensions sharpened with CONAIE over mining and oil concessions in the Amazon. [3]`,
      keyFigures: ['Rafael Correa', 'Ricardo Patiño'],
      citationIds: [2, 3],
    },
    {
      id: 'ecuador-2017-austerity-conaie-strikes',
      title: '4. 2017 to Present: Neoliberal Reversal, IMF Deals, and Mass CONAIE Uprisings',
      period: '2017 to Present',
      categoryTag: 'challenges',
      summary: 'Moreno, Lasso, and Noboa restore IMF austerity; 2019 and 2022 strikes defend fuel subsidies and public rights.',
      details: `After taking office in 2017, Lenín Moreno broke with the Citizens' Revolution, signed multi-billion-dollar IMF austerity agreements, slashed public jobs, and revoked Julian Assange's asylum at the Ecuadorian Embassy in London. In October 2019 and June 2022, **CONAIE** (led by **Leonidas Iza**) and trade unions paralyzed the nation in mass strikes that forced the reversal of IMF fuel price hikes. [3]

Under right-wing presidents Guillermo Lasso and Daniel Noboa, state defunding and austerity coincided with a severe narco-violence crisis, prompting declarations of internal armed conflict and renewed US military cooperation agreements. [4]`,
      keyFigures: ['Leonidas Iza', 'Lenín Moreno', 'Daniel Noboa'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Marc Becker, Indians and Leftists in the Making of Ecuador\'s Modern Indigenous Movements',
      publisher: 'Duke University Press',
      year: '2008',
      excerpt: 'Documents the historic alliance between Dolores Cacuango, FEI, and the Communist Party of Ecuador.',
    },
    {
      id: 2,
      label: 'CEPR: Ecuador\'s Economy Since 2007 (Debt Audit, Dollarization, and Social Investment)',
      url: 'https://cepr.net/',
      publisher: 'Center for Economic and Policy Research',
      year: '2017',
      excerpt: 'Analyzes dollarization, the 2008 sovereign debt audit, and public investment under the Citizens\' Revolution.',
    },
    {
      id: 3,
      label: 'NACLA: The October 2019 and June 2022 Paro Nacional in Ecuador',
      url: 'https://nacla.org/',
      publisher: 'NACLA',
      year: '2022',
      excerpt: 'Examines CONAIE-led general strikes against IMF austerity and subsidy cuts.',
    },
    {
      id: 4,
      label: 'WOLA: Security Crisis, Austerity, and US Military Agreements in Ecuador',
      url: 'https://www.wola.org/',
      publisher: 'Washington Office on Latin America',
      year: '2024',
      excerpt: 'Covers Ecuador\'s post-2017 security crisis and renewed US military cooperation.',
    },
  ],
};
