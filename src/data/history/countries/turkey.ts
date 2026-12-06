import type { CountryData } from '../types';

export const turkeyData: CountryData = {
  id: 'turkey',
  name: 'Turkey',
  shortName: 'Turkey',
  flagEmoji: '🇹🇷',
  flagUrl: '/images/flags/turkey.svg',
  coverImage: '/images/history/turkey.jpg',
  category: 'global-south',
  categories: ['global-south', 'global-north'],
  continent: 'Asia',
  era: '1923 to Present',
  capital: 'Ankara',
  keyLeaders: [
    'Mustafa Suphi (TKP Founder)',
    'Mustafa Kemal Atatürk',
    'Nâzım Hikmet',
    'Mahir Çayan',
    'Recep Tayyip Erdoğan',
  ],
  governingParty: 'Justice and Development Party (AKP)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.tccb.gov.tr/',
  overviewText: `Modern Turkey emerged from the 1919 to 1923 War of Independence against Allied imperialist partition of the Ottoman Empire, evolving from early Kemalist state-led industrialization into a NATO Cold War outpost marked by repeated military coups against left-wing workers and Kurdish movements.

With Soviet diplomatic and material aid, Mustafa Kemal Atatürk's forces expelled occupying Greek, British, and French armies and proclaimed the Republic in 1923. Yet even as Ankara adopted secular reforms and state-owned enterprises (etatism), the nationalist bourgeoisie suppressed independent communism: in January 1921, **Communist Party of Turkey (TKP)** founder **Mustafa Suphi** and fourteen comrades were murdered at sea off Trabzon, and poet **Nâzım Hikmet** was repeatedly jailed.

Turkey joined **NATO** in 1952 and hosted US nuclear missiles at Incirlik Air Base. When militant trade unions (**DİSK**), student revolutionaries, and the **Workers' Party of Turkey (TİP)** surged in the 1960s and 1970s, US-backed military coups in 1971 and September 1980 crushed the left, imprisoned hundreds of thousands, and imposed neoliberal privatization.`,

  contradictions: [
    'Severe currency depreciation and inflation under neoliberal monetary policy have eroded workers\' real wages while construction and defense conglomerates prosper.',
    'Membership in NATO and hosting US/NATO military bases clash with domestic anti-imperialist sentiment over Palestine and regional sovereignty.',
    'Decades of state militarization and repression against Kurdish political representation and autonomy fuel ongoing domestic conflict.',
    'Strict strike bans and state pressure on independent unions limit working-class resistance to precarious factory and service labor.'
  ],

  quickFacts: [
    { label: '1920 TKP Founding and Purge', value: 'Mustafa Suphi founded the Communist Party of Turkey in 1920 before being assassinated in 1921 [1]' },
    { label: '1952 NATO Entry', value: 'Turkey joined NATO and hosted US Incirlik Air Base and Cold War Jupiter missiles [2]' },
    { label: '1980 Military Coup', value: 'General Kenan Evren banned DİSK unions, arrested 650,000 people, and imposed IMF shock therapy [2]' },
    { label: '2013 Gezi Park Uprising', value: 'Nationwide worker and youth protests challenged neoliberal urban privatization and authoritarianism [3]' },
  ],

  timeline: [
    {
      id: 'turkey-1919-independence-suphi',
      title: '1. 1919 to 1945: Anti-Imperialist Liberation, Etatism, and Suppression of the TKP',
      period: '1919 to 1945',
      categoryTag: 'pre-revolution',
      summary: 'Soviet-backed War of Independence creates the Republic (1923); TKP founder Mustafa Suphi assassinated in 1921.',
      details: `After World War I, British, French, Italian, and Greek armies occupied Anatolia to carve up the Ottoman Empire under the 1920 Treaty of Sèvres. Lenin's Soviet Russia supplied gold and weapons to Ankara's national liberation army, helping **Mustafa Kemal Atatürk** defeat foreign occupiers and establish the Republic of Turkey in 1923. [1]

While the 1930s Kemalist state built public railways and factories (etatism), it crushed independent working-class politics. In September 1920, **Mustafa Suphi** founded the **Communist Party of Turkey (TKP)** in Baku, only for Suphi and fourteen party leaders to be murdered off Trabzon in January 1921, forcing communists underground for decades. [1]`,
      keyFigures: ['Mustafa Kemal Atatürk', 'Mustafa Suphi', 'Nâzım Hikmet'],
      citationIds: [1],
    },
    {
      id: 'turkey-1952-nato-disk-coups',
      title: '2. 1952 to 1980: NATO Integration, Rise of DİSK, and the 1980 Military Coup',
      period: '1952 to 1980',
      categoryTag: 'challenges',
      summary: 'Turkey joins NATO (1952); militant DİSK unions and left surge in 1970s; 1980 US-backed coup crushes the left.',
      details: `Entering **NATO** in 1952 after sending troops to the US war in Korea, Turkey became Washington's southeastern military flank. Yet rapid industrialization created a militant urban proletariat: in 1961 workers formed the socialist **Workers' Party of Turkey (TİP)**, and in 1967 founded the **Confederation of Progressive Trade Unions (DİSK)**, leading the massive June 1970 workers' uprising in Istanbul. [2]

Following the 1971 coup and the 1972 killing of revolutionary student leader **Mahir Çayan**, General Kenan Evren launched the brutal September 12, 1980 military coup (which CIA station chief Paul Henze famously reported as "our boys have done it"). The junta banned DİSK, jailed 650,000 citizens, tortured tens of thousands, and imposed IMF neoliberalism. [2]`,
      keyFigures: ['Kemal Türkler (DİSK)', 'Behice Boran', 'Mahir Çayan', 'Deniz Gezmiş'],
      citationIds: [2],
    },
    {
      id: 'turkey-1984-kurdish-neoliberalism-akp',
      title: '3. 1984 to Present: Kurdish Conflict, AKP Privatization, and Gezi Resistance',
      period: '1984 to Present',
      categoryTag: 'challenges',
      summary: 'Decades of war in the southeast; AKP expands privatization and construction capital; 2013 Gezi Park protests.',
      details: `After the 1980 coup crushed legal left parties and outlawed Kurdish cultural expression, armed conflict erupted between the Turkish state and the Kurdistan Workers' Party (PKK) in 1984, militarizing southeastern provinces and draining public budgets. Meanwhile, neoliberal structural adjustment privatized state steel, telecoms, and tobacco monopolies. [3]

Coming to power in 2002 after a 2001 IMF banking crisis, **Recep Tayyip Erdoğan** and the **AKP** oversaw an initial credit-fueled construction boom alongside sweeping privatization and crackdown on labor strikes. In 2013, plans to demolish Istanbul's Gezi Park for a shopping mall sparked nationwide anti-government protests, while high inflation and cost-of-living crises continue driving working-class discontent today. [3]`,
      keyFigures: ['Recep Tayyip Erdoğan', 'Selahattin Demirtaş'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Gökhan Atılgan and E. Attila Aytekin, History of the Socialist Movement and Working Class in Turkey',
      publisher: 'Yordam Kitap / Monthly Review',
      year: '2016',
      excerpt: 'Covers Mustafa Suphi, early Soviet-Turkish solidarity, and the 1921 assassination of TKP founders.',
    },
    {
      id: 2,
      label: 'Ergun Aydınoğlu, The Left in Turkey and the 1980 Military Coup',
      publisher: 'Verso / Metis',
      year: '2007',
      excerpt: 'Documents the rise of TİP, DİSK trade unions, and US-backed counterinsurgency in 1971 and 1980.',
    },
    {
      id: 3,
      label: 'Cihan Tuğal, The Fall of the Turkish Model: How the Arab Uprisings Brought Down Islamic Liberalism',
      publisher: 'Verso Books',
      year: '2016',
      excerpt: 'Analyzes AKP neoliberalism, construction capital, and the 2013 Gezi Park uprising.',
    },
  ],
};
