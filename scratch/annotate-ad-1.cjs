const fs = require('fs');
const path = require('path');

const bookDir = path.join('public', 'data', 'books', 'anti-duhring');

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

// Chapter 1: Preface 1878
const ch1 = readCh(1);
writeCh(
  1,
  [
    {
      id: 'ad-1-1',
      targetText: extractPara(ch1, 'The following work is by no means the fruit of any "inner urge".'),
      summary: 'Engels explains that Anti-Dühring was written out of political necessity to combat Eugen Dühring\'s rising idealist influence inside German Social-Democracy, not as an abstract academic exercise.',
      context: 'Marx and Engels intervened because Dühring\'s eclectic system threatened to confuse newly unified German workers\' cadres.',
      topics: ['Revolutionary Strategy and Party', 'Theory and Philosophy']
    },
    {
      id: 'ad-1-2',
      targetText: extractPara(ch1, 'On the other hand, the "system-creating" Herr Dühring is'),
      summary: 'Engels mocks the proliferation of pretentious "world-systems" in 1870s Germany, contrasting pompous philosophical system-building with genuine scientific materialism.',
      context: 'What began as a polemic against Dühring became the most comprehensive positive exposition of Marxism.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    }
  ],
  'In the 1878 Preface, Engels explains the political necessity of refuting Eugen Dühring\'s rival system inside German Social-Democracy, turning a polemic into a systematic exposition of Marxism.'
);

// Chapter 2: Preface 1885
const ch2 = readCh(2);
writeCh(
  2,
  [
    {
      id: 'ad-2-1',
      targetText: extractPara(ch2, 'I must note in passing that inasmuch as the mode of outlook expounded'),
      summary: 'Engels clarifies that the dialectical materialist worldview expounded in Anti-Dühring was founded primarily by Karl Marx, who read and endorsed the entire manuscript before publication.',
      context: 'This refutes later academic myths that Engels invented a separate "dialectics of nature" alien to Marx.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    },
    {
      id: 'ad-2-2',
      targetText: extractPara(ch2, 'Marx and I were pretty well the only people to rescue conscious'),
      summary: 'Marx and Engels rescued conscious dialectics from Hegelian idealism and grounded it in material reality, while insisting that dialectical philosophy must engage seriously with mathematics and natural science.',
      context: 'Dialectical materialism unites philosophical method with empirical scientific discovery.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    }
  ],
  'In the 1885 Preface, Engels affirms Marx\'s co-authorship of their dialectical materialist outlook and argues that modern natural science is increasingly forced to adopt dialectical thinking.'
);

// Chapter 3: Preface 1894
const ch3 = readCh(3);
writeCh(
  3,
  [
    {
      id: 'ad-3-1',
      targetText: extractPara(ch3, 'It was not my fault that I had to follow Herr Dühring into'),
      summary: 'Engels notes that refuting Dühring\'s sweeping claims required addressing physics, chemistry, biology, and mathematics using established scientific facts against speculative blunders.',
      context: 'Engels emphasizes intellectual honesty about the limits of his specialist knowledge while defending dialectical materialism.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-3-2',
      targetText: extractPara(ch3, 'Yet the advance of theoretical natural science may possibly make'),
      summary: 'Engels predicts that the sheer accumulation of empirical discoveries in physics, chemistry, and biology will compel natural scientists to abandon static metaphysics for dialectics.',
      context: 'Developments in relativity, quantum mechanics, and evolutionary biology subsequently confirmed this dialectical trajectory.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    }
  ],
  'In the 1894 Preface, Engels reflects on the third edition of Anti-Dühring, reiterating that advancing natural science inevitably confirms dialectical interconnectedness over static metaphysics.'
);

// Chapter 4: General (keep ad-4-1, add 2 more)
const ch4 = readCh(4);
const existingCh4 = JSON.parse(
  fs.readFileSync(path.join(bookDir, 'chapter4', 'chapter4-annotations.json'), 'utf8')
);
writeCh(
  4,
  [
    ...existingCh4,
    {
      id: 'ad-4-2',
      targetText: extractPara(ch4, 'When we consider and reflect upon nature at large'),
      summary: 'Engels outlines the dialectical worldview: nature, history, and thought form an interconnected web of motion, change, and mutual interaction rather than static, isolated things.',
      context: 'This contrasts dialectics with the rigid "either-or" metaphysical mode of thought.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-4-3',
      targetText: extractPara(ch4, 'An exact representation of the universe, of its evolution'),
      summary: 'Only dialectical materialism, tracing constant interaction, emergence, and disappearance, can accurately represent cosmic, historical, and intellectual evolution.',
      context: 'Engels bridges German classical philosophy and modern science into scientific socialism.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    }
  ],
  null
);

// Chapter 5: What Herr Dühring Promises
const ch5 = readCh(5);
writeCh(
  5,
  [
    {
      id: 'ad-5-1',
      targetText: extractPara(ch5, 'The writings of Herr Dühring with which we are here primarily concerned'),
      summary: 'Engels introduces Dühring\'s three major works (on philosophy, political economy, and socialist history), setting the structure for Anti-Dühring\'s three-part refutation.',
      context: 'Dühring claimed to build a final, infallible system overturning all prior philosophy and socialism.',
      topics: ['Theory and Philosophy', 'Dialectics and Philosophy']
    },
    {
      id: 'ad-5-2',
      targetText: extractPara(ch5, 'and on the other hand, to make it clear that to Herr Dühring'),
      summary: 'Engels exposes Dühring\'s rhetorical method: dismissing great thinkers like Hegel, Fourier, and Marx with shrill abuse while proclaiming his own absolute infallibility.',
      context: 'Marxist polemic contrasts serious historical critique with arrogant sectarianism.',
      topics: ['Theory and Philosophy', 'Reform and Revisionism']
    }
  ],
  'Engels surveys Eugen Dühring\'s sweeping claims of philosophical and economic infallibility, setting up the three-part critique of his philosophy, political economy, and socialism.'
);

// Chapter 6: Classification. Apriorism
const ch6 = readCh(6);
writeCh(
  6,
  [
    {
      id: 'ad-6-1',
      targetText: extractPara(ch6, 'In pure mathematics the mind deals "with its own free'),
      summary: 'Dühring\'s idealist apriorism claims that mathematical axioms and logical principles are pure inventions of the mind, independent of the material world.',
      context: 'Engels refutes Kantian and Dühringian apriorism by tracing abstract concepts to their material origins.',
      topics: ['Idealism', 'Dialectics and Philosophy']
    },
    {
      id: 'ad-6-2',
      targetText: extractPara(ch6, 'The last statement is more or less true of every'),
      summary: 'Concepts of number, figure, and logic are not spun out of pure thought: they are abstractions derived from real, empirical counting and measuring in the external material world.',
      context: 'Materialist epistemology grounds even the most abstract sciences in human social practice and nature.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    }
  ],
  'Engels refutes Dühring\'s idealist apriorism, demonstrating that mathematical and logical principles are not pure mental inventions but abstractions drawn from the material world.'
);

// Chapter 7: World Schematism
const ch7 = readCh(7);
writeCh(
  7,
  [
    {
      id: 'ad-7-1',
      targetText: extractPara(ch7, '"All-embracing being is one. In its'),
      summary: 'Engels critiques Dühring\'s attempt to deduce the entire structure of the universe from the bare, abstract concept of "being" (World Schematism).',
      context: 'Deducing reality from pure thought is the hallmark of philosophical idealism, even when disguised as "philosophy of reality."',
      topics: ['Idealism', 'Dialectics and Philosophy']
    },
    {
      id: 'ad-7-2',
      targetText: extractPara(ch7, 'But we shall see very soon that Herr Dühring\'s universe really'),
      summary: 'An undifferentiated "being" lacking motion or inner contradiction is indistinguishable from nothingness; Dühring secretly smuggles Hegelian categories back in while denouncing Hegel.',
      context: 'Engels shows that real material unity of the world lies in its materiality and motion, not in a verbal formula.',
      topics: ['Dialectics and Philosophy', 'Idealism']
    }
  ],
  'Engels dismantles Dühring\'s "world schematism," showing that attempting to deduce the real world from the abstract concept of pure being collapses into Hegelian idealism in disguise.'
);

// Chapter 8: Time and Space
const ch8 = readCh(8);
writeCh(
  8,
  [
    {
      id: 'ad-8-1',
      targetText: extractPara(ch8, 'We now come to philosophy of nature. Here again Herr'),
      summary: 'Engels examines Dühring\'s philosophy of nature, exposing his confusion over infinity, time, space, and the conservation of motion.',
      context: 'Dühring\'s static metaphysics cannot grasp infinite processes or qualitative change.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-8-2',
      targetText: extractPara(ch8, '"Thesis: The world has a beginning in time'),
      summary: 'Dühring plagiarized Kant\'s antinomies on the finitude or infinity of the universe while missing the dialectical truth that infinity is an ongoing, contradictory process rather than a completed static number.',
      context: 'Engels defends materialist infinity: matter in motion has no beginning or end in time.',
      topics: ['Dialectics and Philosophy', 'Idealism']
    },
    {
      id: 'ad-8-3',
      targetText: extractPara(ch8, 'The first sentence, it may be noted in passing, is a precious'),
      summary: 'Engels mocks Dühring\'s pompous tautologies ("where magnitude does not change, it remains the same") passed off as profound laws of nature.',
      context: 'Empty verbal truisms cannot replace concrete scientific laws like the conservation of energy.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    }
  ],
  'Engels critiques Dühring\'s metaphysical treatment of time, space, and infinity, showing that material motion is eternal and that real infinity is a dialectical process.'
);

// Chapter 9: Cosmogony, Physics, Chemistry
const ch9 = readCh(9);
writeCh(
  9,
  [
    {
      id: 'ad-9-1',
      targetText: extractPara(ch9, 'The logical-real formula is nothing but a lame attempt to make the Hegelian'),
      summary: 'Engels shows how Dühring\'s "self-equal state" of primordial matter before motion is physically impossible and philosophically absurd: how could motionless matter ever begin to move without an external divine push?',
      context: 'Motion is the mode of existence of matter; matter without motion is unthinkable in dialectical materialism.',
      topics: ['Dialectics and Philosophy', 'Idealism']
    },
    {
      id: 'ad-9-2',
      targetText: extractPara(ch9, 'If, under normal atmospheric pressure, a pound of ice at the temperature of'),
      summary: 'Engels cites latent heat in phase transitions (ice to water) to refute Dühring\'s mechanical reductionism and illustrate qualitative leaps arising from quantitative changes.',
      context: 'Thermodynamics and chemistry demonstrate dialectical transformation of energy rather than dead mechanical equilibrium.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    }
  ],
  'Engels refutes Dühring\'s cosmogony and physics, proving that motion is inseparable from matter and that mechanical equilibrium cannot explain the origin or transformation of the universe.'
);

// Chapter 10: The Organic World
const ch10 = readCh(10);
writeCh(
  10,
  [
    {
      id: 'ad-10-1',
      targetText: extractPara(ch10, '"A single and uniform ladder of intermediate steps'),
      summary: 'Dühring\'s crude mechanical reductionism tries to collapse biological life and human consciousness directly into simple pressure and impact.',
      context: 'Dialectical materialism recognizes qualitatively distinct levels of organization of matter (mechanical, chemical, biological, social).',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-10-2',
      targetText: extractPara(ch10, 'But Darwinism "produces its transformations and differences'),
      summary: 'Engels defends Charles Darwin\'s theory of natural selection against Dühring\'s caricature, highlighting how Darwin demonstrated historical development in organic nature.',
      context: 'Marx and Engels hailed Darwinism as a natural-scientific pillar of materialism.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    }
  ],
  'Engels defends evolutionary biology and Darwinism against Dühring\'s mechanical reductionism, affirming that life and consciousness represent qualitatively new levels of matter.'
);

// Chapter 11: The Organic World (Conclusion)
const ch11 = readCh(11);
writeCh(
  11,
  [
    {
      id: 'ad-11-1',
      targetText: extractPara(ch11, '"On the other hand, plants are completely and for all'),
      summary: 'Engels exposes Dühring\'s arbitrary, rigid boundary denying any continuity of irritability and responsiveness in plants, contrasting it with dialectical biology.',
      context: 'Nature exhibits gradual transitions and qualitative leaps rather than metaphysical walls.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-11-2',
      targetText: extractPara(ch11, 'That organic exchange of matter is the most general and most characteristic'),
      summary: 'Engels defines life materially through metabolism (the continuous self-renewal and exchange of matter in albuminous bodies), stripping away both vitalism and crude mechanism.',
      context: 'This materialist definition of life focuses on active process rather than static substance.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    }
  ],
  'Engels concludes his critique of Dühring\'s biology by defining life as the metabolic exchange of matter in albuminous bodies, refuting Dühring\'s vitalist and mechanical errors.'
);

// Chapter 12: Eternal Truths
const ch12 = readCh(12);
writeCh(
  12,
  [
    {
      id: 'ad-12-1',
      targetText: extractPara(ch12, 'Herr Dühring himself proclaims it to be a necessity that consciousness'),
      summary: 'Engels resolves the paradox of human knowledge: individual human thought is limited and relative, yet humanity\'s collective scientific knowledge advances endlessly toward absolute truth through historical practice.',
      context: 'This dialectical unity of relative and absolute truth later became a cornerstone of Lenin\'s Materialism and Empirio-Criticism.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-12-2',
      targetText: extractPara(ch12, 'We might have made mention above also of the sciences which investigate the'),
      summary: 'In historical and social sciences, "eternal truths" are fewest of all: morality, law, and political economy are historically conditioned by class society and mode of production.',
      context: 'Claiming eternal moral truths above class history is a classic bourgeois ideological illusion.',
      topics: ['Historical Materialism', 'Dialectics and Philosophy', 'Class Struggle']
    }
  ],
  'Engels refutes Dühring\'s quest for "eternal truths" in morality and history, explaining the dialectical relationship between relative human knowledge and objective truth.'
);

console.log('Successfully wrote chapters 1-12 of anti-duhring!');
