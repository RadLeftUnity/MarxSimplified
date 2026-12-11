import type { FAQItem } from './types';
import { humanNatureFaqs } from './humanNature';
import { socialismFaqs } from './socialism';
import { plannedEconomyFaqs } from './plannedEconomy';
import { theStateFaqs } from './theState';
import { stateCapitalismFaqs } from './stateCapitalism';
import { imperialismFaqs } from './imperialism';
import { palestineFaqs } from './palestine';
import { anarchismFaqs } from './anarchism';
import { privatePropertyFaqs } from './privateProperty';
import { revolutionFaqs } from './revolution';
import { religionFaqs } from './religion';
import { raceFaqs } from './race';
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
  ...palestineFaqs,
  ...anarchismFaqs,
  ...privatePropertyFaqs,
  ...revolutionFaqs,
  ...religionFaqs,
  ...raceFaqs,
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
