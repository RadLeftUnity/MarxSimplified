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

// Chapter 24: Capital and Surplus-Value
const ch24 = readCh(24);
writeCh(
  24,
  [
    {
      id: 'ad-24-1',
      targetText: extractPara(ch24, 'In thus showing how surplus-value arises, and how alone surplus-value can'),
      summary: 'Marx solved the central riddle of political economy: surplus-value arises not from cheating in circulation, but from buying labor-power at its value and extracting unpaid surplus labor in production.',
      context: 'Capital is not a mere physical tool; it is a definite historical social relation of exploitation.',
      topics: ['Political Economy', 'Capitalist Exploitation', 'Wage Labor']
    },
    {
      id: 'ad-24-2',
      targetText: extractPara(ch24, 'It therefore arose historically, and on page 262 Herr Dühring'),
      summary: 'Engels mocks Dühring\'s bourgeois fairy tale of capital arising from a thrifty individual saving up, contrasting it with Marx\'s historical account of primitive accumulation through violent dispossession.',
      context: 'Capitalist property was forged through enclosures, colonial plunder, and state violence.',
      topics: ['Historical Materialism', 'Political Economy', 'Capitalist Exploitation']
    }
  ],
  'Engels defends Marx\'s theory of capital and surplus-value, explaining how exploitation occurs within equivalent commodity exchange and ridiculing Dühring\'s moralistic fairy tale of capital\'s origins.'
);

// Chapter 25: Capital and Surplus-Value (Conclusion)
const ch25 = readCh(25);
writeCh(
  25,
  [
    {
      id: 'ad-25-1',
      targetText: extractPara(ch25, '"In Herr Marx\'s view, wages represent only the'),
      summary: 'Engels corrects Dühring\'s distortion of Marx: workers are paid for the value of their labor-power (necessary labor-time), while the capitalist appropriates the unpaid surplus labor-time.',
      context: 'Clarifying necessary versus surplus labor-time exposes the real mechanics of wage exploitation.',
      topics: ['Political Economy', 'Wage Labor', 'Capitalist Exploitation']
    },
    {
      id: 'ad-25-2',
      targetText: extractPara(ch25, 'Rent of possession, however, as we learn on page 188, is a'),
      summary: 'Dühring lumps land rent and capitalist profit together as "rent of possession," obscuring the distinct class relations between industrial capitalists, landlords, and wage-workers.',
      context: 'Scientific political economy must distinguish different forms of surplus-value rather than blurring them.',
      topics: ['Political Economy', 'Class Struggle']
    }
  ],
  'Engels concludes his defense of Marx\'s theory of surplus-value, refuting Dühring\'s muddled concept of "rent of possession" and his misrepresentations of necessary and surplus labor.'
);

// Chapter 26: Natural Laws of the Economy. Rent of Land
const ch26 = readCh(26);
writeCh(
  26,
  [
    {
      id: 'ad-26-1',
      targetText: extractPara(ch26, 'If, for example, we say animals eat, we are saying quite calmly'),
      summary: 'Engels satirizes Dühring\'s habit of dressing up banal truisms as grand "natural laws of the economy," which conceal specific historical class relations behind ahistorical platitudes.',
      context: 'Bourgeois economics routinely presents capitalist categories as eternal laws of nature.',
      topics: ['Political Economy', 'Historical Materialism']
    },
    {
      id: 'ad-26-2',
      targetText: extractPara(ch26, 'In this presentation of rent as the whole surplus-product'),
      summary: 'Dühring\'s theory of land rent ignores classical political economy\'s distinction between ground rent, capitalist farmer\'s profit, and agricultural wages.',
      context: 'Marx\'s theory of differential and absolute rent in Capital Volume III provides the rigorous materialist explanation.',
      topics: ['Political Economy', 'Class Struggle']
    }
  ],
  'Engels critiques Dühring\'s "natural laws" of economics and his confused theory of ground rent, showing how Dühring fails to grasp capitalist agriculture.'
);

// Chapter 27: From Kritische Geschichte
const ch27 = readCh(27);
writeCh(
  27,
  [
    {
      id: 'ad-27-1',
      targetText: extractPara(ch27, 'Finally, let us take a glance at the Kritische Geschichte'),
      summary: 'Engels (with Karl Marx\'s direct contribution in this chapter) examines Dühring\'s Critical History of Political Economy, exposing his superficiality and factual errors across classical economic thought.',
      context: 'Marx personally drafted much of this chapter to defend the real history of political economy from Petty and Quesnay to Ricardo.',
      topics: ['Political Economy', 'Historical Materialism']
    },
    {
      id: 'ad-27-2',
      targetText: extractPara(ch27, 'What, then, is the final result of our analysis of Dühring\'s'),
      summary: 'Engels concludes Part II: Dühring\'s "own system" of political economy delivers nothing beyond recycled vulgar economics dressed up in bombastic rhetoric.',
      context: 'This closes the Political Economy section before Part III on Socialism.',
      topics: ['Political Economy', 'Reform and Revisionism']
    }
  ],
  'With direct contributions from Marx, Engels dismantles Dühring\'s history of political economy, defending classical economists like Quesnay and Petty and summarizing the failure of Dühring\'s economic system.'
);

// Chapter 28: Historical (Socialism)
const ch28 = readCh(28);
writeCh(
  28,
  [
    {
      id: 'ad-28-1',
      targetText: extractPara(ch28, 'We saw in the "Introduction" [100] how the French philosophers'),
      summary: 'Engels traces how eighteenth-century bourgeois Enlightenment promises of "reason" and "equality" collided with the brutal reality of nineteenth-century industrial capitalism.',
      context: 'Out of that disillusionment arose the great utopian socialists: Saint-Simon, Fourier, and Robert Owen.',
      topics: ['Historical Materialism', 'Class Struggle']
    },
    {
      id: 'ad-28-2',
      targetText: extractPara(ch28, 'The utopians, we saw, were utopians because they could be nothing else'),
      summary: 'Saint-Simon, Fourier, and Owen were brilliant critics of capitalism, but their solutions remained utopian because industrial capitalism and the modern proletariat were not yet mature enough for scientific socialism.',
      context: 'Engels treats the utopians with historical respect, contrasting their genuine insights with Dühring\'s reactionary arrogance.',
      topics: ['Historical Materialism', 'Socialist Construction', 'Theory and Philosophy']
    }
  ],
  'Opening Part III on Socialism (later adapted into Socialism: Utopian and Scientific), Engels traces the historical rise and limits of utopian socialism under early industrial capitalism.'
);

// Chapter 29: Theoretical (Socialism)
const ch29 = readCh(29);
writeCh(
  29,
  [
    {
      id: 'ad-29-1',
      targetText: extractPara(ch29, 'The materialist conception of history starts from the'),
      summary: 'Engels states the core thesis of historical materialism: the mode of production and exchange forms the real basis of every social structure, class division, and political revolution.',
      context: 'This famous passage became the foundational summary of scientific socialism.',
      topics: ['Historical Materialism', 'Political Economy']
    },
    {
      id: 'ad-29-2',
      targetText: extractPara(ch29, 'State interference in social relations'),
      summary: 'Once the proletariat seizes state power and socializes the means of production, class antagonisms vanish and the state as an instrument of class rule "dies out" (withers away), replaced by the administration of things.',
      context: 'Lenin drew directly on this passage in The State and Revolution to refute both anarchist immediate-abolitionism and reformist worship of the bourgeois state.',
      topics: ['The State and Dictatorship of the Proletariat', 'Socialist Construction', 'Anarchism']
    },
    {
      id: 'ad-29-3',
      targetText: extractPara(ch29, 'To accomplish this act of universal emancipation is the historical mission'),
      summary: 'The historic mission of the modern proletariat is universal human emancipation through the socialization of production and the abolition of all class divisions.',
      context: 'Scientific socialism equips the working class with full consciousness of the conditions and nature of its own emancipatory act.',
      topics: ['Class Struggle', 'Revolution', 'Socialist Construction']
    }
  ],
  'Engels presents the theoretical core of scientific socialism: capitalism\'s contradiction between socialized production and private appropriation leads to proletarian revolution, socialized planning, and the withering away of the state.'
);

// Chapter 30: Production
const ch30 = readCh(30);
writeCh(
  30,
  [
    {
      id: 'ad-30-1',
      targetText: extractPara(ch30, 'Accordingly, within the sphere of production everything remains'),
      summary: 'Engels exposes the fatal flaw of Dühring\'s "socialitarian" commune: it leaves capitalist wage-labor, commodity production, and the old division of labor intact while merely swapping owners.',
      context: 'Genuine socialism must revolutionize the mode of production itself, not just tinker with distribution.',
      topics: ['Socialist Construction', 'Political Economy', 'Wage Labor']
    },
    {
      id: 'ad-30-2',
      targetText: extractPara(ch30, 'Certainly, to be able to see that the revolutionary elements which will do'),
      summary: 'Modern large-scale industry already contains the material embryo for overcoming the old division of labor and the antithesis between town and country under planned socialist production.',
      context: 'Engels highlights how socialist planning enables balanced ecological and industrial development.',
      topics: ['Socialist Construction', 'Planned Economy', 'Historical Materialism']
    }
  ],
  'Engels critiques Dühring\'s blueprint for production in his "economic commune," showing that it preserves the capitalist division of labor and fails to grasp how socialist industry transforms work.'
);

// Chapter 31: Distribution
const ch31 = readCh(31);
writeCh(
  31,
  [
    {
      id: 'ad-31-1',
      targetText: extractPara(ch31, 'We have already seen that Dühringian economics comes down to the'),
      summary: 'Dühring\'s central illusion is trying to keep capitalist production while reforming distribution; Marxism proves distribution is determined by the mode of production.',
      context: 'This parallels Marx\'s critique of Lassalleanism in the Critique of the Gotha Programme.',
      topics: ['Political Economy', 'Reform and Revisionism', 'Socialist Construction']
    },
    {
      id: 'ad-31-2',
      targetText: extractPara(ch31, 'The only value known in economics is the value of commodities.'),
      summary: 'Once society takes direct possession of the means of production and plans labor-time directly, products cease to be commodities and the law of value gives way to direct social accounting.',
      context: 'Engels explains why commodity-value categories are historical, not eternal.',
      topics: ['Political Economy', 'Planned Economy', 'Socialist Construction']
    }
  ],
  'Engels refutes Dühring\'s scheme for "just distribution" using metallic money inside a socialist commune, explaining why commodity value disappears under direct socialized production.'
);

// Chapter 32: State, Family, Education
const ch32 = readCh(32);
writeCh(
  32,
  [
    {
      id: 'ad-32-1',
      targetText: extractPara(ch32, 'With the two last chapters we have about exhausted the economic'),
      summary: 'Engels examines Dühring\'s authoritarian, bureaucratic prescriptions for the state, family, religion, and education, exposing how little they break from Prussian bourgeois convention.',
      context: 'Engels contrasts Dühring\'s petty-bourgeois moralizing with genuine socialist transformation of social life.',
      topics: ['The State and Dictatorship of the Proletariat', 'Family and Gender', 'Socialist Construction']
    },
    {
      id: 'ad-32-2',
      targetText: extractPara(ch32, 'May the reader permit us to take leave of our subject, which has'),
      summary: 'Engels closes Anti-Dühring by noting that the long polemic forced him to systematically articulate the Marxist worldview across philosophy, political economy, and socialism.',
      context: 'This turned a defensive polemic into a classic Marxist textbook.',
      topics: ['Theory and Philosophy', 'Dialectics and Philosophy']
    }
  ],
  'Engels concludes Anti-Dühring by critiquing Dühring\'s views on the state, family, religion, and education, exposing their reactionary petty-bourgeois character.'
);

// Chapter 33: Notes from Marx-Engels Collected Works
const ch33 = readCh(33);
writeCh(
  33,
  [
    {
      id: 'ad-33-1',
      targetText: extractPara(ch33, '1 Anti-Dühring'),
      summary: 'Editorial notes from the Marx-Engels Collected Works documenting the publication history, historical references, and textual variants of Anti-Dühring.',
      context: 'These notes clarify nineteenth-century German political, scientific, and philosophical allusions throughout Engels\'s text.',
      topics: ['Theory and Philosophy', 'Historical Materialism']
    }
  ],
  'Editorial and historical notes from the Marx-Engels Collected Works providing context for figures, works, and events referenced throughout Anti-Dühring.'
);

// Chapter 34: Fragment on Ireland
const ch34 = readCh(34);
writeCh(
  34,
  [
    {
      id: 'ad-34-1',
      targetText: extractPara(ch34, 'When the Indo-Germanic people immigrated into Europe'),
      summary: 'In this preparatory fragment, Engels notes that communal land ownership existed among early Celts, Germans, and Slavs, refuting Dühring\'s claim that private landed property was primordial.',
      context: 'Ireland\'s clan communal property survived long enough to provide concrete historical evidence against bourgeois property myths.',
      topics: ['Historical Materialism', 'Imperialism and Colonialism']
    }
  ],
  'A preparatory fragment by Engels citing ancient communal land tenure in Ireland and Europe to refute Dühring\'s theory of original private property.'
);

// Chapter 35: Fragment on Thomas More
const ch35 = readCh(35);
writeCh(
  35,
  [
    {
      id: 'ad-35-1',
      targetText: extractPara(ch35, 'Hitherto, force : from now on, sociality.'),
      summary: 'Engels notes that merely demanding abstract "Justice" (as Dühring does) adds nothing beyond what Thomas More already wished for 360 years earlier without scientific grounding.',
      context: 'Moral wishes without historical materialism cannot transform society.',
      topics: ['Historical Materialism', 'Theory and Philosophy']
    }
  ],
  'A brief preparatory note by Engels pointing out that Dühring\'s moralistic appeal to "Justice" merely repeats Thomas More\'s sixteenth-century utopian wish.'
);

console.log('Successfully wrote chapters 24-35 of anti-duhring!');
