export const CATEGORIES = [
  {
    slug: 'engine-parts',
    name: 'Engine Parts',
    h1: 'Genuine Engine Parts for Honda, BMW & Mercedes',
    title: 'Genuine Honda, BMW & Mercedes Engine Parts in Mumbai | Beena Auto',
    description:
      'Shop genuine OEM engine parts in Mumbai: iridium spark plugs, timing chain kits, cylinder head gaskets, piston kits, engine mountings & oil pans for Honda, BMW & Mercedes.',
    intro:
      'Precision OEM engine internals and gaskets including timing chains, spark plugs, piston kits, valve seals, and engine mountings — stocked at 428 Lamington Road, Mumbai.',
    img: '/images/parts-engine.png',
  },
  {
    slug: 'brake-parts',
    name: 'Brake Parts',
    h1: 'Genuine Brake Parts for Honda, BMW & Mercedes',
    title: 'Genuine Honda, BMW & Mercedes Brake Pads, Discs & Calipers | Beena Auto Mumbai',
    description:
      'Original ceramic brake pads, ventilated disc rotors, master cylinders, brake boosters, calipers & ABS sensors for Honda, BMW & Mercedes in Mumbai.',
    intro:
      'Factory-spec ceramic brake pads, ventilated rotors, master cylinders, calipers, and ABS wheel speed sensors engineered for fade-free stopping power.',
    img: '/images/parts-brake.png',
  },
  {
    slug: 'suspension-parts',
    name: 'Suspension Parts',
    h1: 'Genuine Suspension Parts for Honda, BMW & Mercedes',
    title: 'Genuine Honda, BMW & Mercedes Suspension & Shock Absorbers | Beena Auto Mumbai',
    description:
      'OEM shock absorbers, AirMatic struts, lower control arms, stabilizer links, coil springs & wheel hub bearings for Honda, BMW & Mercedes at Lamington Road, Mumbai.',
    intro:
      'Heavy-duty OEM shock absorbers, AirMatic struts, control arms, coil springs, stabilizer links, and hub bearings built for Indian road conditions.',
    img: '/images/parts-suspension.png',
  },
  {
    slug: 'steering-parts',
    name: 'Steering Parts',
    h1: 'Genuine Steering Parts for Honda, BMW & Mercedes',
    title: 'Genuine Steering Racks, Tie Rods & Ball Joints | Beena Auto Mumbai',
    description:
      'Buy genuine OEM steering racks, outer tie rod ends, inner tie rods, steering ball joints & rack boots for Honda City, Amaze, Civic, CR-V, BMW & Mercedes in Mumbai.',
    intro:
      'Direct-fit EPS steering rack assemblies, inner and outer tie rod ends, ball joints, and rack boots for tight, responsive handling.',
    img: '/images/parts-steering.png',
  },
  {
    slug: 'transmission',
    name: 'Transmission',
    h1: 'Genuine Transmission & Clutch Parts for Honda, BMW & Mercedes',
    title: 'Genuine CVT Belts, Clutch Kits, Flywheels & Drive Shafts | Beena Auto Mumbai',
    description:
      'Original Honda CVT drive belts, manual clutch plates, pressure plates, flywheels, CV axles & clutch cylinders stocked in Opera House, Mumbai.',
    intro:
      'Genuine Bando/Honda CVT drive belts, full clutch kits, flywheels, CV joints, and drive shafts for smooth manual and automatic shifting.',
    img: '/images/parts-transmission.png',
  },
  {
    slug: 'filters',
    name: 'Filters',
    h1: 'Genuine Oil, Air, Fuel & Cabin Filters for Honda, BMW & Mercedes',
    title: 'Genuine Oil, Air, Fuel & Cabin Filters | Honda, BMW & Mercedes | Beena Auto Mumbai',
    description:
      'Authentic OEM engine oil filters, air filter assemblies, fuel filters & activated carbon cabin AC filters for Honda, BMW & Mercedes vehicles in Mumbai.',
    intro:
      'Factory-grade engine oil, intake air, in-tank fuel, and activated carbon cabin filters to protect engine internals and cabin air quality.',
    img: '/images/parts-filters.png',
  },
  {
    slug: 'cooling-system',
    name: 'Cooling System',
    h1: 'Genuine Cooling System & AC Parts for Honda, BMW & Mercedes',
    title: 'Genuine Radiators, Water Pumps, Thermostats & AC Compressors | Beena Auto Mumbai',
    description:
      'OEM radiators, water pump assemblies, thermostats, fan motors, AC compressors, condensers & evaporator cores for Honda, BMW & Mercedes in Mumbai.',
    intro:
      'Complete engine cooling and climate control parts including aluminum radiators, water pumps, thermostats, AC compressors, and condensers.',
    img: '/images/parts-cooling.png',
  },
  {
    slug: 'electrical-parts',
    name: 'Electrical Parts',
    h1: 'Genuine Electrical & Sensor Parts for Honda, BMW & Mercedes',
    title: 'Genuine Alternators, Starters, Ignition Coils & Sensors | Beena Auto Mumbai',
    description:
      'Genuine OEM alternators, starter motors, fuel pumps, fuel injectors, ignition coils, throttle bodies & oxygen/crankshaft sensors in Mumbai.',
    intro:
      'Factory-calibrated alternators, starter motors, fuel delivery pumps, ignition coils, throttle bodies, and OEM engine management sensors.',
    img: '/images/parts-electrical.png',
  },
  {
    slug: 'body-parts',
    name: 'Body Parts',
    h1: 'Genuine Body Parts, Headlamps & Mirrors for Honda, BMW & Mercedes',
    title: 'Genuine Bumpers, Headlamps, Tail Lamps & Side Mirrors | Beena Auto Mumbai',
    description:
      'Original OEM front and rear bumpers, headlamp units, tail lamps & power side door mirrors for Honda City, Amaze, Civic, Jazz, WR-V & CR-V in Mumbai.',
    intro:
      'OEM-fit exterior body panels, headlamp and tail lamp assemblies, and wing mirrors with exact factory mounting geometry.',
    img: '/images/parts-body.png',
  },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
);

export const CATEGORY_BY_NAME = Object.fromEntries(
  CATEGORIES.map((c) => [c.name.toLowerCase(), c])
);
