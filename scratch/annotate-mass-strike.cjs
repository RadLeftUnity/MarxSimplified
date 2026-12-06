const fs = require('fs');
const path = require('path');

const bookDir = path.join('public', 'data', 'books', 'the-mass-strike');

function readCh(n) {
  return fs.readFileSync(path.join(bookDir, `chapter${n}`, `chapter${n}.txt`), 'utf8');
}

function extractBetween(text, startPhrase, endPhrase) {
  const s = text.indexOf(startPhrase);
  if (s === -1) throw new Error(`Start phrase not found: ${startPhrase}`);
  const e = text.indexOf(endPhrase, s);
  if (e === -1) throw new Error(`End phrase not found: ${endPhrase}`);
  return text.slice(s, e + endPhrase.length);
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

// Chapter 1: keep existing ms-1-1 and add 2 more
const ch1 = readCh(1);
const existingCh1 = JSON.parse(
  fs.readFileSync(path.join(bookDir, 'chapter1', 'chapter1-annotations.json'), 'utf8')
);
const ch1Annotations = [
  ...existingCh1,
  {
    id: 'ms-1-2',
    targetText: extractBetween(
      ch1,
      'But apart from these few "revolutionary" groups, what is the actual role of anarchism in the Russian Revolution?',
      'the sign of the common thief and plunderer; a large proportion of the innumerable thefts and acts of plunder of private persons are carried out under the name of "anarchist-communism" : acts which rise up like a troubled wave against the revolution in every period of depression and in every period of temporary defensive.'
    ),
    summary: 'Luxemburg exposes how Bakuninist anarchism in practice degenerated during the 1905 Russian Revolution into disorganized banditry and demoralization rather than disciplined working-class power.',
    context: 'Marxists distinguish between disciplined proletarian mass action and petty-bourgeois anarchist adventurism, which substitutes individual desperation for organized class struggle.',
    topics: ['Anarchism', 'Class Struggle', 'Revolution']
  },
  {
    id: 'ms-1-3',
    targetText: extractBetween(
      ch1,
      'On the other hand, the mass strike in Russia has been realised not as means of evading the political struggle of the working-class',
      'firstly, of creating for the proletariat the conditions of the daily political struggle and especially of parliamentarism.'
    ),
    summary: 'Far from rejecting political struggle as anarchists demanded, Russian workers used the mass strike to win basic democratic rights and create the terrain for open proletarian politics.',
    context: 'This illustrates the dialectical unity of mass direct action and political organization under conditions of autocracy.',
    topics: ['Class Struggle', 'Revolutionary Strategy and Party', 'Anarchism']
  }
];
writeCh(1, ch1Annotations, null);

// Chapter 2
const ch2 = readCh(2);
const ch2Annotations = [
  {
    id: 'ms-2-1',
    targetText: extractBetween(
      ch2,
      'What the trade-union opponent of the mass strike understands by the "historical basis" and "material conditions"',
      'the imposing Prussian bayonet : these are the facts and figures upon which these trade-union leaders base their practical policy in the given case.'
    ),
    summary: 'Conservative trade-union bureaucrats fetishized existing organizational weakness and state military strength as permanent excuses to avoid revolutionary struggle.',
    context: 'Luxemburg critiques the mechanistic reformism of German trade-union leaders who treated the balance of forces as static rather than dynamic.',
    topics: ['Reform and Revisionism', 'Class Struggle', 'Revolutionary Strategy and Party']
  },
  {
    id: 'ms-2-2',
    targetText: extractBetween(
      ch2,
      'If it depended on the inflammatory "propaganda" of revolutionary romanticists',
      'was the mass strike so little "propagated" or even "discussed" as in Russia.'
    ),
    summary: 'Mass strikes cannot be conjured up by party decrees or voluntarist agitation; they arise objectively from sharpening class contradictions and revolutionary crises.',
    context: 'This refutes both anarchist voluntarism and bureaucratic illusions that revolutionary upsurges can be scheduled or vetoed from a committee room.',
    topics: ['Historical Materialism', 'Revolution', 'Class Struggle']
  },
  {
    id: 'ms-2-3',
    targetText: extractBetween(
      ch2,
      'If anyone were to undertake to make the mass strike generally, as a form of proletarian action, the object of methodological agitation',
      'to seek to make the idea of the revolution or of the fight at the barricades the object of a special agitation.'
    ),
    summary: 'Treating the mass strike as an abstract tactical recipe divorced from concrete historical conditions reduces dialectical materialism to sterile pedantry.',
    context: 'In Marxist strategy, forms of struggle emerge from the living movement of the masses rather than rigid blueprints.',
    topics: ['Dialectics and Philosophy', 'Revolutionary Strategy and Party', 'Revolution']
  }
];
writeCh(
  2,
  ch2Annotations,
  'Luxemburg critiques both German reformist trade-union leaders and voluntarist propagandists, arguing that the mass strike is an objective historical product of revolutionary periods rather than an artificially decreed tactic.'
);

// Chapter 3
const ch3 = readCh(3);
const ch3Annotations = [
  {
    id: 'ms-3-1',
    targetText: extractBetween(
      ch3,
      'The mass strike, as it appears for the most part in the discussion in Germany, is a very clear and simply thought out, sharply sketched isolated phenomenon.',
      'undertaken on the basis of an opportune and mutual understanding on the part of the controlling authorities of the new party and of the trade unions'
    ),
    summary: 'German Social-Democratic debates imagined the mass strike as a single, neat, top-down political demonstration, completely missing its living, turbulent character in actual revolutions.',
    context: 'Luxemburg contrasts schematic parliamentary thinking with the real multi-layered development of the 1905 Russian Revolution.',
    topics: ['Revolution', 'Reform and Revisionism', 'Class Struggle']
  },
  {
    id: 'ms-3-2',
    targetText: extractBetween(
      ch3,
      'This apparently simple and purely mechanical problem may therefore be stated thus: the overthrow of absolutism is a long, continuous social process',
      'the apparent "order" must be changed to a chaos, and the apparently "anarchistic" chaos must be changed into a new order.'
    ),
    summary: 'Overthrowing autocracy is not a single coup but a protracted social transformation that turns the existing bourgeois-feudal order upside down and builds proletarian organization out of struggle.',
    context: 'This dialectical view of revolution anticipates later Bolshevik insights into dual power and the self-organization of the working class.',
    topics: ['Revolution', 'Historical Materialism', 'Class Struggle']
  },
  {
    id: 'ms-3-3',
    targetText: extractBetween(
      ch3,
      'The proletariat, from a strong revolutionary instinct and clear knowledge of the situation, boycotts the whole czarist constitutional farce',
      'liberalism again occupies the centre stage for a few months.'
    ),
    summary: 'When the Tsarist regime offered sham constitutional concessions in the Duma, class-conscious workers saw through the maneuver and refused to legitimize bourgeois-autocratic illusions.',
    context: 'Luxemburg highlights the tactical maturity of the Russian proletariat in distinguishing real power from parliamentary window dressing.',
    topics: ['Democracy and Elections', 'Class Struggle', 'Revolutionary Strategy and Party']
  }
];
writeCh(
  3,
  ch3Annotations,
  'Tracing the 1905 Russian Revolution from the 1903 southern strikes through Bloody Sunday, October 1905, and the 1906 Duma period, Luxemburg shows the mass strike as a continuous, multi-year revolutionary process.'
);

// Chapter 4
const ch4 = readCh(4);
const ch4Annotations = [
  {
    id: 'ms-4-1',
    targetText: extractBetween(
      ch4,
      'In a word: the economic struggle is the transmitter from one political centre to another; the political struggle is the periodic fertilisation of the soil for the economic struggle.',
      'the economic and the political factor in the period of the mass strike, now widely removed, completely separated or even mutually exclusive, as the theoretical plan would have them, merely form the two interlacing sides of the proletarian class struggle in Russia.'
    ),
    summary: 'Luxemburg formulates the dialectical unity of economic and political struggle: neither exists in isolation, and in revolutionary periods each continuously fuels and transforms the other.',
    context: 'This directly refutes both economism (which limits workers to wage demands) and pure parliamentarism (which separates politics from workplace struggle).',
    topics: ['Class Struggle', 'Dialectics and Philosophy', 'Political Economy']
  },
  {
    id: 'ms-4-2',
    targetText: extractBetween(
      ch4,
      'Of course, even during the revolution, mass strikes do not exactly fall from heaven.',
      'the initiative and the wider direction naturally fall to the share of the organised and most enlightened kernel of the proletariat.'
    ),
    summary: 'While mass strikes cannot be commanded into existence, conscious leadership by the organized vanguard remains indispensable to give direction and clarity to spontaneous upsurges.',
    context: 'Luxemburg recognizes the vanguard role of class-conscious workers in shaping the political trajectory of mass struggles.',
    topics: ['Revolutionary Strategy and Party', 'Class Struggle']
  },
  {
    id: 'ms-4-3',
    targetText: extractBetween(
      ch4,
      'To give the cue for, and the direction to, the fight; to so regulate the tactics of the political struggle in its every phase and at its every moment',
      'will find expression in the battle array of the party'
    ),
    summary: 'The task of the revolutionary party is not to issue mechanical technical orders, but to provide political leadership that concentrates the full energy of the aroused working class.',
    context: 'Luxemburg defines political leadership in terms of strategic clarity, initiative, and responsiveness to the living class struggle.',
    topics: ['Revolutionary Strategy and Party', 'Revolution']
  }
];
writeCh(
  4,
  ch4Annotations,
  'Luxemburg demonstrates that economic and political struggles form two inseparable, mutually reinforcing sides of the mass strike, and defines the political leadership role of the social-democratic vanguard.'
);

// Chapter 5
const ch5 = readCh(5);
const ch5Annotations = [
  {
    id: 'ms-5-1',
    targetText: extractBetween(
      ch5,
      'The layer of the workers in large industries in the great towns who had been the most active and zealous in the economic as in the political struggle',
      'and here and there, even higher.'
    ),
    summary: 'Luxemburg refutes the chauvinist myth that Russian workers struck only out of sheer pauperism, showing that the most militant layers were skilled industrial workers in major cities.',
    context: 'This counters German reformist arguments that Western European workers were too well-off or disciplined for revolutionary mass strikes.',
    topics: ['Class Struggle', 'Wage Labor', 'Political Economy']
  },
  {
    id: 'ms-5-2',
    targetText: extractBetween(
      ch5,
      'Now, however, whole great categories of the proletariat have to be taken into account which, in the "normal" course of things in Germany',
      'cannot possibly avail themselves of the right of combination.'
    ),
    summary: 'Even in advanced capitalist Germany, vast sections of the working class (miners, railway workers, agricultural laborers, and state employees) were denied basic union rights and could only advance through mass political action.',
    context: 'Luxemburg exposes the blind spot of trade-union bureaucrats who mistook the conditions of a privileged minority of craft workers for the entire proletariat.',
    topics: ['Class Struggle', 'Wage Labor', 'Reform and Revisionism']
  },
  {
    id: 'ms-5-3',
    targetText: extractBetween(
      ch5,
      'Similarly, the picture of the alleged economic superiority of the German over the Russian proletariat is considerably altered',
      'who are altogether outside the trade-union struggle'
    ),
    summary: 'Focusing solely on unionized craft tables hides the brutal exploitation of unorganized, precarious, and rural proletarians across Germany.',
    context: 'A genuinely Marxist analysis must examine the total working class, not just its formally organized upper stratum.',
    topics: ['Political Economy', 'Class Struggle', 'Wage Labor']
  }
];
writeCh(
  5,
  ch5Annotations,
  'Comparing Russia and Germany, Luxemburg dismantles the reformist claim that German workers are immune to mass strikes, pointing to millions of unorganized and legally restricted German proletarians.'
);

// Chapter 6
const ch6 = readCh(6);
const ch6Annotations = [
  {
    id: 'ms-6-1',
    targetText: extractBetween(
      ch6,
      'On the other hand the trade-unions, like all fighting organisations of the proletariat, cannot permanently maintain themselves in any other way than by struggle',
      'but struggle in the troubled revolutionary periods of the mass strike.'
    ),
    summary: 'Proletarian organizations survive and grow through active class struggle, not by hoarding dues and avoiding confrontation in parliamentary stagnation.',
    context: 'Luxemburg warns that bureaucratic obsession with preserving organizational treasuries turns unions into conservative brakes on the working class.',
    topics: ['Class Struggle', 'Reform and Revisionism', 'Revolutionary Strategy and Party']
  },
  {
    id: 'ms-6-2',
    targetText: extractBetween(
      ch6,
      'Mass strikes and political mass struggles cannot, therefore, possibly be carried through in Germany by the organised workers alone',
      'regular "direction" from the central committee of a party.'
    ),
    summary: 'A revolutionary mass strike necessarily draws in millions of previously unorganized workers whose rapid radicalization outpaces formal party and union rosters.',
    context: 'Only by uniting organized and unorganized workers in common struggle can the proletariat achieve decisive class power.',
    topics: ['Class Struggle', 'Revolution', 'Revolutionary Strategy and Party']
  },
  {
    id: 'ms-6-3',
    targetText: extractBetween(
      ch6,
      'The social democrats are the most enlightened, most class-conscious vanguard of the proletariat. They cannot and dare not wait, in a fatalist fashion',
      'endeavour to accelerate events.'
    ),
    summary: 'The revolutionary vanguard must reject passive fatalism and actively prepare, agitate, and accelerate the class consciousness of the masses ahead of crisis.',
    context: 'Luxemburg squarely opposes Kautskyite quietism that waits mechanically for historical conditions to ripen on their own.',
    topics: ['Revolutionary Strategy and Party', 'Historical Materialism', 'Class Struggle']
  }
];
writeCh(
  6,
  ch6Annotations,
  'Luxemburg argues that victory in mass strikes requires uniting organized and unorganized workers, rejecting both trade-union conservatism and passive fatalism in favor of active vanguard leadership.'
);

// Chapter 7
const ch7 = readCh(7);
const ch7Annotations = [
  {
    id: 'ms-7-1',
    targetText: extractBetween(
      ch7,
      'In the earlier bourgeois revolution where, on the one hand, the political training and the leadership of the revolutionary masses were undertaken by the bourgeois parties',
      'Today the working class must educate itself, marshal its forces, and direct itself in the course of the revolutionary struggle'
    ),
    summary: 'Unlike earlier bourgeois revolutions led by propertied parties in brief barricade clashes, the modern proletarian revolution requires the working class to educate and organize itself through protracted mass struggle.',
    context: 'This marks a fundamental historical shift: the proletariat cannot rely on bourgeois leadership and must forge its own independent class capacity.',
    topics: ['Historical Materialism', 'Revolution', 'Class Struggle']
  },
  {
    id: 'ms-7-2',
    targetText: extractBetween(
      ch7,
      'It is much more important that the German workers should learn to look upon the Russian Revolution as their own affair',
      'as a chapter of their own social and political history.'
    ),
    summary: 'Proletarian internationalism demands treating revolutions abroad not as exotic spectacles, but as living laboratories of the international class struggle.',
    context: 'Luxemburg calls on German workers to draw direct strategic lessons from Russian workers rather than retreating into national exceptionalism.',
    topics: ['Class Struggle', 'Revolution', 'Imperialism and Colonialism']
  },
  {
    id: 'ms-7-3',
    targetText: extractBetween(
      ch7,
      'Just as in the Russian Revolution all the grades of development and all the interests of the different layers of workers are united in the social democratic programme of the revolution',
      'so will it also be in Germany when the conditions are ripe for it.'
    ),
    summary: 'A revolutionary program unifies diverse strata of the working class into a single coherent class action when objective contradictions mature.',
    context: 'Luxemburg emphasizes the unifying role of socialist politics across uneven levels of industrial and regional development.',
    topics: ['Revolutionary Strategy and Party', 'Class Struggle', 'Revolution']
  }
];
writeCh(
  7,
  ch7Annotations,
  'Luxemburg explains why modern proletarian revolutions require self-education through mass strikes rather than brief bourgeois barricade fights, urging German workers to learn directly from Russia.'
);

// Chapter 8
const ch8 = readCh(8);
const ch8Annotations = [
  {
    id: 'ms-8-1',
    targetText: extractBetween(
      ch8,
      'The specialisation of professional activity as trade-union leaders, as well as the naturally restricted horizon which is bound up with disconnected economic struggles in a peaceful period',
      'to bureaucratism and a certain narrowness of outlook.'
    ),
    summary: 'Luxemburg identifies the material root of trade-union opportunism: full-time bureaucratic specialization in routine wage bargaining breeds narrowness, conservatism, and fear of revolutionary disruption.',
    context: 'This sociological insight parallels Lenin\'s analysis of the labor aristocracy and reformist trade-union bureaucracy.',
    topics: ['Reform and Revisionism', 'Class Struggle', 'Political Economy']
  },
  {
    id: 'ms-8-2',
    targetText: extractBetween(
      ch8,
      'Not above, amongst the heads of the leading directing organisations and in their federative alliance, but below, amongst the organised proletarian masses',
      'lies the guarantee of the real unity of the labour movement.'
    ),
    summary: 'Genuine working-class unity cannot be forged by diplomatic compromises between party and union bureaucrats at the top; it must be built from below among the rank-and-file masses.',
    context: 'Luxemburg insists on the primacy of political class consciousness over narrow craft sectionalism.',
    topics: ['Revolutionary Strategy and Party', 'Class Struggle', 'Reform and Revisionism']
  },
  {
    id: 'ms-8-3',
    targetText: extractBetween(
      ch8,
      '"But as the political mass strike can only be victoriously carried through when kept within strictly legal limits',
      'in the further extension of the political, trade-union and co-operative organisations.'
    ),
    summary: 'Luxemburg quotes the reformist resolution restricting mass strikes to "strictly legal limits" to expose the absurdity of promising revolution only with the bourgeois state\'s permission.',
    context: 'Relegating the mass strike to legality guarantees defeat before the struggle even begins, subordinated to bourgeois state repression.',
    topics: ['Reform and Revisionism', 'The State and Dictatorship of the Proletariat', 'Revolution']
  }
];
writeCh(
  8,
  ch8Annotations,
  'Luxemburg analyzes the bureaucratic conservatism of German trade-union leadership, arguing that true unity between party and unions must be forged from below through revolutionary socialist politics.'
);

console.log('Successfully wrote all 8 chapters of the-mass-strike!');
