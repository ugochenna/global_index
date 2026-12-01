import { Region } from './types';

export const GLOSSARY = [
  { term: 'Stock market index', definition: 'A number that tracks the prices of a group of stocks, to show how that part of the market is doing.' },
  { term: 'Points', definition: 'The unit an index is measured in. Every index starts from its own number, so compare percent changes, not points.' },
  { term: 'Year-end level', definition: "An index's closing level on the last trading day of the year. Levels change every trading day." },
  { term: 'Dividend', definition: 'Cash a company pays to its shareholders. A few indexes count dividends as if the cash were used to buy more shares.' },
  { term: 'Currency', definition: 'The money a country or place uses, like the euro or the Japanese yen.' },
  { term: 'Exchange rate', definition: 'How much of one currency you get for another. In this app, it shows how much local money one U.S. dollar bought.' },
  { term: 'GDP (gross domestic product)', definition: 'The value of everything a country or place produces in a year. It is a way to measure the size of an economy.' },
];

// Marker colours for each region on the globe
export const REGION_COLORS: Record<Region, string> = {
  [Region.NORTH_AMERICA]: '#3b82f6',
  [Region.SOUTH_AMERICA]: '#22c55e',
  [Region.EUROPE]: '#a855f7',
  [Region.AFRICA]: '#eab308',
  [Region.MIDDLE_EAST]: '#f97316',
  [Region.ASIA]: '#ef4444',
  [Region.OCEANIA]: '#06b6d4',
};

// Where the globe turns when a region button is pressed
export const REGION_VIEW: Record<Region, { lat: number; lng: number }> = {
  [Region.NORTH_AMERICA]: { lat: 38, lng: -100 },
  [Region.SOUTH_AMERICA]: { lat: -20, lng: -62 },
  [Region.EUROPE]: { lat: 48, lng: 8 },
  [Region.AFRICA]: { lat: 5, lng: 18 },
  [Region.MIDDLE_EAST]: { lat: 25, lng: 47 },
  [Region.ASIA]: { lat: 25, lng: 105 },
  [Region.OCEANIA]: { lat: -32, lng: 155 },
};
