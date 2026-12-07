export type ClassCategoryId =
  | 'bourgeoisie'
  | 'petty-bourgeoisie'
  | 'proletariat'
  | 'lumpenproletariat';

export type RelationOptionId = 'owns-employs' | 'owns-solo' | 'sells-labor' | 'outside-wage';

export type RoleOptionId =
  | 'monopoly-finance'
  | 'national-cap'
  | 'comprador-cap'
  | 'small-boss'
  | 'solo-artisan'
  | 'productive-worker'
  | 'service-clerical'
  | 'specialist-tech'
  | 'managerial-supervisory'
  | 'between-jobs'
  | 'displaced-unemployed'
  | 'informal-illicit';

export type WealthOptionId = 'wealth-low' | 'wealth-moderate' | 'wealth-high';

export interface QuizOption<T extends string> {
  id: T;
  label: string;
  description: string;
}

export interface ClassSubversion {
  id: string;
  classId: ClassCategoryId;
  className: string;
  name: string;
  summary: string;
  relationToProduction: string;
  classInterests: string;
  historicalRole: string;
}

export const RELATION_OPTIONS: Array<QuizOption<RelationOptionId>> = [
  {
    id: 'owns-employs',
    label: 'I own a business, land, or property and hire other people to work for me',
    description:
      'My income comes mainly from owning a company, rental properties, or investments where other people do the work.',
  },
  {
    id: 'owns-solo',
    label: 'I work for myself using my own tools, shop, or equipment, without hiring staff',
    description:
      'I am self-employed, a solo tradesperson, small shopkeeper, or family farmer doing the work myself.',
  },
  {
    id: 'sells-labor',
    label: 'I get most of my income from working for an employer for a wage or salary',
    description:
      'I do not own the business I work for; I trade my time and skills for a paycheck.',
  },
  {
    id: 'outside-wage',
    label: 'I am outside regular paid employment and do not own a business or property',
    description:
      'I am long-term unemployed, pushed out of the job market, or getting by through informal work.',
  },
];

export const ROLE_OPTIONS_BY_RELATION: Record<
  RelationOptionId,
  Array<QuizOption<RoleOptionId>>
> = {
  'owns-employs': [
    {
      id: 'monopoly-finance',
      label: 'I own large companies, major real estate, or live off investments without working daily',
      description:
        'My wealth comes from large-scale businesses, banking, stocks, or major property holdings run by hired staff.',
    },
    {
      id: 'national-cap',
      label: 'I own a local business that competes with giant corporations or foreign chains',
      description:
        'I employ workers in a domestic business while feeling squeezed by big banks and multinational monopolies.',
    },
    {
      id: 'comprador-cap',
      label: 'My business makes money as a local contractor, importer, or partner for foreign corporations',
      description:
        'My profits depend directly on connecting foreign companies to local workers, resources, or buyers.',
    },
    {
      id: 'small-boss',
      label: 'I own a small business with a few employees and still work alongside them every day',
      description:
        'I manage a small shop, restaurant, or crew while doing hands-on work myself alongside my staff.',
    },
  ],
  'owns-solo': [
    {
      id: 'solo-artisan',
      label: 'I am an independent tradesperson, freelancer with my own gear, solo shopkeeper, or small farmer',
      description:
        'I rely on my own labor and equipment while facing pressure from landlords, banks, and large chains.',
    },
  ],
  'sells-labor': [
    {
      id: 'productive-worker',
      label: 'I do hands-on work in a factory, warehouse, construction, transport, energy, or farming',
      description:
        'I directly build, move, or produce physical goods and services for an employer in exchange for wages.',
    },
    {
      id: 'service-clerical',
      label: 'I work in retail, food service, healthcare, office support, cleaning, or gig delivery',
      description:
        'I do essential day-to-day service or office work for an employer with little say over schedules or pay.',
    },
    {
      id: 'specialist-tech',
      label: 'I do specialized technical, engineering, medical, or skilled work without managing others',
      description:
        'I earn a higher salary for specialized skills, but I do not own the company or hire and fire coworkers.',
    },
    {
      id: 'managerial-supervisory',
      label: 'I am a manager or executive paid to supervise, schedule, or discipline other employees',
      description:
        'I am paid a salary (and sometimes bonuses or stock) mainly to oversee other workers and hit company profit targets.',
    },
  ],
  'outside-wage': [
    {
      id: 'between-jobs',
      label: 'I am temporarily unemployed, recently laid off, or looking for regular wage work',
      description:
        'I normally rely on a paycheck and am between jobs, recently laid off, or seeking steady employment.',
    },
    {
      id: 'displaced-unemployed',
      label: 'I have been pushed out of steady work long-term due to chronic exclusion, disability, or housing loss',
      description:
        'I have been shut out of the regular job market for a long time and rely on aid, family, or precarious survival.',
    },
    {
      id: 'informal-illicit',
      label: 'I get by outside regular jobs through informal hustling, cash-only street work, or underground trades',
      description:
        'I survive day-to-day outside formal employment contracts and workplace protections.',
    },
  ],
};

export const WEALTH_OPTIONS: Array<QuizOption<WealthOptionId>> = [
  {
    id: 'wealth-low',
    label: 'Tight or struggling financially',
    description:
      'Little to no savings, carrying debt, or living paycheck to paycheck.',
  },
  {
    id: 'wealth-moderate',
    label: 'Getting by comfortably',
    description:
      'Bills are covered with modest savings, without owning major investments.',
  },
  {
    id: 'wealth-high',
    label: 'High income or high personal savings',
    description:
      'High salary, substantial savings, or significant personal assets.',
  },
];

export function getAvailableWealthOptions(
  role: RoleOptionId | null
): Array<QuizOption<WealthOptionId>> {
  if (role === 'monopoly-finance') {
    return WEALTH_OPTIONS.filter((w) => w.id === 'wealth-high');
  }
  if (role === 'comprador-cap') {
    return WEALTH_OPTIONS.filter((w) => w.id !== 'wealth-low');
  }
  if (role === 'displaced-unemployed') {
    return WEALTH_OPTIONS.filter((w) => w.id === 'wealth-low');
  }
  if (role === 'between-jobs') {
    return WEALTH_OPTIONS.filter((w) => w.id !== 'wealth-high');
  }
  if (role === 'productive-worker' || role === 'service-clerical') {
    return WEALTH_OPTIONS.filter((w) => w.id !== 'wealth-high');
  }
  return WEALTH_OPTIONS;
}

export const CLASS_SUBVERSIONS: Record<string, ClassSubversion> = {
  'monopoly-finance': {
    id: 'monopoly-finance',
    classId: 'bourgeoisie',
    className: 'Bourgeoisie',
    name: 'Monopoly and Finance Bourgeoisie',
    summary:
      'The commanding core of the capitalist class that owns banks, major industrial monopolies, and dominant real-estate or tech empires.',
    relationToProduction:
      'Owns decisive social means of production and lives entirely off surplus value, interest, and monopoly rents extracted from millions of workers.',
    classInterests:
      'Preserving private ownership of key industries, crushing independent labor organization, suppressing corporate taxation, and defending imperialist trade and financial dominance abroad.',
    historicalRole:
      'Forms the main enemy of socialist transformation because its power rests directly on private monopoly control over social production.',
  },
  'national-cap': {
    id: 'national-cap',
    classId: 'bourgeoisie',
    className: 'Bourgeoisie',
    name: 'National Bourgeoisie',
    summary:
      'Domestic capitalists who employ wage-labor in local industry or commerce while being squeezed by foreign monopolies and imperialist finance.',
    relationToProduction:
      'Exploits domestic workers for surplus value, yet has a real economic contradiction with foreign imperialists dominating the home market.',
    classInterests:
      'Protecting domestic markets, securing state credit, and limiting foreign domination, while still opposing worker control over factories and wages.',
    historicalRole:
      'In anti-colonial struggles, this stratum vacillates: it may join anti-imperialist fronts temporarily, yet fears working-class militancy.',
  },
  'comprador-cap': {
    id: 'comprador-cap',
    classId: 'bourgeoisie',
    className: 'Bourgeoisie',
    name: 'Comprador Bourgeoisie',
    summary:
      'Local capitalist intermediaries whose wealth depends on serving foreign multinationals, import monopolies, and imperial supply chains.',
    relationToProduction:
      'Accumulates capital by facilitating foreign extraction of local resources and cheap labor rather than building independent domestic industry.',
    classInterests:
      'Maintaining free-trade subordination, foreign investment privileges, low domestic wages, and political alignment with imperial powers.',
    historicalRole:
      'Acts as the primary domestic pillar of neo-colonialism and routinely allies with foreign intervention against popular movements.',
  },
  'poor-bourgeoisie': {
    id: 'poor-bourgeoisie',
    classId: 'bourgeoisie',
    className: 'Bourgeoisie',
    name: 'Struggling or Indebted Bourgeoisie',
    summary:
      'A business owner or landlord who employs wage-labor and extracts surplus value, even though debt or fierce competition leaves them with low personal income.',
    relationToProduction:
      'Crucially, class is determined by relation to production rather than bank balance: employing workers for profit places an owner on the capitalist side of the wage relation.',
    classInterests:
      'Lowering labor costs, resisting minimum-wage laws and unionization, and seeking tax or credit relief from the state to survive competition against monopolies.',
    historicalRole:
      'Often blames workers or taxes for pressures actually caused by monopoly competition, making them politically volatile during crises.',
  },
  'small-boss': {
    id: 'small-boss',
    classId: 'petty-bourgeoisie',
    className: 'Petty Bourgeoisie',
    name: 'Small Employer (Upper Petty Bourgeoisie)',
    summary:
      'Owns a small shop, restaurant, or contracting firm and employs a few workers while still working alongside them.',
    relationToProduction:
      'Straddles capital and labor: performs personal work like a producer, yet appropriates surplus labor from a small staff.',
    classInterests:
      'Wants protection from monopoly chains and predatory landlords above, while resisting higher wages and labor regulations from below.',
    historicalRole:
      'Swings between supporting anti-monopoly reforms and backing reactionary anti-labor politics when squeezed by economic downturns.',
  },
  'solo-artisan': {
    id: 'solo-artisan',
    classId: 'petty-bourgeoisie',
    className: 'Petty Bourgeoisie',
    name: 'Traditional Small Proprietor',
    summary:
      'Independent artisan, solo shopkeeper, small farmer, or self-employed tradesperson working with personally owned tools without hiring employees.',
    relationToProduction:
      'Owns small-scale means of production and lives by personal labor rather than exploiting others, though constantly threatened with ruin by big capital.',
    classInterests:
      'Affordable credit, fair prices, protection from corporate monopolies, and debt relief, though often attached to small private property.',
    historicalRole:
      'A natural ally of the working class when offered cooperative credit and security against monopoly ruin, as shown in worker-peasant alliances.',
  },
  'managerial-supervisory': {
    id: 'managerial-supervisory',
    classId: 'petty-bourgeoisie',
    className: 'Petty Bourgeoisie',
    name: 'Salaried Managerial and Supervisory Stratum',
    summary:
      'Managers, executives, and high-level supervisors who do not own major capital yet wield employer authority over workers.',
    relationToProduction:
      'Technically salaried, but performs the disciplinary and supervisory functions of capital, often compensated out of surplus value via bonuses or equity.',
    classInterests:
      'Preserving corporate hierarchy, managerial authority, stock valuations, and meritocratic status.',
    historicalRole:
      'Generally aligns with capital during workplace struggles, though lower-level supervisors pushed into precarity can sometimes break toward labor.',
  },
  'productive-worker': {
    id: 'productive-worker',
    classId: 'proletariat',
    className: 'Proletariat',
    name: 'Industrial and Productive Proletariat',
    summary:
      'Factory, transport, logistics, construction, energy, and agricultural wage workers directly producing and moving social wealth.',
    relationToProduction:
      'Owns no productive capital and survives solely by selling labor-power, while directly generating surplus value for employers.',
    classInterests:
      'Higher wages, shorter hours, workplace safety, collective bargaining, and ultimately social ownership of the means of production.',
    historicalRole:
      'Occupies the strategic chokepoints of modern production and distribution, giving it unmatched collective power to lead social transformation.',
  },
  'service-clerical': {
    id: 'service-clerical',
    classId: 'proletariat',
    className: 'Proletariat',
    name: 'Service and Precarious Proletariat',
    summary:
      'Retail, hospitality, healthcare, clerical, and gig workers selling labor-power under tight surveillance and unstable schedules.',
    relationToProduction:
      'Owns no productive property and depends entirely on wages, experiencing intense speedup, algorithmic control, and low job security.',
    classInterests:
      'Guaranteed living wages, stable hours, universal healthcare, union recognition, and ending gig-economy misclassification.',
    historicalRole:
      'Forms a massive, growing share of the modern working class with urgent material stakes in collective organization.',
  },
  'labor-aristocracy': {
    id: 'labor-aristocracy',
    classId: 'proletariat',
    className: 'Proletariat',
    name: 'High-Wage Proletariat (Labor Aristocracy)',
    summary:
      'Well-paid technical, engineering, medical, or specialist wage workers with substantial savings who still depend on selling their labor-power.',
    relationToProduction:
      'High personal wealth does not convert a wage worker into a capitalist: as long as most income comes from selling labor rather than owning capital, the relation remains proletarian.',
    classInterests:
      'Defending wages, pensions, and public services against employer cuts, though high pay and retirement portfolios can pull sections toward bourgeois reformism.',
    historicalRole:
      'Can either lend vital technical expertise to working-class movements or act as a conservative buffer if bribed by imperial super-profits.',
  },
  'unemployed-proletariat': {
    id: 'unemployed-proletariat',
    classId: 'proletariat',
    className: 'Proletariat',
    name: 'Unemployed Proletariat (Reserve Army of Labor)',
    summary:
      'Workers temporarily between jobs, laid off, or searching for wage work. Under capitalism, unemployment is a built-in feature rather than a personal failure.',
    relationToProduction:
      'Still belongs squarely to the working class: you own no productive property and must sell your labor-power to survive, even when employers temporarily shut you out of work.',
    classInterests:
      'Strong unemployment insurance, job guarantees, shorter workweeks so work is shared fairly, and collective solidarity with employed workers so bosses cannot pit unemployed workers against them.',
    historicalRole:
      'Marx showed in Capital that capitalists intentionally maintain a reserve army of unemployed workers to keep wages down and scare employed workers out of striking. Organizing unemployed and employed workers together breaks that leverage.',
  },
  'displaced-unemployed': {
    id: 'displaced-unemployed',
    classId: 'lumpenproletariat',
    className: 'Lumpenproletariat',
    name: 'Structurally Displaced Reserve Stratum',
    summary:
      'Long-term unemployed, unhoused, or disabled people pushed outside regular wage employment by capitalist crises and automation.',
    relationToProduction:
      'Separated from both productive property and steady wage-labor, forced to rely on meager relief, charity, or precarious survival.',
    classInterests:
      'Guaranteed housing, food, healthcare, and reintegration into dignified, socially useful work.',
    historicalRole:
      'Without organized solidarity from the working class, desperate conditions leave this stratum vulnerable to political manipulation.',
  },
  'informal-illicit': {
    id: 'informal-illicit',
    classId: 'lumpenproletariat',
    className: 'Lumpenproletariat',
    name: 'Informal and Illicit Survival Stratum',
    summary:
      'Individuals surviving outside formal wage contracts through underground hustling, grey markets, or criminalized trades.',
    relationToProduction:
      'Detached from collective workplace discipline and organized production, relying on individualized or predatory survival strategies.',
    classInterests:
      'Immediate survival and freedom from policing, yet lacks a unified collective economic position without political organization.',
    historicalRole:
      'Marx warned in The Eighteenth Brumaire that unorganized lumpenproletarian elements can be hired as strike-breakers or shock troops by reaction unless won over and transformed.',
  },
};

export function resolveClassSubversion(
  relation: RelationOptionId,
  role: RoleOptionId,
  wealth: WealthOptionId
): ClassSubversion {
  if (relation === 'owns-employs') {
    if (role === 'monopoly-finance') return CLASS_SUBVERSIONS['monopoly-finance'];
    if (role === 'comprador-cap') return CLASS_SUBVERSIONS['comprador-cap'];
    if (role === 'national-cap') {
      return wealth === 'wealth-low'
        ? CLASS_SUBVERSIONS['poor-bourgeoisie']
        : CLASS_SUBVERSIONS['national-cap'];
    }
    if (role === 'small-boss') {
      return wealth === 'wealth-low'
        ? CLASS_SUBVERSIONS['poor-bourgeoisie']
        : CLASS_SUBVERSIONS['small-boss'];
    }
  }

  if (relation === 'owns-solo') {
    return CLASS_SUBVERSIONS['solo-artisan'];
  }

  if (relation === 'sells-labor') {
    if (role === 'managerial-supervisory') {
      return CLASS_SUBVERSIONS['managerial-supervisory'];
    }
    if (role === 'specialist-tech' || wealth === 'wealth-high') {
      return CLASS_SUBVERSIONS['labor-aristocracy'];
    }
    if (role === 'service-clerical') {
      return CLASS_SUBVERSIONS['service-clerical'];
    }
    return CLASS_SUBVERSIONS['productive-worker'];
  }

  if (relation === 'outside-wage') {
    if (role === 'between-jobs') {
      return CLASS_SUBVERSIONS['unemployed-proletariat'];
    }
    if (role === 'informal-illicit') {
      return CLASS_SUBVERSIONS['informal-illicit'];
    }
    return CLASS_SUBVERSIONS['displaced-unemployed'];
  }

  return CLASS_SUBVERSIONS['displaced-unemployed'];
}

export function getWealthMismatchNote(
  relation: RelationOptionId,
  role: RoleOptionId,
  wealth: WealthOptionId
): string {
  if (relation === 'sells-labor' && wealth === 'wealth-high') {
    return 'Why high wealth does not make you bourgeois: Even with a high salary or substantial savings, earning your living by selling your labor-power means you do not own social means of production or live off others\' unpaid labor. Marxists call this high-paid layer the labor aristocracy when privilege softens class conflict, yet its objective relation to production remains wage-labor.';
  }
  if (relation === 'owns-employs' && wealth === 'wealth-low') {
    return 'Why low personal wealth does not make an employer proletarian: A struggling business owner or indebted landlord may earn less take-home pay than a skilled union worker, yet still stands on the capital side of the wage relation by owning productive property and hiring labor for profit. Their hardship comes from competition with larger capital, not from selling labor-power.';
  }
  if (relation === 'owns-solo' && wealth === 'wealth-high') {
    return 'Why high earnings as a solo proprietor remain petty-bourgeois: Even a prosperous independent contractor or shopkeeper who does not hire employees still relies on personal labor and small private property, without commanding large-scale social capital.';
  }
  if (relation === 'owns-solo' && wealth === 'wealth-low') {
    return 'Why a struggling solo owner is petty-bourgeois: Small proprietors pushed into debt by chain stores and banks feel intense economic pain, yet because they own their own tools or shop, they often waver between defending small property and allying with the working class.';
  }
  if (relation === 'outside-wage' && role === 'between-jobs') {
    return 'Being laid off or between jobs does not drop you out of the working class: whether you have a little savings to bridge the gap or are living paycheck to paycheck, you still have to sell your labor-power to survive and share the exact same interests as employed workers.';
  }
  if (relation === 'sells-labor' && role === 'managerial-supervisory') {
    return 'Why salaried managers occupy a contradictory petty-bourgeois role: Although paid a salary rather than owning the company, managers enforce capitalist discipline over other workers and often receive bonuses tied to profit extraction.';
  }
  return 'In Marxist analysis, class is defined by your objective relation to the means of production (whether you own productive capital, work your own small property, sell your labor-power, or are excluded from production) rather than income bracket or lifestyle.';
}

export const CLASS_ORDER: Array<{
  id: ClassCategoryId;
  title: string;
  tagline: string;
}> = [
  {
    id: 'bourgeoisie',
    title: 'Bourgeoisie',
    tagline: 'Owns productive capital and appropriates surplus value from hired labor.',
  },
  {
    id: 'petty-bourgeoisie',
    title: 'Petty Bourgeoisie',
    tagline: 'Owns small property or exercises supervisory authority between capital and labor.',
  },
  {
    id: 'proletariat',
    title: 'Proletariat',
    tagline: 'Owns no productive capital and lives by selling labor-power for a wage.',
  },
  {
    id: 'lumpenproletariat',
    title: 'Lumpenproletariat',
    tagline: 'Disconnected from regular productive work and organized wage-labor.',
  },
];
