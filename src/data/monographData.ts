export interface FolioChapter {
  id: string;
  folioNumber: string;
  navLabel: string;
  title: string;
  subtitle: string;
  kicker: string;
}

export const FOLIO_CHAPTERS: FolioChapter[] = [
  {
    id: 'cover',
    folioNumber: '01',
    navLabel: 'Cover',
    title: 'Engineering Monograph',
    subtitle: 'Industrial, Commercial, Pressure & Water Treatment Solutions',
    kicker: 'ISO 9001-2015 Certified · Jodhpur, India',
  },
  {
    id: 'heritage',
    folioNumber: '02',
    navLabel: 'Heritage',
    title: 'Heritage & Foundry Infrastructure',
    subtitle: 'Nearly six decades of hydraulic design, precision casting & testing',
    kicker: 'Established 1966 · 350+ Pump Sizes & Types',
  },
  {
    id: 'industrial',
    folioNumber: '03',
    navLabel: 'Industrial',
    title: 'Industrial & Multistage Series',
    subtitle: 'Type RC, Side Channel AOH & R 51C (Pulley Type), Vertical In-Line & Combo',
    kicker: 'High-Head Process & Transfer Plates',
  },
  {
    id: 'regenerative',
    folioNumber: '04',
    navLabel: 'Datasheets',
    title: 'Domestic & Regenerative Datasheets',
    subtitle: 'BRIJ 05 & 10, MAXFLOW 075 (0.75 HP), Golden Midget & Mini Marvel',
    kicker: 'Verified Performance Curves, MOC & Dimensions',
  },
  {
    id: 'immersion',
    folioNumber: '05',
    navLabel: 'Immersion & RH',
    title: 'Immersion & Low-Head High-Discharge',
    subtitle: 'RPC / Coolant Immersion Series & RH 37 Centrifugal Monograph',
    kicker: 'Sectional Blueprints & Duty Matrices',
  },
  {
    id: 'firefighting',
    folioNumber: '06',
    navLabel: 'Fire & Thermal',
    title: 'Fire Fighting & Hot Water Systems',
    subtitle: 'Vertical In-Line Fire Packages, Jockey Sets & Hot Water Circulation',
    kicker: 'Electric & Diesel Fire Safety · Thermal Loops',
  },
  {
    id: 'pressure',
    folioNumber: '07',
    navLabel: 'Pressure Pumps',
    title: 'Hydro-Pneumatic Pressure Pumps',
    subtitle: 'HPBS BRIJ, PressControl Mini, AJM Jet, Twin & Triplex Booster Systems',
    kicker: 'Constant-Pressure Domestic, Commercial & Industrial Boosters',
  },
  {
    id: 'roplants',
    folioNumber: '08',
    navLabel: 'RO Plants',
    title: 'Reverse Osmosis (RO) Plants',
    subtitle: 'Skid-Mounted Industrial RO Systems & Portable Stainless Purification Plants',
    kicker: 'Engineered Membrane Purification Systems',
  },
  {
    id: 'treatment',
    folioNumber: '09',
    navLabel: 'Softener & Filter',
    title: 'Water Softeners & General Filters',
    subtitle: 'Industrial & Rooftop Water Softener Plants and Commercial General Filters',
    kicker: 'Scale Prevention & Multi-Stage Media Filtration',
  },
  {
    id: 'index',
    folioNumber: '10',
    navLabel: 'Index & Contact',
    title: 'Master Index & Jodhpur Colophon',
    subtitle: 'Complete Verified Model Directory & Factory Contact Specifications',
    kicker: '9, Heavy Industrial Area · Jodhpur',
  },
];

export const COMPANY_INFO = {
  brandPrimary: 'RAJ PUMPS',
  taglinePrimary: 'Simply the Best',
  brandCorporate: 'RAJ PUMPS PVT. LTD.',
  taglineCorporate: 'Water Solutions',
  logo: '/assets/aistudio/R_P_LOGO_7870c376.png',
  certification: 'ISO 9001-2015 Certified Company',
  legacyYears: '59+ Years',
  sizesCount: '350+',
  distinction: 'Biggest Pump Manufacturer of Rajasthan',
  address: '9, Heavy Industrial Area, Jodhpur - 342003 (India)',
  phones: ['+91-291-2740937', '91-291-2741461'],
  mobile: '9024507877',
  emails: [
    'sales@rajpumps.com',
    'info@rajpumps.com',
    'snb@rajpumps.com',
    'rajpumpsindia@gmail.com',
    'rajpumpspltd33@gmail.com',
  ],
};

export interface TimelineMilestone {
  year: string;
  heading: string;
  detail: string;
}

export const HERITAGE_TIMELINE: TimelineMilestone[] = [
  {
    year: '1966',
    heading: 'Foundation of Pump Manufacturing',
    detail: 'A small unit was set up to manufacture pumps, laying the foundation for indigenous hydraulic engineering.',
  },
  {
    year: '1968',
    heading: 'Japanese Technical Training · Kobe, Japan',
    detail:
      'Courtesy Association of Overseas Technical Scholarship, M/S Mitsubishi Heavy Industries Kobe, Japan selected the proprietor of Raj Pumps to train to design and manufacture pumps in Japan. High-efficiency pumps were subsequently designed and manufactured for major industrial houses such as Larsen & Toubro and Crompton Greaves Ltd.',
  },
  {
    year: '1981',
    heading: 'Establishment of RAJ PUMPS in Jodhpur',
    detail:
      'Established to meet increasing domestic and export demand. On request from a reputed importer, in-line multistage pumps were designed and manufactured in Stainless Steel, Bronze, Cast Iron, and their combinations.',
  },
  {
    year: 'Today',
    heading: '59+ Years · ISO 9001-2015 Certified',
    detail:
      'Making more than 350 sizes and types of pumps across industrial, commercial, fire-fighting, water treatment, and domestic sectors.',
  },
];

export const INFRASTRUCTURE_PILLARS = [
  {
    code: '01',
    title: 'Pattern Design & Development',
    detail: 'Dedicated in-house pattern design and development facilities supporting custom and standard hydraulic casings.',
  },
  {
    code: '02',
    title: 'Foundry & Induction Melting',
    detail: 'Fully equipped foundry featuring shell moulding, investment casting, and induction furnace metallurgy.',
  },
  {
    code: '03',
    title: 'Precision Machine Shop',
    detail: 'Machining bay equipped with VMC, CNC, and Turret Lathes for repeatable concentric tolerances.',
  },
  {
    code: '04',
    title: 'Hydraulic Pumps Test Bed',
    detail: 'Fully equipped Pumps Test Bed to verify delivery, head, and operational quality before dispatch.',
  },
];

export const MANUFACTURING_ACTIVITIES = [
  'Industries',
  'Water Circulation',
  'Boiler Feed',
  'Cooling Water Circulation',
  'Water Treatment Plant',
  'High Rise Buildings',
  'Fire Fighting',
  'Water Fountain',
  'Domestic Use',
  'Pressure Boosters',
];

export const ENGINEERED_SYSTEMS_LIST = [
  'Hydro-Pneumatic Pressure Systems',
  'RO Based Water Purification Plants',
  'Fire Fighting and Packaging Systems',
  'High Rise Water Fountains',
];

export interface IndustrialPumpSeries {
  id: string;
  code: string;
  name: string;
  category: string;
  delivery: string;
  head: string;
  image: string;
  imageCaption: string;
  summary: string;
  applications: string[];
  specifications: string[];
}

export const INDUSTRIAL_PUMP_SERIES: IndustrialPumpSeries[] = [
  {
    id: 'type-rc',
    code: 'PLATE 03.A',
    name: 'Vertical Multistage In-Line Centrifugal Pumps — Type RC',
    category: 'Vertical Multistage',
    delivery: 'Up to 90 M³/hr',
    head: 'More than 560 Mtrs.',
    image: '/assets/aistudio/Slim_Vertical_Multistage_Pump_on_White_bg_removed.png_8a7d3b2d.png',
    imageCaption: 'Fig. 3.1 — Vertical Multistage In-Line Centrifugal Pump (Stainless Steel sleeve & flanged base).',
    summary:
      'Robust, compact vertical multistage architecture engineered for high-pressure delivery and minimal floor footprint.',
    applications: [
      'Water Supply Systems',
      'Water Circulation / Transfer',
      'Agriculture',
      'Boiler Feeding',
      'Ship Building',
      'Water Treatment Plants',
      'R.O. Plants',
    ],
    specifications: [
      'Robust & compact design',
      'Fits any V-1 Standard electric motor',
      'Axial thrust balanced by reverse stage',
      'Stainless Steel shaft',
      'High efficiency & low power consumption',
      'Space-saving vertical in-line design',
      'Flanged or socket suction & delivery ports',
      'Shaft supported in TC bushes',
      'Easy maintenance',
    ],
  },
  {
    id: 'type-aoh',
    code: 'PLATE 03.B',
    name: 'Multistage Side Channel Self-Priming Pumps — Type AOH',
    category: 'Side Channel Self-Priming',
    delivery: 'Up to 370 LPM',
    head: 'Up to 260 Mtrs.',
    image: '/assets/aistudio/12-removebg-preview_ade5655c.png',
    imageCaption: 'Fig. 3.2 — Horizontal Multistage Side Channel Self-Priming assembly coupled on base frame.',
    summary:
      'Segmental type self-priming pumps capable of handling clear liquids without abrasive admixture, especially liquids containing entrained gases.',
    applications: [
      'Sea Water',
      'Cooling Water Circulation',
      'Boiler Feeding',
      'Condensate Handling',
      'Booster in Industry & High-Rise Buildings',
      'Domestic, Agricultural & Mild Chemical Duties',
    ],
    specifications: [
      'Segmental type self-priming construction',
      'Handles clear liquid without abrasive admixture, including entrained gases',
      'High Tensile Bronze Impeller',
      'Compact design',
      'Available in multiple materials of construction for domestic, industrial, agricultural & mild chemical applications',
    ],
  },
  {
    id: 'type-r',
    code: 'PLATE 03.C',
    name: 'Multistage Side Channel Self-Priming — R 51C (Pulley Type)',
    category: 'Side Channel · Pulley Type',
    delivery: 'Up to 370 LPM',
    head: 'Up to 260 Mtrs.',
    image: '/assets/aistudio/ISH_R_51C_Golden_Centrifugal_Pump_Poster_bg_removed.png_bd57930f.png',
    imageCaption: 'Fig. 3.3 — Model R 51C bare-shaft Pulley Type side channel pump with embossed "R" bronze-finish casting.',
    summary:
      'High-head self-priming Type R Series (Model R 51C Pulley Type) combining high-tensile bronze impellers with stainless steel shafting.',
    applications: [
      'Domestic Water Handling',
      'Lawn Sprinkling',
      'Water Treatment',
      'Pressure Boosters',
      'Small Industries',
    ],
    specifications: [
      'Model R 51C bare-shaft pulley-driven configuration',
      'High Tensile Bronze Impeller',
      'Compact Design',
      'Stainless Steel Shaft',
      'High efficiency',
    ],
  },
  {
    id: 'vertical-inline',
    code: 'PLATE 03.D',
    name: 'Vertical In-Line Pumps',
    category: 'Vertical In-Line',
    delivery: 'Up to 300 M³/hr',
    head: 'Up to 100 Mtrs.',
    image: '/assets/pumps/vertical_inline_pump.png',
    imageCaption: 'Fig. 3.4 — Vertical In-Line Centrifugal Pump with top-mounted V-1 motor and flanged in-line suction/delivery ports.',
    summary:
      'High-flow in-line pumping units with back pull-out serviceability and direct pipework alignment.',
    applications: [
      'Water Supply & Industrial Plants',
      'Water Treatment',
      'Cooling & Air-Conditioning Plants',
      'Domestic Hot Water Systems',
      'Mineral & Vegetable Oils (free from abrasive material)',
      'Hot & Cold Water Circulation',
    ],
    specifications: [
      'Compact & back pull-out design',
      'Fits V-1 Standard Electric Motor',
      'Stainless Steel shaft',
      'High efficiency & low power consumption in-line design',
      'Flanged suction & delivery ports',
      'Shaft supported in TC bush',
      'Easy maintenance',
    ],
  },
  {
    id: 'combo-pumps',
    code: 'PLATE 03.E',
    name: 'Combo Pumps',
    category: 'High-Pressure Combo',
    delivery: 'Up to 50 M³/hr',
    head: 'Up to 500 Mtrs.',
    image: '/assets/pumps/combo_pumps_twin.png',
    imageCaption: 'Fig. 3.5 — Dual Vertical Multistage Combo Pump skid mounted on common baseplate with central header gauge.',
    summary:
      'Extreme-pressure compact pumping architecture designed for RO skids, mist generation, and high-pressure washing.',
    applications: [
      'Reverse Osmosis Plant',
      'Mist Formation',
      'Car Washing',
      'Water Treatment Plants',
    ],
    specifications: [
      'Compact design',
      'Steel shaft',
      'High efficiency',
      'Low power consumption',
      'Totally enclosed forced draught, fan cooled motor',
      'Easy maintenance',
    ],
  },
];

export interface PerformancePoint {
  headMtrs: number;
  flow: number;
}

export interface CurveSeries {
  id: string;
  label: string;
  power: string;
  color: string;
  points: PerformancePoint[];
}

export interface DatasheetModel {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  image: string;
  imageCaption: string;
  flowUnit: 'LPM' | 'M³/hr';
  suctionLift: string;
  pipeSize: string;
  motorSummary: string;
  constructionSummary: string[];
  notes: string[];
  curves: CurveSeries[];
  mocTable?: { sr: number; part: string; material: string }[];
  dimensionsTable?: {
    model: string;
    a: string;
    b: string;
    c: string;
    suc: string;
    del: string;
    netWt: string;
    packedWt: string;
    overall: string;
  }[];
  schematicDimensions?: { label: string; value: string }[];
}

export const REGENERATIVE_DATASHEETS: DatasheetModel[] = [
  {
    id: 'brij',
    code: 'DATASHEET 04.A',
    name: 'BRIJ Series — BRIJ 05 (0.5 HP) & BRIJ 10 (1.0 HP)',
    subtitle: 'Regenerative Side Suction Top Delivery Pump Set',
    image: '/assets/aistudio/Copy_of_World_Water_Day__Flyer_-removebg-preview_-_Copy_f2023350.png',
    imageCaption: 'Fig. 4.1 — BRIJ regenerative self-priming monoblock available in 0.5 HP (BRIJ 05) and 1.0 HP (BRIJ 10) configurations.',
    flowUnit: 'LPM',
    suctionLift: '6.5 m / 21 ft',
    pipeSize: '25 mm × 25 mm',
    motorSummary:
      'BRIJ 05 (0.5 HP / 0.37 kW) & BRIJ 10 (1.0 HP / 0.75 kW) · Capacitor start induction run, TEFC, Horizontal surface foot mounted · Single phase 220/240V, 50Hz · 2 pole / 2800 rpm · Class S1 Continuous Duty · Insulation Class "B" (70°C max temp rise) · Thermally protected · SKF anti-friction ball bearings',
    constructionSummary: [
      'Regenerative self-priming pump design for clear cold potable water',
      'Offered in BRIJ 05 (0.5 HP) and BRIJ 10 (1.0 HP) — also packaged as HPBS Pressure Boosters',
      'Side suction / Top delivery port geometry with Carbon-Ceramic mechanical seal',
      'Suction lift up to 6.5 m / 21 ft',
    ],
    notes: [
      'Thermally protected with automatic restart upon overload recovery.',
      'Continuous S1 duty rating verified with SKF anti-friction ball bearings.',
    ],
    curves: [
      {
        id: 'brij-05',
        label: 'BRIJ 05 (0.37 kW / 0.5 HP)',
        power: '0.37 kW / 0.5 HP',
        color: '#8F6124',
        points: [
          { headMtrs: 10, flow: 33 },
          { headMtrs: 15, flow: 27 },
          { headMtrs: 20, flow: 22 },
          { headMtrs: 25, flow: 17 },
          { headMtrs: 30, flow: 13 },
        ],
      },
      {
        id: 'brij-10',
        label: 'BRIJ 10 (0.75 kW / 1.0 HP)',
        power: '0.75 kW / 1.0 HP',
        color: '#133C7A',
        points: [
          { headMtrs: 10, flow: 48 },
          { headMtrs: 15, flow: 43 },
          { headMtrs: 20, flow: 40 },
          { headMtrs: 25, flow: 35 },
          { headMtrs: 30, flow: 32 },
          { headMtrs: 40, flow: 23 },
          { headMtrs: 50, flow: 14 },
          { headMtrs: 60, flow: 6 },
        ],
      },
    ],
    mocTable: [
      { sr: 1, part: 'Pump Casing', material: 'Cast Iron' },
      { sr: 2, part: 'Impeller', material: 'Leaded Bronze' },
      { sr: 3, part: 'Motor Body', material: 'Mild Steel' },
      { sr: 4, part: 'Shaft', material: 'Stainless Steel' },
      { sr: 5, part: 'Mechanical Seal', material: 'Carbon-Ceramic' },
      { sr: 6, part: 'Winding', material: 'Copper' },
      { sr: 7, part: 'Ball Bearings', material: 'High Speed Steel (SKF)' },
      { sr: 8, part: 'Capacitor', material: 'PP Film / Resin Filled' },
      { sr: 9, part: 'Fan', material: 'Engineering Plastic' },
      { sr: 10, part: 'Fan Cover', material: 'Mild Steel' },
    ],
    dimensionsTable: [
      {
        model: 'BRIJ 05 (0.5 HP)',
        a: '200 mm',
        b: '300 mm',
        c: '165 mm',
        suc: '25 mm',
        del: '25 mm',
        netWt: '11.2 kg',
        packedWt: '11.9 kg',
        overall: '330 × 200 × 250 mm',
      },
      {
        model: 'BRIJ 10 (1.0 HP)',
        a: '220 mm',
        b: '350 mm',
        c: '200 mm',
        suc: '25 mm',
        del: '25 mm',
        netWt: '15.7 kg',
        packedWt: '16.4 kg',
        overall: '355 × 240 × 250 mm',
      },
    ],
  },
  {
    id: 'maxflow',
    code: 'DATASHEET 04.B',
    name: 'MAXFLOW 075 (0.75 HP)',
    subtitle: 'Regenerative Top Suction Top Delivery Pump Set',
    image: '/assets/pumps/maxflow_05.png',
    imageCaption: 'Fig. 4.2 — MAXFLOW 075 (0.75 HP / 0.55 kW) blue regenerative monoblock with dual top-suction / top-delivery ports.',
    flowUnit: 'LPM',
    suctionLift: '6.5 m / 21 ft (at mean sea level)',
    pipeSize: 'Top Suction / Top Delivery',
    motorSummary:
      '0.75 HP / 0.55 kW · Capacitor start induction run, TEFC · Single/Three Phase 230 / 400–420V, 50Hz · 2800 rpm · Class S1 Continuous Duty · Class "B" (70°C) · SKF anti-friction ball bearings · Thermal overload protection',
    constructionSummary: [
      '0.75 HP / 0.55 kW regenerative self-priming design',
      'Top suction / Top delivery configuration',
      'High tensile bronze impeller with stainless steel shaft & Carbon-Ceramic seal',
      'SKF anti-friction ball bearings for extended continuous S1 service',
    ],
    notes: [
      'Motor rating: 0.75 HP / 0.55 kW continuous duty at 2800 RPM with thermal overload auto-restart.',
      'Schematic envelope: 290 mm overall length × 130.0 mm width × 164.0 mm height.',
    ],
    curves: [
      {
        id: 'maxflow-075',
        label: 'MAXFLOW 075 (0.55 kW / 0.75 HP)',
        power: '0.55 kW / 0.75 HP',
        color: '#133C7A',
        points: [
          { headMtrs: 10, flow: 50 },
          { headMtrs: 15, flow: 43 },
          { headMtrs: 20, flow: 34 },
          { headMtrs: 25, flow: 27 },
          { headMtrs: 30, flow: 18 },
          { headMtrs: 35, flow: 10 },
        ],
      },
    ],
    schematicDimensions: [
      { label: 'Rated Power', value: '0.75 HP / 0.55 kW' },
      { label: 'Overall Length', value: '290 mm' },
      { label: 'Mounting Center', value: '90.0 mm' },
      { label: 'Overall Width', value: '130.0 mm' },
      { label: 'Foot Width', value: '106.0 mm' },
      { label: 'Overall Height', value: '164.0 mm' },
    ],
  },
  {
    id: 'golden-midget',
    code: 'DATASHEET 04.C',
    name: 'GOLDEN MIDGET — GM 1, GM 2 & GM 3',
    subtitle: 'All-Stainless Steel / Gunmetal Self-Priming Regenerative Pump Set',
    image: '/assets/aistudio/GOLDEN_MIDGET_0.5_HP_e75922ac.png',
    imageCaption: 'Fig. 4.3 — Updated Golden Midget series manufactured in rust-free Stainless Steel / silver finish (13 mm vertical ports).',
    flowUnit: 'LPM',
    suctionLift: '6.5 mtrs / 21 ft',
    pipeSize: '13 mm / ½" Vertical Suction & Delivery',
    motorSummary:
      '0.5 / 1.0 / 1.5 HP · 1Ø 220V / 3Ø 440V · 2800 r.p.m. · Class "B" Insulation · Continuous Duty · Permanent Split Capacitor / Squirrel Cage (No centrifugal switch) · Thermally Protected',
    constructionSummary: [
      'Stainless Steel / Gunmetal rust-free body (silver machined finish)',
      'High tensile bronze / Stainless Steel impeller',
      'Stainless Steel shaft with mechanical seal',
      '13 mm / ½" vertical suction & delivery ports',
    ],
    notes: [
      'Characteristic note: Power requirement increases with back pressure; never operate for long periods against a closed valve.',
    ],
    curves: [
      {
        id: 'gm-1',
        label: 'GM 1 (0.37 kW / 0.5 HP)',
        power: '0.37 kW / 0.5 HP',
        color: '#8F6124',
        points: [
          { headMtrs: 5, flow: 23 },
          { headMtrs: 10, flow: 19 },
          { headMtrs: 15, flow: 14 },
          { headMtrs: 20, flow: 10 },
          { headMtrs: 25, flow: 6 },
        ],
      },
      {
        id: 'gm-2',
        label: 'GM 2 (0.75 kW / 1.0 HP)',
        power: '0.75 kW / 1.0 HP',
        color: '#133C7A',
        points: [
          { headMtrs: 10, flow: 23 },
          { headMtrs: 20, flow: 19 },
          { headMtrs: 30, flow: 14 },
          { headMtrs: 40, flow: 10 },
          { headMtrs: 50, flow: 6 },
        ],
      },
      {
        id: 'gm-3',
        label: 'GM 3 (1.1 kW / 1.5 HP)',
        power: '1.1 kW / 1.5 HP',
        color: '#151413',
        points: [
          { headMtrs: 15, flow: 23 },
          { headMtrs: 30, flow: 19 },
          { headMtrs: 45, flow: 14 },
          { headMtrs: 60, flow: 10 },
          { headMtrs: 75, flow: 6 },
        ],
      },
    ],
  },
  {
    id: 'mini-marvel',
    code: 'DATASHEET 04.D',
    name: 'MINI MARVEL',
    subtitle: 'All-Gunmetal / SS Compact Self-Priming Pump Set',
    image: '/assets/aistudio/MINI_MARVEL_e7984dbd.png',
    imageCaption: 'Fig. 4.4 — Mini Marvel Type RBSP compact monoblock (0.5 HP / 2.8 Amps) with top vertical 25 mm (1") ports & thermal protection.',
    flowUnit: 'LPM',
    suctionLift: '6.5 mtrs / 21 ft',
    pipeSize: '25 mm / 1" Suction & Delivery',
    motorSummary:
      '0.37 kW / 0.5 HP · Single Phase 220/240V · 2800 r.p.m. · Full Load Current 2.8 Amps · Class "B" Insulation',
    constructionSummary: [
      'All Gunmetal / Stainless Steel body',
      'High tensile bronze impeller',
      'Carbon-Ceramic mechanical seal',
      '25 mm / 1" suction & delivery',
    ],
    notes: [
      'Full load current rated at 2.8 amps on 220/240V single-phase domestic supply.',
    ],
    curves: [
      {
        id: 'mini-marvel-05',
        label: 'MINI MARVEL (0.37 kW / 0.5 HP)',
        power: '0.37 kW / 0.5 HP',
        color: '#133C7A',
        points: [
          { headMtrs: 5, flow: 38 },
          { headMtrs: 10, flow: 33 },
          { headMtrs: 15, flow: 27 },
          { headMtrs: 20, flow: 22 },
          { headMtrs: 30, flow: 13 },
        ],
      },
    ],
  },
];

export interface ImmersionModelSpec {
  model: string;
  coolantAlias: string;
  kwHp: string;
  amps: string;
  pipeSize: string;
  immersionDepth: string;
  flangeDia: string;
  color: string;
  points: PerformancePoint[];
}

export const IMMERSION_DATA = {
  title: 'IMMERSION PUMPS — RPC / COOLANT SERIES',
  subtitle: 'Vertical Extended-Shaft Centrifugal Immersion Pumps',
  image: '/assets/aistudio/NEW_PRODUCT_WATCH_SALE_PROMO__Poster___4__bg_removed.png_38fc41f3.png',
  imageCaption: 'Fig. 5.1 — Extended-column vertical immersion pump (RPC series) with flanged mounting plate.',
  motorRating: 'TEFC Motor · 410V · 50Hz · 2800 RPM (Presentation overview range: up to 30 M³/hr & 14 Mtrs.)',
  summary:
    'Simple centrifugal pumps mounted on an extended motor shaft so the pump portion remains immersed. Fitted with a dynamically balanced semi-open impeller capable of handling light solids without clogging.',
  applications: [
    'Shallow tanks in textile units',
    'Kerosene circulation in granite cutting & polishing machines',
    'Coolant supply in large machine tools',
  ],
  construction: [
    { component: 'Body', material: 'Cast Iron / Stainless Steel' },
    { component: 'Impeller', material: 'Cast Iron / Gun Metal' },
    { component: 'Shaft', material: 'Carbon Steel / Stainless Steel' },
    { component: 'Column with Mounting Flange', material: 'Cast Iron' },
  ],
  partsList: [
    '1. Motor End Cover',
    '2. Stator Frame with Terminal Box',
    '3. Extended Rotor Shaft',
    '4. Upper / Lower Ball Bearings',
    '5. Mounting Flange (Ø180 / Ø185 mm, 4 × Ø11 holes on Ø158 PCD)',
    '6. Vertical Support Column',
    '7. Discharge Elbow / Delivery Pipe',
    '8. Shaft Bush / Sleeve',
    '9. Pump Casing / Volute',
    '10. Semi-Open Balanced Impeller',
    '11. Impeller Lock Nut & Washer',
    '12. Suction Intake Strainer / Bottom Cover',
  ],
  models: [
    {
      model: 'RPC-05',
      coolantAlias: 'COOLANT-05',
      kwHp: '0.37 / 0.5',
      amps: '0.8 A',
      pipeSize: '1" (25 mm)',
      immersionDepth: '225 mm',
      flangeDia: '180 mm',
      color: '#8F6124',
      points: [
        { headMtrs: 6, flow: 170 },
        { headMtrs: 7, flow: 154 },
        { headMtrs: 8, flow: 130 },
        { headMtrs: 9, flow: 100 },
        { headMtrs: 10, flow: 70 },
      ],
    },
    {
      model: 'RPC-1',
      coolantAlias: 'COOLANT-1',
      kwHp: '0.75 / 1.0',
      amps: '1.7 A',
      pipeSize: '1¼" (32 mm)',
      immersionDepth: '320 mm',
      flangeDia: '180 mm',
      color: '#133C7A',
      points: [
        { headMtrs: 6, flow: 215 },
        { headMtrs: 7, flow: 210 },
        { headMtrs: 8, flow: 195 },
        { headMtrs: 9, flow: 180 },
        { headMtrs: 10, flow: 155 },
        { headMtrs: 11, flow: 130 },
        { headMtrs: 12, flow: 70 },
      ],
    },
    {
      model: 'RPC-2',
      coolantAlias: 'COOLANT-2',
      kwHp: '1.5 / 2.0',
      amps: '3.2 A',
      pipeSize: '2" (50 mm)',
      immersionDepth: '470 mm',
      flangeDia: '180 mm',
      color: '#151413',
      points: [
        { headMtrs: 6, flow: 440 },
        { headMtrs: 7, flow: 420 },
        { headMtrs: 8, flow: 380 },
        { headMtrs: 9, flow: 300 },
        { headMtrs: 10, flow: 210 },
        { headMtrs: 11, flow: 123 },
        { headMtrs: 12, flow: 100 },
      ],
    },
  ] as ImmersionModelSpec[],
  motorDimensions: [
    { dim: 'D', label: 'Motor Frame Width', hp05: '105', hp1: '105', hp2: '115' },
    { dim: 'd', label: 'Pipe Bore Diameter', hp05: 'Ø25', hp1: 'Ø32', hp2: 'Ø50' },
    { dim: 'E', label: 'Immersion Column Length', hp05: '245', hp1: '330', hp2: '495' },
    { dim: 'F', label: 'Flange Outer Diameter', hp05: 'Ø180', hp1: 'Ø180', hp2: 'Ø185' },
    { dim: 'H', label: 'Shaft Extension', hp05: '160', hp1: '240', hp2: '395' },
    { dim: 'M', label: 'Motor Height', hp05: '200', hp1: '270', hp2: '305' },
    { dim: 'L', label: 'Overall Pump Length', hp05: '445', hp1: '600', hp2: '800' },
  ],
  flangeNote: 'Mounting flange: Ø11 × 4 holes on Ø158 PCD · Step 35 mm',
};

export const RH37_DATA = {
  code: 'DATASHEET 05.B',
  name: 'RH 37 — Low Head High Discharge Pump',
  subtitle: 'Centrifugal Side Suction Top Delivery Pump System',
  image: '/assets/aistudio/RHI_37_b75ce070.png',
  imageCaption: 'Fig. 5.2 — RH 37 monoblock pumpset (25 × 25 mm, 0.37 kW / 0.5 HP) in precision Stainless Steel volute finish.',
  power: '0.5 HP / 0.37 kW',
  pipeSize: '25 × 25 mm',
  electrical: 'Single / Three Phase · 230 / 420V · 50Hz · 2800 rpm · Class S1 · Class "B" (70°C)',
  suctionLift: '6.5 m / 21 ft (Non-self-priming — NRV required on suction end)',
  ambientNote: 'Max ambient 50°C · Max temp rise above ambient 20°C',
  features: [
    'Centrifugal side suction / top delivery (low head, high flow rate)',
    'Carbon-Ceramic mechanical seal',
    'Semi-open impeller & SKF ball bearings',
    'Exotic alloys available: SS-304 CF8e, SS-316 CF8M, Gun Metal',
    'Very silent operation',
  ],
  applications: [
    'Recirculation & Air Coolers',
    'Water Curtains & Fountains',
    'Hot Water Circulation',
    'Residential Water Transfer',
    'Raw Water Feed in RO Systems',
  ],
  flowUnit: 'M³/hr' as const,
  curve: {
    id: 'rh-37',
    label: 'RH 37 (0.37 kW / 0.5 HP)',
    power: '0.37 kW / 0.5 HP',
    color: '#133C7A',
    points: [
      { headMtrs: 12, flow: 3.5 },
      { headMtrs: 17, flow: 3.0 },
      { headMtrs: 20, flow: 2.5 },
      { headMtrs: 22, flow: 2.0 },
      { headMtrs: 23, flow: 1.5 },
      { headMtrs: 24, flow: 1.0 },
    ],
  },
};

export interface FireComponent {
  no: number;
  name: string;
  role: string;
}

export const FIRE_FIGHTING_DATA = {
  title: 'Fire Fighting Pumps & Vertical In-Line Package Systems',
  subtitle: 'Pre-Piped, Pre-Wired Skid Packages for High-Rise, Hotel & Industrial Fire Safety',
  images: [
    {
      src: '/assets/aistudio/DSCN9938-removebg-preview_b0cc5ee2.png',
      caption: 'Fig. 6.1 — Isometric view of Vertical In-Line Fire Package with Jockey Pump, Pressure Vessel & Control Panel.',
    },
    {
      src: '/assets/aistudio/DSC_0040-removebg-preview_2be361ad.png',
      caption: 'Fig. 6.2 — Front manifold elevation showing suction/discharge valves, check valve, gauges & sensing line.',
    },
  ],
  schematicImage: '/assets/aistudio/Fire_Pump_System_Blueprint_Schematic_f76b7a4e.png',
  schematicCaption: 'Fig. 6.3 — HD Vertical In-Line Fire Package engineering schematic (Main Fire Pump, Jockey Pump, Controllers, Manifold Valves & Gauges).',
  jockeyImage: '/assets/aistudio/Red_Firefighting_Multistage_Pump__1__e0b198b6.png',
  mainPumpImage: '/assets/aistudio/Glossy_Red_Industrial_Fire_Pump__1__58c0201b.png',
  mainPumpDelivery: 'Up to 410 M³/hr',
  mainPumpHead: 'Up to 120 Mtrs.',
  packageNote: 'Diesel Engine & Electric Motor Driven Packages (rated range noted up to 4000 lph & pressure up to 90 mtrs)',
  applications: ['Industries', 'Hotel Industry', 'Multi-Storey Buildings'],
  specifications: [
    'Back pull-out design for serviceability',
    'Gun Metal / Stainless Steel construction',
    'Stainless Steel shaft supported in TC bushes',
    'Space-saving In-Line design eliminates costly foundations',
    'Electric driven packages with Vertical In-Line pumps; Diesel engine driven with Back Pull-out Horizontal pump',
    'Totally piped & wired skid delivered on request',
  ],
  spaceCostBenefits: [
    'Valuable floor space savings in pump rooms',
    'Ideal for retrofit installations — fits through a standard door',
    'Motor-pump alignment problem eliminated',
    'Reduced installation time & simplified piping design',
    'No heavy concrete foundation or inertia base required',
    'Single-source responsibility for pump, jockey & controls',
  ],
  components14: [
    { no: 1, name: 'Vertical Inline Fire Pumpset', role: 'Primary high-capacity fire suppression pump.' },
    { no: 2, name: 'Fire Pump Control Panel', role: 'Main electrical automation, protection & status cabinet.' },
    { no: 3, name: 'Automatic Transfer Switch', role: 'Seamless power transfer control for emergency continuity.' },
    { no: 4, name: 'Suction Butterfly Valve', role: 'Inlet isolation valve on the suction header.' },
    { no: 5, name: 'Discharge Butterfly Valve', role: 'Outlet isolation valve on the delivery manifold.' },
    { no: 6, name: 'Check Valve', role: 'Non-return protection preventing backflow through the main pump.' },
    { no: 7, name: 'Gauges', role: 'Continuous suction and discharge line pressure indication.' },
    { no: 8, name: 'Casing Relief Valve', role: 'Thermal / overpressure protection for the pump casing.' },
    { no: 9, name: 'Structural Steel Base', role: 'Common factory-fabricated skid eliminating inertia foundations.' },
    { no: 10, name: 'Sensing Line', role: 'Hydraulically transmits header pressure to controllers.' },
    { no: 11, name: 'Test Tee', role: 'Dedicated manifold branch for periodic flow testing.' },
    { no: 12, name: 'Jockey Pumpset', role: 'Vertical multistage pressure-maintenance pump for small leaks.' },
    { no: 13, name: 'Jockey Pump Controller', role: 'Automated start/stop control for the jockey pumpset.' },
    { no: 14, name: 'Inlet & Outlet Flange Connections', role: 'Standardized flanged tie-in points for site piping.' },
  ] as FireComponent[],
};

export interface PressureBoosterModel {
  id: string;
  code: string;
  name: string;
  tier: 'Domestic' | 'Commercial' | 'Industrial';
  rating: string;
  image: string;
  caption: string;
  summary: string;
  highlights: string[];
}

export const PRESSURE_PUMPS_DATA = {
  title: 'Hydro-Pneumatic Pressure Booster Systems',
  subtitle: 'Constant-Pressure Automatic Pumping Sets — From Compact Domestic Tanks to Industrial Twin & Triplex Skids',
  models: [
    {
      id: 'hpbs-brij-05',
      code: 'HPBS · 01',
      name: 'HPBS BRIJ 0.5 HP',
      tier: 'Domestic',
      rating: '0.5 HP / 0.37 kW · Single Phase',
      image: '/assets/aistudio/hpbs_brij_0.5_hp_07f574ec.png',
      caption: 'Fig. 7.1 — HPBS BRIJ 0.5 HP coupled with vertical bladder pressure tank & pressure switch.',
      summary: 'Compact automatic pressure boosting unit ideal for independent homes, villas, and low-rise bathrooms.',
      highlights: ['BRIJ 0.5 HP regenerative head', 'Bladder pressure vessel', 'Automatic start/stop switch'],
    },
    {
      id: 'hpbs-brij-10',
      code: 'HPBS · 02',
      name: 'HPBS BRIJ 1.0 HP',
      tier: 'Domestic',
      rating: '1.0 HP / 0.75 kW · Single Phase',
      image: '/assets/aistudio/hpbs_brij_1_hp_29a12c6c.png',
      caption: 'Fig. 7.2 — HPBS BRIJ 1.0 HP pressure booster with heavy brass 5-way manifold & pressure tank.',
      summary: 'Higher head and discharge capacity for multi-storey residences and pressurized shower circuits.',
      highlights: ['BRIJ 1.0 HP (up to 60 m head)', 'Brass NRV & 5-way connector', 'Thermostat overload protection'],
    },
    {
      id: 'hpbs-brij-mini',
      code: 'HPBS · 03',
      name: 'HPBS BRIJ 0.5 HP Mini (PressControl)',
      tier: 'Domestic',
      rating: '0.5 HP / 0.37 kW · Electronic Controller',
      image: '/assets/aistudio/hpbs_brij_0.5_hp_mini_048ac1d4.png',
      caption: 'Fig. 7.3 — Tankless compact booster pairing Type RBSP Mini monoblock with automatic pressure controller & gauge.',
      summary: 'Space-saving wall/floor booster with integrated dry-run protection and electronic restart controller.',
      highlights: ['No separate bladder tank needed', 'Built-in pressure gauge & dry-run restart', '25 × 25 mm ports'],
    },
    {
      id: 'hpbs-ajm-10',
      code: 'HPBS · 04',
      name: 'HPBS AJM 1.0 HP (Stainless Jet)',
      tier: 'Domestic',
      rating: '1.0 HP / 0.75 kW · Stainless Steel Head',
      image: '/assets/aistudio/hpbs_ajm_1_hp_31286d18.png',
      caption: 'Fig. 7.4 — HPBS AJM 1.0 HP Stainless Steel hydraulic pump mounted below pressure vessel with inline gauge.',
      summary: 'Corrosion-free stainless steel jet/centrifugal pressure booster engineered for whisper-quiet domestic supply.',
      highlights: ['Stainless steel pump casing', 'Brass 5-way tee & NRV', 'Rapid thermal-protected self-priming'],
    },
    {
      id: 'hpbs-horiz-tank',
      code: 'HPBS · 05',
      name: 'Horizontal Multistage Tank Booster',
      tier: 'Commercial',
      rating: 'Stainless Steel Multistage · Single Pump',
      image: '/assets/aistudio/13_3aef9273.png',
      caption: 'Fig. 7.5 — Horizontal multistage stainless steel booster mounted directly atop horizontal pressure vessel.',
      summary: 'Balanced smooth-flow multistage booster delivering silent, steady water pressure across apartments & guest houses.',
      highlights: ['Multi-impeller SS stage stack', 'Braided flexible hose', 'Square D pressure switch & gauge'],
    },
    {
      id: 'hpbs-twin-horiz',
      code: 'HPBS · 06',
      name: 'Domestic Twin Horizontal Booster Skid',
      tier: 'Commercial',
      rating: 'Duty / Standby Dual Multistage',
      image: '/assets/aistudio/img_9038_edited2-removebg-preview_9060ddea.png',
      caption: 'Fig. 7.6 — Dual horizontal multistage booster skid on common manifold & control base.',
      summary: 'Compact dual-pump booster package providing automatic duty cycling and backup reliability.',
      highlights: ['Dual horizontal SS multistage pumps', 'Isolation & NRV manifold', 'Compact utility footprint'],
    },
    {
      id: 'hpbs-twin-vert',
      code: 'HPBS · 07',
      name: 'Industrial Twin Vertical Multistage Booster',
      tier: 'Industrial',
      rating: 'Twin Type RC Vertical · Digital Panel',
      image: '/assets/aistudio/Industrial_Twin_Pump_Booster_System__1__bb439e4a.png',
      caption: 'Fig. 7.7 — Industrial Twin Vertical Multistage Hydro-Pneumatic Skid with digital control panel & expansion vessel.',
      summary: 'Pre-piped industrial & high-rise constant-pressure system with automated alternation and pressure transmitter.',
      highlights: ['Twin Type RC vertical multistage', 'Digital Auto/Manual panel', 'Heavy SS manifold & pressure switches'],
    },
    {
      id: 'hpbs-triplex',
      code: 'HPBS · 08',
      name: 'Commercial Triplex Vertical Booster Skid',
      tier: 'Industrial',
      rating: 'Triplex High-Demand Skid · Full Panel',
      image: '/assets/aistudio/hydro_presr_booster_edit-removebg-preview__1__ce9940e1.png',
      caption: 'Fig. 7.8 — Commercial Triplex Hydro-Pneumatic Booster System with main control cabinet & large bladder vessel.',
      summary: 'High-capacity multi-pump pressure station for hotels, hospitals, malls, and multi-tower complexes.',
      highlights: ['3-pump staged cascading logic', 'Large vertical pressure vessel', 'Full isolation & NRV header'],
    },
  ] as PressureBoosterModel[],
  completeSet: [
    'High Pressure Pump(s)',
    'Pressure Tank',
    'Suction & Discharge Manifold',
    'Isolation & Non-Return Valves',
    'Pressure Transmitter',
    'Pressure Gauges',
    'Control Panel (Manual & Auto Operation)',
  ],
  operatingCycle: [
    {
      step: '01',
      phase: 'Tank Drawdown',
      detail: 'When system demand begins, pressurized water is drawn first from the bladder pressure tank without immediate motor cycling.',
    },
    {
      step: '02',
      phase: 'Preset Start Pressure',
      detail: 'As water leaves the vessel and header pressure drops to the preset start pressure, the control panel starts the pump.',
    },
    {
      step: '03',
      phase: 'Demand Modulation',
      detail: 'The high-pressure pump supplies demand directly while replenishing the pressure vessel.',
    },
    {
      step: '04',
      phase: 'Preset Stop Pressure',
      detail: 'When consumption drops and outlet pressure rises to the preset stop pressure, the pump shuts down automatically.',
    },
  ],
  highlights: [
    'Individual start/stop & differential pressure adjustment',
    'Compact skid footprint suited for confined utility rooms',
  ],
  applications: ['Hotels', 'High Rise Buildings', 'Bungalows', 'Commercial Complexes', 'Industries', 'Irrigation'],
};

export const RO_PLANTS_DATA = {
  title: 'Reverse Osmosis (RO) Purification Plants',
  subtitle: 'Industrial Skid Plants (with DG Set Backup), Heavy-Duty Multi-Vessel & 500 LPH Portable RO Systems',
  industrialImage: '/assets/aistudio/Premium_RO_Water_Treatment_Plant_Showcase_1bb791fe.png',
  industrialCaption: 'Fig. 8.1 — Skid-mounted Raj Pumps Reverse Osmosis Plant integrated with KOEL GREEN silent DG Set backup, FRP vessel, vertical multistage pump & instrumentation panel.',
  heavySetupImage: '/assets/aistudio/Professional_RO_Water_Treatment_Plant_Setup_7f03185e.png',
  heavySetupCaption: 'Fig. 8.2 — High-capacity industrial RO purification system with stainless pressure vessels, raw/dosing pumps, rotameters & full electrical control cabinet.',
  portableImage: '/assets/aistudio/Copy_of_9__heavy_industrial_area__jodhpur__342003__18__9120064f.png',
  portableCaption: 'Fig. 8.3 — Raj Pumps 500 LPH Reverse Osmosis Portable Plant on heavy-duty stainless steel wheeled frame with storage tank, pre-filter & dual feed pumps.',
  pillars: [
    { title: 'Reliability', detail: 'Built around Raj Pumps Type RC vertical multistage high-pressure feed pumps and heavy-duty instrumentation.' },
    { title: 'Affordability', detail: 'Engineered for practical capital and operating efficiency across commercial and institutional installations.' },
    { title: 'Ease of Operation', detail: 'Front-accessible pressure gauges, rotameters, cartridge filters, and control switches.' },
    { title: 'System Expandability', detail: 'Modular skid architecture adaptable to growing water purification capacities and DG backup.' },
  ],
  applications: [
    'Commercial & Industrial Process Water',
    'Institutions, Hospitals & Hospitality',
    'Packaged Drinking Water & Bottling Units',
    'Boiler Feed Demineralization Pre-Treatment',
  ],
};

export const TREATMENT_FILTRATION_DATA = {
  title: 'Water Softener Plants & Commercial General Filters',
  subtitle: 'Ion-Exchange Scale Prevention & Multi-Stage Commercial Media Filtration Systems',
  softeners: [
    {
      id: 'industrial-softener',
      code: 'PLANT 09.A',
      name: 'Industrial Twin-Vessel Water Softener Plant',
      image: '/assets/aistudio/Raj_Pumps_Water_Softener_155bdee0.png',
      brochureImage: '/assets/aistudio/Raj_Pumps_Water_Softener_155bdee0.png',
      caption: 'Fig. 9.1 — Raj Pumps Industrial Water Softener Plant with heavy-duty twin vessels, brine tank, dosing pump & butterfly valve piping.',
      highlights: [
        'Dual mild-steel / FRP regeneration vessels with brine tank',
        'Dedicated booster & regeneration transfer pump integration',
        'Prevents hard-water scaling in boilers, chillers & cooling towers',
      ],
    },
    {
      id: 'rooftop-softener',
      code: 'PLANT 09.B',
      name: 'Automated Commercial & Rooftop Water Softener',
      image: '/assets/aistudio/Rooftop_Blue_Water_Softener_System_60678954.png',
      brochureImage: '/assets/aistudio/Premium_Water_Softener_Plant_Advertisement_8fd8fb74.png',
      caption: 'Fig. 9.2 — Automated digital multi-port Water Softener Plant with pre-filter housing & brine tank.',
      highlights: [
        'Prevents Scale Deposition across pipelines & fixtures',
        'Increases Equipment & Appliance Service Life',
        'Delivers Soft & Fresh Water for residences, villas & hotels',
      ],
    },
  ],
  generalFilter: {
    code: 'PLANT 09.C',
    name: 'Commercial General Filter Plant',
    image: '/assets/aistudio/Raj_Pumps_Commercial_General_Filter_bdde73f5.png',
    caption: 'Fig. 9.3 — Raj Pumps Commercial General Filter mounted on Stainless Steel skid with FRP media vessel, multi-port valve & dual Big Blue fine cartridge housings.',
    highlights: [
      'Heavy-duty FRP depth filtration vessel with multi-port backwash valve',
      'Dual Big Blue post-filtration cartridge housings with pressure gauges',
      '304 Stainless Steel corrosion-resistant floor skid frame',
      'Removes suspended solids, turbidity, rust & sediment before distribution or RO feed',
    ],
    applications: [
      'Commercial Complexes & Apartments',
      'Hotels, Resorts & Hospitals',
      'RO Pre-Treatment & Boiler Intake',
      'General Utility Clarified Water Supply',
    ],
  },
};

export const HOT_WATER_DATA = {
  title: 'Hot Water Circulation Systems',
  subtitle: 'Automated Thermal Loop Pumping',
  image: '/assets/aistudio/NEW_PRODUCT_WATCH_SALE_PROMO__Poster___7__bg_removed.png_40248ae5.png',
  imageCaption: 'Fig. 6.6 — Raj Pumps Hot Water Circulation System with dedicated Auto/Manual control panel & RH-37 pump.',
  applications: ['Hotel Hot Water Supply', 'Solar Water Heaters', 'Industrial Thermal Use'],
  highlights: [
    'Dedicated control panel with Control On, Pump On (Auto/Manual), and Manual Mode controls',
    'Paired with RH 37 centrifugal circulation pump (25 × 25 mm, up to 3.5 M³/hr, 23–24 m max head)',
  ],
};

export interface MasterIndexRow {
  model: string;
  seriesType: string;
  powerOrRange: string;
  maxDelivery: string;
  maxHead: string;
  folioId: string;
}

export const MASTER_MODEL_INDEX: MasterIndexRow[] = [
  { model: 'Type RC', seriesType: 'Vertical Multistage In-Line Centrifugal', powerOrRange: 'V-1 Standard Motor', maxDelivery: '90 M³/hr', maxHead: '> 560 Mtrs.', folioId: 'industrial' },
  { model: 'Type AOH', seriesType: 'Multistage Side Channel Self-Priming', powerOrRange: 'Multi-Material Duty', maxDelivery: '370 LPM', maxHead: '260 Mtrs.', folioId: 'industrial' },
  { model: 'Type R Series (R 51C Pulley Type)', seriesType: 'Multistage Side Channel Self-Priming', powerOrRange: 'Bare-Shaft Pulley / Bronze Impeller', maxDelivery: '370 LPM', maxHead: '260 Mtrs.', folioId: 'industrial' },
  { model: 'Vertical In-Line', seriesType: 'Back Pull-Out In-Line Centrifugal', powerOrRange: 'V-1 Standard Motor', maxDelivery: '300 M³/hr', maxHead: '100 Mtrs.', folioId: 'industrial' },
  { model: 'Combo Pumps', seriesType: 'Twin Vertical High-Pressure RO / Wash', powerOrRange: 'TEFC Fan Cooled', maxDelivery: '50 M³/hr', maxHead: '500 Mtrs.', folioId: 'industrial' },
  { model: 'BRIJ 05', seriesType: 'Regenerative Side Suction Top Delivery', powerOrRange: '0.5 HP / 0.37 kW', maxDelivery: '33 LPM @ 10m', maxHead: '30 Mtrs.', folioId: 'regenerative' },
  { model: 'BRIJ 10', seriesType: 'Regenerative Side Suction Top Delivery', powerOrRange: '1.0 HP / 0.75 kW', maxDelivery: '48 LPM @ 10m', maxHead: '60 Mtrs.', folioId: 'regenerative' },
  { model: 'MAXFLOW 075', seriesType: 'Regenerative Top Suction Top Delivery', powerOrRange: '0.75 HP / 0.55 kW', maxDelivery: '50 LPM @ 10m', maxHead: '35 Mtrs.', folioId: 'regenerative' },
  { model: 'GM 1 / GM 2 / GM 3', seriesType: 'Golden Midget Regenerative (SS / Gunmetal)', powerOrRange: '0.5 / 1.0 / 1.5 HP', maxDelivery: '23 LPM', maxHead: '25 / 50 / 75 Mtrs.', folioId: 'regenerative' },
  { model: 'MINI MARVEL', seriesType: 'Gunmetal / SS Regenerative', powerOrRange: '0.5 HP / 0.37 kW (2.8A)', maxDelivery: '38 LPM @ 5m', maxHead: '30 Mtrs.', folioId: 'regenerative' },
  { model: 'RPC-05 / 1 / 2', seriesType: 'Extended-Shaft Immersion / Coolant', powerOrRange: '0.5 / 1.0 / 2.0 HP', maxDelivery: '170 / 215 / 440 LPM', maxHead: '10–12 Mtrs. (14m max)', folioId: 'immersion' },
  { model: 'RH 37', seriesType: 'Low Head High Discharge Centrifugal', powerOrRange: '0.5 HP / 0.37 kW', maxDelivery: '3.5 M³/hr @ 12m', maxHead: '24 Mtrs.', folioId: 'immersion' },
  { model: 'Fire Fighting Package', seriesType: 'Vertical In-Line + Jockey + Panel', powerOrRange: 'Electric & Diesel Packages', maxDelivery: 'Up to 410 M³/hr', maxHead: 'Up to 120 Mtrs.', folioId: 'firefighting' },
  { model: 'Hot Water Circulation', seriesType: 'Thermal Loop & Control Panel', powerOrRange: 'Auto / Manual Panel', maxDelivery: '3.5 M³/hr (RH-37)', maxHead: '23–24 Mtrs.', folioId: 'firefighting' },
  { model: 'HPBS Pressure Boosters', seriesType: 'BRIJ / Mini / AJM / Twin & Triplex Skids', powerOrRange: '0.5 HP to Triplex Commercial', maxDelivery: 'Constant-Pressure Duty', maxHead: 'Automatic Pressure', folioId: 'pressure' },
  { model: 'RO Purification Plants', seriesType: 'Skid & Portable Reverse Osmosis', powerOrRange: 'Type RC High-Pressure Feed', maxDelivery: 'Custom Capacity', maxHead: 'High Pressure', folioId: 'roplants' },
  { model: 'Water Softener Plants', seriesType: 'Twin Industrial & Rooftop Automated', powerOrRange: 'Ion-Exchange Scale Prevention', maxDelivery: 'Custom Flow', maxHead: 'Soft & Fresh Water', folioId: 'treatment' },
  { model: 'Commercial General Filter', seriesType: 'FRP Media + Dual Big Blue SS Skid', powerOrRange: 'Multi-Port Filtration', maxDelivery: 'Commercial Flow', maxHead: 'Turbidity Removal', folioId: 'treatment' },
];
