import type { CountryData } from '../types';

export const somaliaModernData: CountryData = {
  id: 'somalia-modern',
  name: 'Somalia (Post-1991 Modern State)',
  shortName: 'Somalia (Modern)',
  flagEmoji: '🇸🇴',
  flagUrl: '/images/flags/somalia-modern.svg',
  coverImage: '/images/history/somalia-modern.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1991 to Present',
  capital: 'Mogadishu',
  keyLeaders: ['Sharif Sheikh Ahmed', 'Hassan Sheikh Mohamud', 'Mohamed Abdullahi Mohamed'],
  governingParty: 'Federal Government of Somalia',
  governingIdeology: 'Capitalism (Post-Conflict Federal Republic)',
  isHistoricState: false,
  counterpartInfo: {
    id: 'somalia-historic',
    name: 'Somali Democratic Republic (1969 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 state fragmentation and foreign military intervention with the 1969 to 1991 Somali Democratic Republic, which raised literacy from 5% to 55% and built public infrastructure before Cold War shifts and IMF austerity.',
  },
  officialGovUrl: 'https://www.opm.gov.so/',
  overviewText: `Following the 1991 collapse of the Somali Democratic Republic, Somalia endured decades of civil war, warlord fragmentation, devastating famines, and repeated foreign military interventions by the United States, Ethiopia, and Kenya.

In 1992 to 1993, US-led UN intervention culminated in the Battle of Mogadishu, after which Somalia operated without a centralized state for over a decade while telecoms, remittance networks, and ports functioned under private clan-merchant arrangements. In 2006, when the **Islamic Courts Union (ICU)** restored basic order in Mogadishu, Washington backed an Ethiopian military invasion to oust it, inadvertently fueling the rise of **Al-Shabaab**.

Since the establishment of the Federal Government of Somalia in 2012, the state has relied heavily on foreign troops (ATMIS/AUSSOM), US AFRICOM drone strikes, and IMF/World Bank HIPC debt-relief conditions while working Somalis confront severe climate droughts and foreign fishing piracy off the coast.`,

  contradictions: [
    'Decades of US AFRICOM airstrikes and foreign proxy interventions prolonged armed conflict while failing to build sovereign national security capacity.',
    'Foreign industrial trawlers illegally plunder Somalia\'s rich Indian Ocean fisheries, destroying local coastal livelihoods.',
    'IMF Heavily Indebted Poor Countries (HIPC) restructuring binds the federal budget to market liberalization rather than public reconstruction.',
    'Recurrent climate-driven droughts devastate pastoralist and farming communities despite Somalia contributing virtually zero historical carbon emissions.'
  ],

  quickFacts: [
    { label: '1991 State Collapse', value: 'Fall of Siad Barre\'s regime fragmented Somalia after IMF austerity and civil war [1]' },
    { label: '2006 US-Backed Ethiopian Invasion', value: 'Ousted the Islamic Courts Union, sparking a protracted insurgency and humanitarian crisis [2]' },
    { label: 'US AFRICOM Drone Warfare', value: 'Ongoing US airstrikes and special forces deployments operate across southern Somalia [2]' },
    { label: 'Foreign Illegal Fishing', value: 'Unregulated foreign fleets drain hundreds of millions in marine wealth from Somali waters [3]' },
  ],

  timeline: [
    {
      id: 'somalia-modern-1991-collapse-intervention',
      title: '1. 1991 to 2006: State Collapse, Warlordism, and US Interventions',
      period: '1991 to 2006',
      categoryTag: 'collapse-or-transition',
      summary: '1991 collapse fractures public institutions; 1993 Battle of Mogadishu; 2006 US-backed Ethiopian invasion.',
      details: `After Siad Barre fled Mogadishu in January 1991, rival armed factions battled over the capital and southern farmland, triggering catastrophic famine. A 1992 to 1994 US and UN military intervention ended after fierce street fighting in the October 1993 Battle of Mogadishu. [1]

In 2006, the grassroots **Islamic Courts Union (ICU)** defeated CIA-funded Mogadishu warlords and reopened the port and airport. Fearing an independent regional force, Washington backed a full-scale Ethiopian invasion in December 2006 that dismantled the ICU and radicalized its youth wing into the **Al-Shabaab** insurgency. [2]`,
      keyFigures: ['Mohamed Farrah Aidid', 'Sharif Sheikh Ahmed'],
      citationIds: [1, 2],
    },
    {
      id: 'somalia-modern-2012-federal-africom-present',
      title: '2. 2012 to Present: Federal Republic, AFRICOM Strikes, and Debt Restructuring',
      period: '2012 to Present',
      categoryTag: 'challenges',
      summary: 'Federal Government formed in 2012; ongoing AFRICOM airstrikes, foreign port leases, and HIPC debt relief.',
      details: `The Federal Government of Somalia was established in 2012 with international backing, supported by African Union peacekeeping forces and **US AFRICOM** special operations and drone strikes. Meanwhile, foreign firms (including Emirati and Turkish port operators) leased strategic maritime ports in Mogadishu, Berbera, and Bosaso. [2]

In 2023, Somalia completed the IMF and World Bank HIPC debt-relief process, erasing billions in legacy Cold War debt in exchange for strict fiscal liberalization. Working Somalis continue rebuilding through diaspora remittances while enduring severe droughts and foreign overfishing. [3]`,
      keyFigures: ['Hassan Sheikh Mohamud', 'Mohamed Abdullahi Mohamed'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ioan Lewis, Understanding Somalia and Somaliland',
      publisher: 'Columbia University Press',
      year: '2008',
      excerpt: 'Historical overview of the 1991 state collapse, warlordism, and international interventions.',
    },
    {
      id: 2,
      label: 'Jeremy Scahill, Dirty Wars (CIA Warlords, 2006 Invasion, and US AFRICOM in Somalia)',
      publisher: 'Nation Books',
      year: '2013',
      excerpt: 'Investigates covert US funding of Mogadishu warlords, the 2006 Ethiopian invasion, and drone warfare.',
    },
    {
      id: 3,
      label: 'IMF / World Bank: Somalia HIPC Completion Point and Maritime Economy Reports',
      url: 'https://www.imf.org/',
      publisher: 'IMF',
      year: '2024',
      excerpt: 'Covers Somalia\'s 2023 debt relief conditions and coastal fishery pressures.',
    },
  ],
};
