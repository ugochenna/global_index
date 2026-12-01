export enum Region {
  NORTH_AMERICA = 'North America',
  SOUTH_AMERICA = 'South America',
  EUROPE = 'Europe',
  AFRICA = 'Africa',
  MIDDLE_EAST = 'Middle East',
  ASIA = 'Asia',
  OCEANIA = 'Oceania'
}

export interface IndexInfo {
  name: string;          // short name shown on tabs, e.g. "FTSE 100"
  fullName: string;      // official name
  exchange: string;      // where its stocks trade
  tracks: string;        // what it follows, in plain words
  companies: string;     // e.g. "100" or "About 3,400"
  started: string;       // e.g. "1984"
  members: string[];     // well-known companies in it
  close2025: string;     // closing level on the last trading day of 2025
  close2025Date: string; // e.g. "Dec 31, 2025"
  change2025: number;    // percent change during 2025
  note?: string;         // extra context shown under the level
}

export interface Place {
  id: string;
  name: string;
  flag: string;
  region: Region;
  lat: number;
  lng: number;
  currency: {
    name: string;
    code: string;
    symbol: string;
    perUsd: string;      // units of local money for 1 U.S. dollar
    rateDate: string;
  };
  gdp: {
    trillions: number;   // current U.S. dollars
    year: string;
  };
  indexes: IndexInfo[];
  funFact: string;
  aliases?: string[];    // other names people search for, e.g. "UK"
}
