import type { CountryData } from '../types';

export const argentinaData: CountryData = {
  id: 'argentina',
  name: 'Argentina',
  shortName: 'Argentina',
  flagEmoji: '🇦🇷',
  flagUrl: '/images/flags/argentina.svg',
  coverImage: '/images/history/argentina.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1816 to Present',
  capital: 'Buenos Aires',
  keyLeaders: [
    'José de San Martín',
    'Juan Bautista Justo',
    'Rodolfo Ghioldi',
    'Juan Domingo Perón',
    'Ernesto "Che" Guevara (Argentine-born)',
  ],
  governingParty: 'La Libertad Avanza',
  governingIdeology: 'Neoliberal Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.argentina.gob.ar/',
  overviewText: `Argentina's modern history is a recurring struggle between a powerful, militant industrial working class and a landed agro-export oligarchy backed by British and US imperialism, IMF debt traps, and military dictatorships.

After independence in 1816, British capital integrated Argentina into the world market as a semi-colonial beef and grain exporter dominated by large estancias (landed estates). European and local workers built a fierce labor movement, including the 1919 Tragic Week general strike and the 1918 founding of the **Communist Party of Argentina (PCA)**, alongside the 1920 to 1922 Patagonia Rebelde rural workers' uprising crushed by the army.

In the 1940s, **Peronism** emerged as a bourgeois-nationalist movement that legalized trade unions, raised real wages, and nationalized railways and utilities while containing working-class revolution within capitalism. Repeated US-backed military coups culminated in the 1976 to 1983 **Dirty War** dictatorship under **Operation Condor**, which disappeared 30,000 workers, students, and leftists to impose neoliberalism. Today, Argentina faces extreme inflation, IMF austerity, and mass resistance against shock-therapy privatization.`,

  contradictions: [
    'Chronic IMF debt agreements transfer billions in public wealth to foreign creditors while forcing severe austerity on wages, pensions, and public subsidies.',
    'Export-oriented agribusiness and lithium mining cartels capture windfall profits while domestic workers face soaring food and utility costs.',
    'Shock-therapy privatization and labor deregulation under far-right neoliberalism clash directly with Argentina\'s deeply organized trade unions and picket movements.',
    'British colonial occupation of the Malvinas (Falkland Islands) and US Southern Command pressure over Patagonian resources undermine national sovereignty.'
  ],

  quickFacts: [
    { label: '1918 Communist Party Founding', value: 'PCA founded in Buenos Aires by internationalist socialists breaking with reformism [1]' },
    { label: '1969 Cordobazo Uprising', value: 'Auto workers and students launched an armed insurrection against the military dictatorship [2]' },
    { label: '1976 to 1983 Dirty War', value: 'US-backed military junta disappeared 30,000 workers, unionists, and militants under Operation Condor [2]' },
    { label: '2001 Argentinazo', value: 'Mass factory occupations and popular assemblies toppled neoliberal governments during IMF default [3]' },
  ],

  timeline: [
    {
      id: 'argentina-1816-semi-colonial-oligarchy',
      title: '1. 1816 to 1943: Landed Oligarchy, British Capital, and Early Labor Militancy',
      period: '1816 to 1943',
      categoryTag: 'pre-revolution',
      summary: 'Agro-export oligarchy enriches London banks; 1918 founding of the Communist Party and Patagonia strikes.',
      details: `Following independence from Spain in 1816, large ranching elites (the Sociedad Rural) consolidated vast estates across the Pampas, partnering with British finance capital to build export railways and meatpacking plants. Urban dockworkers, railwaymen, and rural peons formed militant anarchist, socialist, and syndicalist unions. [1]

In January 1918, left-wing internationalists founded the **Communist Party of Argentina (PCA)**. During the 1919 Tragic Week in Buenos Aires and the 1920 to 1922 Patagonia Rebelde strikes in the south, the oligarchic state deployed the army to massacre over 1,500 striking rural workers and break union power. [1]`,
      keyFigures: ['José de San Martín', 'Rodolfo Ghioldi', 'Antonio Soto'],
      citationIds: [1],
    },
    {
      id: 'argentina-1946-peronism-cordobazo',
      title: '2. 1946 to 1975: Peronist Nationalism, 1955 Coup, and the 1969 Cordobazo',
      period: '1946 to 1975',
      categoryTag: 'policies',
      summary: 'Perón nationalizes railways and expands union rights; 1955 military coup; 1969 Cordobazo worker uprising.',
      details: `Elected in 1946 with massive working-class support, **Juan Domingo Perón** nationalized British-owned railways, established state-led industrialization, expanded paid vacations and pensions, and strengthened collective bargaining. However, Peronism sought class conciliation between national industrialists and labor rather than abolishing capitalism. [2]

In 1955, a US-aligned military coup bombed Plaza de Mayo and banned Peronism, triggering decades of resistance. In May 1969, militant auto workers and students in Córdoba launched the **Cordobazo** uprising, seizing the city and shaking the military regime to its foundations. [2]`,
      keyFigures: ['Juan Domingo Perón', 'Eva Perón', 'Agustín Tosco'],
      citationIds: [2],
    },
    {
      id: 'argentina-1976-operation-condor-junta',
      title: '3. 1976 to 1983: US-Backed Junta, Operation Condor, and Neoliberal Shock',
      period: '1976 to 1983',
      categoryTag: 'challenges',
      summary: '1976 military coup disappears 30,000 unionists and leftists while dismantling domestic industry.',
      details: `On March 24, 1976, General Jorge Rafael Videla seized power with backing from Washington under **Operation Condor**. The military junta targeted shop-floor union delegates, communists, and left-wing Peronists, torturing and disappearing approximately 30,000 people in clandestine detention centers such as ESMA. [2]

Behind state terror, Economy Minister José Alfredo Martínez de Hoz opened the economy to foreign imports, crushed national manufacturing, and ballooned external debt from 8 billion to 45 billion dollars, enriching domestic conglomerates and Wall Street creditors. [3]`,
      keyFigures: ['Jorge Rafael Videla', 'Hebe de Bonafini (Mothers of Plaza de Mayo)', 'Rodolfo Walsh'],
      citationIds: [2, 3],
    },
    {
      id: 'argentina-1989-imf-crisis-present',
      title: '4. 1989 to Present: Privatization, 2001 Argentinazo, and IMF Austerity Cycles',
      period: '1989 to Present',
      categoryTag: 'challenges',
      summary: '1990s privatizations trigger 2001 collapse and recovered factories; ongoing resistance to IMF shock therapy.',
      details: `In the 1990s, Carlos Menem privatized state oil (YPF), airlines, and pensions under the Washington Consensus, culminating in the December 2001 economic implosion. Workers and unemployed piqueteros took to the streets in the **Argentinazo**, occupying closed workplaces as worker-run recovered factories (fábricas recuperadas). [3]

Subsequent center-left Kirchner governments renationalized YPF and pensions and joined regional integration, yet returned to heavy borrowing under Mauricio Macri's 2018 57 billion dollar IMF loan. Today, far-right neoliberal shock therapy under Javier Milei slashes public spending, healthcare, and education while workers and unions mobilize in general strikes to defend social rights. [4]`,
      keyFigures: ['Néstor Kirchner', 'Cristina Fernández de Kirchner', 'Javier Milei'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ronaldo Munck, Argentina: From Anarchism to Peronism: Workers, Unions and Politics, 1855 to 1985',
      publisher: 'Zed Books',
      year: '1987',
      excerpt: 'Marxist history of the Argentine labor movement, Tragic Week, and early Communist organizing.',
    },
    {
      id: 2,
      label: 'National Security Archive: Declassified US Records on Argentina\'s 1976 Coup and Operation Condor',
      url: 'https://nsarchive.gwu.edu/',
      publisher: 'George Washington University',
      year: '2016',
      excerpt: 'Declassified diplomatic cables documenting US awareness and support for the 1976 military junta.',
    },
    {
      id: 3,
      label: 'Marina Sitrin, Everyday Revolutions: Horizontalism and Autonomy in Argentina',
      publisher: 'Zed Books',
      year: '2012',
      excerpt: 'Documents the 2001 Argentinazo uprising, neighborhood assemblies, and worker-recovered factories.',
    },
    {
      id: 4,
      label: 'CEPR: Argentina and the IMF: Debt Sustainability and Social Impact',
      url: 'https://cepr.net/',
      publisher: 'Center for Economic and Policy Research',
      year: '2024',
      excerpt: 'Analyzes IMF loan conditionality, inflation, and austerity impacts on Argentine working households.',
    },
  ],
};
