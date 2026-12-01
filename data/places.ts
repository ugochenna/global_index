import { Place, Region } from '../types';

// Checked facts. Index levels are closing levels on the last trading day of 2025.
// Exchange rates: local money for 1 U.S. dollar at the end of 2025. GDP: World Bank, 2025, current U.S. dollars (UAE: IMF World Economic Outlook, 2025, because the World Bank has no 2025 figure for it yet).
// Update the levels, rates and GDP once a year.
export const PLACES: Place[] = [
  {
    "id": "usa",
    "name": "United States",
    "flag": "🇺🇸",
    "region": Region.NORTH_AMERICA,
    "lat": 39.8,
    "lng": -98.5,
    "currency": {
      "name": "U.S. dollar",
      "code": "USD",
      "symbol": "US$",
      "perUsd": "1",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 30.77,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Dow",
        "fullName": "Dow Jones Industrial Average",
        "exchange": "New York Stock Exchange (NYSE) and Nasdaq",
        "tracks": "30 large, well-known U.S. companies. A stock with a higher share price counts more.",
        "companies": "30",
        "started": "1896",
        "members": [
          "Apple",
          "Walt Disney",
          "McDonald's"
        ],
        "close2025": "48,063.29",
        "close2025Date": "Dec 31, 2025",
        "change2025": 12.97
      },
      {
        "name": "S&P 500",
        "fullName": "S&P 500",
        "exchange": "New York Stock Exchange (NYSE) and Nasdaq",
        "tracks": "About 500 of the largest U.S. companies. Bigger companies count more.",
        "companies": "About 500",
        "started": "1957",
        "members": [
          "Apple",
          "Nike",
          "Netflix"
        ],
        "close2025": "6,845.50",
        "close2025Date": "Dec 31, 2025",
        "change2025": 16.39
      },
      {
        "name": "Nasdaq",
        "fullName": "Nasdaq Composite",
        "exchange": "Nasdaq Stock Market",
        "tracks": "Nearly all the stocks listed on the Nasdaq exchange, big and small, with many technology companies.",
        "companies": "About 3,400",
        "started": "1971",
        "members": [
          "Apple",
          "Nvidia",
          "Netflix"
        ],
        "close2025": "23,241.99",
        "close2025Date": "Dec 31, 2025",
        "change2025": 20.36
      }
    ],
    "funFact": "The Dow began in 1896 with just 12 companies. Today it has 30, including Apple.",
    "aliases": [
      "USA",
      "US",
      "America"
    ]
  },
  {
    "id": "can",
    "name": "Canada",
    "flag": "🇨🇦",
    "region": Region.NORTH_AMERICA,
    "lat": 56.1,
    "lng": -106.3,
    "currency": {
      "name": "Canadian dollar",
      "code": "CAD",
      "symbol": "C$",
      "perUsd": "1.37",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 2.32,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "S&P/TSX Composite",
        "fullName": "S&P/TSX Composite Index",
        "exchange": "Toronto Stock Exchange",
        "tracks": "The biggest companies on the Toronto Stock Exchange. Banks, mining and energy companies make up a large share.",
        "companies": "About 215",
        "started": "1977",
        "members": [
          "Shopify",
          "Air Canada",
          "Couche-Tard (Circle K)"
        ],
        "close2025": "31,712.76",
        "close2025Date": "Dec 31, 2025",
        "change2025": 28.2467
      }
    ],
    "funFact": "In 1977 the Toronto Stock Exchange launched the world’s first computer-assisted trading system."
  },
  {
    "id": "mex",
    "name": "Mexico",
    "flag": "🇲🇽",
    "region": Region.NORTH_AMERICA,
    "lat": 23.6,
    "lng": -102.5,
    "currency": {
      "name": "Mexican peso",
      "code": "MXN",
      "symbol": "Mex$",
      "perUsd": "18.01",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.83,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "S&P/BMV IPC",
        "fullName": "S&P/BMV IPC",
        "exchange": "Mexican Stock Exchange (BMV), Mexico City",
        "tracks": "35 of the largest and most traded companies on the Mexican Stock Exchange.",
        "companies": "35",
        "started": "1978",
        "members": [
          "Walmart de México",
          "Grupo Bimbo",
          "América Móvil (Telcel)"
        ],
        "close2025": "64,308.29",
        "close2025Date": "Dec 31, 2025",
        "change2025": 29.88
      }
    ],
    "funFact": "IPC is short for Índice de Precios y Cotizaciones, Spanish for “Price and Quotation Index.”"
  },
  {
    "id": "bra",
    "name": "Brazil",
    "flag": "🇧🇷",
    "region": Region.SOUTH_AMERICA,
    "lat": -14.2,
    "lng": -51.9,
    "currency": {
      "name": "Brazilian real",
      "code": "BRL",
      "symbol": "R$",
      "perUsd": "5.48",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 2.28,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Ibovespa",
        "fullName": "Índice Bovespa (Ibovespa B3)",
        "exchange": "B3, São Paulo",
        "tracks": "The most traded Brazilian stocks on B3, Brazil’s stock exchange.",
        "companies": "About 75",
        "started": "1968",
        "members": [
          "Petrobras",
          "Vale",
          "Embraer"
        ],
        "close2025": "161,125.37",
        "close2025Date": "Dec 30, 2025",
        "change2025": 33.95,
        "note": "This index also counts dividends (cash companies pay their shareholders), as if the cash were used to buy more shares. Most indexes count only price changes, so this one’s yearly change is a bit bigger than a prices-only version would be."
      }
    ],
    "funFact": "Because of very high inflation in the 1980s and 1990s, the Ibovespa’s points were divided down 11 times to keep the numbers manageable."
  },
  {
    "id": "arg",
    "name": "Argentina",
    "flag": "🇦🇷",
    "region": Region.SOUTH_AMERICA,
    "lat": -38.4,
    "lng": -63.6,
    "currency": {
      "name": "Argentine peso",
      "code": "ARS",
      "symbol": "",
      "perUsd": "1,459",
      "rateDate": "Dec 30, 2025"
    },
    "gdp": {
      "trillions": 0.683,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Merval",
        "fullName": "MSCI Merval Index",
        "exchange": "BYMA (Bolsas y Mercados Argentinos), Buenos Aires",
        "tracks": "The largest and most traded Argentine stocks.",
        "companies": "About 20",
        "started": "1986",
        "members": [
          "YPF",
          "Grupo Financiero Galicia",
          "Pampa Energía"
        ],
        "close2025": "3,051,616.75",
        "close2025Date": "Dec 30, 2025",
        "change2025": 20.44,
        "note": "This 2025 level is from the old version of the index, run by S&P. In October 2026 a different index company, MSCI, took over and restarted the Merval at 100,000 points, so newer levels look very different."
      }
    ],
    "funFact": "Because of Argentina’s high inflation, the Merval climbed from 0.01 in 1986 into the millions of points."
  },
  {
    "id": "col",
    "name": "Colombia",
    "flag": "🇨🇴",
    "region": Region.SOUTH_AMERICA,
    "lat": 4.6,
    "lng": -74.1,
    "currency": {
      "name": "Colombian peso",
      "code": "COP",
      "symbol": "",
      "perUsd": "3,757",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.457,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "COLCAP",
        "fullName": "MSCI COLCAP Index",
        "exchange": "Colombian Stock Exchange (bvc), Bogotá",
        "tracks": "The main Colombian stocks on the Colombian Stock Exchange.",
        "companies": "About 20",
        "started": "2008",
        "members": [
          "Grupo Cibest (Bancolombia)",
          "Ecopetrol",
          "ISA"
        ],
        "close2025": "2,068.01",
        "close2025Date": "Dec 30, 2025",
        "change2025": 49.9
      }
    ],
    "funFact": "Colombia’s stock exchange is owned by nuam, a company that also owns the stock exchanges of Santiago (Chile) and Lima (Peru)."
  },
  {
    "id": "chl",
    "name": "Chile",
    "flag": "🇨🇱",
    "region": Region.SOUTH_AMERICA,
    "lat": -35.6,
    "lng": -71.5,
    "currency": {
      "name": "Chilean peso",
      "code": "CLP",
      "symbol": "",
      "perUsd": "911",
      "rateDate": "Dec 30, 2025"
    },
    "gdp": {
      "trillions": 0.357,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "IPSA",
        "fullName": "MSCI IPSA Index",
        "exchange": "Santiago Stock Exchange",
        "tracks": "The largest and most traded stocks on the Santiago Stock Exchange.",
        "companies": "About 30",
        "started": "1977",
        "members": [
          "LATAM Airlines",
          "Falabella",
          "Cencosud"
        ],
        "close2025": "10,481.47",
        "close2025Date": "Dec 30, 2025",
        "change2025": 56.21
      }
    ],
    "funFact": "IPSA stands for Índice de Precio Selectivo de Acciones, Spanish for “Selective Stock Price Index,” because it includes only a select group of Chile’s biggest stocks."
  },
  {
    "id": "gbr",
    "name": "United Kingdom",
    "flag": "🇬🇧",
    "region": Region.EUROPE,
    "lat": 55.3,
    "lng": -3.4,
    "currency": {
      "name": "British pound",
      "code": "GBP",
      "symbol": "£",
      "perUsd": "0.74",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 4.0,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "FTSE 100",
        "fullName": "FTSE 100 Index",
        "exchange": "London Stock Exchange",
        "tracks": "The 100 biggest companies listed in London. The list is reviewed every three months.",
        "companies": "100",
        "started": "1984",
        "members": [
          "Tesco",
          "Unilever",
          "Shell"
        ],
        "close2025": "9,931.38",
        "close2025Date": "Dec 31, 2025",
        "change2025": 21.51
      }
    ],
    "funFact": "FTSE comes from the Financial Times and the Stock Exchange, which ran the index together. That is why people in Britain call it “the Footsie.”",
    "aliases": [
      "UK",
      "Britain",
      "Great Britain",
      "England",
      "Footsie"
    ]
  },
  {
    "id": "deu",
    "name": "Germany",
    "flag": "🇩🇪",
    "region": Region.EUROPE,
    "lat": 51.1,
    "lng": 10.4,
    "currency": {
      "name": "Euro",
      "code": "EUR",
      "symbol": "€",
      "perUsd": "0.85",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 5.05,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "DAX",
        "fullName": "DAX (Deutscher Aktienindex)",
        "exchange": "Frankfurt Stock Exchange",
        "tracks": "The 40 largest companies on the Frankfurt Stock Exchange.",
        "companies": "40",
        "started": "1988",
        "members": [
          "Adidas",
          "BMW",
          "Mercedes-Benz"
        ],
        "close2025": "24,490.41",
        "close2025Date": "Dec 30, 2025",
        "change2025": 23.01,
        "note": "This index also counts dividends (cash companies pay their shareholders), as if the cash were used to buy more shares. Most indexes count only price changes, so this one’s yearly change is a bit bigger than a prices-only version would be."
      }
    ],
    "funFact": "The DAX had 30 companies until 2021, when it grew to 40."
  },
  {
    "id": "fra",
    "name": "France",
    "flag": "🇫🇷",
    "region": Region.EUROPE,
    "lat": 46.2,
    "lng": 2.2,
    "currency": {
      "name": "Euro",
      "code": "EUR",
      "symbol": "€",
      "perUsd": "0.85",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 3.37,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "CAC 40",
        "fullName": "CAC 40",
        "exchange": "Euronext Paris",
        "tracks": "40 of the largest and most traded companies on the Paris stock exchange.",
        "companies": "40",
        "started": "1988",
        "members": [
          "L'Oréal",
          "LVMH",
          "Airbus"
        ],
        "close2025": "8,149.50",
        "close2025Date": "Dec 31, 2025",
        "change2025": 10.42
      }
    ],
    "funFact": "CAC stands for Cotation Assistée en Continu, the name of the Paris exchange’s early computer trading system."
  },
  {
    "id": "ita",
    "name": "Italy",
    "flag": "🇮🇹",
    "region": Region.EUROPE,
    "lat": 41.9,
    "lng": 12.6,
    "currency": {
      "name": "Euro",
      "code": "EUR",
      "symbol": "€",
      "perUsd": "0.85",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 2.55,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "FTSE MIB",
        "fullName": "FTSE MIB Index",
        "exchange": "Borsa Italiana, Milan",
        "tracks": "40 large, heavily traded Italian companies.",
        "companies": "40",
        "started": "2003",
        "members": [
          "Ferrari",
          "Moncler",
          "Stellantis"
        ],
        "close2025": "44,944.54",
        "close2025Date": "Dec 30, 2025",
        "change2025": 31.47
      }
    ],
    "funFact": "Italy’s stock exchange stands on Piazza Affari (“Business Square”) in Milan, so Italians often say “Piazza Affari” when they mean the stock market."
  },
  {
    "id": "esp",
    "name": "Spain",
    "flag": "🇪🇸",
    "region": Region.EUROPE,
    "lat": 40.4,
    "lng": -3.7,
    "currency": {
      "name": "Euro",
      "code": "EUR",
      "symbol": "€",
      "perUsd": "0.85",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.91,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "IBEX 35",
        "fullName": "IBEX 35",
        "exchange": "Spanish stock market (Bolsa de Madrid)",
        "tracks": "The 35 most traded Spanish stocks.",
        "companies": "35",
        "started": "1992",
        "members": [
          "Inditex (Zara)",
          "Banco Santander",
          "Telefónica"
        ],
        "close2025": "17,307.80",
        "close2025Date": "Dec 31, 2025",
        "change2025": 49.27
      }
    ],
    "funFact": "Most big indexes pick their companies mainly by size. The IBEX 35 picks them mainly by how much their shares are traded."
  },
  {
    "id": "nld",
    "name": "Netherlands",
    "flag": "🇳🇱",
    "region": Region.EUROPE,
    "lat": 52.1,
    "lng": 5.3,
    "currency": {
      "name": "Euro",
      "code": "EUR",
      "symbol": "€",
      "perUsd": "0.85",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.33,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "AEX",
        "fullName": "AEX Index (Amsterdam Exchange Index)",
        "exchange": "Euronext Amsterdam",
        "tracks": "The largest companies on the Amsterdam stock exchange.",
        "companies": "About 30",
        "started": "1983",
        "members": [
          "ASML",
          "Philips",
          "Universal Music Group"
        ],
        "close2025": "951.29",
        "close2025Date": "Dec 31, 2025",
        "change2025": 8.27
      }
    ],
    "funFact": "Amsterdam is often called the world’s oldest stock exchange. It grew up around trading in shares of the Dutch East India Company, which in 1602 became the first company to sell shares that anyone could buy.",
    "aliases": [
      "Holland"
    ]
  },
  {
    "id": "che",
    "name": "Switzerland",
    "flag": "🇨🇭",
    "region": Region.EUROPE,
    "lat": 46.8,
    "lng": 8.2,
    "currency": {
      "name": "Swiss franc",
      "code": "CHF",
      "symbol": "Fr.",
      "perUsd": "0.79",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.04,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "SMI",
        "fullName": "Swiss Market Index",
        "exchange": "SIX Swiss Exchange, Zurich",
        "tracks": "The 20 biggest Swiss companies, which make up most of the value of the Swiss stock market.",
        "companies": "20",
        "started": "1988",
        "members": [
          "Nestlé",
          "Logitech",
          "Novartis"
        ],
        "close2025": "13,267.48",
        "close2025Date": "Dec 30, 2025",
        "change2025": 14.37
      }
    ],
    "funFact": "No company may be more than 18% of the SMI. Without that rule, giants like Nestlé, Novartis and Roche would dominate the index."
  },
  {
    "id": "nga",
    "name": "Nigeria",
    "flag": "🇳🇬",
    "region": Region.AFRICA,
    "lat": 9.0,
    "lng": 8.6,
    "currency": {
      "name": "Nigerian naira",
      "code": "NGN",
      "symbol": "₦",
      "perUsd": "1,435",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.291,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "NGX All-Share",
        "fullName": "NGX All-Share Index",
        "exchange": "Nigerian Exchange (NGX), Lagos",
        "tracks": "Nigeria’s whole stock market: essentially every share listed on the Nigerian Exchange.",
        "companies": "About 150",
        "started": "1984",
        "members": [
          "MTN Nigeria",
          "Dangote Cement",
          "Nestlé Nigeria"
        ],
        "close2025": "155,613.03",
        "close2025Date": "Dec 31, 2025",
        "change2025": 51.19
      }
    ],
    "funFact": "The All-Share Index first closed above 200,000 points in March 2026."
  },
  {
    "id": "zaf",
    "name": "South Africa",
    "flag": "🇿🇦",
    "region": Region.AFRICA,
    "lat": -30.5,
    "lng": 22.9,
    "currency": {
      "name": "South African rand",
      "code": "ZAR",
      "symbol": "R",
      "perUsd": "16.55",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.427,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "JSE Top 40",
        "fullName": "FTSE/JSE Top 40 Index",
        "exchange": "Johannesburg Stock Exchange (JSE)",
        "tracks": "The 40 biggest companies on the Johannesburg Stock Exchange.",
        "companies": "40",
        "started": "2002",
        "members": [
          "Naspers",
          "MTN Group",
          "Capitec"
        ],
        "close2025": "107,977.90",
        "close2025Date": "Dec 31, 2025",
        "change2025": 43.24
      }
    ],
    "funFact": "The Johannesburg Stock Exchange was founded in 1887, the year after gold was discovered nearby. It is the largest stock exchange in Africa."
  },
  {
    "id": "egy",
    "name": "Egypt",
    "flag": "🇪🇬",
    "region": Region.AFRICA,
    "lat": 26.8,
    "lng": 30.8,
    "currency": {
      "name": "Egyptian pound",
      "code": "EGP",
      "symbol": "E£",
      "perUsd": "47.67",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.365,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "EGX30",
        "fullName": "EGX30 Index",
        "exchange": "Egyptian Exchange (EGX), Cairo",
        "tracks": "The 30 top companies on the Egyptian Exchange, chosen by size and how much they trade.",
        "companies": "30",
        "started": "2003",
        "members": [
          "Commercial International Bank (CIB)",
          "Telecom Egypt",
          "Talaat Moustafa Group"
        ],
        "close2025": "41,828.97",
        "close2025Date": "Dec 31, 2025",
        "change2025": 40.65
      }
    ],
    "funFact": "Egypt’s stock market traces its roots to the Alexandria Stock Exchange, set up in 1883, one of the oldest in Africa and the Middle East."
  },
  {
    "id": "mar",
    "name": "Morocco",
    "flag": "🇲🇦",
    "region": Region.AFRICA,
    "lat": 31.8,
    "lng": -7.1,
    "currency": {
      "name": "Moroccan dirham",
      "code": "MAD",
      "symbol": "DH",
      "perUsd": "9.13",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.182,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "MASI",
        "fullName": "Moroccan All Shares Index",
        "exchange": "Casablanca Stock Exchange",
        "tracks": "Every share listed on the Casablanca Stock Exchange.",
        "companies": "About 80",
        "started": "2002",
        "members": [
          "Maroc Telecom",
          "Attijariwafa Bank",
          "Oulmès"
        ],
        "close2025": "18,846.35",
        "close2025Date": "Dec 31, 2025",
        "change2025": 27.57
      }
    ],
    "funFact": "The Casablanca Stock Exchange dates back to 1929. Its MASI index includes every share listed there, from banks to bottled-water makers."
  },
  {
    "id": "sau",
    "name": "Saudi Arabia",
    "flag": "🇸🇦",
    "region": Region.MIDDLE_EAST,
    "lat": 23.8,
    "lng": 45.0,
    "currency": {
      "name": "Saudi riyal",
      "code": "SAR",
      "symbol": "",
      "perUsd": "3.75",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.28,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "TASI",
        "fullName": "Tadawul All Share Index",
        "exchange": "Saudi Exchange (Tadawul), Riyadh",
        "tracks": "The companies listed on the Saudi Exchange’s Main Market.",
        "companies": "About 270",
        "started": "1985",
        "members": [
          "Saudi Aramco",
          "stc (Saudi Telecom)",
          "Jarir"
        ],
        "close2025": "10,490.69",
        "close2025Date": "Dec 31, 2025",
        "change2025": -12.84
      }
    ],
    "funFact": "Saudi Arabia’s stock market trades Sunday through Thursday, not Monday through Friday."
  },
  {
    "id": "are",
    "name": "United Arab Emirates",
    "flag": "🇦🇪",
    "region": Region.MIDDLE_EAST,
    "lat": 23.4,
    "lng": 53.8,
    "currency": {
      "name": "UAE dirham",
      "code": "AED",
      "symbol": "",
      "perUsd": "3.67",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.614,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "FTSE ADX General",
        "fullName": "FTSE ADX General Index",
        "exchange": "Abu Dhabi Securities Exchange (ADX)",
        "tracks": "The main companies listed on the Abu Dhabi Securities Exchange.",
        "companies": "About 70",
        "started": "Early 2000s",
        "members": [
          "e& (Etisalat)",
          "First Abu Dhabi Bank",
          "ADNOC Drilling"
        ],
        "close2025": "9,992.72",
        "close2025Date": "Dec 31, 2025",
        "change2025": 6.09
      },
      {
        "name": "DFM General",
        "fullName": "DFM General Index",
        "exchange": "Dubai Financial Market (DFM)",
        "tracks": "The main companies listed on the Dubai Financial Market.",
        "companies": "About 40",
        "started": "2003",
        "members": [
          "Emaar Properties",
          "Talabat",
          "Air Arabia"
        ],
        "close2025": "6,047.09",
        "close2025Date": "Dec 31, 2025",
        "change2025": 17.22
      }
    ],
    "funFact": "The UAE has two main stock exchanges, one in Abu Dhabi and one in Dubai. In 2022, both switched to a Monday-to-Friday trading week.",
    "aliases": [
      "UAE",
      "Dubai",
      "Abu Dhabi",
      "Emirates"
    ]
  },
  {
    "id": "jpn",
    "name": "Japan",
    "flag": "🇯🇵",
    "region": Region.ASIA,
    "lat": 36.2,
    "lng": 138.2,
    "currency": {
      "name": "Japanese yen",
      "code": "JPY",
      "symbol": "¥",
      "perUsd": "156.80",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 4.44,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Nikkei 225",
        "fullName": "Nikkei Stock Average (Nikkei 225)",
        "exchange": "Tokyo Stock Exchange",
        "tracks": "225 big Japanese companies. Like the Dow, a stock with a higher share price counts more.",
        "companies": "225",
        "started": "1950",
        "members": [
          "Toyota",
          "Sony",
          "Nintendo"
        ],
        "close2025": "50,339.48",
        "close2025Date": "Dec 30, 2025",
        "change2025": 26.18
      }
    ],
    "funFact": "The Nikkei’s record close of 38,915.87, set in December 1989, stood for 34 years. It was not beaten until February 2024."
  },
  {
    "id": "chn",
    "name": "China",
    "flag": "🇨🇳",
    "region": Region.ASIA,
    "lat": 35.8,
    "lng": 104.1,
    "currency": {
      "name": "Chinese yuan (renminbi)",
      "code": "CNY",
      "symbol": "¥",
      "perUsd": "6.99",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 19.5,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Shanghai Composite",
        "fullName": "SSE Composite Index",
        "exchange": "Shanghai Stock Exchange",
        "tracks": "Almost every stock that trades on the Shanghai Stock Exchange.",
        "companies": "About 2,240",
        "started": "1991",
        "members": [
          "China Mobile",
          "Haier",
          "ICBC (Industrial and Commercial Bank of China)"
        ],
        "close2025": "3,968.84",
        "close2025Date": "Dec 31, 2025",
        "change2025": 18.41
      }
    ],
    "funFact": "The index was first published in 1991, but it counts from a starting value of 100 on December 19, 1990, the day the modern Shanghai Stock Exchange opened."
  },
  {
    "id": "hkg",
    "name": "Hong Kong",
    "flag": "🇭🇰",
    "region": Region.ASIA,
    "lat": 22.3,
    "lng": 114.2,
    "currency": {
      "name": "Hong Kong dollar",
      "code": "HKD",
      "symbol": "HK$",
      "perUsd": "7.78",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.427,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Hang Seng",
        "fullName": "Hang Seng Index",
        "exchange": "Hong Kong Stock Exchange (HKEX)",
        "tracks": "The biggest and most traded companies on Hong Kong’s stock exchange. Most are mainland Chinese companies.",
        "companies": "95",
        "started": "1969",
        "members": [
          "Tencent",
          "Xiaomi",
          "Pop Mart"
        ],
        "close2025": "25,630.54",
        "close2025Date": "Dec 31, 2025",
        "change2025": 27.77
      }
    ],
    "funFact": "Four companies have been in the Hang Seng Index since it began in 1969: HSBC, CLP, Power Assets and the Hong Kong and China Gas Company.",
    "aliases": [
      "HK"
    ]
  },
  {
    "id": "ind",
    "name": "India",
    "flag": "🇮🇳",
    "region": Region.ASIA,
    "lat": 20.5,
    "lng": 78.9,
    "currency": {
      "name": "Indian rupee",
      "code": "INR",
      "symbol": "₹",
      "perUsd": "89.84",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 3.96,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "Nifty 50",
        "fullName": "NIFTY 50",
        "exchange": "National Stock Exchange of India (NSE), Mumbai",
        "tracks": "50 of India’s largest, most traded companies on the NSE.",
        "companies": "50",
        "started": "1996",
        "members": [
          "Reliance Industries",
          "Infosys",
          "Nestlé India"
        ],
        "close2025": "26,129.60",
        "close2025Date": "Dec 31, 2025",
        "change2025": 10.51
      },
      {
        "name": "Sensex",
        "fullName": "BSE SENSEX",
        "exchange": "BSE (Bombay Stock Exchange), Mumbai",
        "tracks": "30 large, well-established companies on the BSE.",
        "companies": "30",
        "started": "1986",
        "members": [
          "HDFC Bank",
          "Tata Consultancy Services",
          "Maruti Suzuki"
        ],
        "close2025": "85,220.60",
        "close2025Date": "Dec 31, 2025",
        "change2025": 9.06
      }
    ],
    "funFact": "BSE in Mumbai was founded in 1875 and calls itself Asia’s first stock exchange."
  },
  {
    "id": "kor",
    "name": "South Korea",
    "flag": "🇰🇷",
    "region": Region.ASIA,
    "lat": 35.9,
    "lng": 127.8,
    "currency": {
      "name": "South Korean won",
      "code": "KRW",
      "symbol": "₩",
      "perUsd": "1,445",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.87,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "KOSPI",
        "fullName": "Korea Composite Stock Price Index (KOSPI)",
        "exchange": "Korea Exchange, Seoul",
        "tracks": "Nearly every company on Korea Exchange’s main market, big and small.",
        "companies": "About 850",
        "started": "1983",
        "members": [
          "Samsung Electronics",
          "Hyundai Motor",
          "HYBE"
        ],
        "close2025": "4,214.17",
        "close2025Date": "Dec 30, 2025",
        "change2025": 75.63
      }
    ],
    "funFact": "KOSPI is not a top-50 or top-100 list. Alongside giants like Samsung Electronics, it holds companies such as HYBE, the music company behind BTS, and hundreds of much smaller firms.",
    "aliases": [
      "Korea"
    ]
  },
  {
    "id": "sgp",
    "name": "Singapore",
    "flag": "🇸🇬",
    "region": Region.ASIA,
    "lat": 1.35,
    "lng": 103.8,
    "currency": {
      "name": "Singapore dollar",
      "code": "SGD",
      "symbol": "S$",
      "perUsd": "1.29",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.604,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "STI",
        "fullName": "Straits Times Index",
        "exchange": "Singapore Exchange (SGX)",
        "tracks": "The 30 largest companies on the Singapore Exchange. Banks make up a big share.",
        "companies": "30",
        "started": "1966",
        "members": [
          "DBS",
          "Singapore Airlines",
          "Singtel"
        ],
        "close2025": "4,646.21",
        "close2025Date": "Dec 31, 2025",
        "change2025": 22.67
      }
    ],
    "funFact": "The STI is named after Singapore’s newspaper, The Straits Times, whose publisher helped create it."
  },
  {
    "id": "idn",
    "name": "Indonesia",
    "flag": "🇮🇩",
    "region": Region.ASIA,
    "lat": -0.7,
    "lng": 113.9,
    "currency": {
      "name": "Indonesian rupiah",
      "code": "IDR",
      "symbol": "Rp",
      "perUsd": "16,720",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.45,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "IDX Composite",
        "fullName": "IDX Composite (IHSG)",
        "exchange": "Indonesia Stock Exchange, Jakarta",
        "tracks": "A broad index of the companies listed on the Indonesia Stock Exchange.",
        "companies": "About 520",
        "started": "1983",
        "members": [
          "Bank Central Asia",
          "Telkom Indonesia",
          "Astra International"
        ],
        "close2025": "8,646.94",
        "close2025Date": "Dec 30, 2025",
        "change2025": 22.13
      }
    ],
    "funFact": "Indonesia’s stock market goes back to 1912, when a stock exchange opened in Batavia, the old name for Jakarta."
  },
  {
    "id": "aus",
    "name": "Australia",
    "flag": "🇦🇺",
    "region": Region.OCEANIA,
    "lat": -25.2,
    "lng": 133.7,
    "currency": {
      "name": "Australian dollar",
      "code": "AUD",
      "symbol": "A$",
      "perUsd": "1.50",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 1.8,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "ASX 200",
        "fullName": "S&P/ASX 200",
        "exchange": "Australian Securities Exchange (ASX)",
        "tracks": "The 200 largest companies on the Australian Securities Exchange. Banks and miners are the biggest.",
        "companies": "200",
        "started": "2000",
        "members": [
          "Commonwealth Bank",
          "BHP",
          "Qantas"
        ],
        "close2025": "8,714.30",
        "close2025Date": "Dec 31, 2025",
        "change2025": 6.8
      }
    ],
    "funFact": "The ASX 200 has an older sibling, the All Ordinaries, Australia’s oldest share index. It started in 1980 and tracks about 500 companies."
  },
  {
    "id": "nzl",
    "name": "New Zealand",
    "flag": "🇳🇿",
    "region": Region.OCEANIA,
    "lat": -40.9,
    "lng": 174.8,
    "currency": {
      "name": "New Zealand dollar",
      "code": "NZD",
      "symbol": "NZ$",
      "perUsd": "1.74",
      "rateDate": "Dec 31, 2025"
    },
    "gdp": {
      "trillions": 0.264,
      "year": "2025"
    },
    "indexes": [
      {
        "name": "NZX 50",
        "fullName": "S&P/NZX 50 Index",
        "exchange": "NZX (New Zealand’s stock exchange)",
        "tracks": "The 50 largest companies on New Zealand’s stock exchange.",
        "companies": "50",
        "started": "2003",
        "members": [
          "Fisher & Paykel Healthcare",
          "a2 Milk",
          "Auckland Airport"
        ],
        "close2025": "13,548.42",
        "close2025Date": "Dec 31, 2025",
        "change2025": 3.34,
        "note": "This index also counts dividends (cash companies pay their shareholders), as if the cash were used to buy more shares. Most indexes count only price changes, so this one’s yearly change is a bit bigger than a prices-only version would be."
      }
    ],
    "funFact": "The NZX 50 replaced New Zealand’s older index, the NZSE 40, in 2003."
  },
];
