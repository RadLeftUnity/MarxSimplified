import type { CountryData } from '../types';

export const eritreaData: CountryData = {
  id: 'eritrea',
  name: 'Eritrea',
  shortName: 'Eritrea',
  flagEmoji: '🇪🇷',
  flagUrl: '/images/flags/eritrea.svg',
  coverImage: '/images/history/eritrea.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1993 to Present',
  capital: 'Asmara',
  keyLeaders: [
    'Woldeab Woldemariam',
    'Ibrahim Sultan',
    'Ramadan Mohammed Nur',
    'Isaias Afwerki',
  ],
  governingParty: 'People\'s Front for Democracy and Justice (PFDJ)',
  governingIdeology: 'National Self-Reliance (One-Party State)',
  isHistoricState: false,
  officialGovUrl: 'https://shabait.com/',
  overviewText: `Eritrea's modern history is defined by a thirty-year **War of Independence (1961 to 1991)** (one of Africa's longest and most self-reliant anti-colonial liberation struggles), followed by harsh border war with Ethiopia, **US and UN sanctions**, and a highly militarized, self-reliant one-party state.

Colonized by Italy in 1890 (which built Asmara and Massawa port with forced Eritrean labor and conscripted askaris for fascist wars), Eritrea was placed under British administration in 1941 and forcibly federated with Haile Selassie's US-backed Ethiopian Empire in 1952. When Selassie dissolved the federation in 1962, the **ELF** and later the Marxist-oriented **Eritrean People's Liberation Front (EPLF)** launched protracted armed struggle.

During the 1970s and 1980s, the **EPLF** built an extraordinary underground society at Nakfa (complete with subterranean hospitals, pharmaceutical workshops, schools, land reform, and 30 percent women combatant participation) before liberating Asmara in May 1991 alongside Ethiopia's EPRDF and winning formal independence in 1993. Rejecting IMF structural adjustment and US AFRICOM bases, Eritrea faced Western sanctions and the 1998 to 2000 border war, which entrenched indefinite national service and blocked constitutional elections.`,

  contradictions: [
    'Indefinite compulsory national service and the suspension of the 1997 Constitution drive large-scale youth emigration despite strong public health and literacy gains.',
    'Refusal of IMF loans and Western military bases provoked years of US and UN sanctions alongside diplomatic isolation.',
    'Complete absence of independent press, opposition parties, and independent trade unions restricts working-class political participation.',
    'Protracted regional tensions across the Horn of Africa divert scarce labor and resources into permanent military readiness.'
  ],

  quickFacts: [
    { label: '30-Year Liberation War (1961 to 1991)', value: 'EPLF fought Ethiopia\'s US- and later Soviet-backed armies to win 1993 independence [1]' },
    { label: 'Nakfa Underground Society', value: 'EPLF operated subterranean hospitals, factories, and literacy schools under constant bombing [1]' },
    { label: 'Women Liberation Fighters', value: 'Women comprised roughly 30 percent of EPLF fighters, challenging feudal patriarchy [1]' },
    { label: 'Rejection of IMF and AFRICOM', value: 'Asmara refused IMF structural adjustment and US military bases in the Red Sea [2]' },
  ],

  timeline: [
    {
      id: 'eritrea-1890-italian-ethiopian-annexation',
      title: '1. 1890 to 1960: Italian Colonialism, British Rule, and Forced Federation',
      period: '1890 to 1960',
      categoryTag: 'pre-revolution',
      summary: 'Italian fascism industrializes Asmara; 1952 US-backed UN federation with Haile Selassie sparks 1958 general strike.',
      details: `Italian colonialism seized Eritrea in 1890, turning Massawa and Asmara into springboards for Mussolini's 1935 invasion of Ethiopia while barring Eritreans from higher education. After defeating Italy in 1941, Britain dismantled Eritrean factories and ports as war booty. [1]

Seeking Cold War access to the **Kagnew Station** spy base in Asmara, Washington pushed a 1952 UN federation binding Eritrea to Emperor Haile Selassie's feudal monarchy. When Selassie suppressed Eritrea's parliament and banned trade unions, workers launched the historic 1958 general strike, which Ethiopian troops crushed with mass shootings. [1]`,
      keyFigures: ['Woldeab Woldemariam', 'Ibrahim Sultan'],
      citationIds: [1],
    },
    {
      id: 'eritrea-1961-eplf-liberation-war',
      title: '2. 1961 to 1993: EPLF People\'s War, Nakfa, and Independence',
      period: '1961 to 1993',
      categoryTag: 'revolution',
      summary: '30-year armed struggle builds underground schools and women\'s equality at Nakfa; 1991 victory and 1993 referendum.',
      details: `Armed struggle began in 1961 and matured under the **Eritrean People's Liberation Front (EPLF)**, which fused Marxist-Leninist organization with extreme self-reliance. In liberated **Nakfa**, the EPLF ran underground hospitals, repaired captured tanks, redistributed feudal land, outlawed forced child marriage, and integrated women as nearly a third of its armed force. [1]

After three decades of war without superpower backing, EPLF forces captured Asmara in May 1991, and Eritreans voted 99.8 percent for formal independence in a 1993 UN-monitored referendum. [1]`,
      keyFigures: ['Ramadan Mohammed Nur', 'Isaias Afwerki'],
      citationIds: [1],
    },
    {
      id: 'eritrea-1998-border-war-sanctions-present',
      title: '3. 1998 to Present: Border War, Western Sanctions, and Garrison Self-Reliance',
      period: '1998 to Present',
      categoryTag: 'challenges',
      summary: '1998 to 2000 Badme war halts 1997 Constitution; US/UN sanctions; indefinite national service vs. health gains.',
      details: `From 1998 to 2000, a devastating border war with Ethiopia over Badme killed tens of thousands. Following the conflict, President **Isaias Afwerki** shelved the 1997 Constitution, shut independent newspapers, jailed reformist G-15 leaders, and made military/civil **national service** indefinite. [2]

Refusing IMF structural adjustment and US Red Sea military access, Eritrea endured UN and US sanctions (2009 to 2018 and 2021) while developing Chinese- and Canadian-partnered mining (Bisha) and achieving major public gains in malaria control, child vaccination, and dam irrigation. Peace was signed with Ethiopia in 2018, though Eritrea later intervened in Ethiopia's 2020 to 2022 Tigray conflict. [2]`,
      keyFigures: ['Isaias Afwerki', 'Osman Saleh'],
      citationIds: [2],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Dan Connell, Against All Odds: A Chronicle of the Eritrean Revolution',
      publisher: 'Red Sea Press',
      year: '1993',
      excerpt: 'Eyewitness history of the EPLF\'s 30-year liberation war, Nakfa underground society, and women fighters.',
    },
    {
      id: 2,
      label: 'Lionel Cliffe and Basil Davidson (eds.), The Long Struggle of Eritrea (and ROAPE Post-Independence Analysis)',
      publisher: 'Spokesman / ROAPE',
      year: '2022',
      excerpt: 'Examines Eritrea\'s self-reliant development, rejection of IMF/AFRICOM, and national service contradictions.',
    },
  ],
};
