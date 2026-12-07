export type Img = { src: string; w: number; h: number; alt: string };
export type Faq = { q: string; a: string };
export type Variant = { name: string; blurb: string; images: Img[] };

const img = (file: string, w: number, h: number, alt: string): Img => ({ src: `/images/${file}`, w, h, alt });

export const IMG = {
  matBlue: img('insulation-mat-blue.jpeg', 768, 1024, 'Blue electrical insulation mat'),
  matLightGray: img('insulation-mat-light-gray.jpeg', 768, 1147, 'Light gray electrical insulation mat'),
  matGreen: img('insulation-mat-green.jpeg', 720, 1256, 'Green electrical insulation mat'),
  matGray: img('insulation-mat-gray.jpeg', 768, 1056, 'Gray electrical insulation mat'),
  matBlueDotted: img('insulation-mat-blue-dotted.jpeg', 768, 1277, 'Blue dotted electrical insulation mat'),
  matGrayDotted: img('insulation-mat-gray-dotted.jpeg', 768, 1242, 'Gray dotted electrical insulation mat'),
  matBlueYellow: img('insulation-mat-blue-yellow.jpeg', 768, 791, 'Blue and yellow electrical insulation mat'),
  matRed: img('insulation-mat-red.jpeg', 768, 1056, 'Red electrical insulation mat'),
  natural: img('natural-rubber-sheet.jpg', 1029, 768, 'Natural rubber sheet roll'),
  neoprene: img('neoprene-rubber-sheet.jpg', 1029, 768, 'Neoprene rubber sheet roll'),
  epdm: img('epdm-rubber-sheet.jpg', 1029, 768, 'EPDM rubber sheet roll'),
  nitrile: img('nitrile-rubber-sheet.jpg', 1029, 768, 'Nitrile rubber sheet roll'),
  sbr: img('sbr-rubber-sheet.jpg', 1029, 768, 'SBR rubber sheet roll'),
  ptfe1: img('ptfe-packing-1.jpeg', 768, 1024, 'PTFE gland packing spool'),
  ptfe2: img('ptfe-packing-2.jpeg', 768, 1024, 'PTFE gland packing product'),
  graphite1: img('graphite-packing-1.jpeg', 768, 1024, 'Graphite gland packing reel'),
  graphite2: img('graphite-packing-2.jpeg', 1024, 768, 'Graphite gland packing stacked in coils'),
  carbon1: img('carbon-packing-1.jpeg', 1024, 768, 'Carbon gland packing in a stack'),
  carbon2: img('carbon-packing-2.jpeg', 768, 1024, 'Carbon gland packing on a spool'),
  aramid: img('aramid-packing.jpeg', 691, 1234, 'Aramid gland packing spool'),
};

export const MAT_CLASSES = [
  { name: 'Class A', thickness: '2 mm', voltage: '3.3 kV' },
  { name: 'Class B', thickness: '2.5 mm', voltage: '11 kV' },
  { name: 'Class C', thickness: '3 mm', voltage: '33 kV' },
];

export const MAT_IMAGES = [
  IMG.matBlue, IMG.matLightGray, IMG.matGreen, IMG.matGray,
  IMG.matBlueDotted, IMG.matGrayDotted, IMG.matBlueYellow, IMG.matRed,
];

export const RUBBER_TYPES: Variant[] = [
  { name: 'Natural Rubber Sheet', images: [IMG.natural],
    blurb: 'High elasticity with good tear and abrasion resistance. A general-purpose choice for gaskets, lining, padding and flooring where oil contact is not expected.' },
  { name: 'Neoprene Rubber Sheet', images: [IMG.neoprene],
    blurb: 'Balanced resistance to weather, ozone, moderate oils and flame. A dependable all-rounder for outdoor and mild-chemical service.' },
  { name: 'EPDM Rubber Sheet', images: [IMG.epdm],
    blurb: 'Excellent resistance to weather, ozone, UV, hot water and steam. Not suitable for petroleum oils or fuels.' },
  { name: 'Nitrile Rubber Sheet', images: [IMG.nitrile],
    blurb: 'Strong resistance to petroleum oils, fuels and hydraulic fluids. Used for oil-contact gaskets and seals.' },
  { name: 'SBR Rubber Sheet', images: [IMG.sbr],
    blurb: 'Economical general-purpose rubber with good abrasion resistance for non-oil applications such as padding, platforms and packing.' },
];

export const PACKING_TYPES: Variant[] = [
  { name: 'PTFE', images: [IMG.ptfe1, IMG.ptfe2],
    blurb: 'Chemically inert and low-friction. Suited to pumps and valves handling aggressive chemicals, acids and solvents.' },
  { name: 'Graphite', images: [IMG.graphite1, IMG.graphite2],
    blurb: 'Handles high temperature and pressure. A standard choice for steam valves and hot-service pumps.' },
  { name: 'Carbon', images: [IMG.carbon1, IMG.carbon2],
    blurb: 'Carbon-fibre packing with strong heat tolerance and abrasion resistance for demanding rotating equipment.' },
  { name: 'Aramid', images: [IMG.aramid],
    blurb: 'High-strength aramid fibre that stands up to abrasive media such as slurries.' },
];

export const HOSE_TYPES: Variant[] = [
  { name: 'Water Hose', images: [], blurb: 'For water suction and delivery in plants, workshops and utilities.' },
  { name: 'Air Hose', images: [], blurb: 'For compressed-air tools and pneumatic lines.' },
  { name: 'Chemical Hose', images: [], blurb: 'Chemical-resistant lining for transferring acids, alkalis and solvents. Share the medium so we can confirm compatibility.' },
  { name: 'Sand Blasting Hose', images: [], blurb: 'Abrasion-resistant inner tube built for abrasive blasting.' },
  { name: 'Slurry Hose', images: [], blurb: 'Abrasion-resistant hose for transferring abrasive slurries.' },
];

export type Product = {
  slug: string;
  code: string;
  name: string;
  /** <title> text (the layout adds "| AADITYA ENTERPRISE") */
  seoTitle: string;
  metaDescription: string;
  h1: string;
  /** Answer-first paragraph: reads well as a standalone snippet for Google, AI Overviews, ChatGPT, etc. */
  lead: string;
  uses: string[];
  variantsTitle?: string;
  variants?: Variant[];
  gallery?: Img[];
  ogImage: Img;
  interest: string;
  faqs: Faq[];
};

export const PRODUCTS: Product[] = [
  {
    slug: 'electrical-insulation-mats',
    code: 'MAT-01',
    name: 'Electrical Insulation Mats',
    seoTitle: 'Electrical Insulation Mats Supplier, Vadodara',
    metaDescription:
      'Electrical insulation mats and sheets in Class A (3.3 kV), Class B (11 kV) and Class C (33 kV) from AADITYA ENTERPRISE, Vadodara, Gujarat. ERDA-approved. Request a quote.',
    h1: 'Electrical Insulation Mats in Vadodara',
    lead:
      'Electrical insulation mats are rubber floor mats placed in front of switchgear, control panels and transformers so that a person standing on them is insulated from the ground. AADITYA ENTERPRISE supplies insulation mats from Vadodara, Gujarat in three classes: Class A (2 mm, 3.3 kV), Class B (2.5 mm, 11 kV) and Class C (3 mm, 33 kV).',
    uses: [
      'In front of LT and HT switchboards and control panels',
      'Around transformers, MCC rooms and substations',
      'Power plants and process-industry control rooms',
      'Any live-equipment area that needs a shock-protection floor surface',
    ],
    gallery: MAT_IMAGES,
    ogImage: IMG.matBlue,
    // CONFIRM: the ERDA-approval claims in the metaDescription and FAQs below were stated by the owner; remove them if that ever changes.
    interest: 'Electrical Insulation Sheets - Class A (2 mm / 3.3 kV)',
    faqs: [
      { q: 'What is an electrical insulation mat used for?',
        a: 'An electrical insulation mat is laid on the floor in front of switchgear, panels, transformers and other live equipment. It insulates the person standing on it from the ground, which reduces the risk of electric shock. It is a supplementary safety measure and works alongside proper earthing and safe working practice.' },
      { q: 'Which class of insulation mat do I need?',
        a: 'Choose a class rated at or above the highest voltage present at the location. We supply Class A (2 mm thick, 3.3 kV), Class B (2.5 mm thick, 11 kV) and Class C (3 mm thick, 33 kV). If you are unsure, send us the installation voltage and we will recommend one.' },
      { q: 'Are your insulation mats ERDA approved?',
        a: 'Yes. All three insulation mat types we supply carry ERDA approval.' },
      { q: 'What colours and surface patterns are available?',
        a: 'We stock mats in colours such as blue, gray, light gray, green, red and blue-yellow, in plain and dotted surface patterns.' },
      { q: 'Do you supply insulation mats in Vadodara and Gujarat?',
        a: 'Yes. We are based in Vadodara, Gujarat and supply industries, contractors and electrical installations. Send an inquiry with the class, size and quantity you need and we will reply with a quotation.' },
    ],
  },
  {
    slug: 'rubber-sheets',
    code: 'RUB-02',
    name: 'Rubber Sheets',
    seoTitle: 'Rubber Sheets Supplier, Vadodara',
    metaDescription:
      'Natural, neoprene, EPDM, nitrile and SBR rubber sheets from AADITYA ENTERPRISE, Vadodara, Gujarat. Help choosing the right rubber for oil, weather or general use.',
    h1: 'Industrial Rubber Sheets in Vadodara',
    lead:
      'Industrial rubber sheets are flat rubber stock used for gaskets, lining, padding, flooring and sealing. AADITYA ENTERPRISE supplies five types from Vadodara, Gujarat: natural rubber, neoprene, EPDM, nitrile and SBR, so the material can be matched to oil, weather, heat or general-purpose service.',
    uses: [
      'Gaskets and seals for flanges, covers and machinery',
      'Lining and padding for tanks, chutes and tables',
      'Anti-vibration and cushioning pads',
      'Workshop and plant flooring',
    ],
    variantsTitle: 'Rubber sheet types',
    variants: RUBBER_TYPES,
    ogImage: IMG.natural,
    interest: 'Rubber Sheets',
    faqs: [
      { q: 'Which rubber sheet is best for oil and fuel contact?',
        a: 'Nitrile (NBR) rubber is the usual choice for contact with petroleum oils, fuels and hydraulic fluids. Natural rubber, SBR and EPDM are not recommended for oil service.' },
      { q: 'Which rubber sheet suits outdoor use and weather exposure?',
        a: 'EPDM has excellent resistance to weather, ozone, UV and hot water. Neoprene is a good alternative where moderate oil or flame resistance is also needed.' },
      { q: 'What is the difference between natural rubber and SBR sheets?',
        a: 'Natural rubber offers higher elasticity and tear strength. SBR is a more economical synthetic with good abrasion resistance. Neither is suited to oils.' },
      { q: 'What details should I send to get a quotation?',
        a: 'Send the rubber type, thickness, width, length or roll quantity, and the working medium and temperature if known. We will respond with a quotation.' },
    ],
  },
  {
    slug: 'gland-packing',
    code: 'GLP-03',
    name: 'Gland Packing',
    seoTitle: 'Gland Packing Supplier, Vadodara',
    metaDescription:
      'PTFE, graphite, carbon and aramid gland packing from AADITYA ENTERPRISE, Vadodara, Gujarat, for pumps and valves. Tell us the media, temperature and shaft size for a quote.',
    h1: 'Gland Packing in Vadodara',
    lead:
      'Gland packing is braided sealing material compressed into the stuffing box of a pump or valve to stop leakage along the shaft or stem. AADITYA ENTERPRISE supplies PTFE, graphite, carbon and aramid gland packing from Vadodara, Gujarat for chemical, steam, high-temperature and abrasive service.',
    uses: [
      'Centrifugal and reciprocating pump stuffing boxes',
      'Valve stems in steam, water and chemical lines',
      'Agitators and mixers',
      'Boiler-feed and other hot-service equipment',
    ],
    variantsTitle: 'Gland packing types',
    variants: PACKING_TYPES,
    ogImage: IMG.graphite1,
    interest: 'Gland Packing',
    faqs: [
      { q: 'What is gland packing used for?',
        a: 'Gland packing seals the gap between a moving shaft or valve stem and the equipment housing. It is compressed in the stuffing box by the gland follower so that leakage is kept under control.' },
      { q: 'Which gland packing is best for chemicals?',
        a: 'PTFE packing is chemically inert and is the common choice for acids, solvents and aggressive chemicals.' },
      { q: 'Which gland packing is used for steam and high temperature?',
        a: 'Graphite and carbon packing tolerate high temperatures and are widely used on steam valves and hot-service pumps.' },
      { q: 'What information do you need to recommend a packing?',
        a: 'Tell us the medium, temperature, pressure, shaft or stem size and whether the equipment is rotating or reciprocating. We will suggest a suitable packing and quote.' },
    ],
  },
  {
    slug: 'flexible-rubber-hoses',
    code: 'HOS-04',
    name: 'Flexible Rubber Hoses',
    seoTitle: 'Flexible Rubber Hoses Supplier, Vadodara',
    metaDescription:
      'Water, air, chemical, sand blasting and slurry flexible rubber hoses from AADITYA ENTERPRISE, Vadodara, Gujarat. Send your medium and size for a quotation.',
    h1: 'Flexible Rubber Hoses in Vadodara',
    lead:
      'Flexible rubber hoses carry liquids, air and abrasive media between equipment. AADITYA ENTERPRISE supplies water, air, chemical, sand blasting and slurry hoses from Vadodara, Gujarat for industrial and maintenance use.',
    uses: [
      'Water transfer in plants and workshops',
      'Compressed-air tool lines',
      'Chemical transfer where the hose lining is compatible',
      'Abrasive blasting and slurry handling',
    ],
    variantsTitle: 'Hose types',
    variants: HOSE_TYPES,
    ogImage: IMG.natural,
    interest: 'Flexible Rubber Hoses',
    faqs: [
      { q: 'What types of flexible rubber hose do you supply?',
        a: 'We supply water hose, air hose, chemical hose, sand blasting hose and slurry hose.' },
      { q: 'Which hose should I use for sand blasting?',
        a: 'Use a dedicated sand blasting hose. Its abrasion-resistant inner tube is built for the abrasive stream that would quickly wear out a general-purpose hose.' },
      { q: 'How do I choose a chemical hose?',
        a: 'The lining must be compatible with the chemical. Send us the chemical name, concentration, temperature and the hose size and we will confirm a suitable option.' },
    ],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const HOME_FAQS: Faq[] = [
  { q: 'What does AADITYA ENTERPRISE supply?',
    a: 'AADITYA ENTERPRISE is an industrial supplier in Vadodara, Gujarat. We supply electrical insulation mats and sheets, rubber sheets (natural, neoprene, EPDM, nitrile and SBR), gland packing (PTFE, graphite, carbon and aramid) and flexible rubber hoses.' },
  { q: 'Where is AADITYA ENTERPRISE located?',
    a: 'We are based in Vadodara, Gujarat, India. You can reach us on 7777966467 or 9426324273, or by email at aadityaent2003@yahoo.co.in.' },
  { q: 'Which electrical insulation mat class do I need?',
    a: 'Pick a class rated at or above the highest voltage at the location: Class A is 2 mm thick for 3.3 kV, Class B is 2.5 mm for 11 kV and Class C is 3 mm for 33 kV. Our insulation mats are ERDA approved.' },
  { q: 'Which industries do you serve?',
    a: 'We serve manufacturing, engineering, chemical, pharmaceutical, power, infrastructure and maintenance customers.' },
  { q: 'How can I get a quotation?',
    a: 'Use the inquiry form on this page or call us. Include the product, size or class, quantity and your location, and we will get back to you with a quotation.' },
];
