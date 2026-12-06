const fs = require('fs');
const path = require('path');

const bookDir = path.join('public', 'data', 'books', 'marxism-and-the-national-question');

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

// Chapter 1: Introduction
const ch1 = readCh(1);
writeCh(
  1,
  [
    {
      id: 'mnq-1-1',
      targetText: extractPara(ch1, 'The period of counter-revolution in Russia'),
      summary: 'After the defeat of the 1905 Revolution, Tsarist reaction and bourgeois disillusionment fueled a wave of bourgeois nationalism that threatened to divide the multinational working class.',
      context: 'Stalin situates the national question concretely in the post-1905 period of reaction in the Russian Empire.',
      topics: ['Class Struggle', 'Historical Materialism', 'Imperialism and Colonialism']
    },
    {
      id: 'mnq-1-2',
      targetText: extractPara(ch1, 'At this difficult time Social-Democracy had a high mission'),
      summary: 'Social-Democracy must counter the bourgeois nationalist epidemic with proletarian internationalism and the organizational unity of workers of all nationalities.',
      context: 'Dividing workers along national lines weakens the entire proletariat against both Tsarist autocracy and the bourgeoisie.',
      topics: ['Revolutionary Strategy and Party', 'Class Struggle']
    },
    {
      id: 'mnq-1-3',
      targetText: extractPara(ch1, 'It is evident that a serious and comprehensive discussion'),
      summary: 'Combating nationalism from every quarter requires rigorous Marxist theory rather than ad-hoc compromises with bourgeois or petty-bourgeois nationalist trends.',
      context: 'This frames the purpose of Stalin\'s 1913 essay, written in Vienna with Lenin\'s encouragement.',
      topics: ['Theory and Philosophy', 'Revolutionary Strategy and Party']
    }
  ],
  'Stalin introduces the resurgence of bourgeois nationalism in Russia after the 1905 counter-revolution and calls on Social-Democracy to defend proletarian internationalism.'
);

// Chapter 2: I. THE NATION (keep mnq-2-1, add 3 more)
const ch2 = readCh(2);
const existingCh2 = JSON.parse(
  fs.readFileSync(path.join(bookDir, 'chapter2', 'chapter2-annotations.json'), 'utf8')
);
writeCh(
  2,
  [
    ...existingCh2,
    {
      id: 'mnq-2-2',
      targetText: extractPara(ch2, 'A nation is a historically constituted, stable community'),
      summary: 'Stalin\'s classic materialist definition identifies four essential, interconnected elements of a nation: common language, common territory, common economic life, and common psychological make-up manifested in a common culture.',
      context: 'All four features must be present together; the absence of any one (such as common territory or economic life) means a group does not constitute a nation in the scientific Marxist sense.',
      topics: ['Historical Materialism', 'Theory and Philosophy']
    },
    {
      id: 'mnq-2-3',
      targetText: extractPara(ch2, 'It goes without saying that a nation, like every historical'),
      summary: 'Nations are not eternal or metaphysical essences; like all historical formations, they emerge under definite material conditions and will eventually be superseded.',
      context: 'This dialectical approach prevents treating national identity as fixed or primordial.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    },
    {
      id: 'mnq-2-4',
      targetText: extractPara(ch2, 'Thus this theory, stitched together by idealistic threads'),
      summary: 'Stalin concludes his critique of Otto Bauer\'s Austro-Marxist theory, which reduced the nation to a mystical "community of character" detached from real territory and economic life.',
      context: 'Replacing material conditions with psychological idealism leads directly to the reactionary program of cultural-national autonomy.',
      topics: ['Idealism', 'Reform and Revisionism', 'Historical Materialism']
    }
  ],
  null
);

// Chapter 3: II. THE NATIONAL MOVEMENT
const ch3 = readCh(3);
writeCh(
  3,
  [
    {
      id: 'mnq-3-1',
      targetText: extractPara(ch3, 'A nation is not merely a historical category'),
      summary: 'Nations and national states are historical products of rising capitalism, which breaks down feudal fragmentation to forge unified domestic markets.',
      context: 'In Western Europe, rising bourgeoisies created centralized national states, whereas in Eastern Europe multinational empires emerged.',
      topics: ['Historical Materialism', 'Political Economy']
    },
    {
      id: 'mnq-3-2',
      targetText: extractPara(ch3, 'This creates a serious obstacle to the cause of uniting the'),
      summary: 'National oppression by dominant-nation regimes drives oppressed workers into the arms of their own bourgeoisie, obstructing international working-class solidarity.',
      context: 'Stalin explains why fighting national oppression is essential for proletarian unity, not a distraction from class struggle.',
      topics: ['Class Struggle', 'Imperialism and Colonialism']
    },
    {
      id: 'mnq-3-3',
      targetText: extractPara(ch3, 'The fate of a national movement, which is essentially a bourgeois'),
      summary: 'National movements under capitalism are fundamentally led by bourgeois market interests; complete national peace is achievable only with the overthrow of capitalism and the triumph of socialism.',
      context: 'Even under capitalism, however, consistent democracy can minimize national friction and create freer conditions for class struggle.',
      topics: ['Class Struggle', 'Socialist Construction', 'Historical Materialism']
    }
  ],
  'Stalin traces the rise of nations to the epoch of emerging capitalism and explains how national oppression fuels bourgeois nationalism among oppressed peoples, obscuring class lines.'
);

// Chapter 4: III. PRESENTATION OF THE QUESTION
const ch4 = readCh(4);
writeCh(
  4,
  [
    {
      id: 'mnq-4-1',
      targetText: extractPara(ch4, 'A nation has the right freely to determine'),
      summary: 'Marxists uphold the unconditional right of nations to self-determination, including political secession, while distinguishing the right itself from whether secession is progressive in a given conjuncture.',
      context: 'Supporting the right of self-determination removes distrust between workers of oppressing and oppressed nations.',
      topics: ['Imperialism and Colonialism', 'Revolutionary Strategy and Party']
    },
    {
      id: 'mnq-4-2',
      targetText: extractPara(ch4, 'The economic, political and cultural conditions of a given'),
      summary: 'Because every nation develops under unique concrete conditions, Marxist strategy rejects universal, abstract formulas in favor of dialectical analysis of each specific case.',
      context: 'Copying Austrian Social-Democracy\'s national program mechanically into Tsarist Russia ignores fundamentally different historical realities.',
      topics: ['Dialectics and Philosophy', 'Revolutionary Strategy and Party']
    },
    {
      id: 'mnq-4-3',
      targetText: extractPara(ch4, 'To repeat: the concrete historical conditions as the starting'),
      summary: 'Stalin summarizes the Marxist method on the national question: anchor every tactical position in concrete historical conditions and dialectical development.',
      context: 'This methodological rule remains central to Marxist-Leninist approaches to national liberation.',
      topics: ['Dialectics and Philosophy', 'Historical Materialism']
    }
  ],
  'Stalin defends the right of nations to self-determination while insisting on a concrete, dialectical analysis of each nation\'s specific economic, political, and cultural conditions.'
);

// Chapter 5: IV. CULTURAL-NATIONAL AUTONOMY
const ch5 = readCh(5);
writeCh(
  5,
  [
    {
      id: 'mnq-5-1',
      targetText: extractPara(ch5, 'The starting point of national autonomy is the conception'),
      summary: 'Austro-Marxist cultural-national autonomy treats the nation as an extraterritorial union of individuals, severing nationality from its real territorial and economic base.',
      context: 'This idealist conception turns workers into members of state-sanctioned national corporations regardless of where they live and work.',
      topics: ['Reform and Revisionism', 'Idealism', 'Historical Materialism']
    },
    {
      id: 'mnq-5-2',
      targetText: extractPara(ch5, 'The first thing that strikes the eye is the entirely inexplicable'),
      summary: 'Otto Bauer quietly substituted limited "cultural-national autonomy" within the Austro-Hungarian Empire for the democratic right of nations to political self-determination.',
      context: 'This reformist compromise preserved imperial rule while offering purely cultural concessions.',
      topics: ['Reform and Revisionism', 'Imperialism and Colonialism']
    },
    {
      id: 'mnq-5-3',
      targetText: extractPara(ch5, 'It will be seen from the foregoing that cultural-national'),
      summary: 'Far from resolving national conflict, cultural-national autonomy entrenches national barriers, splits the labor movement along ethnic lines, and places workers under the cultural leadership of their own bourgeoisie.',
      context: 'Stalin warns that organizing schools, unions, and institutions on purely national lines destroys proletarian internationalism.',
      topics: ['Class Struggle', 'Reform and Revisionism', 'Revolutionary Strategy and Party']
    }
  ],
  'Stalin dismantles the Austro-Marxist program of cultural-national autonomy, showing that it substitutes idealist extraterritoriality for political self-determination and divides the working class.'
);

// Chapter 6: V. THE BUND, ITS NATIONALISM, ITS SEPARATISM
const ch6 = readCh(6);
writeCh(
  6,
  [
    {
      id: 'mnq-6-1',
      targetText: extractPara(ch6, 'Obviously, it is not a question of "institutions,"'),
      summary: 'Without genuine political democracy in the state as a whole, paper guarantees of "cultural institutions" cannot protect oppressed nationalities from autocratic repression.',
      context: 'Stalin argues that the struggle for full democratization of the state is primary.',
      topics: ['Democracy and Elections', 'The State and Dictatorship of the Proletariat']
    },
    {
      id: 'mnq-6-2',
      targetText: extractPara(ch6, 'Comrade Plekhanov was right a thousand times over when he'),
      summary: 'By demanding separate national organization inside the Russian Social-Democratic Labour Party, the Bund subordinated socialist class unity to petty-bourgeois nationalism.',
      context: 'Stalin cites Plekhanov\'s critique to show how organizational federalism weakens revolutionary discipline.',
      topics: ['Revolutionary Strategy and Party', 'Reform and Revisionism', 'Class Struggle']
    },
    {
      id: 'mnq-6-3',
      targetText: extractPara(ch6, 'Thus the idea of cultural-national autonomy, the atmosphere'),
      summary: 'In Tsarist Russia, the Bund\'s adoption of cultural-national autonomy proved even more divisive than in Austria, fostering organizational separatism and mutual distrust among workers.',
      context: 'National segregation in party and trade-union structures undermines unified struggle against Tsarism.',
      topics: ['Class Struggle', 'Revolutionary Strategy and Party']
    }
  ],
  'Stalin critiques the Jewish Bund\'s adoption of cultural-national autonomy and organizational separatism, demonstrating how adapting socialism to nationalism splinters the revolutionary movement.'
);

// Chapter 7: VI. THE CAUCASIANS, THE CONFERENCE OF THE LIQUIDATORS
const ch7 = readCh(7);
writeCh(
  7,
  [
    {
      id: 'mnq-7-1',
      targetText: extractPara(ch7, 'We spoke above of the waverings of one section'),
      summary: 'Certain Caucasian Mensheviks succumbed to the nationalist wave and imported the Bund\'s cultural-national autonomy into a region of extraordinary ethnic complexity.',
      context: 'In the Caucasus, where dozens of nationalities lived intermingled, territorial autonomy and class unity were essential.',
      topics: ['Reform and Revisionism', 'Class Struggle']
    },
    {
      id: 'mnq-7-2',
      targetText: extractPara(ch7, 'But, easy though it was to adopt national autonomy'),
      summary: 'Imposing national-cultural segregation in the Caucasus threatened to dismantle years of joint internationalist organizing built by Georgian, Armenian, Russian, and Azerbaijani workers.',
      context: 'Stalin appeals to the lived internationalist traditions of the Caucasian proletariat.',
      topics: ['Class Struggle', 'Revolutionary Strategy and Party']
    }
  ],
  'Stalin criticizes Caucasian Mensheviks for embracing cultural-national autonomy, warning that it would wreck the hard-won internationalist unity of the multinational Caucasian working class.'
);

// Chapter 8: * * * (Liquidators' Conference)
const ch8 = readCh(8);
writeCh(
  8,
  [
    {
      id: 'mnq-8-1',
      targetText: extractPara(ch8, 'While the Caucasians are settling the national'),
      summary: 'Stalin exposes how the Menshevik Liquidators\' 1912 conference capitulated to the Bund\'s nationalism without principled theoretical debate.',
      context: 'Opportunist blocs sacrifice Marxist program principles for temporary factional alliances.',
      topics: ['Reform and Revisionism', 'Revolutionary Strategy and Party']
    },
    {
      id: 'mnq-8-2',
      targetText: extractPara(ch8, 'All it could do was to squirm before the Bund'),
      summary: 'By endorsing cultural-national autonomy as compatible with the party program, the Liquidators abandoned internationalist principles for unprincipled factional compromise.',
      context: 'This contrasts Menshevik conciliationism with Bolshevik programmatic clarity.',
      topics: ['Reform and Revisionism', 'Revolutionary Strategy and Party']
    }
  ],
  'Stalin exposes the opportunism of the Menshevik Liquidators\' conference, which bowed to Bundist and Caucasian nationalist demands without defending Marxist internationalism.'
);

// Chapter 9: VII. THE NATIONAL QUESTION IN RUSSIA
const ch9 = readCh(9);
writeCh(
  9,
  [
    {
      id: 'mnq-9-1',
      targetText: extractPara(ch9, 'The advantage of regional autonomy consists, first of all'),
      summary: 'Stalin outlines the Bolshevik alternative to cultural-national autonomy: democratic regional autonomy based on real territories and populations, paired with full equal rights for all languages and cultures.',
      context: 'Territorial regional autonomy unites all residents of a region democratically rather than sorting citizens into rival national-cultural silos.',
      topics: ['The State and Dictatorship of the Proletariat', 'Democracy and Elections', 'Revolutionary Strategy and Party']
    },
    {
      id: 'mnq-9-2',
      targetText: extractPara(ch9, 'To unite locally the workers of all nationalities of Russia'),
      summary: 'The organizational cornerstone of the Bolshevik solution is uniting workers of every nationality into single local party branches, unions, and cooperatives within one unified party.',
      context: 'Organizational unity at the point of production and struggle is the material guarantee of proletarian internationalism.',
      topics: ['Revolutionary Strategy and Party', 'Class Struggle']
    },
    {
      id: 'mnq-9-3',
      targetText: extractPara(ch9, 'Thus, the principle of international solidarity of the'),
      summary: 'Stalin concludes that proletarian international solidarity, combined with the right to self-determination, regional autonomy, and full equality of nations, is the only coherent Marxist solution.',
      context: 'This programmatic framework directly guided Bolshevik policy in 1917 and the founding of the USSR.',
      topics: ['Revolutionary Strategy and Party', 'Class Struggle', 'Imperialism and Colonialism']
    }
  ],
  'Stalin presents the positive Bolshevik program on the national question: the right of self-determination, democratic regional autonomy, full equality of nations and languages, and unified internationalist workers\' organizations.'
);

console.log('Successfully wrote all 9 chapters of marxism-and-the-national-question!');
