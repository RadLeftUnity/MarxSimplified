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

// Chapter 13: Equality
const ch13 = readCh(13);
writeCh(
  13,
  [
    {
      id: 'ad-13-1',
      targetText: extractPara(ch13, 'We have already had more than one occasion to make ourselves'),
      summary: 'Engels critiques Dühring\'s abstract method of inventing "two men" as a moral axiom outside history, repeating the old bourgeois social-contract fiction.',
      context: 'Historical materialism analyzes real class relations rather than imaginary isolated individuals.',
      topics: ['Historical Materialism', 'Idealism']
    },
    {
      id: 'ad-13-2',
      targetText: extractPara(ch13, 'The idea of equality, both in its bourgeois and in its proletarian form'),
      summary: 'Equality is not an eternal moral truth: bourgeois equality meant abolishing feudal privileges to free commodity exchange, while proletarian equality demands the abolition of classes themselves.',
      context: 'Engels traces how the demand for equality evolved historically from ancient slavery and Christianity to modern scientific socialism.',
      topics: ['Historical Materialism', 'Class Struggle', 'Socialist Construction']
    }
  ],
  'Engels traces the historical evolution of the idea of equality, contrasting bourgeois legal equality (designed for free market exchange) with the proletarian demand for the abolition of classes.'
);

// Chapter 14: Freedom and Necessity
const ch14 = readCh(14);
writeCh(
  14,
  [
    {
      id: 'ad-14-1',
      targetText: extractPara(ch14, 'Freedom does not consist in any dreamt-of independence from natural laws'),
      summary: 'Engels\'s classic dialectical formulation: freedom is not imaginary independence from natural and social laws, but understanding objective necessity and collectively harnessing it.',
      context: 'This bridges Hegel\'s insight into necessity with materialist praxis and socialist planning.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism', 'Theory and Philosophy']
    },
    {
      id: 'ad-14-2',
      targetText: extractPara(ch14, 'The philosophy of reality\'s contempt for all past history'),
      summary: 'Unlike Dühring\'s ahistorical dismissal of past eras as mere error, Marxism grasps each historical epoch as a necessary stage in human technological and social development.',
      context: 'Historical materialism explains past institutions rather than simply condemning them morally.',
      topics: ['Historical Materialism', 'Dialectics and Philosophy']
    }
  ],
  'Engels refutes Dühring\'s jurisprudence and voluntarist notion of free will, formulating the Marxist principle that freedom consists in the recognition and collective mastery of objective necessity.'
);

// Chapter 15: Quantity and Quality
const ch15 = readCh(15);
writeCh(
  15,
  [
    {
      id: 'ad-15-1',
      targetText: extractPara(ch15, '"The first and most important principle of the basic'),
      summary: 'Dühring\'s claim that "there are no contradictions in things" exemplifies static formal metaphysics, which cannot explain motion, life, or historical transformation.',
      context: 'Engels argues that motion itself is a living contradiction, as things are simultaneously in one place and passing to another.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-15-2',
      targetText: extractPara(ch15, 'We have already seen earlier, when discussing world schematism, that in'),
      summary: 'Engels explains the dialectical law of the transformation of quantity into quality: gradual quantitative accumulations reach a nodal point where a qualitative leap occurs.',
      context: 'Water boiling or freezing, chemical compounds, and social revolutions all exhibit quantitative-to-qualitative leaps.',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    },
    {
      id: 'ad-15-3',
      targetText: extractPara(ch15, 'Just as with Marx a definite, though varying, minimum sum of'),
      summary: 'In Capital, Marx showed that a mere sum of money only becomes capital when it reaches a quantitative minimum capable of employing wage-laborers and generating surplus-value.',
      context: 'Engels illustrates how Marx applied Hegel\'s nodal line of measure relations concretely to political economy.',
      topics: ['Dialectics and Philosophy', 'Political Economy', 'Wage Labor']
    }
  ],
  'Engels defends dialectical contradiction and the law of transformation of quantity into quality against Dühring\'s formal metaphysics, citing examples from physics, chemistry, and Marx\'s Capital.'
);

// Chapter 16: Negation of the Negation
const ch16 = readCh(16);
writeCh(
  16,
  [
    {
      id: 'ad-16-1',
      targetText: extractPara(ch16, 'It is only at this point, after Marx has completed his proof on the basis of'),
      summary: 'Engels refutes Dühring\'s slander that Marx "proved" socialism by dialectical trickery: Marx first proved capitalism\'s historical trajectory empirically, and only then summarized it as a negation of the negation.',
      context: 'Dialectics is a method of uncovering real developmental laws, not an a priori magic formula.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism', 'Political Economy']
    },
    {
      id: 'ad-16-2',
      targetText: extractPara(ch16, 'Once again, therefore, it is no one but Herr Dühring who is mystifying us'),
      summary: 'The negation of the negation is a real, universal law of development in nature, history, and thought: each stage negates the previous one while preserving its positive achievements on a higher plane.',
      context: 'From the sprouting barley seed to the transition from communal land to private property and back to socialized property, development spirals upward.',
      topics: ['Dialectics and Philosophy', 'Socialist Construction']
    }
  ],
  'Engels defends the dialectical law of the negation of the negation, proving that Marx used historical and economic evidence rather than abstract Hegelian formulas to demonstrate capitalism\'s supersession.'
);

// Chapter 17: Conclusion (of Philosophy)
const ch17 = readCh(17);
writeCh(
  17,
  [
    {
      id: 'ad-17-1',
      targetText: extractPara(ch17, 'We have now finished with philosophy; such other fantasies'),
      summary: 'Engels closes Part I on Philosophy by summarizing Dühring\'s failure: beneath grandiose claims of a final, absolute system lies a patchwork of old metaphysics and plagiarism.',
      context: 'This transitions Anti-Dühring from Philosophy (Part I) to Political Economy (Part II).',
      topics: ['Dialectics and Philosophy', 'Theory and Philosophy']
    }
  ],
  'Engels concludes Part I by summing up the bankruptcy of Dühring\'s philosophical system, preparing the transition to the critique of his political economy.'
);

// Chapter 18: Subject Matter and Method
const ch18 = readCh(18);
writeCh(
  18,
  [
    {
      id: 'ad-18-1',
      targetText: extractPara(ch18, 'Political economy, in the widest sense, is the science of the'),
      summary: 'Engels defines political economy as a historical science investigating the laws governing production and exchange in different modes of production, not a set of eternal bourgeois rules.',
      context: 'Because modes of production change historically, political economy cannot be identical for feudalism, capitalism, and socialism.',
      topics: ['Political Economy', 'Historical Materialism']
    },
    {
      id: 'ad-18-2',
      targetText: extractPara(ch18, 'If for the impending overthrow of the present mode of distribution'),
      summary: 'Socialism will triumph not because capitalism violates abstract moral "justice," but because the contradiction between socialized production and private capitalist appropriation makes it objectively unsustainable.',
      context: 'Scientific socialism grounds revolution in material economic contradictions rather than moral sermons.',
      topics: ['Historical Materialism', 'Political Economy', 'Class Struggle']
    }
  ],
  'Opening Part II on Political Economy, Engels defines political economy as a historical science and explains why socialism rests on objective economic contradictions rather than moral outrage.'
);

// Chapter 19: Theory of Force
const ch19 = readCh(19);
writeCh(
  19,
  [
    {
      id: 'ad-19-1',
      targetText: extractPara(ch19, 'We must first point out that only one with as much self-esteem as Herr'),
      summary: 'Dühring\'s "force theory" (claiming political violence creates economic property relations) merely repeats the oldest, superficial historiography that ignores underlying economic conditions.',
      context: 'Engels turns historical materialism against idealist political determinism.',
      topics: ['Historical Materialism', 'The State and Dictatorship of the Proletariat']
    },
    {
      id: 'ad-19-2',
      targetText: extractPara(ch19, 'This course of things, expressed historically, is the history of the'),
      summary: 'Historically, the modern bourgeoisie rose through economic development inside feudalism before seizing political power to smash feudal restrictions, proving economic transformation precedes and shapes political force.',
      context: 'Force is an economic power and historical midwife, not an autonomous prime mover.',
      topics: ['Historical Materialism', 'Class Struggle', 'Political Economy']
    }
  ],
  'Engels begins his refutation of Dühring\'s "force theory," showing that political violence grows out of economic conditions rather than creating property relations out of thin air.'
);

// Chapter 20: Theory of Force (Continuation)
const ch20 = readCh(20);
writeCh(
  20,
  [
    {
      id: 'ad-20-1',
      targetText: extractPara(ch20, 'But let us look a little more closely at this omnipotent "force"'),
      summary: 'Engels\'s famous Robinson Crusoe critique: Crusoe could not enslave Friday "sword in hand" without an economy capable of producing the sword and sustaining slavery.',
      context: 'Even military violence presupposes economic production, metallurgy, logistics, and social organization.',
      topics: ['Historical Materialism', 'Political Economy']
    },
    {
      id: 'ad-20-2',
      targetText: extractPara(ch20, 'In the American War of Independence, [74] these unwieldy lines'),
      summary: 'Engels traces how changes in economic production and class composition (from feudal mercenaries to bourgeois-democratic citizen-soldiers) repeatedly revolutionized military tactics and warfare.',
      context: 'Nothing depends more directly on economic conditions than the army, navy, and weapons technology.',
      topics: ['Historical Materialism', 'Class Struggle']
    }
  ],
  'Continuing his critique of the force theory, Engels demonstrates that military power, weaponry, and tactics are themselves entirely dependent on the level of economic production.'
);

// Chapter 21: Theory of Force (Conclusion)
const ch21 = readCh(21);
writeCh(
  21,
  [
    {
      id: 'ad-21-1',
      targetText: extractPara(ch21, 'Secondly, if we confine ourselves to the cultivation of landed property'),
      summary: 'Historical evidence shows early agriculture began in communal village collectives rather than through violent conquest by individual large landowners.',
      context: 'Engels refutes Dühring\'s claim that private property originated solely from violent subjugation.',
      topics: ['Historical Materialism', 'Political Economy']
    },
    {
      id: 'ad-21-2',
      targetText: extractPara(ch21, 'To Herr Dühring force is the absolute evil; the first act of force'),
      summary: 'By treating force as an abstract "original sin," Dühring misses its dialectical role in history: revolutionary force has repeatedly served as the midwife of new, higher social formations.',
      context: 'Marxists reject both pacifist moralizing against force and idealist glorification of force as self-sufficient.',
      topics: ['Historical Materialism', 'Revolution', 'The State and Dictatorship of the Proletariat']
    }
  ],
  'Engels concludes his critique of the force theory, explaining the origins of slavery and class division in rising productivity and defending revolutionary force as the midwife of historical progress.'
);

// Chapter 22: Theory of Value
const ch22 = readCh(22);
writeCh(
  22,
  [
    {
      id: 'ad-22-1',
      targetText: extractPara(ch22, 'And this brings us at last to what Herr Dühring is really trying to say.'),
      summary: 'Engels exposes how Dühring\'s eclectic "theory of value" collapses into vulgar bourgeois economics (cost of production) while confusing value with distribution prices.',
      context: 'In Marx\'s labor theory of value, socially necessary labor-time determines value independently of how capitalists divide surplus-value.',
      topics: ['Political Economy', 'Wage Labor']
    },
    {
      id: 'ad-22-2',
      targetText: extractPara(ch22, '"The theory of value is the touchstone of the worth of'),
      summary: 'By Dühring\'s own standard ("the theory of value is the touchstone"), his confused mixture of Ricardo, Carey, and moralizing fails to explain capitalist exploitation.',
      context: 'Only Marx\'s distinction between labor and labor-power solves the riddle of surplus-value within equivalent exchange.',
      topics: ['Political Economy', 'Capitalist Exploitation']
    }
  ],
  'Engels dismantles Dühring\'s confused theory of value, defending Marx\'s labor theory of value against vulgar cost-of-production economics.'
);

// Chapter 23: Simple and Compound Labour
const ch23 = readCh(23);
writeCh(
  23,
  [
    {
      id: 'ad-23-1',
      targetText: extractPara(ch23, 'It is this simple fact, taking place daily before our eyes in present-day'),
      summary: 'Engels refutes Dühring\'s attack on Marx\'s reduction of skilled (compound) labor to multiples of simple labor, showing it is an objective, daily reality of capitalist commodity exchange.',
      context: 'Skilled labor transfers more value per hour because training and reproduction of that skill embody prior social labor.',
      topics: ['Political Economy', 'Wage Labor']
    },
    {
      id: 'ad-23-2',
      targetText: extractPara(ch23, 'How then are we to solve the whole important question of the higher wages'),
      summary: 'In socialist society, where society itself bears the cost of training workers, the extra value created by skilled labor belongs to society as a whole rather than to private individuals.',
      context: 'Engels draws out the socialist implication of Marx\'s distinction between simple and compound labor.',
      topics: ['Political Economy', 'Socialist Construction', 'Wage Labor']
    }
  ],
  'Engels defends Marx\'s treatment of simple and compound (skilled) labor against Dühring\'s distortions, explaining how training costs operate under capitalism versus socialism.'
);

console.log('Successfully wrote chapters 13-23 of anti-duhring!');
