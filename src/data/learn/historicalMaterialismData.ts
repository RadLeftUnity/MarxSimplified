export interface HistoricalEra {
  id: string;
  label: string;
  period: string;
  summary: string;
  forces: {
    title: string;
    detail: string;
  };
  relations: {
    title: string;
    detail: string;
  };
  superstructure: {
    title: string;
    detail: string;
  };
  baseShapes: string;
  superstructureProtects: string;
  driver: string;
}

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'primitive-communism',
    label: 'Primitive Communism',
    period: 'Early Societies',
    summary: 'Before private property, communities shared tools, land, and food to survive together.',
    forces: {
      title: 'Hand Tools and Foraging',
      detail: 'Spears, nets, fire, and early farming tools used collectively by the whole band.',
    },
    relations: {
      title: 'Shared Ownership',
      detail: 'No private land, no bosses, and no classes; food and shelter were shared.',
    },
    superstructure: {
      title: 'Egalitarian Customs',
      detail: 'Group consensus, shared traditions, and equal standing without a standing state or police.',
    },
    baseShapes: 'Sharing tools and food to survive meant no one could rule over others or build a state.',
    superstructureProtects: 'Customs of mutual aid and group consensus kept resources shared and prevented hoarding.',
    driver: 'Farming surpluses later allowed some groups to hoard wealth, sparking class society.',
  },
  {
    id: 'slave-society',
    label: 'Slave Society',
    period: 'Ancient Empires',
    summary: 'Food surpluses enabled empires where masters owned both the land and the people working it.',
    forces: {
      title: 'Iron Tools and Irrigation',
      detail: 'Plows, canals, mines, and large-scale agriculture capable of producing steady surpluses.',
    },
    relations: {
      title: 'Masters and Enslaved Workers',
      detail: 'A ruling class owned the land and enslaved laborers who received no wages.',
    },
    superstructure: {
      title: 'Imperial Law and Hierarchy',
      detail: 'Armies, courts, and philosophies that treated slavery as natural and permanent.',
    },
    baseShapes: 'Dependence on enslaved labor required conquered territories, rigid classes, and imperial courts.',
    superstructureProtects: 'Roman and ancient laws defined enslaved people as property and used armies to crush revolts.',
    driver: 'Slave revolts, high costs of conquest, and collapsing empires gave way to feudalism.',
  },
  {
    id: 'feudalism',
    label: 'Feudalism',
    period: 'Medieval Era',
    summary: 'Wealth came from farmland controlled by nobles and worked by bound peasants.',
    forces: {
      title: 'Mills, Plows, and Workshops',
      detail: 'Watermills, animal plows, and craft guilds centered around rural estates and towns.',
    },
    relations: {
      title: 'Lords and Serfs',
      detail: 'Landlords owned the estates; serfs were tied to the land and owed crops or labor.',
    },
    superstructure: {
      title: 'Monarchy and Divine Right',
      detail: 'Kings, noble titles, and religious authority taught that birth determined social rank.',
    },
    baseShapes: 'Scattered farm estates and inherited land created local lords, kings, and fixed birth ranks.',
    superstructureProtects: 'Royal decrees, church teachings, and knightly armies kept serfs bound to the land.',
    driver: 'Growing trade and town factories outgrew feudal tolls and serfdom.',
  },
  {
    id: 'capitalism',
    label: 'Capitalism',
    period: 'Modern Era',
    summary: 'Factories and tech are owned privately while most people sell their time for wages.',
    forces: {
      title: 'Industrial Tech and AI',
      detail: 'Automated factories, global supply chains, and digital networks run by millions of workers.',
    },
    relations: {
      title: 'Owners and Wage Workers',
      detail: 'Capitalists own workplaces and keep profits; workers own only their ability to work.',
    },
    superstructure: {
      title: 'Market Laws and Media',
      detail: 'Property courts, corporate media, and politics shaped heavily by billionaire wealth.',
    },
    baseShapes: 'Private ownership and profit competition limit laws and politics to what markets allow.',
    superstructureProtects: 'Property courts, police, and corporate media defend billionaire wealth as fair and natural.',
    driver: 'Collective production clashes with private profit, pushing workers toward socialism.',
  },
  {
    id: 'socialism',
    label: 'Socialism',
    period: 'Workers Power',
    summary: 'Society owns major industries democratically and plans production for human needs.',
    forces: {
      title: 'Public Industry and Science',
      detail: 'Modern factories, clean energy, and automation directed toward public well-being.',
    },
    relations: {
      title: 'Collective Ownership',
      detail: 'Workers and communities own key resources instead of private shareholders.',
    },
    superstructure: {
      title: 'Worker Democracy',
      detail: 'Universal healthcare, free education, and councils accountable to working people.',
    },
    baseShapes: 'Public ownership and planned production free politics from billionaire donors and profit motives.',
    superstructureProtects: 'Worker councils, labor laws, and public education defend collective ownership from privatization.',
    driver: 'As scarcity fades and classes disappear, society moves toward communism.',
  },
];
