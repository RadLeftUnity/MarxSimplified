import type { CountryData } from '../types';

export const gambiaData: CountryData = {
  id: 'gambia',
  name: 'The Gambia',
  shortName: 'The Gambia',
  flagEmoji: '🇬🇲',
  flagUrl: '/images/flags/gambia.svg',
  coverImage: '/images/history/gambia.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1965 to Present',
  capital: 'Banjul',
  keyLeaders: [
    'Edward Francis Small',
    'Dawda Jawara',
    'Kukoi Samba Sanyang',
    'Yahya Jammeh',
    'Adama Barrow',
  ],
  governingParty: 'National People\'s Party (NPP)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.statehouse.gm/',
  overviewText: `The Gambia is a narrow riverine West African nation carved by British imperialism around the Gambia River, shaped by **Edward Francis Small's** pioneering 1920s Pan-African trade unionism, the suppressed **1981 socialist uprising** led by Kukoi Samba Sanyang, **Yahya Jammeh's** 22-year dictatorship, and heavy reliance on peanut exports, European tourism, and diaspora remittances.

Under British rule (1816 to 1965), The Gambia was converted into a groundnut (peanut) monocrop colony while colonial merchants pocketed trade margins. **Edward Francis Small** organized the historic 1929 Bathurst (Banjul) general strike (one of West Africa's earliest successful trade union actions), building the foundation for independence in 1965 under **Dawda Jawara**.

When corruption and IMF austerity sparked an armed left-wing uprising in July 1981 led by Marxist-influenced **Kukoi Samba Sanyang**, Senegalese troops (backed by British SAS advisors) intervened to crush the revolt and restore Jawara. Soldier **Yahya Jammeh** seized power in 1994, ruling brutally for 22 years until ECOWAS troops enforced his 2017 electoral defeat.`,

  contradictions: [
    'Heavy reliance on imported rice and European beach tourism leaves working households vulnerable to inflation and external shocks.',
    'Groundnut monoculture and climate erratic rainfall impoverish rural farming communities.',
    'Acute lack of domestic industrial jobs drives perilous youth migration ("the backway" across the Sahara and Mediterranean).',
    'Post-2017 governments remain heavily reliant on IMF loans and foreign grants rather than building productive agriculture.'
  ],

  quickFacts: [
    { label: '1929 General Strike', value: 'Edward Francis Small led West Africa\'s landmark 1929 trade union strike in Banjul [1]' },
    { label: '1981 Left-Wing Uprising', value: 'Kukoi Samba Sanyang\'s National Revolutionary Council briefly ousted Jawara before Senegalese troops intervened [2]' },
    { label: 'Yahya Jammeh Era (1994 to 2017)', value: '22 years of military-backed authoritarian rule, disappearances, and torture [2]' },
    { label: '2017 Democratic Transition', value: 'Adama Barrow took office after ECOWAS intervention forced Jammeh into exile [3]' },
  ],

  timeline: [
    {
      id: 'gambia-1929-small-jawara-1981',
      title: '1. 1929 to 1989: E.F. Small\'s Unionism, Independence, and the 1981 Uprising',
      period: '1929 to 1989',
      categoryTag: 'pre-revolution',
      summary: '1929 Bathurst general strike; 1965 independence; 1981 Kukoi Samba Sanyang uprising crushed by Senegal.',
      details: `Journalist and Pan-Africanist **Edward Francis Small** founded the Gambia Labour Union and led the victorious 62-day 1929 Bathurst general strike against European trading firms, forcing colonial recognition of trade unions. Independence arrived in 1965 under **Dawda Jawara**, though groundnut dependency persisted. [1]

In July 1981, amid rural hardship and corruption, **Kukoi Samba Sanyang** led a socialist-inspired armed uprising (the National Revolutionary Council) while Jawara was in London. Senegal deployed troops (with British SAS support) in Operation Fode Kaba, killing hundreds to restore Jawara and briefly forming the Senegambia Confederation. [2]`,
      keyFigures: ['Edward Francis Small', 'Dawda Jawara', 'Kukoi Samba Sanyang'],
      citationIds: [1, 2],
    },
    {
      id: 'gambia-1994-jammeh-2017-transition',
      title: '2. 1994 to Present: Jammeh Dictatorship, 2017 Transition, and Youth Migration',
      period: '1994 to Present',
      categoryTag: 'challenges',
      summary: '1994 Yahya Jammeh coup; 22 years of repression; 2017 transition faces IMF debt and "backway" migration.',
      details: `Lieutenant **Yahya Jammeh** overthrew Jawara in 1994, mixing anti-Western rhetoric with brutal domestic repression, torture chambers ("Junglers"), and looted state coffers. When opposition coalition candidate **Adama Barrow** won the December 2016 election and Jammeh refused to step down, ECOWAS forces intervened in January 2017, forcing Jammeh into exile. [2][3]

While democratic space and a Truth Commission (TRRC) exposed Jammeh's crimes, IMF debt programs, low agricultural productivity, and European resort enclaves leave Gambian youth facing severe unemployment and risky migration routes. [3]`,
      keyFigures: ['Yahya Jammeh', 'Adama Barrow'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Arnold Hughes and David Perfect, A Political History of The Gambia, 1816 to 1994',
      publisher: 'University of Rochester Press',
      year: '2006',
      excerpt: 'Documents Edward Francis Small\'s 1929 strike, 1965 independence, and the 1981 uprising.',
    },
    {
      id: 2,
      label: 'Truth, Reconciliation and Reparations Commission (TRRC) and Human Rights Watch Reports on The Gambia',
      url: 'https://www.hrw.org/',
      publisher: 'HRW / TRRC',
      year: '2021',
      excerpt: 'Investigates Yahya Jammeh\'s 1994 to 2017 regime and 1981 intervention.',
    },
    {
      id: 3,
      label: 'IMF and ILO: The Gambia\'s Youth Employment, Tourism, and Remittance Economy',
      url: 'https://www.imf.org/',
      publisher: 'IMF',
      year: '2024',
      excerpt: 'Analyzes groundnut dependency, tourism, and post-2017 economic challenges.',
    },
  ],
};
