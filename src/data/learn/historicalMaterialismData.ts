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
  baseTension: string;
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
      detail: 'No private land, no landlords, and no bosses; food and shelter were shared.',
    },
    baseTension: 'Low productivity left no surplus to hoard, so shared labor and shared ownership matched naturally.',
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
    summary: 'Food surpluses enabled empires where slaveholders and landlords owned land and enslaved labor.',
    forces: {
      title: 'Iron Tools and Irrigation',
      detail: 'Plows, canals, mines, and large-scale agriculture capable of producing steady surpluses.',
    },
    relations: {
      title: 'Slaveholders, Landlords, and Enslaved',
      detail: 'A ruling class of slaveholders and great landlords owned the estates and the enslaved workers.',
    },
    baseTension: 'Enslaved workers had zero stake in improving tools, stalling productivity while conquest costs soared.',
    superstructure: {
      title: 'Imperial Law and Hierarchy',
      detail: 'Armies, courts, and philosophies that treated slavery as natural and permanent.',
    },
    baseShapes: 'Dependence on enslaved labor required conquered territories, rigid classes, and imperial courts.',
    superstructureProtects: 'Ancient laws defined enslaved people as property and used armies to crush revolts.',
    driver: 'Slave revolts, high costs of conquest, and collapsing empires gave way to feudalism.',
  },
  {
    id: 'feudalism',
    label: 'Feudalism',
    period: 'Medieval Era',
    summary: 'Wealth came from farmland controlled by feudal landlords and worked by bound peasants.',
    forces: {
      title: 'Mills, Plows, and Workshops',
      detail: 'Watermills, animal plows, and craft guilds centered around rural estates and towns.',
    },
    relations: {
      title: 'Feudal Landlords and Serfs',
      detail: 'Landlords owned the estates; serfs were tied to the land and owed rent in crops or unpaid labor.',
    },
    baseTension: 'Growing town workshops and trade needed free wage workers and open markets, clashing with landlord monopolies.',
    superstructure: {
      title: 'Monarchy and Divine Right',
      detail: 'Kings, noble titles, and religious authority taught that birth determined social rank.',
    },
    baseShapes: 'Scattered farm estates and inherited land created local landlords, kings, and fixed birth ranks.',
    superstructureProtects: 'Royal decrees, church teachings, and knightly armies kept serfs bound to landlord estates.',
    driver: 'Growing trade and town factories outgrew feudal tolls, landlords, and serfdom.',
  },
  {
    id: 'capitalism',
    label: 'Capitalism',
    period: 'Modern Era',
    summary: 'Workplaces and land are owned privately while most people sell their time for wages.',
    forces: {
      title: 'Industrial Machinery and Tech',
      detail: 'Automated factories, global supply chains, and digital networks operated collectively by millions of workers.',
    },
    relations: {
      title: 'Capitalists, Landlords, and Workers',
      detail: 'Capitalists own workplaces and keep profits, landlords extract rent on housing and land, and workers sell their labor.',
    },
    baseTension: 'Production is socialized across millions of workers, yet private owners and landlords capture the wealth as profit and rent.',
    superstructure: {
      title: 'Market Laws and Media',
      detail: 'Property courts, corporate media, and politics shaped heavily by billionaire and landlord wealth.',
    },
    baseShapes: 'Private ownership and profit competition limit laws and politics to what markets allow.',
    superstructureProtects: 'Property courts, police, and corporate media defend billionaire profits and landlord rent as fair.',
    driver: 'Collective production clashes with private profit and rent, pushing workers toward socialism.',
  },
  {
    id: 'socialism',
    label: 'Socialism',
    period: 'Lower Phase',
    summary: 'The lower phase of communism: society owns major industries and land democratically, distributing goods according to work.',
    forces: {
      title: 'Public Industry and Science',
      detail: 'Modern factories, clean energy, and automation directed toward public well-being.',
    },
    relations: {
      title: 'Collective Ownership',
      detail: 'Workers and communities own key industries and land instead of private shareholders or landlords ("to each according to work").',
    },
    baseTension: 'Stamped with capitalist birthmarks: unequal pay, mental vs. manual labor gaps, and scarcity persist while productivity matures.',
    superstructure: {
      title: 'Workers State and Democracy',
      detail: 'Universal healthcare, free education, and workers councils defending public ownership.',
    },
    baseShapes: 'Public ownership and planned production free politics from billionaire donors and landlord lobbies.',
    superstructureProtects: 'Workers councils, labor laws, and public education defend collective ownership from privatization.',
    driver: 'As scarcity fades and class divisions disappear, the workers state withers into the higher phase: communism.',
  },
  {
    id: 'communism',
    label: 'Communism',
    period: 'Higher Phase',
    summary: 'The higher phase: a classless, stateless society of abundance where goods are shared according to need.',
    forces: {
      title: 'Automated Abundance',
      detail: 'Highly developed science and automation drastically shrink necessary labor time for everyone.',
    },
    relations: {
      title: 'Free Association of Producers',
      detail: 'No classes, no landlords, no bosses, and no wage system ("from each according to ability, to each according to need").',
    },
    baseTension: 'Class antagonism is gone; remaining challenges are technical, ecological, and creative planning.',
    superstructure: {
      title: 'Stateless Self-Governance',
      detail: 'Administration of things replaces rule over people; no standing police or class state is needed.',
    },
    baseShapes: 'Abundance and classless cooperation remove any material basis for coercive state power.',
    superstructureProtects: 'Democratic community planning and scientific education sustain shared stewardship.',
    driver: 'Humanity moves from basic survival to free creative development for every person.',
  },
];
