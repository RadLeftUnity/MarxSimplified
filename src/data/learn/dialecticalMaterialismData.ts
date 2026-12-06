export interface DialecticalScenario {
  id: string;
  label: string;
  era: string;
  summary: string;
  materialBasis: {
    title: string;
    detail: string;
  };
  dominantPole: {
    title: string;
    detail: string;
  };
  opposingPole: {
    title: string;
    detail: string;
  };
  internalContradiction: {
    title: string;
    detail: string;
  };
  quantityToQuality: {
    title: string;
    detail: string;
    quantitativeSteps: [string, string, string];
  };
  negationOfNegation: {
    title: string;
    detail: string;
    negated: string;
    preserved: string;
  };
}

export const DIALECTICAL_SCENARIOS: DialecticalScenario[] = [
  {
    id: 'basics',
    label: 'How It Works',
    era: 'Three Laws of Dialectics',
    summary: 'Matter is primary: internal contradictions drive quantitative buildup until a qualitative leap advances society on a higher spiral.',
    materialBasis: {
      title: 'Material Reality Comes First',
      detail: 'Ideas, laws, and politics grow out of real material production and human practice, rather than floating above them.',
    },
    dominantPole: {
      title: 'Old Ruling Force',
      detail: 'The dominant side of a contradiction that defends existing property relations and power.',
    },
    opposingPole: {
      title: 'Rising Opposing Force',
      detail: 'The new force generated inside the very same conditions that struggles to transform them.',
    },
    internalContradiction: {
      title: 'Unity and Struggle of Opposites',
      detail: 'Lenin called this the core of dialectics: both poles depend on each other to exist as a system, yet their material interests collide.',
    },
    quantityToQuality: {
      title: 'Quantity into Quality (Nodal Leap)',
      detail: 'Gradual quantitative changes accumulate silently until they cross a tipping point and trigger a sudden qualitative transformation.',
      quantitativeSteps: [
        'Small contradictions and daily frictions accumulate inside the old order.',
        'Crisis sharpens: compromises fail and opposing forces organize openly.',
        'Tipping point reached: a qualitative leap breaks the old system.',
      ],
    },
    negationOfNegation: {
      title: 'Negation of the Negation (Spiral)',
      detail: 'Not a mechanical blend or compromise: the new stage overcomes old relations while carrying forward real material gains.',
      negated: 'Old exploiting property relations and class rule are dismantled.',
      preserved: 'Productive technology, knowledge, and social cooperation advance to a higher level.',
    },
  },
  {
    id: 'water-phase-shift',
    label: 'Water to Steam',
    era: 'Engels: Natural Dialectics',
    summary: 'Engels used boiling water to show how steady quantitative heating causes a sudden qualitative leap in state.',
    materialBasis: {
      title: 'Molecular Motion and Heat Energy',
      detail: 'Water is matter in constant motion: attractive molecular bonds and kinetic thermal energy act on each other.',
    },
    dominantPole: {
      title: 'Molecular Cohesion',
      detail: 'Intermolecular attraction holds H2O molecules together in liquid form.',
    },
    opposingPole: {
      title: 'Thermal Kinetic Energy',
      detail: 'Added heat speeds up molecular vibration, pushing molecules apart.',
    },
    internalContradiction: {
      title: 'Attraction vs. Repulsion',
      detail: 'Liquid water exists as a temporary balance between cohesive bonds and thermal motion.',
    },
    quantityToQuality: {
      title: '100 Degrees Celsius Tipping Point',
      detail: 'Raising temperature degree by degree is purely quantitative until 100 C, where water suddenly leaps into steam.',
      quantitativeSteps: [
        '20 C to 60 C: Water gets warmer, but remains liquid (quantitative change).',
        '80 C to 99 C: Rapid convection and bubbles form near the threshold.',
        '100 C Nodal Point: Cohesion breaks and liquid leaps into gas (qualitative change).',
      ],
    },
    negationOfNegation: {
      title: 'New State of Matter',
      detail: 'Steam negates the liquid state while preserving the exact same H2O matter at higher energy and volume.',
      negated: 'Rigid liquid volume and tight surface cohesion are overcome.',
      preserved: 'The H2O molecules and energy are conserved and capable of driving steam turbines.',
    },
  },
  {
    id: 'feudalism-to-capitalism',
    label: 'Feudalism to Capitalism',
    era: '15th to 18th Century',
    summary: 'Growing trade and workshops outgrew medieval landlords and serfdom, culminating in bourgeois revolutions.',
    materialBasis: {
      title: 'Town Workshops and Atlantic Trade',
      detail: 'Expanding commodity trade, watermills, and early manufactories shifted wealth from rural estates to urban markets.',
    },
    dominantPole: {
      title: 'Feudal Landlords and Crown',
      detail: 'Monarchs and nobles defended inherited land rents, guild restrictions, and serfdom to protect estate wealth.',
    },
    opposingPole: {
      title: 'Rising Bourgeoisie',
      detail: 'Town merchants and factory owners needed free wage labor, unified national markets, and an end to feudal tolls.',
    },
    internalContradiction: {
      title: 'Commodity Markets vs. Serfdom',
      detail: 'Feudal lords taxed and relied on town trade, yet feudal land monopolies and serfdom blocked industrial growth.',
    },
    quantityToQuality: {
      title: '1789 Bourgeois Revolution',
      detail: 'Decades of growing merchant wealth and peasant bread riots crossed a tipping point in revolutionary France.',
      quantitativeSteps: [
        'Town guilds and merchant banking steadily expand inside feudal kingdoms.',
        'Royal debt, crop failures, and tax revolts paralyze the old monarchy.',
        '1789 Leap: Popular uprising abolishes feudal dues and noble privileges.',
      ],
    },
    negationOfNegation: {
      title: 'Capitalist Mode of Production',
      detail: 'Capitalism negated feudal bondage while preserving and vastly expanding workshops, science, and national markets.',
      negated: 'Hereditary serfdom, noble tax exemptions, and feudal estate monopolies.',
      preserved: 'Craft technology, unified markets, and concentrated workplaces scaled into modern industry.',
    },
  },
  {
    id: 'capitalism-to-socialism',
    label: 'Capitalism to Socialism',
    era: 'Industrial Era to Today',
    summary: 'Millions of workers produce wealth socially, clashing with private ownership of workplaces and profit.',
    materialBasis: {
      title: 'Socialized Production and Tech',
      detail: 'Modern factories, supply chains, and digital networks already operate through collective social labor.',
    },
    dominantPole: {
      title: 'Capitalist Class and Profit',
      detail: 'Private owners and financiers defend monopoly control over workplaces, land, and unpaid surplus value.',
    },
    opposingPole: {
      title: 'Organized Working Class',
      detail: 'Wage workers create all value collectively and need secure livelihoods, shorter hours, and democratic control.',
    },
    internalContradiction: {
      title: 'Social Labor vs. Private Capture',
      detail: 'Capitalists cannot accumulate profit without hiring workers, yet concentrating workers together builds their collective power.',
    },
    quantityToQuality: {
      title: 'Crisis and Workers Revolution',
      detail: 'Repeated economic crises, union organizing, and political education build toward a qualitative break with private property.',
      quantitativeSteps: [
        'Unions, tenant leagues, and worker solidarity grow inside daily wage struggles.',
        'Overproduction crises, inflation, and war expose capitalist instability.',
        'Qualitative Leap: Organized workers take state power and socialize key industry.',
      ],
    },
    negationOfNegation: {
      title: 'Socialist Planning (Higher Spiral)',
      detail: 'Socialism negates private capitalist property while preserving modern industry and directing it to human needs.',
      negated: 'Private monopoly ownership of factories, banks, and landlord rent extraction.',
      preserved: 'Industrial machinery, science, and collective cooperation (restoring common ownership on a modern basis).',
    },
  },
  {
    id: 'russian-revolution',
    label: 'Tsarist Russia to USSR',
    era: '1917',
    summary: 'Imperialist war, peasant land hunger, and factory exploitation pushed Soviets to overthrow the Tsarist order.',
    materialBasis: {
      title: 'Semi-Feudal Empire in Total War',
      detail: 'Concentrated heavy factories in Petrograd and Moscow coexisted with starving peasant villages and World War I collapse.',
    },
    dominantPole: {
      title: 'Tsar, Landlords, and Capitalists',
      detail: 'The autocracy and Provisional Government kept Russia in World War I to protect foreign loans and landlord estates.',
    },
    opposingPole: {
      title: 'Worker and Peasant Soviets',
      detail: 'Elected councils of workers, soldiers, and peasants demanded Peace, Land, and Bread.',
    },
    internalContradiction: {
      title: 'Imperial War vs. Mass Survival',
      detail: 'The state mobilized millions of armed workers and peasants for war, giving them the organization to overthrow their rulers.',
    },
    quantityToQuality: {
      title: 'February to October 1917',
      detail: 'Years of strikes, desertions, and Bolshevik organizing leaped from dual power to Soviet state power.',
      quantitativeSteps: [
        '1905 to 1916: Strikes, mutinies, and underground party networks expand.',
        'Feb to Sept 1917: Dual power; Kornilov coup attempt radicalizes the Soviets.',
        'October 1917 Leap: Soviets led by the Bolsheviks seize state power.',
      ],
    },
    negationOfNegation: {
      title: 'First Workers State',
      detail: 'The Soviet Republic negated landlordism and capitalist war rule while mobilizing industry for literacy and electrification.',
      negated: 'Tsarist autocracy, noble estates, and foreign imperialist debt control.',
      preserved: 'Railways, factories, and scientific capacity reorganized under planned public ownership.',
    },
  },
  {
    id: 'anti-colonialism',
    label: 'Colonialism to Independence',
    era: '20th Century',
    summary: 'Imperial extraction depended on colonized labor, forging national liberation movements that won sovereignty.',
    materialBasis: {
      title: 'Colonial Plantations, Mines, and Ports',
      detail: 'Foreign empires built railroads, mines, and ports solely to drain raw materials and super-profits.',
    },
    dominantPole: {
      title: 'Imperialist Metropole',
      detail: 'Colonial governors, foreign monopolies, and military bases enforced forced labor and unequal trade.',
    },
    opposingPole: {
      title: 'National Liberation Fronts',
      detail: 'Colonized workers, peasants, and students united to reclaim land, resources, and self-determination.',
    },
    internalContradiction: {
      title: 'Extraction Built on Local Labor',
      detail: 'Empires relied on local workers to run mines and docks, concentrating the very people capable of shutting extraction down.',
    },
    quantityToQuality: {
      title: 'Protracted Liberation Struggle',
      detail: 'Boycotts, general strikes, and guerrilla defense accumulated until colonial rule became unsustainable.',
      quantitativeSteps: [
        'Dock strikes, peasant tax resistance, and anti-colonial newspapers spread.',
        'Mass fronts unite urban workers with rural liberation campaigns.',
        'Qualitative Leap: Colonial administration collapses and independence is declared.',
      ],
    },
    negationOfNegation: {
      title: 'Sovereign Development',
      detail: 'Independence negated direct colonial rule while inheriting ports and infrastructure to build national schools and clinics.',
      negated: 'Direct foreign governor rule, colonial racial laws, and overt land seizure.',
      preserved: 'Transport links and productive labor redirected toward national literacy, health, and sovereignty.',
    },
  },
];
