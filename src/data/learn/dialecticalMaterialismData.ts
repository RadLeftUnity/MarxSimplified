export interface DialecticalScenario {
  id: string;
  label: string;
  era: string;
  summary: string;
  thesis: {
    title: string;
    detail: string;
  };
  antithesis: {
    title: string;
    detail: string;
  };
  contradictions: {
    title: string;
    detail: string;
  };
  change: {
    title: string;
    detail: string;
  };
  synthesis: {
    title: string;
    detail: string;
  };
}

export const DIALECTICAL_SCENARIOS: DialecticalScenario[] = [
  {
    id: 'basics',
    label: 'How It Works',
    era: 'Core Pattern',
    summary: 'Every system carries internal tensions that eventually transform it into something new.',
    thesis: {
      title: 'Existing System',
      detail: 'The starting social order, economy, or way people produce what they need.',
    },
    antithesis: {
      title: 'Opposing Force',
      detail: 'A new class or force that grows inside the old system and challenges it.',
    },
    contradictions: {
      title: 'Built-in Clash',
      detail: 'The old rules and the new reality cannot coexist peacefully for long.',
    },
    change: {
      title: 'Turning Point',
      detail: 'Tension builds until a crisis, struggle, or revolution breaks the stalemate.',
    },
    synthesis: {
      title: 'New System',
      detail: 'A higher stage that resolves the old clash and becomes the next Thesis.',
    },
  },
  {
    id: 'feudalism-to-capitalism',
    label: 'Feudalism to Capitalism',
    era: '15th to 18th Century',
    summary: 'Growing trade and workshops outgrew medieval kings, lords, and serfdom.',
    thesis: {
      title: 'Feudal Order',
      detail: 'Kings and landlords protected inherited land rents and serfdom because their wealth and status depended on keeping peasants tied to estates.',
    },
    antithesis: {
      title: 'Merchant Class',
      detail: 'Town merchants and factory owners (the bourgeoisie) needed free wage labor, open markets, and an end to royal taxes to grow their businesses.',
    },
    contradictions: {
      title: 'Land vs. Commerce',
      detail: 'Feudal tolls, royal monopolies, and serfdom blocked factories and trade from expanding.',
    },
    change: {
      title: 'Bourgeois Revolutions',
      detail: 'Uprisings like the French Revolution (1789) stripped away feudal privileges.',
    },
    synthesis: {
      title: 'Capitalist Society',
      detail: 'Wage labor, private factories, and market competition replaced feudal rule.',
    },
  },
  {
    id: 'capitalism-to-socialism',
    label: 'Capitalism to Socialism',
    era: 'Industrial Era to Today',
    summary: 'Workers create wealth together, yet private owners capture the profits.',
    thesis: {
      title: 'Capitalist Rule',
      detail: 'Owners protect private control over workplaces and profits because their wealth grows by paying workers less than the value they create.',
    },
    antithesis: {
      title: 'Working Class',
      detail: 'Workers (the proletariat) need fair wages, safe hours, and democratic control over workplaces because they rely on their labor to survive.',
    },
    contradictions: {
      title: 'Social Work, Private Profit',
      detail: 'Production is collective, but profits go to private owners while workers face low pay and crises.',
    },
    change: {
      title: 'Class Struggle',
      detail: 'Strikes, unions, and political movements challenge private ownership of the economy.',
    },
    synthesis: {
      title: 'Socialist Economy',
      detail: 'Workers democratically own workplaces and plan production for human needs.',
    },
  },
  {
    id: 'russian-revolution',
    label: 'Tsarist Russia to USSR',
    era: '1917',
    summary: 'War, hunger, and factory exploitation pushed workers and peasants to overthrow the old state.',
    thesis: {
      title: 'Tsarist Empire',
      detail: 'The Tsar, landlords, and factory owners defended autocracy and war profits to preserve their estates, cheap labor, and noble privileges.',
    },
    antithesis: {
      title: 'Worker and Peasant Soviets',
      detail: 'Workers, soldiers, and peasants needed peace, land, and bread because they carried the weight of war and hunger with no political power.',
    },
    contradictions: {
      title: 'War vs. Survival',
      detail: 'Millions starved and died in World War I while landlords and industrialists protected their wealth.',
    },
    change: {
      title: 'October Revolution',
      detail: 'In 1917, organized Soviets led by the Bolsheviks took state power.',
    },
    synthesis: {
      title: 'Soviet Republic',
      detail: 'Land was given to peasants, factories became public property, and planned development began.',
    },
  },
  {
    id: 'anti-colonialism',
    label: 'Colonialism to Independence',
    era: '20th Century',
    summary: 'Empires relied on colonized workers for wealth, sparking movements that won sovereignty.',
    thesis: {
      title: 'Colonial Extraction',
      detail: 'Foreign empires protected monopolies over mines, land, and cheap local labor to keep raw materials and profits flowing back home.',
    },
    antithesis: {
      title: 'Liberation Movements',
      detail: 'Colonized workers, farmers, and students needed sovereignty and socialism so local resources would fund their own land, schools, and freedom.',
    },
    contradictions: {
      title: 'Empire Built on Local Labor',
      detail: 'Empires depended on local populations to run farms and ports, giving locals collective power.',
    },
    change: {
      title: 'National Liberation',
      detail: 'Mass strikes and anti-colonial revolutions forced imperial powers out.',
    },
    synthesis: {
      title: 'Sovereign States',
      detail: 'Nations reclaimed their resources, built schools and healthcare, and charted independent paths.',
    },
  },
  {
    id: 'multipolar-world',
    label: 'Unipolar to Multipolar World',
    era: '1991 to Today',
    summary: 'Unipolar dominance sparked debt and sanctions, pushing the Global South toward new alliances.',
    thesis: {
      title: 'Unipolar Hegemony',
      detail: 'The dominant superpower defends dollar reserves, debt rules, and military alliances to keep global trade and resources flowing on its terms.',
    },
    antithesis: {
      title: 'Global South Cooperation',
      detail: 'Developing nations need fair trade, debt relief, and local-currency settlement to invest in their own industries and national sovereignty.',
    },
    contradictions: {
      title: 'Extraction vs. Sovereignty',
      detail: 'Sanctions, debt traps, and unequal trade drain resources from nations that produce real goods.',
    },
    change: {
      title: 'Multipolar Realignment',
      detail: 'BRICS expansion and new trade corridors reduce reliance on Western financial monopolies.',
    },
    synthesis: {
      title: 'Multipolar Order',
      detail: 'Global trade and diplomacy shift toward independent regional centers and shared development.',
    },
  },
  {
    id: 'settler-colonialism',
    label: 'Settler Colonialism',
    era: '16th Century to Today',
    summary: 'Settler states seize indigenous land permanently, sparking ongoing struggles for land and sovereignty.',
    thesis: {
      title: 'Settler Colonial State',
      detail: 'Settlers and imperial backers protect stolen land, resource extraction, and exclusive rule because their wealth and status depend on displacing indigenous people.',
    },
    antithesis: {
      title: 'Indigenous Liberation',
      detail: 'Indigenous communities and allies need land return, self-determination, and equal rights because their survival and dignity depend on ending dispossession.',
    },
    contradictions: {
      title: 'Dispossession vs. Survival',
      detail: 'The settler economy expands by confining and erasing indigenous populations who refuse to surrender their homeland.',
    },
    change: {
      title: 'Anti-Colonial Resistance',
      detail: 'Land defense, solidarity strikes, international boycotts, and national liberation struggles.',
    },
    synthesis: {
      title: 'Decolonized Society',
      detail: 'Dismantling apartheid rule, returning stolen land, and building equal rights with indigenous sovereignty.',
    },
  },
];
