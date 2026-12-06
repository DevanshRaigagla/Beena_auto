import { useState, useMemo } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { Search, Car, X } from 'lucide-react';
import { useSEO } from '../seo/useSEO';
import { CATEGORIES, CATEGORY_BY_SLUG } from '../data/categories';
import VehicleSelectorBar from '../components/VehicleSelectorBar';
import {
  useSavedVehicle,
  clearSavedVehicle,
  doesProductMatchVehicle,
  formatVehicleLabel,
} from '../data/vehicles';

export const ALL_PRODUCTS = [
  { id: '0', name: 'Iridium Spark Plug Set', category: 'Engine Parts', oem: '12290-R48-H01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-spark-plug.png' },
  { id: '1', name: 'Engine Air Filter Assembly', category: 'Filters', oem: '17220-5A2-A00', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-air-filter.png' },
  { id: '2', name: 'Front Ceramic Brake Pads', category: 'Brake Parts', oem: '45022-T2G-A01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V, Accord', img: '/images/parts-brake-pads.png' },
  { id: '3', name: 'Manual Clutch Plate', category: 'Transmission', oem: '22200-RNR-M01', cars: 'Honda City, Amaze', img: '/images/parts-clutch-plate.png' },
  { id: '4', name: 'Steering Ball Joint', category: 'Steering Parts', oem: '51220-SDA-A02', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V, Accord', img: '/images/parts-ball-joint.png' },
  { id: '5', name: 'Outer Tie Rod End', category: 'Steering Parts', oem: '53540-S04-013', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-tie-rod-end.png' },
  { id: '6', name: 'Front Lower Control Arm', category: 'Suspension Parts', oem: '51350-TBA-A00', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-suspension.png' },
  { id: '7', name: 'Ventilated Brake Disc', category: 'Brake Parts', oem: '45251-T2G-A01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V, Elevate', img: '/images/parts-brake-disc.png' },
  { id: '8', name: 'Clutch Pressure Plate', category: 'Transmission', oem: '22300-RNR-M01', cars: 'Honda City, Amaze', img: '/images/parts-clutch-plate.png' },
  { id: '9', name: 'Engine Timing Belt', category: 'Engine Parts', oem: '14400-PMM-A02', cars: 'Honda Civic, City', img: '/images/parts-timing-belt.png' },
  { id: '10', name: 'Water Pump Assembly', category: 'Cooling System', oem: '19200-RBC-013', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V, Accord', img: '/images/parts-cooling.png' },
  { id: '11', name: 'Fuel Injector Nozzle', category: 'Electrical Parts', oem: '16450-RNA-A01', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-fuel-injector.png' },
  { id: '12', name: 'Premium Engine Oil Filter', category: 'Filters', oem: '11428507683', cars: 'BMW 3 Series, 5 Series', img: '/images/parts-filters.png' },
  { id: '13', name: 'M-Sport Ceramic Brake Pads', category: 'Brake Parts', oem: '34116850885', cars: 'BMW X5, 5 Series', img: '/images/parts-brake-pads.png' },
  { id: '14', name: 'Active Carbon Cabin Filter', category: 'Filters', oem: 'A2058350147', cars: 'Mercedes C-Class, E-Class', img: '/images/parts-filters.png' },
  { id: '15', name: 'AirMatic Shock Absorber', category: 'Suspension Parts', oem: 'A1663201313', cars: 'Mercedes GLE', img: '/images/parts-shock-absorber.png' },
  { id: '16', name: 'Engine Main Bearing Set', category: 'Engine Parts', oem: '13341-PAA-A01', cars: 'Honda City, Amaze, Civic', img: '/images/parts-main-bearing.png' },
  { id: '17', name: 'Connecting Rod Bearing Set', category: 'Engine Parts', oem: '13216-PAA-A01', cars: 'Honda City, Jazz, WR-V', img: '/images/parts-con-rod-bearing.png' },
  { id: '18', name: 'Engine Valve Set (Intake & Exhaust)', category: 'Engine Parts', oem: '14711-PLC-000', cars: 'Honda City, Amaze, Civic, Jazz', img: '/images/parts-valve-set.png' },
  { id: '19', name: 'Cylinder Head Gasket', category: 'Engine Parts', oem: '12251-PLC-000', cars: 'Honda City, Amaze, Civic, CR-V, WR-V, Elevate', img: '/images/parts-head-gasket.png' },
  { id: '20', name: 'Engine Valve Stem Seal Set', category: 'Engine Parts', oem: '12209-PCX-004', cars: 'Honda City, Civic, CR-V, Jazz', img: '/images/parts-valve-seal.png' },
  { id: '21', name: 'Crankshaft Thrust Washer Set', category: 'Engine Parts', oem: '13014-PH7-003', cars: 'Honda City, Amaze, Civic, WR-V', img: '/images/parts-thrust-washer.png' },
  { id: '22', name: 'Honda Brake Master Cylinder', category: 'Brake Parts', oem: '46100-TF0-G01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-brake-mc.png' },
  { id: '23', name: 'Honda Brake Booster (Servo)', category: 'Brake Parts', oem: '01469-TF0-G00', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-brake-booster.png' },
  { id: '24', name: 'Honda Rear Brake Shoe / Liner', category: 'Brake Parts', oem: '43153-TF0-G01', cars: 'Honda City, Amaze, Jazz, BR-V', img: '/images/parts-brake-liner.png' },
  { id: '25', name: 'Honda Premium Brake Pad Set', category: 'Brake Parts', oem: '45022-T7A-000', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V, Elevate', img: '/images/parts-brake-pads.png' },
  { id: '26', name: 'Honda Front Disc Rotor', category: 'Brake Parts', oem: '45251-T7A-000', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V, Elevate', img: '/images/parts-brake-disc.png' },
  { id: '27', name: 'BMW Brake Master Cylinder', category: 'Brake Parts', oem: '34316773663', cars: 'BMW 3 Series, 5 Series', img: '/images/parts-brake-mc.png' },
  { id: '28', name: 'BMW Vacuum Brake Booster', category: 'Brake Parts', oem: '34336779679', cars: 'BMW 3 Series, X5', img: '/images/parts-brake-booster.png' },
  { id: '29', name: 'BMW Parking Brake Shoe Set', category: 'Brake Parts', oem: '34416761292', cars: 'BMW 3 Series, 5 Series', img: '/images/parts-brake-liner.png' },
  { id: '30', name: 'BMW Performance Brake Pads', category: 'Brake Parts', oem: '34116799166', cars: 'BMW 3 Series, X5', img: '/images/parts-brake-pads.png' },
  { id: '31', name: 'BMW Ventilated Disc Rotor', category: 'Brake Parts', oem: '34116792223', cars: 'BMW 3 Series, 5 Series', img: '/images/parts-brake-disc.png' },
  { id: '32', name: 'Mercedes Brake Master Cylinder', category: 'Brake Parts', oem: 'A0064307701', cars: 'Mercedes C-Class, E-Class', img: '/images/parts-brake-mc.png' },
  { id: '33', name: 'Mercedes Brake Booster', category: 'Brake Parts', oem: 'A0044302630', cars: 'Mercedes E-Class, GLE', img: '/images/parts-brake-booster.png' },
  { id: '34', name: 'Mercedes Parking Brake Shoe', category: 'Brake Parts', oem: 'A2044200620', cars: 'Mercedes C-Class, E-Class', img: '/images/parts-brake-liner.png' },
  { id: '35', name: 'Mercedes Ceramic Brake Pads', category: 'Brake Parts', oem: 'A0004203002', cars: 'Mercedes C-Class, GLE', img: '/images/parts-brake-pads.png' },
  { id: '36', name: 'Mercedes Front Disc Rotor', category: 'Brake Parts', oem: 'A0004211112', cars: 'Mercedes E-Class, GLE', img: '/images/parts-brake-disc.png' },
  { id: '37', name: 'Honda CVT Drive Belt', category: 'Transmission', oem: 'BANDO HMMF', cars: 'Honda City, Amaze, Jazz, CR-V', img: '/images/parts-cvt-belt.png' },
  { id: '38', name: 'Engine Oil Filter (Honda)', category: 'Filters', oem: '15400-RAF-T01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-filters.png' },
  { id: '39', name: 'Fuel Filter (Honda)', category: 'Filters', oem: '17048-T5A-000', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-filters.png' },
  { id: '40', name: 'Cabin (AC) Filter (Honda)', category: 'Filters', oem: '80291-T5R-A01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-filters.png' },
  { id: '41', name: 'Timing Chain Kit (Honda)', category: 'Engine Parts', oem: '14401-R1A-A01-K', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-timing-belt.png' },
  { id: '42', name: 'Timing Chain Tensioner (Honda)', category: 'Engine Parts', oem: '14510-R1A-A01', cars: 'Honda City, Amaze', img: '/images/parts-timing-tensioner.png' },
  { id: '43', name: 'Valve Cover Gasket (Honda)', category: 'Engine Parts', oem: '12030-R1A-A01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-valve-cover-gasket.png' },
  { id: '44', name: 'Thermostat (Honda)', category: 'Cooling System', oem: '19301-RAF-T01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, CR-V', img: '/images/parts-thermostat.png' },
  { id: '45', name: 'Radiator (Honda)', category: 'Cooling System', oem: '19010-R1A-A01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-radiator.png' },
  { id: '46', name: 'Radiator Fan Motor (Honda)', category: 'Cooling System', oem: '19030-R1A-A01', cars: 'Honda City, Amaze', img: '/images/parts-fan-motor.png' },
  { id: '47', name: 'Coolant Reservoir Tank (Honda)', category: 'Cooling System', oem: '19101-R1A-A01', cars: 'Honda City, Amaze', img: '/images/parts-coolant-tank.png' },
  { id: '48', name: 'Piston Kit (Honda City)', category: 'Engine Parts', oem: '13010-R1A-A01', cars: 'Honda City', img: '/images/parts-piston.png' },
  { id: '49', name: 'Piston Ring Set (Honda City)', category: 'Engine Parts', oem: '13011-R1A-A01', cars: 'Honda City', img: '/images/parts-piston.png' },
  { id: '50', name: 'Connecting Rod (Honda City)', category: 'Engine Parts', oem: '13201-R1A-A01', cars: 'Honda City', img: '/images/parts-con-rod-bearing.png' },
  { id: '51', name: 'Crankshaft (Honda City)', category: 'Engine Parts', oem: '13310-R1A-A01', cars: 'Honda City', img: '/images/parts-crankshaft.png' },
  { id: '52', name: 'Camshaft (Honda City)', category: 'Engine Parts', oem: '14110-R1A-A01', cars: 'Honda City', img: '/images/parts-camshaft.svg' },
  { id: '53', name: 'PCV Valve (Honda)', category: 'Engine Parts', oem: '17130-PND-A01', cars: 'Honda City, Amaze, Jazz', img: '/images/parts-pcv-valve.png' },
  { id: '54', name: 'Engine Belt (Serpentine Belt)', category: 'Engine Parts', oem: '38920-R1A-A01', cars: 'Honda City', img: '/images/parts-timing-belt.png' },
  { id: '55', name: 'Belt Tensioner (Honda)', category: 'Engine Parts', oem: '31170-R1A-A01', cars: 'Honda City', img: '/images/parts-belt-tensioner.png' },
  { id: '56', name: 'Idler Pulley (Honda)', category: 'Engine Parts', oem: '31190-R1A-A01', cars: 'Honda City', img: '/images/parts-idler-pulley.png' },
  { id: '57', name: 'Engine Mounting (Honda)', category: 'Engine Parts', oem: '50820-T5A-J01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-engine-mounting.png' },
  { id: '58', name: 'Oil Pan (Honda)', category: 'Engine Parts', oem: '11200-R1A-A01', cars: 'Honda City, Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-oil-pan.png' },
  { id: '59', name: 'Intake Manifold (Honda)', category: 'Engine Parts', oem: '17110-R1A-A01', cars: 'Honda City', img: '/images/parts-intake-manifold.png' },
  { id: '60', name: 'Exhaust Manifold (Honda)', category: 'Engine Parts', oem: '18100-R1A-A01', cars: 'Honda City', img: '/images/parts-exhaust-manifold.png' },
  { id: '61', name: 'Brake Drum (Honda)', category: 'Brake Parts', oem: '42610-T5A-000', cars: 'Honda Amaze, Jazz, BR-V', img: '/images/parts-brake-drum.png' },
  { id: '62', name: 'Brake Caliper (Honda)', category: 'Brake Parts', oem: '45018-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-brake-caliper.png' },
  { id: '63', name: 'ABS Wheel Speed Sensor', category: 'Brake Parts', oem: '57450-T5A-000', cars: 'Honda Amaze, Civic, CR-V', img: '/images/parts-abs-sensor.png' },
  { id: '64', name: 'Brake Hose (Honda)', category: 'Brake Parts', oem: '01464-T5A-000', cars: 'Honda Amaze', img: '/images/parts-brake-hose.png' },
  { id: '65', name: 'Inner Tie Rod (Honda)', category: 'Steering Parts', oem: '53010-T5A-000', cars: 'Honda Amaze', img: '/images/parts-inner-tie-rod.png' },
  { id: '66', name: 'Steering Rack Assembly', category: 'Steering Parts', oem: '53601-T5A-000', cars: 'Honda Amaze, Civic, CR-V', img: '/images/parts-steering-rack.png' },
  { id: '67', name: 'Steering Rack Boot (Honda)', category: 'Steering Parts', oem: '53534-T5A-000', cars: 'Honda Amaze', img: '/images/parts-steering-boot.png' },
  { id: '68', name: 'Stabilizer Link (Honda)', category: 'Suspension Parts', oem: '51320-T5A-000', cars: 'Honda Amaze', img: '/images/parts-stabilizer-link.png' },
  { id: '69', name: 'Stabilizer Bush (Honda)', category: 'Suspension Parts', oem: '51306-T5A-000', cars: 'Honda Amaze', img: '/images/parts-stabilizer-bush.png' },
  { id: '70', name: 'Coil Spring (Honda)', category: 'Suspension Parts', oem: '51401-T5A-000', cars: 'Honda Amaze', img: '/images/parts-coil-spring.png' },
  { id: '71', name: 'Wheel Hub Bearing (Honda)', category: 'Suspension Parts', oem: '44300-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, CR-V', img: '/images/parts-wheel-bearing.png' },
  { id: '72', name: 'Shock Absorber (Honda)', category: 'Suspension Parts', oem: '51611-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-shock-absorber.png' },
  { id: '73', name: 'Clutch Release Bearing (Honda)', category: 'Transmission', oem: '22810-RP8-005', cars: 'Honda Amaze', img: '/images/parts-clutch-bearing.svg' },
  { id: '74', name: 'Flywheel Assembly (Honda)', category: 'Transmission', oem: '22100-RP8-005', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-flywheel.png' },
  { id: '75', name: 'Clutch Master Cylinder (Honda)', category: 'Transmission', oem: '46920-T5A-000', cars: 'Honda Amaze', img: '/images/parts-clutch-mc.svg' },
  { id: '76', name: 'Clutch Slave Cylinder (Honda)', category: 'Transmission', oem: '46930-T5A-000', cars: 'Honda Amaze', img: '/images/parts-clutch-slave.svg' },
  { id: '77', name: 'Drive Shaft / CV Axle (Honda)', category: 'Transmission', oem: '44305-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-drive-shaft.png' },
  { id: '78', name: 'CV Joint Kit (Honda)', category: 'Transmission', oem: '44018-T5A-000', cars: 'Honda Amaze', img: '/images/parts-cv-joint.svg' },
  { id: '79', name: 'Clutch Kit (Honda)', category: 'Transmission', oem: '22125-RP8-005', cars: 'Honda Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-clutch-kit.svg' },
  { id: '80', name: 'CVT Transmission Filter', category: 'Transmission', oem: '25420-5T0-003', cars: 'Honda CR-V', img: '/images/parts-cvt-filter.svg' },
  { id: '81', name: 'Fuel Pump Assembly (Honda)', category: 'Electrical Parts', oem: '17045-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-fuel-pump.png' },
  { id: '82', name: 'Throttle Body (Honda)', category: 'Electrical Parts', oem: '16400-5A2-A01', cars: 'Honda Amaze', img: '/images/parts-throttle-body.svg' },
  { id: '83', name: 'Alternator Assembly (Honda)', category: 'Electrical Parts', oem: '31100-5A2-A01', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-alternator.png' },
  { id: '84', name: 'Starter Motor (Honda)', category: 'Electrical Parts', oem: '31200-5A2-A01', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-starter-motor.svg' },
  { id: '85', name: 'Car Battery (Honda)', category: 'Electrical Parts', oem: '31500-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-battery.svg' },
  { id: '86', name: 'Oxygen Sensor (Honda)', category: 'Electrical Parts', oem: '36531-5A2-A01', cars: 'Honda Amaze, CR-V', img: '/images/parts-oxygen-sensor.svg' },
  { id: '87', name: 'Crankshaft Position Sensor', category: 'Electrical Parts', oem: '37500-R1A-A01', cars: 'Honda Amaze', img: '/images/parts-crankshaft-sensor.svg' },
  { id: '88', name: 'Camshaft Position Sensor', category: 'Electrical Parts', oem: '37510-R1A-A01', cars: 'Honda Amaze', img: '/images/parts-camshaft-sensor.svg' },
  { id: '89', name: 'MAP Sensor (Honda)', category: 'Electrical Parts', oem: '37830-RNA-A01', cars: 'Honda Amaze', img: '/images/parts-map-sensor.svg' },
  { id: '90', name: 'Ignition Coil Pack (Honda)', category: 'Electrical Parts', oem: '30520-5A2-A01', cars: 'Honda Amaze, Jazz, Civic, CR-V', img: '/images/parts-ignition-coil.svg' },
  { id: '91', name: 'AC Compressor (Honda)', category: 'Cooling System', oem: '38810-5A2-A01', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-ac-compressor.svg' },
  { id: '92', name: 'AC Condenser (Honda)', category: 'Cooling System', oem: '80110-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-ac-condenser.svg' },
  { id: '93', name: 'AC Blower Motor (Honda)', category: 'Cooling System', oem: '79310-T5A-000', cars: 'Honda Amaze', img: '/images/parts-blower-motor.svg' },
  { id: '94', name: 'AC Evaporator Core (Honda)', category: 'Cooling System', oem: '80211-T5A-000', cars: 'Honda Amaze', img: '/images/parts-ac-evaporator.svg' },
  { id: '95', name: 'Expansion Valve (AC)', category: 'Cooling System', oem: '80220-T5A-000', cars: 'Honda Amaze', img: '/images/parts-expansion-valve.svg' },
  { id: '96', name: 'Front Bumper (Honda)', category: 'Body Parts', oem: '71101-T5A-000', cars: 'Honda Amaze, Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-front-bumper.svg' },
  { id: '97', name: 'Rear Bumper (Honda)', category: 'Body Parts', oem: '71501-T5A-000', cars: 'Honda Amaze, WR-V, BR-V, CR-V', img: '/images/parts-rear-bumper.svg' },
  { id: '98', name: 'Headlamp Unit (Honda)', category: 'Body Parts', oem: '33100-T5A-000', cars: 'Honda Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-headlamp.svg' },
  { id: '99', name: 'Tail Lamp Unit (Honda)', category: 'Body Parts', oem: '33500-T5A-000', cars: 'Honda Jazz, WR-V, Civic, BR-V, CR-V', img: '/images/parts-tail-lamp.svg' },
  { id: '100', name: 'Side Door Mirror (Honda)', category: 'Body Parts', oem: '76200-T5A-000', cars: 'Honda CR-V', img: '/images/parts-side-mirror.svg' },
];

const Products = () => {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const queryParam = searchParams.get('q') || '';
  const brandParam = searchParams.get('brand') || 'All';

  const normalizedSlug = (categorySlug || categoryParam || '').toLowerCase().trim();
  const activeCategory = CATEGORY_BY_SLUG[normalizedSlug] || null;

  const categoryProducts = useMemo(() => {
    if (activeCategory) {
      return ALL_PRODUCTS.filter((p) => p.category.toLowerCase() === activeCategory.name.toLowerCase());
    }
    if (normalizedSlug) {
      const normalizedName = normalizedSlug.replace(/-/g, ' ');
      return ALL_PRODUCTS.filter((p) => p.category.toLowerCase() === normalizedName);
    }
    return ALL_PRODUCTS;
  }, [activeCategory, normalizedSlug]);

  const seoConfig = useMemo(() => {
    const canonicalPath = activeCategory ? `/spare-parts/${activeCategory.slug}` : '/products';
    const pageUrl = `https://beena-auto.vercel.app${canonicalPath}`;
    const listProducts = activeCategory ? categoryProducts : ALL_PRODUCTS.slice(0, 20);

    const breadcrumbs = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
      ...(activeCategory
        ? [
            { '@type': 'ListItem', position: 2, name: 'Spare Parts Categories', item: 'https://beena-auto.vercel.app/categories' },
            { '@type': 'ListItem', position: 3, name: activeCategory.name, item: pageUrl },
          ]
        : [{ '@type': 'ListItem', position: 2, name: 'Products', item: pageUrl }]),
    ];

    return {
      title: activeCategory
        ? activeCategory.title
        : 'Genuine Honda, BMW & Mercedes Spare Parts Catalog | 100+ OEM Parts | Beena Auto Mumbai',
      description: activeCategory
        ? activeCategory.description
        : 'Shop 100+ genuine OEM spare parts for Honda City, Amaze, Civic, CR-V, Jazz, Elevate, BMW 3 Series, X5, 5 Series, Mercedes C-Class, E-Class & GLE. Engine, brake, suspension, filters, electrical & more. Mumbai.',
      keywords: activeCategory
        ? activeCategory.keywords
        : 'buy Honda spare parts online India, Honda City brake pads price Mumbai, Honda Amaze engine parts, Honda i-VTEC engine parts, Honda i-DTEC diesel parts, genuine Honda oil filter, Honda CVT belt price, Honda timing chain kit, Honda suspension parts price, BMW M-Sport brake pads, BMW engine oil filter, Mercedes AirMatic shock absorber, Mercedes ceramic brake pads, OEM auto parts India, genuine replacement parts India, spare parts catalog online Mumbai, 4 wheeler spare parts Lamington Road',
      canonical: canonicalPath,
      ogImage: activeCategory ? `https://beena-auto.vercel.app${activeCategory.img}` : undefined,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: activeCategory
              ? `${activeCategory.name} – Beena Auto Accessories`
              : 'Spare Parts Catalog – Beena Auto Accessories',
            description: activeCategory
              ? activeCategory.description
              : 'Complete catalog of 100+ genuine OEM spare parts for Honda, BMW and Mercedes vehicles.',
            isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: breadcrumbs,
            },
          },
          {
            '@type': 'ItemList',
            name: activeCategory
              ? `Genuine ${activeCategory.name}`
              : 'Genuine OEM Auto Spare Parts',
            description: activeCategory
              ? activeCategory.intro
              : 'All available genuine Honda, BMW and Mercedes spare parts.',
            numberOfItems: categoryProducts.length,
            itemListElement: listProducts.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: `https://beena-auto.vercel.app/products/${p.id}`,
              item: {
                '@type': 'Product',
                name: p.name,
                description: `Genuine ${p.name} compatible with ${p.cars}. Available at Beena Auto Accessories Mumbai.`,
                sku: `BA-${p.id}`,
                category: p.category,
                brand: { '@type': 'Brand', name: p.cars.split(',')[0].trim().split(' ')[0] },
                offers: { '@type': 'Offer', availability: 'https://schema.org/InStock', priceCurrency: 'INR', seller: { '@type': 'Organization', name: 'Beena Auto Accessories' } },
              },
            })),
          },
        ],
      },
    };
  }, [activeCategory, categoryProducts]);

  useSEO(seoConfig);

  const [prevQueryParam, setPrevQueryParam] = useState(queryParam);
  const [prevBrandParam, setPrevBrandParam] = useState(brandParam);
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedBrand, setSelectedBrand] = useState(brandParam);
  const savedVehicle = useSavedVehicle();

  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam);
    setSearchTerm(queryParam);
  }

  if (brandParam !== prevBrandParam) {
    setPrevBrandParam(brandParam);
    setSelectedBrand(brandParam);
  }

  const filteredProducts = useMemo(() => {
    let filtered = categoryProducts;

    if (savedVehicle) {
      filtered = filtered.filter(p => doesProductMatchVehicle(p, savedVehicle));
    }

    if (searchTerm.trim()) {
      const tokens = searchTerm.toLowerCase().trim().split(/\s+/);
      filtered = filtered.filter(p => {
        const haystack = `${p.name} ${p.category} ${p.cars}`.toLowerCase();
        return tokens.every(token => haystack.includes(token));
      });
    }

    if (selectedBrand !== 'All') {
      filtered = filtered.filter(p => p.cars.includes(selectedBrand));
    }

    return filtered;
  }, [categoryProducts, savedVehicle, searchTerm, selectedBrand]);

  return (
    <div className="bg-gray-50 min-h-screen pt-20">
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-4 italic">
             {activeCategory
               ? activeCategory.h1
               : normalizedSlug
                 ? normalizedSlug.replace(/-/g, ' ')
                 : 'Genuine Honda, BMW & Mercedes Spare Parts Catalog'}
           </h1>
           <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed mb-8">
             {activeCategory
               ? activeCategory.intro
               : 'Browse our comprehensive catalog of authentic OEM components. Guaranteed fit and performance for your vehicle.'}
           </p>

           {/* Brand Filter Tabs */}
           <div className="flex flex-wrap justify-center items-center gap-2 mb-6">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Brand:</span>
             {['All', 'Honda', 'BMW', 'Mercedes'].map(brand => (
               <button
                 key={brand}
                 onClick={() => setSelectedBrand(brand)}
                 className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                   selectedBrand === brand 
                     ? 'bg-secondary text-white shadow-md' 
                     : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100'
                 }`}
               >
                 {brand}
               </button>
             ))}
           </div>

           {/* Clean Crawlable Category Landing Links */}
           <div className="flex flex-wrap justify-center items-center gap-2 max-w-4xl mx-auto">
             <Link
               to="/products"
               className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                 !activeCategory
                   ? 'bg-primary text-white shadow-sm'
                   : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
               }`}
             >
               All Parts
             </Link>
             {CATEGORIES.map((cat) => (
               <Link
                 key={cat.slug}
                 to={`/spare-parts/${cat.slug}`}
                 className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                   activeCategory?.slug === cat.slug
                     ? 'bg-primary text-white shadow-sm'
                     : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                 }`}
               >
                 {cat.name}
               </Link>
             ))}
           </div>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Available Spare Parts</h2>

        {/* Vehicle Garage Filter */}
        <div className="mb-8 space-y-3">
          {savedVehicle && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-secondary text-white px-5 py-3 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2.5 text-sm">
                <Car size={18} className="text-[#e32636] shrink-0" aria-hidden="true" />
                <span>
                  Showing compatible parts for{' '}
                  <strong className="font-bold">{formatVehicleLabel(savedVehicle)}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => clearSavedVehicle()}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full transition-colors"
              >
                <X size={14} aria-hidden="true" />
                Clear Vehicle
              </button>
            </div>
          )}
          <VehicleSelectorBar
            variant="light"
            targetPath={activeCategory ? `/spare-parts/${activeCategory.slug}` : '/products'}
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="relative w-full md:w-1/2">
             <input 
               type="text" 
               placeholder="Search by part name..." 
               className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
          <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">
             {filteredProducts.length} Parts Found
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           {filteredProducts.map((part) => (
              <div key={part.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group flex flex-col">
                 <div className="h-48 bg-gray-50 flex items-center justify-center p-6 relative">
                    <img src={part.img} alt={part.name} loading="lazy" className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                 </div>
                 <div className="p-6 flex flex-col flex-grow">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">{part.category}</p>
                    <h3 className="text-lg font-bold text-secondary mb-2 italic leading-tight">{part.name}</h3>
                    
                    <div className="mt-auto">
                       <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-4 border-t border-gray-100 pt-4">
                          <span className="font-bold">Fits:</span> {part.cars}
                       </p>
                       <Link to={`/products/${part.id}`} className="block w-full bg-secondary text-white py-3 rounded-lg text-center font-bold text-xs hover:bg-primary transition-colors uppercase tracking-widest">
                          View Details
                       </Link>
                    </div>
                 </div>
              </div>
           ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 font-light text-lg italic">No genuine parts found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Products;
