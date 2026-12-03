export interface CurrencyOption {
  symbol: string;
  label: string;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { symbol: '$', label: 'USD ($)' },
  { symbol: '£', label: 'GBP (£)' },
  { symbol: '€', label: 'EUR (€)' },
  { symbol: 'C$', label: 'CAD (C$)' },
  { symbol: 'A$', label: 'AUD (A$)' },
  { symbol: '¥', label: 'JPY (¥)' },
  { symbol: '₹', label: 'INR (₹)' },
];

export interface SurplusValuePreset {
  id: string;
  label: string;
  role: string;
  hours: number;
  hourlyWage: number;
  valuePerHour: number;
  constantCapital: number;
}

export const SURPLUS_VALUE_PRESETS: SurplusValuePreset[] = [
  {
    id: 'coffee-chain',
    label: 'Coffee Chain',
    role: 'Barista Shift',
    hours: 8,
    hourlyWage: 15,
    valuePerHour: 60,
    constantCapital: 115,
  },
  {
    id: 'mega-warehouse',
    label: 'Mega-Warehouse',
    role: 'Fulfillment Shift',
    hours: 10,
    hourlyWage: 19,
    valuePerHour: 95,
    constantCapital: 220,
  },
  {
    id: 'big-tech',
    label: 'Big Tech',
    role: 'Software Engineer',
    hours: 8,
    hourlyWage: 75,
    valuePerHour: 290,
    constantCapital: 45,
  },
  {
    id: 'apparel-factory',
    label: 'Apparel Factory',
    role: 'Garment Worker',
    hours: 11,
    hourlyWage: 6,
    valuePerHour: 38,
    constantCapital: 90,
  },
];
