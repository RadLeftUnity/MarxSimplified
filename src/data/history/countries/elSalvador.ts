import type { CountryData } from '../types';

export const elSalvadorData: CountryData = {
  id: 'el-salvador',
  name: 'El Salvador',
  shortName: 'El Salvador',
  flagEmoji: '🇸🇻',
  flagUrl: '/images/flags/el-salvador.svg',
  coverImage: '/images/history/el-salvador.jpg',
  category: 'global-south',
  continent: 'North America',
  era: '1821 to Present',
  capital: 'San Salvador',
  keyLeaders: [
    'Farabundo Martí',
    'Archbishop Óscar Romero',
    'Schafik Handal (FMLN)',
    'Salvador Sánchez Cerén',
    'Nayib Bukele',
  ],
  governingParty: 'Nuevas Ideas',
  governingIdeology: 'Capitalism (Neoliberal Authoritarianism)',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidencia.gob.sv/',
  overviewText: `El Salvador's twentieth-century history is defined by the **"Fourteen Families" coffee oligarchy**, the **1932 La Matanza massacre** of 30,000 Indigenous and communist peasants led by **Farabundo Martí**, the heroic **1980 to 1992 FMLN revolutionary civil war** against US-funded death squads, and contemporary neoliberal authoritarianism under **Nayib Bukele**.

After coffee barons seized communal Indigenous *ejido* lands in the 1880s, **Farabundo Martí** (who had served with Sandino in Nicaragua) and the **Communist Party of El Salvador (PCS)** organized peasant and worker uprisings in January 1932. Dictator Maximiliano Hernández Martínez slaughtered roughly 30,000 people in **La Matanza**, executing Martí and outlawing Indigenous dress and language.

When military juntas rigged elections and assassinated **Archbishop Óscar Romero** in March 1980, five revolutionary organizations united into the **FMLN (Farabundo Martí National Liberation Front)**, fighting a twelve-year liberation war despite 6 billion dollars in US military aid and School of the Americas death squads (responsible for the 1981 **El Mozote** massacre). After the 1992 Peace Accords and 2009 to 2019 FMLN social reforms, El Salvador remains dollarized and deeply unequal under Bukele's permanent state of exception.`,

  contradictions: [
    'US dollarization (imposed in 2001) strips San Salvador of monetary sovereignty while diaspora remittances from the US keep household consumption afloat.',
    'Nayib Bukele\'s permanent "State of Exception" since 2022 suspended constitutional due process, jailing tens of thousands amid mass arbitrary detentions.',
    'Pro-corporate Bitcoin adoption, tax-free tech zones, and 2024 repeal of the hard-won ban on metallic mining threaten rural water and communities.',
    'Extreme concentration of land and wealth among export-agriculture and financial elites fuels ongoing labor precarity.'
  ],

  quickFacts: [
    { label: '1932 La Matanza', value: 'Oligarchic dictator slaughtered 30,000 Indigenous and peasant rebels and executed Farabundo Martí [1]' },
    { label: '1980 to 1992 FMLN War', value: 'Revolutionary front fought US-armed military juntas and death squads to force 1992 Peace Accords [2]' },
    { label: 'Archbishop Óscar Romero (1980)', value: 'Assassinated by US-trained death-squad networks a day after ordering soldiers to stop killing peasants [2]' },
    { label: '2001 US Dollarization', value: 'Right-wing ARENA government replaced the colón with the US dollar and privatized pensions [3]' },
  ],

  timeline: [
    {
      id: 'el-salvador-1881-coffee-matanza',
      title: '1. 1881 to 1979: Coffee Oligarchy, Farabundo Martí, and La Matanza (1932)',
      period: '1881 to 1979',
      categoryTag: 'pre-revolution',
      summary: 'Coffee barons steal ejido land; Farabundo Martí leads 1932 uprising crushed by La Matanza massacre.',
      details: `In 1881 to 1882, El Salvador's "Fourteen Families" abolished communal Indigenous *ejidos* to expand coffee plantations, turning dispossessed peasants into landless wage laborers policed by the National Guard. In 1930, **Farabundo Martí** helped found the **Communist Party of El Salvador (PCS)**. [1]

When the Great Depression collapsed coffee wages, Martí and peasant organizers launched a January 1932 insurrection in western El Salvador. Dictator Maximiliano Hernández Martínez executed Martí and unleashed **La Matanza** ("The Slaughter"), murdering up to 30,000 mostly Indigenous Pipil peasants in weeks. [1]`,
      keyFigures: ['Farabundo Martí', 'Feliciano Ama', 'Prudencia Ayala'],
      citationIds: [1],
    },
    {
      id: 'el-salvador-1980-fmln-civil-war',
      title: '2. 1980 to 1992: The FMLN Revolutionary War and US Death-Squad Backing',
      period: '1980 to 1992',
      categoryTag: 'revolution',
      summary: '1980 murder of Archbishop Romero; FMLN builds liberated zones against $6 billion in US military aid.',
      details: `After decades of rigged military rule and death-squad terror, **Archbishop Óscar Romero** was assassinated in March 1980 for condemning repression. Five left-wing movements united as the **FMLN**, establishing liberated zones in Morazán and Chalatenango with popular schools, clinics, and Radio Venceremos. [2]

The Reagan administration poured 6 billion dollars into the Salvadoran army, training the Atlácatl Battalion that massacred nearly a thousand villagers at **El Mozote** in December 1981. Unable to defeat the FMLN militarily after its 1989 San Salvador offensive, the regime signed the 1992 Chapultepec Peace Accords, legalizing the FMLN and disbanding the National Guard. [2]`,
      keyFigures: ['Archbishop Óscar Romero', 'Schafik Handal', 'Nidia Díaz'],
      citationIds: [2],
    },
    {
      id: 'el-salvador-2001-fmln-bukele-present',
      title: '3. 2001 to Present: Dollarization, FMLN Reforms, and Bukele\'s State of Exception',
      period: '2001 to Present',
      categoryTag: 'challenges',
      summary: '2001 dollarization; 2009 to 2019 FMLN expands clinics and bans gold mining; Bukele imposes permanent state of exception.',
      details: `Right-wing ARENA governments privatized banks, telecoms, and pensions and adopted the **US dollar** in 2001. Elected in 2009 and 2014, **FMLN** presidents Mauricio Funes and former guerrilla commander **Salvador Sánchez Cerén** expanded free school uniforms, rural clinics, and passed the world's first national ban on metallic mining in 2017 to protect water. [3]

Since 2019, **Nayib Bukele** has capitalized on frustration over gang violence and corruption to dismantle judicial checks, adopt Bitcoin, jail over 80,000 people under a permanent State of Exception since 2022, and overturn the 2017 metallic mining ban in late 2024. [3]`,
      keyFigures: ['Salvador Sánchez Cerén', 'Nayib Bukele'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Jeffrey Gould and Aldo Lauria-Santiago, To Rise in Darkness: Revolution, Repression, and Memory in El Salvador, 1920 to 1932',
      publisher: 'Duke University Press',
      year: '2008',
      excerpt: 'Documents Farabundo Martí, coffee-oligarchy land theft, and the 1932 La Matanza massacre.',
    },
    {
      id: 2,
      label: 'Mark Danner, The Massacre at El Mozote (and NACLA: US Intervention and the FMLN)',
      publisher: 'Vintage Books',
      year: '1994',
      excerpt: 'Exposes US-trained Atlácatl Battalion atrocities and the 1980 to 1992 FMLN war.',
    },
    {
      id: 3,
      label: 'NACLA and Amnesty International: Dollarization, FMLN Mining Ban, and Bukele\'s State of Exception',
      url: 'https://nacla.org/',
      publisher: 'NACLA',
      year: '2024',
      excerpt: 'Analyzes post-1992 neoliberalism, FMLN social policies, and Bukele\'s 2022 to 2024 authoritarian turn.',
    },
  ],
};
