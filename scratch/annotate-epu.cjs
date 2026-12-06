const fs = require('fs');
const path = require('path');

const bookDir = path.join('public', 'data', 'books', 'economic-problems-ussr');

function readCh(n) {
  return fs.readFileSync(path.join(bookDir, `chapter${n}`, `chapter${n}.txt`), 'utf8');
}

function extractPara(text, startPhrase) {
  const s = text.indexOf(startPhrase);
  if (s === -1) throw new Error(`Start phrase not found: ${startPhrase}`);
  const nl = text.indexOf('\n\n', s);
  const rnl = text.indexOf('\r\n\r\n', s);
  let end = text.length;
  if (nl !== -1) end = Math.min(end, nl);
  if (rnl !== -1) end = Math.min(end, rnl);
  return text.slice(s, end).trim();
}

function writeCh(n, annotations, summary) {
  const chDir = path.join(bookDir, `chapter${n}`);
  fs.writeFileSync(
    path.join(chDir, `chapter${n}-annotations.json`),
    JSON.stringify(annotations, null, 2) + '\n',
    'utf8'
  );
  if (summary !== null) {
    fs.writeFileSync(
      path.join(chDir, `chapter${n}-summary.txt`),
      summary.trim() + '\n',
      'utf8'
    );
  }
}

// Chapter 1: keep epu-1-1 (short preface)
// Already has epu-1-1 and a good summary.

// Chapter 2
const ch2 = readCh(2);
writeCh(
  2,
  [
    {
      id: 'epu-2-1',
      targetText: extractPara(ch2, 'Some comrades deny the objective character of laws of science'),
      summary: 'Stalin refutes subjectivist views claiming the Soviet state can arbitrarily invent or abolish economic laws, insisting that laws of political economy operate objectively under socialism just as in nature.',
      context: 'This critique targets voluntarist deviations in Soviet economic thought that confused state planning with omnipotent command over material reality.',
      topics: ['Historical Materialism', 'Political Economy', 'Planned Economy']
    },
    {
      id: 'epu-2-2',
      targetText: extractPara(ch2, 'It is said that economic laws are elemental in character'),
      summary: 'Rejecting both voluntarism and fatalism, Stalin argues that society is not a helpless slave to economic laws: once understood, objective laws can be harnessed and directed in the interests of society.',
      context: 'This applies Engels\'s dialectical definition of freedom as the recognition of necessity to socialist economic construction.',
      topics: ['Dialectics and Philosophy', 'Planned Economy', 'Socialist Construction']
    },
    {
      id: 'epu-2-3',
      targetText: extractPara(ch2, 'It is said that the necessity for balanced (proportionate) development'),
      summary: 'Stalin distinguishes between five-year economic plans and the objective law of balanced, proportionate development: plans succeed only insofar as they accurately reflect that objective law.',
      context: 'Confusing state policy documents with underlying economic laws leads to disproportions, shortages, and planning failures.',
      topics: ['Planned Economy', 'Political Economy', 'Socialist Construction']
    }
  ],
  'Stalin establishes that economic laws remain objective under socialism: the Soviet state cannot abolish or invent them at will, but must study and harness them for planned development.'
);

// Chapter 3
const ch3 = readCh(3);
writeCh(
  3,
  [
    {
      id: 'epu-3-1',
      targetText: extractPara(ch3, 'Certain comrades affirm that the Party acted wrongly in preserving commodity production'),
      summary: 'Stalin addresses ultraleftist critics who demanded the immediate abolition of commodity production and money after the October Revolution, misquoting Engels out of historical context.',
      context: 'Engels had assumed a country where capitalism had already concentrated all means of production, including agriculture, into social property.',
      topics: ['Political Economy', 'Socialist Construction', 'Planned Economy']
    },
    {
      id: 'epu-3-2',
      targetText: extractPara(ch3, 'd) Industry should be developed to the utmost and the collective farms'),
      summary: 'Instead of expropriating the peasantry, Leninist policy builds heavy industry to supply collective farms with modern machinery, gradually elevating cooperative property toward public ownership.',
      context: 'Preserving the worker-peasant alliance requires economic exchange through commodities rather than coercive confiscation.',
      topics: ['Socialist Construction', 'Political Economy', 'Class Struggle']
    },
    {
      id: 'epu-3-3',
      targetText: extractPara(ch3, 'Today there are two basic forms of socialist production in our country'),
      summary: 'Commodity production persists in the USSR because two distinct forms of socialist property coexist: state (public) ownership in industry and collective-farm (group) ownership in agriculture.',
      context: 'Because collective farms own their produce, exchange with state industry and urban consumers must take the form of commodity circulation rather than direct distribution.',
      topics: ['Political Economy', 'Socialist Construction', 'Planned Economy']
    }
  ],
  'Stalin explains why commodity production remains necessary under socialism due to the coexistence of state industry and collective-farm agriculture, refuting calls to abolish commodity exchange prematurely.'
);

// Chapter 4
const ch4 = readCh(4);
writeCh(
  4,
  [
    {
      id: 'epu-4-1',
      targetText: extractPara(ch4, 'It is sometimes asked whether the law of value exists and operates in our country'),
      summary: 'Stalin affirms that the law of value continues to operate wherever commodities and commodity production exist, including within the socialist economy of the USSR.',
      context: 'However, unlike under capitalism, the law of value is strictly bounded by public ownership and state planning.',
      topics: ['Political Economy', 'Planned Economy', 'Socialist Construction']
    },
    {
      id: 'epu-4-2',
      targetText: extractPara(ch4, 'The trouble is that our business executives and planners'),
      summary: 'Ignoring the law of value in cost accounting, pricing, and enterprise profitability leads to waste and arbitrary pricing rather than disciplined socialist management.',
      context: 'Stalin insists that planners must master economic accounting (khozraschet) rather than treating the law of value as nonexistent.',
      topics: ['Planned Economy', 'Political Economy', 'Socialist Construction']
    },
    {
      id: 'epu-4-3',
      targetText: extractPara(ch4, 'If this were true, it would be incomprehensible why our light industries'),
      summary: 'Because the law of value does not regulate socialist production, the Soviet state prioritizes heavy industry over more immediately profitable light industry to secure long-term industrialization and defense.',
      context: 'This demonstrates the fundamental superiority of socialist planning over capitalist profit-driven investment.',
      topics: ['Planned Economy', 'Socialist Construction', 'Political Economy']
    }
  ],
  'Stalin clarifies the bounded role of the law of value under socialism: it shapes consumer goods circulation and cost accounting, but does not regulate investment or displace socialist planning.'
);

// Chapter 5
const ch5 = readCh(5);
writeCh(
  5,
  [
    {
      id: 'epu-5-1',
      targetText: extractPara(ch5, 'All this means that the ground for the antithesis between town and country'),
      summary: 'By eliminating landlords and capitalists and establishing collective agriculture and socialist industry, the USSR abolished the antagonistic exploitation of countryside by city.',
      context: 'Under capitalism, the division between town and country rests on class exploitation and uneven development.',
      topics: ['Socialist Construction', 'Historical Materialism', 'Class Struggle']
    },
    {
      id: 'epu-5-2',
      targetText: extractPara(ch5, 'Take, for instance, the distinction between agriculture and industry.'),
      summary: 'While the antagonistic antithesis is gone, an essential distinction remains between state-owned industry and group-owned collective farms, which will only disappear in the transition to communism.',
      context: 'Stalin distinguishes between essential socio-economic distinctions (rooted in property forms) and non-essential technical differences in working conditions.',
      topics: ['Socialist Construction', 'Political Economy', 'Historical Materialism']
    },
    {
      id: 'epu-5-3',
      targetText: extractPara(ch5, 'The comrades who assert the contrary do so presumably on the basis'),
      summary: 'Stalin corrects mechanical misreadings of his earlier speeches, explaining that communism eliminates essential class and property distinctions without erasing all technical differences between occupations.',
      context: 'Precision in Marxist categories prevents utopian illusions about the nature of communist labor.',
      topics: ['Socialist Construction', 'Theory and Philosophy', 'Political Economy']
    }
  ],
  'Stalin distinguishes between the already abolished antagonistic antithesis between town and country (and mental and physical labor) and the remaining essential distinctions that must be overcome on the road to communism.'
);

// Chapter 6
const ch6 = readCh(6);
writeCh(
  6,
  [
    {
      id: 'epu-6-1',
      targetText: extractPara(ch6, 'It should be observed that the USA, and Great Britain and France, themselves contributed'),
      summary: 'Western imperialist blockades against the USSR, China, and Eastern European people\'s democracies backfired by accelerating the formation of a unified, parallel socialist world market.',
      context: 'Written in 1952, this analyzes the post-WWII split of the global economy into two competing world systems.',
      topics: ['Imperialism and Colonialism', 'Political Economy', 'Socialist Construction']
    },
    {
      id: 'epu-6-2',
      targetText: extractPara(ch6, 'This state of affairs has confronted the economists with two questions:'),
      summary: 'The shrinking sphere of capitalist exploitation after WWII intensifies the general crisis of capitalism and invalidates outdated assumptions about uninterrupted capitalist market expansion.',
      context: 'Stalin challenges Soviet economists to update their analysis of postwar imperialism.',
      topics: ['Imperialism and Colonialism', 'Political Economy']
    }
  ],
  'Stalin analyzes how the post-World War II emergence of the socialist camp broke the single capitalist world market into two parallel markets, deepening the general crisis of world capitalism.'
);

// Chapter 7
const ch7 = readCh(7);
writeCh(
  7,
  [
    {
      id: 'epu-7-1',
      targetText: extractPara(ch7, 'Some comrades hold that, owing to the development of new international conditions'),
      summary: 'Stalin rejects the illusion that US hegemony eliminated inter-imperialist rivalries, warning that contradictions among capitalist powers remain acute beneath formal Western alliances.',
      context: 'This directly addresses post-1945 theories that American dominance had permanently pacified interimperialist competition.',
      topics: ['Imperialism and Colonialism', 'Class Struggle', 'Political Economy']
    },
    {
      id: 'epu-7-2',
      targetText: extractPara(ch7, 'It is said that the contradictions between capitalism and socialism are stronger'),
      summary: 'Even though the contradiction between capitalism and socialism is theoretically primary, historical experience (such as WWII) shows imperialist powers still clash violently with one another over markets and hegemony.',
      context: 'Before WWII, Britain and France initially tried to steer Nazi Germany against the USSR, yet war broke out among the imperialist powers first.',
      topics: ['Imperialism and Colonialism', 'Historical Materialism']
    },
    {
      id: 'epu-7-3',
      targetText: extractPara(ch7, 'It is said that Lenin\'s thesis that imperialism inevitably generates war'),
      summary: 'Stalin upholds Lenin\'s theory of imperialism: while popular peace movements can postpone specific wars, only the overthrow of imperialism itself can abolish the inevitability of war.',
      context: 'Peace struggles are vital, but they cannot permanently alter the aggressive laws of motion of monopoly capitalism.',
      topics: ['Imperialism and Colonialism', 'Revolution', 'Revolutionary Strategy and Party']
    }
  ],
  'Stalin defends Lenin\'s thesis on imperialist war, arguing that inter-imperialist contradictions persist beneath US postwar dominance and can only be permanently ended by overthrowing imperialism.'
);

// Chapter 8
const ch8 = readCh(8);
writeCh(
  8,
  [
    {
      id: 'epu-8-1',
      targetText: extractPara(ch8, 'For the same reasons, the law of competition and anarchy of production'),
      summary: 'Stalin argues that neither competition nor uneven development alone captures the core driving force of modern monopoly capitalism; a basic economic law must explain its fundamental aim and means.',
      context: 'This sets up his famous formulation contrasting the basic economic laws of capitalism and socialism.',
      topics: ['Political Economy', 'Imperialism and Colonialism']
    },
    {
      id: 'epu-8-2',
      targetText: extractPara(ch8, 'It is said that the average profit might nevertheless be regarded'),
      summary: 'Monopoly capitalism does not settle for average profit; it relentlessly pursues maximum profit through intensified domestic exploitation, colonial plunder, militarization, and war.',
      context: 'Stalin links the drive for maximum profit directly to imperialist aggression and the impoverishment of working people.',
      topics: ['Political Economy', 'Imperialism and Colonialism', 'Class Struggle']
    },
    {
      id: 'epu-8-3',
      targetText: extractPara(ch8, 'As to economic planning, it can achieve positive results only if two conditions are observed'),
      summary: 'By contrast, the basic economic law of socialism is the maximum satisfaction of society\'s material and cultural needs through continuous expansion of production on the basis of advanced technology.',
      context: 'Effective socialist planning requires aligning both proportionate balance and this human-centered social objective.',
      topics: ['Planned Economy', 'Socialist Construction', 'Political Economy']
    }
  ],
  'Stalin contrasts the basic economic law of modern capitalism (securing maximum profit through exploitation, colonization, and militarization) with that of socialism (maximizing society\'s material and cultural well-being).'
);

// Chapter 9
const ch9 = readCh(9);
writeCh(
  9,
  [
    {
      id: 'epu-9-1',
      targetText: extractPara(ch9, 'Of course, extra-economic coercion did play a part in strengthening the economic power'),
      summary: 'Stalin clarifies a core principle of historical materialism: feudalism rested fundamentally on feudal land ownership, with extra-economic coercion serving to reinforce that property base rather than creating it.',
      context: 'This echoes Engels\'s critique of Dühring\'s idealist force theory.',
      topics: ['Historical Materialism', 'Political Economy']
    },
    {
      id: 'epu-9-2',
      targetText: extractPara(ch9, 'The draft textbook says that "in the U.S.S.R. machines are used in all cases'),
      summary: 'Unlike capitalism, where machinery is introduced only when it cuts wage costs below the price of the machine, socialism deploys machinery whenever it lightens human labor and economizes social labor.',
      context: 'Stalin highlights how socialist relations of production transform technological deployment.',
      topics: ['Political Economy', 'Socialist Construction', 'Wage Labor']
    },
    {
      id: 'epu-9-3',
      targetText: extractPara(ch9, 'I think it absolutely necessary to add a chapter on national income'),
      summary: 'Stalin insists the textbook include a dedicated chapter on national income to show concretely how socialist distribution eliminates parasitic capitalist consumption.',
      context: 'Tracking national income demonstrates the material gains of socialist construction for workers and peasants.',
      topics: ['Political Economy', 'Socialist Construction', 'Planned Economy']
    }
  ],
  'Stalin reviews specific theoretical formulations in the draft political economy textbook, covering feudal land ownership, collective-farm personal property, socialist mechanization, and national income.'
);

// Chapter 10
const ch10 = readCh(10);
writeCh(
  10,
  [
    {
      id: 'epu-10-1',
      targetText: extractPara(ch10, 'I think that the comrades do not appreciate the importance of a Marxist textbook'),
      summary: 'A rigorous Marxist textbook on political economy is a vital international weapon, equipping communists and workers worldwide to understand how the Soviet working class overthrew capitalism and built socialism.',
      context: 'Stalin stresses the internationalist duty of Soviet theorists to produce clear, accessible theoretical works.',
      topics: ['Political Economy', 'Revolutionary Strategy and Party', 'Socialist Construction']
    },
    {
      id: 'epu-10-2',
      targetText: extractPara(ch10, 'Incidentally, in view of the inadequate level of Marxist development'),
      summary: 'Stalin notes that strengthening theoretical education is essential not only for youth, but also for older communist cadres abroad facing complex postwar class struggles.',
      context: 'Theoretical clarity is presented as indispensable for revolutionary leadership.',
      topics: ['Revolutionary Strategy and Party', 'Theory and Philosophy']
    }
  ],
  'Stalin emphasizes the international significance of a clear Marxist political economy textbook as an educational and strategic tool for communists and workers worldwide.'
);

// Chapter 11
const ch11 = readCh(11);
writeCh(
  11,
  [
    {
      id: 'epu-11-1',
      targetText: extractPara(ch11, 'During the discussion some comrades "ran down" the draft textbook much too assiduously'),
      summary: 'Stalin defends constructive collective criticism over destructive factional nitpicking, urging economists to refine and strengthen the draft textbook rather than discarding it.',
      context: 'This models a disciplined, practical approach to collective theoretical work.',
      topics: ['Theory and Philosophy', 'Socialist Construction']
    },
    {
      id: 'epu-11-2',
      targetText: extractPara(ch11, 'It would also be well to include in the committee a competent statistician'),
      summary: 'Stalin proposes concrete editorial measures (including statisticians, jurists, and a small final editing committee) to ensure factual rigor, legal precision, and stylistic unity.',
      context: 'Scientific socialism demands empirical accuracy alongside theoretical rigor.',
      topics: ['Planned Economy', 'Theory and Philosophy']
    }
  ],
  'Stalin concludes his initial remarks with practical organizational proposals to finalize the political economy textbook within one year through collective editorial refinement.'
);

console.log('Successfully wrote chapters 2-11 of economic-problems-ussr!');
