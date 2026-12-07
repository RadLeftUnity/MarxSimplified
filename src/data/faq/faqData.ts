import type { FAQItem } from './types';
import { humanNatureFaqs } from './humanNature';
import { socialismFaqs } from './socialism';
import { plannedEconomyFaqs } from './plannedEconomy';
import { theStateFaqs } from './theState';
import { stateCapitalismFaqs } from './stateCapitalism';
import { imperialismFaqs } from './imperialism';
import { anarchismFaqs } from './anarchism';
import { privatePropertyFaqs } from './privateProperty';
import { revolutionFaqs } from './revolution';
import { womenAndFamilyFaqs } from './womenAndFamily';
import { ussrFaqs } from './ussr';
import { chinaFaqs } from './china';
import { cubaFaqs } from './cuba';
import { venezuelaFaqs } from './venezuela';
import { socialistHistoryFaqs } from './socialistHistory';
import { dprkFaqs } from './dprk';
import { eastGermanyFaqs } from './eastGermany';
import { immigrationFaqs } from './immigration';

export * from './types';

export const FAQ_ITEMS: FAQItem[] = [
  ...humanNatureFaqs,
  ...socialismFaqs,
  ...plannedEconomyFaqs,
  ...theStateFaqs,
  ...stateCapitalismFaqs,
  ...imperialismFaqs,
  ...anarchismFaqs,
  ...privatePropertyFaqs,
  ...revolutionFaqs,
  ...womenAndFamilyFaqs,
  ...ussrFaqs,
  ...chinaFaqs,
  ...cubaFaqs,
  ...venezuelaFaqs,
  ...socialistHistoryFaqs,
  ...dprkFaqs,
  ...eastGermanyFaqs,
  ...immigrationFaqs,
];
