import type { CountryData } from '../types';

export const cameroonData: CountryData = {
  id: 'cameroon',
  name: 'Cameroon',
  shortName: 'Cameroon',
  flagEmoji: '🇨🇲',
  flagUrl: '/images/flags/cameroon.svg',
  coverImage: '/images/history/cameroon.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Yaoundé',
  keyLeaders: [
    'Ruben Um Nyobé (UPC)',
    'Félix-Roland Moumié',
    'Ernest Ouandié',
    'Ahmadou Ahidjo',
    'Paul Biya',
  ],
  governingParty: 'Cameroon People\'s Democratic Movement (CPDM)',
  governingIdeology: 'Capitalism (Neo-Colonial Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://www.prc.cm/',
  overviewText: `Cameroon's post-colonial state was forged through one of France's bloodiest, most covered-up **Françafrique** counterinsurgency wars, waged to crush the revolutionary **Union of the Peoples of Cameroon (UPC)** led by **Ruben Um Nyobé** and **Félix-Roland Moumié**.

Partitioned between France and Britain after German colonial rule (1884 to 1916), Cameroon saw workers and peasants build the **UPC** in 1948 to demand immediate independence, reunification of French and British zones, and an end to forced labor and CFA franc exploitation. France banned the UPC in 1955 and deployed troops, napalm, and concentration-style regroupment camps across Bassa and Bamiléké regions, assassinating **Um Nyobé** in 1958, poisoning **Moumié** in Geneva in 1960, and publicly executing **Ernest Ouandié** in 1971.

Paris installed compliant Ahmadou Ahidjo (1960 to 1982) and then **Paul Biya** (1982 to present), keeping Cameroon locked inside the French **CFA franc** zone and open to French Bolloré port concessions and Perenco oil extraction while marginalizing English-speaking regions in the ongoing Anglophone crisis.`,

  contradictions: [
    'Membership in the Central African CFA franc zone ties Cameroon\'s currency reserves to the French Treasury while limiting sovereign monetary policy.',
    'French and transnational monopolies control oil, timber, banana plantations, and port logistics while youth unemployment and poverty remain widespread.',
    'Paul Biya\'s forty-plus-year presidency relies on security repression and electoral manipulation against independent labor and opposition.',
    'Centralized neglect of former British Southern Cameroons sparked the protracted Anglophone separatist conflict since 2016.'
  ],

  quickFacts: [
    { label: 'UPC Liberation War (1955 to 1971)', value: 'France killed tens of thousands crushing Ruben Um Nyobé\'s anti-colonial movement [1]' },
    { label: 'French Assassinations', value: 'French SDECE intelligence murdered UPC leaders Um Nyobé (1958) and Félix-Roland Moumié (1960) [1]' },
    { label: 'Françafrique Anchor', value: 'Cameroon uses the French-pegged CFA franc and hosts deep French corporate concessions [2]' },
    { label: 'Anglophone Crisis (2016 to Present)', value: 'Lawyers\' and teachers\' strikes over marginalization escalated into armed conflict [3]' },
  ],

  timeline: [
    {
      id: 'cameroon-1948-upc-french-secret-war',
      title: '1. 1948 to 1971: The UPC, Ruben Um Nyobé, and France\'s Covered-Up War',
      period: '1948 to 1971',
      categoryTag: 'revolution',
      summary: 'UPC leads anti-colonial workers and peasants; France bans UPC (1955), assassinates leaders, and installs Ahidjo.',
      details: `Founded in Douala in 1948 by trade unionist **Ruben Um Nyobé**, the **UPC** united dockers, plantation hands, and rural peasants around immediate independence and reunification of French and British Cameroons. Refusing to surrender power to genuine anti-imperialists, Paris banned the UPC in 1955 and waged a brutal counterinsurgency war across the Sanaga-Maritime and Bamiléké highlands. [1]

French troops burned villages and killed tens of thousands of civilians, assassinating Um Nyobé in the forest in 1958 and poisoning **Félix-Roland Moumié** with thallium in Geneva in 1960. France handed independence in 1960 to handpicked client **Ahmadou Ahidjo**, who publicly executed surviving UPC commander **Ernest Ouandié** in 1971. [1]`,
      keyFigures: ['Ruben Um Nyobé', 'Félix-Roland Moumié', 'Ernest Ouandié'],
      citationIds: [1],
    },
    {
      id: 'cameroon-1982-biya-imf-cfa',
      title: '2. 1982 to 2015: Paul Biya, IMF Austerity, and Françafrique Monopolies',
      period: '1982 to 2015',
      categoryTag: 'challenges',
      summary: 'Paul Biya takes power in 1982; IMF cuts public wages and privatizes plantations; 2008 hunger riots.',
      details: `Handpicked successor **Paul Biya** assumed the presidency in 1982, presiding over a 1990s economic crash triggered by falling cocoa and oil prices, a 50 percent **CFA franc** devaluation in 1994, and IMF structural adjustment that slashed civil servant salaries and privatized state banks and railways. [2]

French conglomerates including Bolloré and Perenco expanded control over Douala port logistics and offshore oil. In February 2008, soaring fuel and food prices sparked nationwide youth and taxi-driver strikes, which Biya's security forces crushed with live ammunition before abolishing presidential term limits. [2]`,
      keyFigures: ['Paul Biya', 'Ahmadou Ahidjo'],
      citationIds: [2],
    },
    {
      id: 'cameroon-2016-anglophone-crisis-present',
      title: '3. 2016 to Present: The Anglophone Crisis and Social Stagnation',
      period: '2016 to Present',
      categoryTag: 'challenges',
      summary: '2016 teachers\' and lawyers\' strikes in Northwest/Southwest regions escalate into armed conflict.',
      details: `In late 2016, lawyers and teachers in Cameroon's two English-speaking regions (formerly British Southern Cameroons) struck against forced French-language imposition in courts and schools and decades of infrastructure neglect. Violent state crackdowns transformed peaceful federalism demands into an armed separatist insurgency, displacing hundreds of thousands of civilians. [3]

Meanwhile, Cameroon faces aging autocratic rule, soaring living costs, and growing pressure from youth and Pan-African movements demanding an end to CFA franc dependency. [3]`,
      keyFigures: ['Paul Biya', 'Maurice Kamto'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Thomas Deltombe, Manuel Domergue, and Jacob Tatsitsa, Kamerun! Une guerre cachée aux origines de la Françafrique (1948 to 1971)',
      publisher: 'La Découverte',
      year: '2011',
      excerpt: 'Investigative history of France\'s secret counterinsurgency war against Ruben Um Nyobé and the UPC.',
    },
    {
      id: 2,
      label: 'Piet Konings, Neoliberal Bandwagonism: Civil Society and the Politics of Belonging in Anglophone Cameroon',
      publisher: 'African Studies Centre',
      year: '2009',
      excerpt: 'Analyzes IMF structural adjustment, privatization, and the 2008 social protests in Cameroon.',
    },
    {
      id: 3,
      label: 'International Crisis Group and ROAPE: Cameroon\'s Anglophone Crisis and Françafrique Continuity',
      url: 'https://roape.net/',
      publisher: 'ROAPE / ICG',
      year: '2024',
      excerpt: 'Documents the post-2016 Anglophone conflict and political economy of Paul Biya\'s rule.',
    },
  ],
};
