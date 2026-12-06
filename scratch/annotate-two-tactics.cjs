const fs = require('fs');
const path = require('path');

const bookDir = path.join('public', 'data', 'books', 'two-tactics');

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

// Chapter 1: Preface
const ch1 = readCh(1);
writeCh(
  1,
  [
    {
      id: 'tt-1-1',
      targetText: extractPara(ch1, 'In a revolutionary period it is very difficult to keep abreast of events'),
      summary: 'In revolutionary crises, events move faster than static dogma; tactical slogans must be tested and sharpened against living mass struggles like the 1905 Odessa uprising and Potemkin mutiny.',
      context: 'Lenin introduces Two Tactics of Social-Democracy in the Democratic Revolution (July 1905) amidst the split between the Bolshevik Third Congress and the Menshevik Geneva Conference.',
      topics: ['Revolutionary Strategy and Party', 'Revolution', 'Class Struggle']
    },
    {
      id: 'tt-1-2',
      targetText: extractPara(ch1, 'The agrarian programme of the Socialist-Revolutionaries envisaged'),
      summary: 'Lenin distinguishes between petty-bourgeois utopian populism (which mistook egalitarian peasant land redistribution for socialism) and scientific Marxism, which supports the peasant democratic struggle without illusions.',
      context: 'Supporting the peasantry against feudal landlordism is a democratic task, not yet a socialist one.',
      topics: ['Historical Materialism', 'Class Struggle', 'Petty Bourgeoisie']
    }
  ],
  'Lenin introduces his July 1905 polemic comparing the revolutionary resolutions of the Bolshevik Third Congress with the opportunist resolutions of the Menshevik Geneva Conference.'
);

// Chapter 2: An Urgent Political Question (keep tt-2-1, add 2 more)
const ch2 = readCh(2);
const existingCh2 = JSON.parse(
  fs.readFileSync(path.join(bookDir, 'chapter2', 'chapter2-annotations.json'), 'utf8')
);
writeCh(
  2,
  [
    ...existingCh2,
    {
      id: 'tt-2-2',
      targetText: extractPara(ch2, '“1) both the direct interests of the proletariat'),
      summary: 'The Bolshevik Third Congress established that even in a bourgeois-democratic revolution, the proletariat has a direct class interest in winning the fullest political liberty and a democratic republic.',
      context: 'Political freedom is not a gift to the bourgeoisie, but the clearest arena for organizing the working class toward socialism.',
      topics: ['Democracy and Elections', 'Revolutionary Strategy and Party', 'The State and Dictatorship of the Proletariat']
    },
    {
      id: 'tt-2-3',
      targetText: extractPara(ch2, '“b) that subject to the relation of forces'),
      summary: 'Unlike Menshevik abstentionism, the Bolsheviks affirmed that representatives of the workers\' party could participate in a provisional revolutionary government to crush counter-revolution and defend proletarian interests.',
      context: 'This laid the tactical foundation for armed insurrection and a revolutionary-democratic dictatorship.',
      topics: ['Revolutionary Strategy and Party', 'The State and Dictatorship of the Proletariat', 'Revolution']
    }
  ],
  null
);

// Chapter 3: What Can We Learn From the Resolution of the Third Congress
const ch3 = readCh(3);
writeCh(
  3,
  [
    {
      id: 'tt-3-1',
      targetText: extractPara(ch3, 'Thus, the section of the resolution which we have just reviewed'),
      summary: 'A provisional revolutionary government is the political organ of a victorious popular insurrection, tasked with dismantling autocracy and convening a genuinely sovereign Constituent Assembly.',
      context: 'Without smashing the tsarist state apparatus from above as well as below, any constituent assembly remains a sham.',
      topics: ['The State and Dictatorship of the Proletariat', 'Revolution', 'Democracy and Elections']
    },
    {
      id: 'tt-3-2',
      targetText: extractPara(ch3, 'Let us continue. Once we are clear about the importance'),
      summary: 'Lenin distinguishes revolutionary participation in a provisional revolutionary government ("action from above") from reformist Millerandism (entering a reactionary bourgeois cabinet in peacetime).',
      context: 'Equating revolutionary insurrectionary power with opportunist ministerialism confuses two opposite historical situations.',
      topics: ['Revolutionary Strategy and Party', 'Reform and Revisionism', 'The State and Dictatorship of the Proletariat']
    }
  ],
  'Lenin analyzes the Bolshevik Third Congress resolution on a provisional revolutionary government, explaining why proletarian participation in an insurrectionary government is necessary to secure the democratic revolution.'
);

// Chapter 4: What Is A "Decisive Victory of the Revolution Over Tsarism"?
const ch4 = readCh(4);
writeCh(
  4,
  [
    {
      id: 'tt-4-1',
      targetText: extractPara(ch4, 'The resolution of the “Conference” is devoted to the question:'),
      summary: 'Lenin exposes how the Menshevik Conference resolution narrowed the conquest of power into a sectarian taboo against participating in a provisional government, paralyzing revolutionary initiative.',
      context: 'By refusing to lead the democratic state power born of insurrection, Menshevism handed leadership to the liberal bourgeoisie by default.',
      topics: ['Reform and Revisionism', 'Revolutionary Strategy and Party']
    },
    {
      id: 'tt-4-2',
      targetText: extractPara(ch4, 'Of course the new-Iskraists have not as yet gone so far'),
      summary: 'Lifeless pedantry blinded the Mensheviks to the militant tasks of an unfolding revolution, treating an armed uprising as if it were a routine parliamentary maneuver.',
      context: 'Lenin contrasts revolutionary Marxism with doctrinaire scholasticism.',
      topics: ['Revolutionary Strategy and Party', 'Revolution', 'Reform and Revisionism']
    },
    {
      id: 'tt-4-3',
      targetText: extractPara(ch4, '“b) taking advantage of the election campaign'),
      summary: 'Even when participating in elections or campaigns, revolutionaries must use them to expose autocratic maneuvers and mobilize the masses for a revolutionary constituent assembly.',
      context: 'Parliamentary agitation serves mass revolutionary mobilization, never liberal constitutional illusions.',
      topics: ['Democracy and Elections', 'Revolutionary Strategy and Party']
    }
  ],
  'Lenin critiques the Menshevik Conference resolution on power, showing how its pedantic refusal to contemplate revolutionary government reflects a retreat from decisive victory over tsarism.'
);

// Chapter 5: The Abolition of the Monarchist System and the Republic
const ch5 = readCh(5);
writeCh(
  5,
  [
    {
      id: 'tt-5-1',
      targetText: extractPara(ch5, 'Let us examine this section which forms an independent part'),
      summary: 'Comparing the Bolshevik and Menshevik resolutions side by side reveals a fundamental divergence: the Bolsheviks fight for a democratic republic, while the Mensheviks omit the demand for a republic altogether.',
      context: 'Leaving out the republic accommodated liberal-monarchist bourgeois circles who wanted a constitutional compromise with the Tsar.',
      topics: ['The State and Dictatorship of the Proletariat', 'Reform and Revisionism', 'Democracy and Elections']
    },
    {
      id: 'tt-5-2',
      targetText: extractPara(ch5, 'Let us proceed further: “... the provisional government'),
      summary: 'The Mensheviks treated the character of the provisional government as a detached spectator sport rather than a concrete battle over which class leads the revolution.',
      context: 'In a revolutionary crisis, neutrality on state power means surrendering power to the bourgeoisie.',
      topics: ['Revolutionary Strategy and Party', 'Class Struggle']
    }
  ],
  'Lenin compares the Bolshevik and Menshevik texts on the post-tsarist regime, exposing how the Mensheviks dropped the demand for a democratic republic to avoid alienating liberal monarchists.'
);

// Chapter 6: How Should "The Revolution Be Pushed Forward"?
const ch6 = readCh(6);
writeCh(
  6,
  [
    {
      id: 'tt-6-1',
      targetText: extractPara(ch6, 'Indeed, such is the undoubted fact, which, we are sure'),
      summary: 'Despite revolutionary-sounding phrases about "pushing the revolution forward," the Menshevik resolution in practice ties the hands of the proletariat by refusing to contest state power.',
      context: 'Lenin highlights the gap between Menshevik rhetoric and their tail-ending tactics.',
      topics: ['Reform and Revisionism', 'Revolutionary Strategy and Party']
    },
    {
      id: 'tt-6-2',
      targetText: extractPara(ch6, 'Through its resolution the Conference unconsciously descends'),
      summary: 'The fundamental strategic divide: Menshevism adapts to the timid liberal bourgeoisie, whereas Bolshevism raises the revolutionary peasantry and petty-bourgeois democrats up to the militant level of the proletariat.',
      context: 'This defines proletarian hegemony in the democratic revolution.',
      topics: ['Class Struggle', 'Revolutionary Strategy and Party', 'Revolution']
    }
  ],
  'Lenin contrasts the two tactical lines: Menshevism tail-ends the liberal bourgeoisie, while Bolshevism exercises proletarian hegemony to lead the revolutionary peasantry forward.'
);

// Chapter 7: From what Direction is the Proletariat Threatened...
const ch7 = readCh(7);
writeCh(
  7,
  [
    {
      id: 'tt-7-1',
      targetText: extractPara(ch7, 'The answer to this question, as we have pointed out'),
      summary: 'Tactical questions cannot be settled by abstract moralizing; they depend on a Marxist materialist analysis of the objective alignment of class forces in motion.',
      context: 'Lenin grounds Bolshevik strategy in concrete class dynamics between autocracy, bourgeoisie, peasantry, and proletariat.',
      topics: ['Historical Materialism', 'Class Struggle', 'Revolutionary Strategy and Party']
    },
    {
      id: 'tt-7-2',
      targetText: extractPara(ch7, 'In a word, in order to avoid finding itself with its hands tied'),
      summary: 'To prevent bourgeois betrayal of the revolution, the proletariat must be strong and class-conscious enough to rouse and lead the peasantry in a decisive assault on autocracy and landlordism.',
      context: 'The worker-peasant alliance is the decisive social force capable of carrying the democratic revolution to completion.',
      topics: ['Class Struggle', 'Revolution', 'Revolutionary Strategy and Party']
    }
  ],
  'Lenin explains that the real danger of having its hands tied comes not from taking revolutionary power, but from failing to lead the peasantry against the vacillating liberal bourgeoisie.'
);

// Chapter 8: The Tactics of "Eliminating The Conservatives from the Government"
const ch8 = readCh(8);
writeCh(
  8,
  [
    {
      id: 'tt-8-1',
      targetText: extractPara(ch8, '“...The second tactics, on the contrary, consist in placing'),
      summary: 'Lenin mocks the Menshevik strategy of merely "watching" and "pressuring" a bourgeois assembly from the sidelines instead of leading the insurrection to establish popular power.',
      context: 'Treating revolutionary struggle as parliamentary surveillance leaves real state power in reactionary hands.',
      topics: ['Reform and Revisionism', 'Democracy and Elections']
    },
    {
      id: 'tt-8-2',
      targetText: extractPara(ch8, 'Yes! If that task is clearly to show all and sundry'),
      summary: 'Lenin concludes that new-Iskra\'s "brilliant" tactical formula amounts to open ideological capitulation to liberal-bourgeois opportunism.',
      context: 'Opportunism masks its retreat behind pseudo-Marxist warnings against "premature" power.',
      topics: ['Reform and Revisionism', 'Class Struggle']
    }
  ],
  'Lenin dismantles the Menshevik tactic of "pressuring" bourgeois liberals from the sidelines, exposing it as parliamentary cretinism applied to an armed revolutionary crisis.'
);

// Chapter 9: Osvobozhdeniyeism and New Iskra Trends
const ch9 = readCh(9);
writeCh(
  9,
  [
    {
      id: 'tt-9-1',
      targetText: extractPara(ch9, 'Look around, poke your head out of your study and look into the street'),
      summary: 'Against armchair theorists who feared "provoking" civil war, Lenin points out that the tsarist state and armed Black Hundreds had already launched open civil war against unarmed workers.',
      context: 'Recognizing existing state violence is essential for preparing proletarian self-defense and insurrection.',
      topics: ['Class Struggle', 'Revolution', 'The State and Dictatorship of the Proletariat']
    },
    {
      id: 'tt-9-2',
      targetText: extractPara(ch9, '“3. the proletariat will inevitably take a most energetic part'),
      summary: 'The proletariat\'s energetic participation in armed insurrection is what decides the fate of the revolution, proving that workers are the leading force rather than an auxiliary to liberalism.',
      context: 'Even Menshevik documents had to acknowledge the workers\' decisive role while shirking its political conclusion.',
      topics: ['Revolution', 'Class Struggle', 'Revolutionary Strategy and Party']
    }
  ],
  'Lenin exposes the convergence between liberal Osvobozhdeniyeism and Menshevik new-Iskraism, reminding armchair critics that the autocracy had already initiated civil war in the streets.'
);

// Chapter 10: What Does Being A Party of Extreme Opposition In Time of Revolution Mean?
const ch10 = readCh(10);
writeCh(
  10,
  [
    {
      id: 'tt-10-1',
      targetText: extractPara(ch10, 'Our friends cannot dovetail their arguments. They vacillate'),
      summary: 'By calling the workers\' party a "party of extreme opposition" during an insurrectionary crisis, the Mensheviks vacillate incoherently between liberal evasion and anarchist abstention.',
      context: 'The slogan of "extreme opposition" belongs to peaceful parliamentary periods, not to revolutionary situations where state power is up for grabs.',
      topics: ['Revolutionary Strategy and Party', 'Reform and Revisionism', 'Anarchism']
    },
    {
      id: 'tt-10-2',
      targetText: extractPara(ch10, 'Like the well-known hero of our folklore, who repeated good advice'),
      summary: 'Repeating peacetime parliamentary maxims in the middle of an armed revolution is the hallmark of dogmatic opportunism.',
      context: 'Dialectical tactics require adapting the party\'s role to the qualitative leap from legal opposition to revolutionary struggle for power.',
      topics: ['Dialectics and Philosophy', 'Revolutionary Strategy and Party']
    }
  ],
  'Lenin refutes the Menshevik slogan that Social-Democracy must remain a "party of extreme opposition," showing that parliamentary opposition formulas become reactionary during an insurrection.'
);

// Chapter 11: "Revolutionary Communes" and the Revolutionary-Democratic Dictatorship
const ch11 = readCh(11);
writeCh(
  11,
  [
    {
      id: 'tt-11-1',
      targetText: extractPara(ch11, 'The concluding part of the new Iskra-ists’ resolution'),
      summary: 'Lenin traces Menshevik tactical opportunism directly back to the old "Economism" that tried to confine workers to narrow trade-union demands and leave high politics to the bourgeoisie.',
      context: 'Continuity of opportunist deviations is a recurring theme in Lenin\'s polemics.',
      topics: ['Reform and Revisionism', 'Class Struggle']
    },
    {
      id: 'tt-11-2',
      targetText: extractPara(ch11, 'The time will come when the struggle against the Russian autocracy'),
      summary: 'Lenin outlines the two-stage dialectical perspective: first the revolutionary-democratic dictatorship of the proletariat and peasantry crushes autocracy; then, as class lines sharpen, the proletariat advances to the socialist revolution.',
      context: 'This famous formulation distinguishes the democratic alliance with the entire peasantry from the subsequent socialist struggle alongside the rural poor.',
      topics: ['The State and Dictatorship of the Proletariat', 'Revolution', 'Revolutionary Strategy and Party']
    }
  ],
  'Lenin traces Menshevik abstentionism to revived Economism and articulates the strategic formula of the revolutionary-democratic dictatorship of the proletariat and the peasantry as the bridge to socialism.'
);

// Chapter 12: A Cursory Comparison Between Several of the Resolutions
const ch12 = readCh(12);
writeCh(
  12,
  [
    {
      id: 'tt-12-1',
      targetText: extractPara(ch12, 'The question of open political action. The Third Congress'),
      summary: 'The Bolsheviks insisted on preserving and strengthening the underground party apparatus even while expanding open mass agitation, refusing to liquidate illegal revolutionary organization under police autocracy.',
      context: 'Combining legal and illegal work is a foundational principle of Leninist party organization.',
      topics: ['Revolutionary Strategy and Party', 'The State and Dictatorship of the Proletariat']
    },
    {
      id: 'tt-12-2',
      targetText: extractPara(ch12, 'Now the new-Iskraists are setting “terms” that are even “stricter,”'),
      summary: 'Menshevik resolutions made hollow, paper-tiger "demands" on bourgeois liberals while refusing to organize the independent armed strength of the working class.',
      context: 'Paper ultimatums to the bourgeoisie cannot substitute for proletarian organization.',
      topics: ['Reform and Revisionism', 'Class Struggle']
    }
  ],
  'Lenin compares additional Congress and Conference resolutions, highlighting the Bolshevik commitment to combining illegal apparatus with open work against Menshevik paper ultimatums to liberals.'
);

// Chapter 13: Will the Sweep of the Democratic Revolution be Diminished...
const ch13 = readCh(13);
writeCh(
  13,
  [
    {
      id: 'tt-13-1',
      targetText: extractPara(ch13, 'These vulgarizers of Marxism have never pondered over what Marx said'),
      summary: 'Menshevik vulgarizers quoted Marx mechanically while forgetting his core revolutionary lesson: in decisive moments, the "weapon of criticism" must give way to the "criticism of weapons."',
      context: 'Lenin contrasts genuine revolutionary Marxism with bourgeois parliamentary windbaggery.',
      topics: ['Revolution', 'Theory and Philosophy', 'Class Struggle']
    },
    {
      id: 'tt-13-2',
      targetText: extractPara(ch13, 'One circumstance, however, must not be forgotten, although it is frequently'),
      summary: 'Far from shrinking when the liberal bourgeoisie recoils, the democratic revolution gains in depth and sweep once the workers and peasants take the lead without bourgeois compromises.',
      context: 'Because the bourgeoisie fears the people more than it fears autocracy, only the proletariat and peasantry can carry democracy to victory.',
      topics: ['Revolution', 'Class Struggle', 'Revolutionary Strategy and Party']
    }
  ],
  'Lenin answers the Menshevik fear that alienating the bourgeoisie will weaken the revolution, proving instead that the democratic revolution deepens when led by the proletariat and peasantry.'
);

// Chapter 14: Conclusion. Dare We Win?
const ch14 = readCh(14);
writeCh(
  14,
  [
    {
      id: 'tt-14-1',
      targetText: extractPara(ch14, 'People who are superficially acquainted with the state of affairs'),
      summary: 'The tactical split between Bolshevism and Menshevism is not a petty personal quarrel, but the continuation of the fundamental struggle between revolutionary Marxism and opportunist Economism.',
      context: 'Lenin situates the 1905 debate within the broader history of the Russian Social-Democratic Labour Party.',
      topics: ['Revolutionary Strategy and Party', 'Reform and Revisionism']
    },
    {
      id: 'tt-14-2',
      targetText: extractPara(ch14, 'Anyone who ponders over these facts will understand the real significance'),
      summary: 'Lenin links Russian Menshevism directly to international Bernsteinian revisionism: both preach timidity, class collaboration, and fear of revolutionary victory.',
      context: 'Opportunism is an international phenomenon within the Second International.',
      topics: ['Reform and Revisionism', 'Class Struggle']
    },
    {
      id: 'tt-14-3',
      targetText: extractPara(ch14, 'That is what the present-day new-Iskraists so often fail to understand'),
      summary: 'Instead of issuing concrete, militant slogans to lead the democratic revolution, Mensheviks hide behind pedantic repetitions of the word "class" while surrendering real leadership to liberals.',
      context: 'Lenin closes with a call to revolutionary audacity: the proletariat must dare to win.',
      topics: ['Revolutionary Strategy and Party', 'Revolution', 'Class Struggle']
    }
  ],
  'In the conclusion ("Dare We Win?"), Lenin links Menshevik opportunism to international revisionism and calls on the proletariat to seize revolutionary initiative rather than fearing victory.'
);

console.log('Successfully wrote chapters 1-14 of two-tactics!');
