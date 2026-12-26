import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MessageCircle, ShieldCheck, Truck, RotateCcw, ArrowLeft } from 'lucide-react';
import { useSEO } from '../seo/useSEO';
import { ALL_PRODUCTS } from '../data/products';
import NotFound from './NotFound';

const getMaskedOemPrefix = (oem = '') => {
  if (!oem) return 'OEM-';
  const visibleLength = Math.max(4, Math.ceil(oem.length / 2));
  return oem.slice(0, visibleLength);
};

const PRODUCT_DETAILS = {
          '0': {
            name: 'Iridium Spark Plug Set (x4)',
            oemNumber: '12290-R48-H01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2014-2020', 'Honda Amaze 2013-2024'],
            description: 'Genuine Honda Iridium spark plugs. Delivers sustained peak performance, improved fuel efficiency, and a smoother idle.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-spark-plug.png'
          },
          '1': {
            name: 'Engine Air Filter Assembly',
            oemNumber: '17220-5A2-A00',
            category: 'Filters',
            modelCompatibility: ['Honda Civic 2016-2021', 'Honda CR-V 2017-2022'],
            description: 'High-quality OEM air filter that prevents abrasive particulate matter from entering the engine. Enhances performance and protects your engine.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-air-filter.png'
          },
          '2': {
            name: 'Front Ceramic Brake Pads',
            oemNumber: '45022-T2G-A01',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Accord 2013-2017', 'Honda CR-V 2015-2019'],
            description: 'Genuine Honda high-performance ceramic brake pads designed for maximum stopping power and minimal noise. Engineered specifically for your model to ensure optimal braking performance and longevity.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-pads.png'
          },
          '3': {
            name: 'Manual Clutch Plate (Friction Disc)',
            oemNumber: '22200-RNR-M01',
            category: 'Transmission',
            modelCompatibility: ['Honda City 2014-2020', 'Honda Amaze 2013-2024'],
            description: 'Genuine Honda OE clutch plate. Ensures smooth engagement, minimal judder, and reliable power transfer from the engine to the transmission for your manual Honda vehicle.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-clutch-plate.png'
          },
          '4': {
            name: 'Steering Ball Joint',
            oemNumber: '51220-SDA-A02',
            category: 'Steering & Suspension',
            modelCompatibility: ['Honda Civic 2006-2011', 'Honda Accord 2003-2007'],
            description: 'Original Equipment Honda steering ball joint. Precision engineered to restore crisp steering response and maintain accurate wheel alignment under all driving conditions.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-ball-joint.png'
          },
          '5': {
            name: 'Outer Tie Rod End',
            oemNumber: '53540-S04-013',
            category: 'Steering',
            modelCompatibility: ['Honda Jazz 2004-2013', 'Honda WR-V 2017-2022'],
            description: 'Genuine Honda outer tie rod end. Critical for precise steering control and tire wear prevention. Manufactured to exact Honda factory tolerances.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-tie-rod-end.png'
          },
          '6': {
            name: 'Front Lower Control Arm',
            oemNumber: '51350-TBA-A00',
            category: 'Suspension',
            modelCompatibility: ['Honda Civic 2016-2021', 'Honda CR-V 2017-2022'],
            description: 'Honda OE front lower control arm assembly. Includes pre-installed factory bushings for a quiet, comfortable ride and restored handling geometry.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-suspension.png'
          },
          '7': {
            name: 'Ventilated Brake Disc (Rotor)',
            oemNumber: '45251-T2G-A01',
            category: 'Braking Systems',
            modelCompatibility: ['Honda City 2014-2023', 'Honda Elevate 2023-2024'],
            description: 'Genuine Honda ventilated front brake rotor. Designed with precision cooling vanes to prevent brake fade during heavy braking and ensure vibration-free stopping.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-disc.png'
          },
          '8': {
            name: 'Clutch Pressure Plate',
            oemNumber: '22300-RNR-M01',
            category: 'Transmission',
            modelCompatibility: ['Honda City 2014-2020', 'Honda Amaze 2013-2024'],
            description: 'Honda OE clutch pressure plate. Provides the exact clamping force required by your Honda engine to prevent clutch slip while maintaining a light, comfortable pedal feel.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-clutch-plate.png'
          },
          '9': {
            name: 'Engine Timing Belt',
            oemNumber: '14400-PMM-A02',
            category: 'Engine Components',
            modelCompatibility: ['Honda Civic 2001-2005', 'Honda City 1996-2002'],
            description: 'Genuine Honda engine timing belt. Essential for maintaining the precise synchronization between the crankshaft and camshaft. Replace at recommended intervals to prevent catastrophic engine failure.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-timing-belt.png'
          },
          '10': {
            name: 'Water Pump Assembly',
            oemNumber: '19200-RBC-013',
            category: 'Cooling System',
            modelCompatibility: ['Honda CR-V 2007-2011', 'Honda Accord 2008-2012'],
            description: 'Genuine Honda water pump. Ensures optimal coolant circulation to prevent engine overheating. Features a precision-machined impeller and high-quality bearing for long-lasting reliability.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-cooling.png'
          },
          '11': {
            name: 'Fuel Injector Nozzle',
            oemNumber: '16450-RNA-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda Jazz 2009-2014', 'Honda WR-V 2017-2022'],
            description: 'Genuine Honda fuel injector. Provides a precise fuel spray pattern for optimal combustion, fuel efficiency, and smooth engine performance. Solves misfires and rough idling caused by clogged injectors.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-fuel-injector.png'
          },
          '12': {
            name: 'Premium Engine Oil Filter',
            oemNumber: '11428507683',
            category: 'Filters',
            modelCompatibility: ['BMW 3 Series', 'BMW 5 Series'],
            description: 'OEM BMW premium engine oil filter element. Captures microscopic contaminants and debris to protect your engine\'s moving parts. Essential for every oil change service.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-filters.png'
          },
          '13': {
            name: 'M-Sport Ceramic Brake Pads',
            oemNumber: '34116850885',
            category: 'Braking Systems',
            modelCompatibility: ['BMW X5', 'BMW 5 Series'],
            description: 'OEM BMW M-Sport ceramic brake pads. Engineered for high-performance driving, offering exceptional bite, low dust, and minimal fade under heavy braking conditions.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-pads.png'
          },
          '14': {
            name: 'Active Carbon Cabin Filter',
            oemNumber: 'A2058350147',
            category: 'Filters',
            modelCompatibility: ['Mercedes C-Class', 'Mercedes E-Class'],
            description: 'Genuine Mercedes-Benz active carbon cabin air filter. Blocks dust, pollen, and harmful exhaust odors from entering the vehicle interior, ensuring clean and fresh air for passengers.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-filters.png'
          },
          '15': {
            name: 'AirMatic Shock Absorber',
            oemNumber: 'A1663201313',
            category: 'Suspension',
            modelCompatibility: ['Mercedes GLE'],
            description: 'Genuine Mercedes-Benz AirMatic front air suspension strut. Restores original ride comfort, vehicle leveling, and dynamic handling capabilities. Direct replacement for leaking or failed units.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-shock-absorber.png'
          },
          '16': {
            name: 'Engine Main Bearing Set',
            oemNumber: '13341-PAA-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2023', 'Honda Amaze 2013-2024', 'Honda Civic 2006-2021'],
            description: 'Genuine Honda crankshaft main bearing set. Precision-manufactured to exact factory tolerances, these bearings provide the critical oil film between the crankshaft and engine block. Essential for preventing metal-to-metal contact and ensuring long engine life. Supplied as a complete set for a full overhaul.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-main-bearing.png'
          },
          '17': {
            name: 'Connecting Rod Bearing Set',
            oemNumber: '13216-PAA-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2023', 'Honda Jazz 2004-2013', 'Honda WR-V 2017-2022'],
            description: 'Genuine Honda connecting rod (big-end) bearing set. These bearings sit between the connecting rod and the crankshaft journal. Manufactured with a precision-engineered tri-metal construction for superior load capacity and resistance to wear. A full set is included for a complete engine rebuild.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-con-rod-bearing.png'
          },
          '18': {
            name: 'Engine Valve Set (Intake & Exhaust)',
            oemNumber: '14711-PLC-000',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2023', 'Honda Amaze 2013-2024', 'Honda Civic 2012-2021', 'Honda Jazz 2004-2013'],
            description: 'Complete genuine Honda engine valve set including all intake and exhaust valves. Made from high-grade heat-resistant steel alloy. Ensures perfect sealing of the combustion chamber, optimal compression, and efficient gas exchange for peak engine performance. A must-have for engine top overhaul.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-valve-set.png'
          },
          '19': {
            name: 'Cylinder Head Gasket',
            oemNumber: '12251-PLC-000',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2023', 'Honda Amaze 2013-2024', 'Honda WR-V 2017-2022', 'Honda Elevate 2023-2024'],
            description: 'Genuine Honda multi-layer steel (MLS) cylinder head gasket. Forms the critical seal between the engine block and cylinder head to contain combustion pressure, coolant, and engine oil. Using a genuine OEM gasket prevents coolant leaks, oil mixing, and catastrophic head gasket failure. Engineered for perfect fitment.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-head-gasket.png'
          },
          '20': {
            name: 'Engine Valve Stem Seal Set',
            oemNumber: '12209-PCX-004',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2023', 'Honda Civic 2006-2021', 'Honda CR-V 2013-2022', 'Honda Jazz 2004-2013'],
            description: 'Genuine Honda valve stem seal (valve guide seal) complete set for all intake and exhaust valves. These seals prevent engine oil from seeping down the valve stems into the combustion chamber. Worn seals cause blue smoke on startup and excessive oil consumption. A complete set is included.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-valve-seal.png'
          },
          '21': {
            name: 'Crankshaft Thrust Washer Set',
            oemNumber: '13014-PH7-003',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2023', 'Honda Amaze 2013-2024', 'Honda Civic 2006-2021', 'Honda WR-V 2017-2022'],
            description: 'Genuine Honda crankshaft thrust washer set. Controls the end-play (axial movement) of the crankshaft inside the engine block. Worn thrust washers cause crankshaft knock and can lead to complete engine failure. This OEM set restores proper crankshaft clearance and prevents further damage.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-thrust-washer.png'
          },
          '22': {
            name: 'Honda Brake Master Cylinder',
            oemNumber: '46100-TF0-G01',
            category: 'Braking Systems',
            modelCompatibility: ['Honda City', 'Honda Jazz', 'Honda Amaze'],
            description: 'Genuine Honda brake master cylinder assembly with fluid reservoir. Ensures firm brake pedal feel and reliable hydraulic pressure generation for all four wheels. Directly replaces leaking or internally bypassing master cylinders.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-mc.png'
          },
          '23': {
            name: 'Honda Brake Booster (Servo)',
            oemNumber: '01469-TF0-G00',
            category: 'Braking Systems',
            modelCompatibility: ['Honda City', 'Honda WR-V', 'Honda Jazz'],
            description: 'Genuine Honda vacuum brake booster. Provides the necessary power assist to reduce brake pedal effort and ensure rapid, safe stops. Ideal for replacing a booster with a ruptured internal diaphragm causing a hard pedal.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-brake-booster.png'
          },
          '24': {
            name: 'Honda Rear Brake Shoe / Liner',
            oemNumber: '43153-TF0-G01',
            category: 'Braking Systems',
            modelCompatibility: ['Honda City', 'Honda Amaze', 'Honda Jazz'],
            description: 'Genuine Honda rear drum brake shoe set. Formulated with high-friction, low-dust lining material to restore rear braking efficiency and ensure proper parking brake operation.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-liner.png'
          },
          '25': {
            name: 'Honda Premium Brake Pad Set',
            oemNumber: '45022-T7A-000',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Elevate', 'Honda City', 'Honda WR-V'],
            description: 'Genuine Honda front ceramic brake pad set. Engineered for ultra-quiet operation, minimal rotor wear, and strong stopping power across a wide range of operating temperatures. Includes anti-squeal shims.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-pads.png'
          },
          '26': {
            name: 'Honda Front Disc Rotor',
            oemNumber: '45251-T7A-000',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Elevate', 'Honda WR-V', 'Honda City'],
            description: 'Genuine Honda ventilated front brake disc rotor. Precision cast and machined to prevent warping and brake pulsation. Provides smooth, vibration-free braking performance.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-disc.png'
          },
          '27': {
            name: 'BMW Brake Master Cylinder',
            oemNumber: '34316773663',
            category: 'Braking Systems',
            modelCompatibility: ['BMW 3 Series (F30)', 'BMW 5 Series (F10)'],
            description: 'OEM BMW brake master cylinder. Restores factory-fresh brake pedal modulation and consistent hydraulic pressure distribution to the ABS/DSC pump. Crucial for maintaining BMWs legendary stopping performance.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-brake-mc.png'
          },
          '28': {
            name: 'BMW Vacuum Brake Booster',
            oemNumber: '34336779679',
            category: 'Braking Systems',
            modelCompatibility: ['BMW 3 Series', 'BMW X5'],
            description: 'OEM BMW brake booster servo. Delivers the precise vacuum assistance required for BMWs dynamic braking system. Restores soft pedal feel and confidence-inspiring brake response.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-brake-booster.png'
          },
          '29': {
            name: 'BMW Parking Brake Shoe Set',
            oemNumber: '34416761292',
            category: 'Braking Systems',
            modelCompatibility: ['BMW 3 Series', 'BMW 5 Series'],
            description: 'OEM BMW internal parking brake shoe set. Fits inside the rear brake rotor hat to provide reliable parking brake holding power on steep inclines. Essential for passing safety inspections.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-liner.png'
          },
          '30': {
            name: 'BMW Performance Brake Pads',
            oemNumber: '34116799166',
            category: 'Braking Systems',
            modelCompatibility: ['BMW 3 Series', 'BMW X5'],
            description: 'OEM BMW high-friction brake pad set. Designed specifically for heavier BMW vehicles to provide exceptional bite and fade resistance during spirited driving. Includes electronic wear sensor cutout.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-pads.png'
          },
          '31': {
            name: 'BMW Ventilated Disc Rotor',
            oemNumber: '34116792223',
            category: 'Braking Systems',
            modelCompatibility: ['BMW 3 Series', 'BMW 5 Series'],
            description: 'OEM BMW front brake rotor. Features directional cooling vanes to rapidly dissipate heat under heavy load, preventing brake fade and maintaining consistent stopping power.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-disc.png'
          },
          '32': {
            name: 'Mercedes Brake Master Cylinder',
            oemNumber: 'A0064307701',
            category: 'Braking Systems',
            modelCompatibility: ['Mercedes C-Class (W205)', 'Mercedes E-Class (W213)'],
            description: 'Genuine Mercedes-Benz tandem brake master cylinder. Engineered to integrate perfectly with the PRE-SAFE and Adaptive Brake systems. Ensures maximum safety and response in emergency stopping situations.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-brake-mc.png'
          },
          '33': {
            name: 'Mercedes Brake Booster',
            oemNumber: 'A0044302630',
            category: 'Braking Systems',
            modelCompatibility: ['Mercedes E-Class', 'Mercedes GLE'],
            description: 'Genuine Mercedes-Benz active brake booster. Works in conjunction with the vehicles collision avoidance systems to provide split-second automated braking force when required.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-brake-booster.png'
          },
          '34': {
            name: 'Mercedes Parking Brake Shoe',
            oemNumber: 'A2044200620',
            category: 'Braking Systems',
            modelCompatibility: ['Mercedes C-Class', 'Mercedes E-Class'],
            description: 'Genuine Mercedes-Benz parking brake liner set. Restores holding capability for the foot-operated or electronic parking brake system. Manufactured for long life and quiet engagement.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-liner.png'
          },
          '35': {
            name: 'Mercedes Ceramic Brake Pads',
            oemNumber: 'A0004203002',
            category: 'Braking Systems',
            modelCompatibility: ['Mercedes C-Class', 'Mercedes GLE'],
            description: 'Genuine Mercedes-Benz low-dust ceramic brake pads. Provides smooth, progressive braking feel while keeping your luxury alloy wheels clean from unsightly black brake dust.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-pads.png'
          },
          '36': {
            name: 'Mercedes Front Disc Rotor',
            oemNumber: 'A0004211112',
            category: 'Braking Systems',
            modelCompatibility: ['Mercedes E-Class', 'Mercedes GLE'],
            description: 'Genuine Mercedes-Benz high-carbon brake rotor. Heavy-duty construction resists thermal cracking and dampens harmonic vibrations for a silent, ultra-smooth luxury driving experience.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-disc.png'
          },
          '37': {
            name: 'Honda CVT Drive Belt (Push Belt)',
            oemNumber: 'BANDO HMMF',
            category: 'Transmission',
            modelCompatibility: ['Honda City CVT 2014-2023', 'Honda Jazz CVT 2015-2022', 'Honda Amaze CVT 2018-2024'],
            description: 'Genuine Honda CVT (Continuously Variable Transmission) drive belt / push belt. This precision-engineered metal push belt is the heart of the Honda CVT gearbox, transferring power seamlessly between the drive and driven pulleys. Made from high-grade hardened steel elements and bands, it ensures smooth, stepless acceleration and optimal fuel efficiency. A worn or slipping CVT belt causes shuddering, hesitation, and loss of power. Direct OEM replacement for a factory-smooth driving experience. Recommended replacement with genuine Honda HMMF CVT fluid.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-cvt-belt.png'
          },
          '38': {
            name: 'Engine Oil Filter (Honda)',
            oemNumber: '15400-RAF-T01',
            category: 'Filters',
            modelCompatibility: ['Honda City 2008-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2009-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2006-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2007-2022'],
            description: 'Genuine Honda engine oil filter. Ensures clean oil flow and traps contaminants, protecting engine internal components and ensuring smooth operation.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-filters.png'
          },
          '39': {
            name: 'Fuel Filter (Honda)',
            oemNumber: '17048-T5A-000',
            category: 'Filters',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'High-performance fuel filter designed to remove dirt, rust, and other particles from fuel before entering the engine, preventing fuel injector clogging and power loss.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-filters.png'
          },
          '40': {
            name: 'Cabin (AC) Filter (Honda)',
            oemNumber: '80291-T5R-A01',
            category: 'Filters',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Premium quality cabin air filter that cleans the air coming into the passenger compartment, trapping dust, pollen, and other airborne particles.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-filters.png'
          },
          '41': {
            name: 'Timing Chain Kit (Honda)',
            oemNumber: '14401-R1A-A01-K',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2012-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Complete engine timing chain kit including chain, guides, and sprockets. Restores precise crankshaft-camshaft synchronization for optimal engine timing and performance.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-timing-belt.png'
          },
          '42': {
            name: 'Timing Chain Tensioner (Honda)',
            oemNumber: '14510-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024'],
            description: 'Genuine timing chain hydraulic tensioner. Maintains appropriate tension on the timing chain to prevent chain slippage and noise.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-timing-tensioner.png'
          },
          '43': {
            name: 'Valve Cover Gasket (Honda)',
            oemNumber: '12030-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2009-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2006-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2007-2022'],
            description: 'High-grade elastomer valve cover gasket. Seals the engine valve cover to prevent oil leaks and protect spark plug wells.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-valve-cover-gasket.png'
          },
          '44': {
            name: 'Thermostat (Honda)',
            oemNumber: '19301-RAF-T01',
            category: 'Cooling System',
            modelCompatibility: ['Honda City 2009-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2009-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2006-2021', 'Honda CR-V 2007-2022'],
            description: 'Genuine cooling system thermostat. Regulates coolant flow to maintain the optimal operating temperature of the engine, preventing overheating or slow warmups.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-thermostat.png'
          },
          '45': {
            name: 'Radiator (Honda)',
            oemNumber: '19010-R1A-A01',
            category: 'Cooling System',
            modelCompatibility: ['Honda City 2009-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2009-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2006-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2007-2022'],
            description: 'High-efficiency cooling radiator. Dissipates engine heat to prevent overheating and maintain peak performance. Engineered to exact factory fitment specs.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-radiator.png'
          },
          '46': {
            name: 'Radiator Fan Motor (Honda)',
            oemNumber: '19030-R1A-A01',
            category: 'Cooling System',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024'],
            description: 'High-torque radiator cooling fan motor. Powers the fan blade to draw air through the radiator, providing necessary cooling during idle or heavy traffic.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-fan-motor.png'
          },
          '47': {
            name: 'Coolant Reservoir Tank (Honda)',
            oemNumber: '19101-R1A-A01',
            category: 'Cooling System',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024'],
            description: 'Genuine coolant overflow expansion tank. Collects expanded coolant from the radiator and feeds it back into the cooling system as it cools down.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-coolant-tank.png'
          },
          '48': {
            name: 'Piston Kit (Honda City)',
            oemNumber: '13010-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Complete piston kit including precision-machined alloy pistons, wrist pins, and clips. Restores factory compression and power.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-piston.png'
          },
          '49': {
            name: 'Piston Ring Set (Honda City)',
            oemNumber: '13011-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Engine piston ring set. Restores proper sealing of the combustion chamber, prevents blow-by, and regulates oil consumption.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-piston.png'
          },
          '50': {
            name: 'Connecting Rod (Honda City)',
            oemNumber: '13201-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Genuine connecting rod. Connects the piston to the crankshaft, translating linear motion to rotational force. Forged steel construction for extreme durability.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-con-rod-bearing.png'
          },
          '51': {
            name: 'Crankshaft (Honda City)',
            oemNumber: '13310-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Engine crankshaft. The core rotational component of the engine. Dynamically balanced to eliminate vibrations and ensure smooth, reliable power delivery.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-crankshaft.png'
          },
          '52': {
            name: 'Camshaft (Honda City)',
            oemNumber: '14110-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Engine camshaft. Precision ground lobes control the timing of intake and exhaust valves, maximizing volumetric efficiency and horsepower.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-camshaft.svg'
          },
          '53': {
            name: 'PCV Valve (Honda)',
            oemNumber: '17130-PND-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2009-2022'],
            description: 'Positive Crankcase Ventilation (PCV) valve. Channels blow-by gases back into the combustion chamber to reduce emissions and prevent moisture build-up in the oil.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-pcv-valve.png'
          },
          '54': {
            name: 'Engine Belt (Serpentine Belt)',
            oemNumber: '38920-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'High-strength serpentine belt. Drives the alternator, power steering pump, water pump, and AC compressor. Replace periodically to avoid breakdown.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-timing-belt.png'
          },
          '55': {
            name: 'Belt Tensioner (Honda)',
            oemNumber: '31170-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Automatic serpentine belt tensioner. Ensures constant tension on the belt, preventing slip and extending the service life of engine accessories.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-belt-tensioner.png'
          },
          '56': {
            name: 'Idler Pulley (Honda)',
            oemNumber: '31190-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Serpentine belt idler pulley. Guides the belt through its routing path. Sealed bearing design ensures quiet and frictionless rotation.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-idler-pulley.png'
          },
          '57': {
            name: 'Engine Mounting (Honda)',
            oemNumber: '50820-T5A-J01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2014-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Heavy-duty engine rubber mounting. Dampens engine vibrations, secures the engine block to the chassis, and absorbs drivetrain shocks.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-engine-mounting.png'
          },
          '58': {
            name: 'Oil Pan (Honda)',
            oemNumber: '11200-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024', 'Honda Amaze 2013-2024', 'Honda Jazz 2009-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2006-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2007-2022'],
            description: 'Genuine engine oil pan sump. Replaces dented or cracked pans to prevent oil leaks and ensure proper lubricant reservoir capacity.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-oil-pan.png'
          },
          '59': {
            name: 'Intake Manifold (Honda)',
            oemNumber: '17110-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'High-flow intake manifold. Evenly distributes combustion air to each cylinder, optimizing air-fuel mixture and throttle response.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-intake-manifold.png'
          },
          '60': {
            name: 'Exhaust Manifold (Honda)',
            oemNumber: '18100-R1A-A01',
            category: 'Engine Components',
            modelCompatibility: ['Honda City 2009-2024'],
            description: 'Cast-iron exhaust manifold. Collects exhaust gases from cylinders and directs them to the catalytic converter. Heat-resistant and warp-free construction.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-exhaust-manifold.png'
          },
          '61': {
            name: 'Brake Drum (Honda)',
            oemNumber: '42610-T5A-000',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda BR-V 2016-2021'],
            description: 'Rear brake drum. Cast iron construction engineered to dissipate braking heat, prevent drum expansion, and ensure consistent rear braking power.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-drum.png'
          },
          '62': {
            name: 'Brake Caliper (Honda)',
            oemNumber: '45018-T5A-000',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Front brake caliper assembly. Replaces sticky or leaking calipers to ensure even braking pressure across the pads, avoiding vehicle pulling.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-caliper.png'
          },
          '63': {
            name: 'ABS Wheel Speed Sensor (Honda)',
            oemNumber: '57450-T5A-000',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Civic 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Anti-lock braking system wheel speed sensor. Transmits wheel rotation speed to the ABS control module, preventing wheel lockup during hard stops.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-abs-sensor.png'
          },
          '64': {
            name: 'Brake Hose (Honda)',
            oemNumber: '01464-T5A-000',
            category: 'Braking Systems',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Flexible hydraulic brake hose. Transmits fluid pressure from metal lines to the caliper. Reinforced rubber prevents hose expansion under high pressure.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-brake-hose.png'
          },
          '65': {
            name: 'Inner Tie Rod (Honda)',
            oemNumber: '53010-T5A-000',
            category: 'Steering',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Inner tie rod steering joint. Connects the steering rack to the outer tie rod end. Restores precise steering feel and eliminates play.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-inner-tie-rod.png'
          },
          '66': {
            name: 'Steering Rack Assembly (Honda)',
            oemNumber: '53601-T5A-000',
            category: 'Steering',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Civic 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Complete steering rack and pinion assembly. Restores factory steering alignment, response, and effort. Eliminates clunking noises and fluid leaks.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-steering-rack.png'
          },
          '67': {
            name: 'Steering Rack Boot (Honda)',
            oemNumber: '53534-T5A-000',
            category: 'Steering',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Steering rack bellows boot. Protects the internal rack gear from dirt, moisture, and road debris, preventing premature wear on steering seals.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-steering-boot.png'
          },
          '68': {
            name: 'Stabilizer Link (Honda)',
            oemNumber: '51320-T5A-000',
            category: 'Suspension',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Front sway bar stabilizer link. Connects the stabilizer bar to the strut. Restores vehicle stability during cornering and stops rattling noises.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-stabilizer-link.png'
          },
          '69': {
            name: 'Stabilizer Bush (Honda)',
            oemNumber: '51306-T5A-000',
            category: 'Suspension',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Sway bar insulator bushing. Dampens suspension noise and coordinates sway bar movements for balanced handling.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-stabilizer-bush.png'
          },
          '70': {
            name: 'Coil Spring (Honda)',
            oemNumber: '51401-T5A-000',
            category: 'Suspension',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Suspension coil spring. Supports vehicle weight, maintains proper ride height, and absorbs road impacts for passenger comfort.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-coil-spring.png'
          },
          '71': {
            name: 'Wheel Hub Bearing (Honda)',
            oemNumber: '44300-T5A-000',
            category: 'Suspension',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda CR-V 2013-2022'],
            description: 'Double-row wheel hub bearing. Provides friction-free wheel rotation and supports axial load. Solves humming or growling wheel noises.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-wheel-bearing.png'
          },
          '72': {
            name: 'Shock Absorber (Honda)',
            oemNumber: '51611-T5A-000',
            category: 'Suspension',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Suspension shock absorber strut assembly. Restores factory dampening performance, steering stability, and tyre traction under braking.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-shock-absorber.png'
          },
          '73': {
            name: 'Clutch Release Bearing (Honda)',
            oemNumber: '22810-RP8-005',
            category: 'Transmission',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Manual clutch release (throw-out) bearing. Ensures smooth clutch disengagement with low friction and noise.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-clutch-bearing.svg'
          },
          '74': {
            name: 'Flywheel Assembly (Honda)',
            oemNumber: '22100-RP8-005',
            category: 'Transmission',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Engine clutch flywheel. Provides rotational inertia for engine smoothing and forms the mating surface for the clutch friction disc.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-flywheel.png'
          },
          '75': {
            name: 'Clutch Master Cylinder (Honda)',
            oemNumber: '46920-T5A-000',
            category: 'Transmission',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Hydraulic clutch master cylinder. Converts pedal movement into fluid pressure. Replaces leaking cylinders to resolve clutch pedal sticking.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-clutch-mc.svg'
          },
          '76': {
            name: 'Clutch Slave Cylinder (Honda)',
            oemNumber: '46930-T5A-000',
            category: 'Transmission',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Clutch slave cylinder. Converts hydraulic pressure back into mechanical force to actuate the clutch fork.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-clutch-slave.svg'
          },
          '77': {
            name: 'Drive Shaft / CV Axle (Honda)',
            oemNumber: '44305-T5A-000',
            category: 'Transmission',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Constant Velocity (CV) drive shaft axle assembly. Transfers rotational torque from the differential to front wheels, allowing vertical suspension movement.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-drive-shaft.png'
          },
          '78': {
            name: 'CV Joint Kit (Honda)',
            oemNumber: '44018-T5A-000',
            category: 'Transmission',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'CV joint rebuild kit including joint, boot, grease, and clamps. Restores smooth wheel rotation without clicking during turns.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-cv-joint.svg'
          },
          '79': {
            name: 'Clutch Kit (Honda)',
            oemNumber: '22125-RP8-005',
            category: 'Transmission',
            modelCompatibility: ['Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Complete manual clutch replacement kit containing friction plate, pressure plate, and release bearing. Restores full clutch grab and power transmission.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-clutch-kit.svg'
          },
          '80': {
            name: 'CVT Transmission Filter',
            oemNumber: '25420-5T0-003',
            category: 'Transmission',
            modelCompatibility: ['Honda CR-V 2013-2022'],
            description: 'Genuine automatic/CVT transmission fluid filter. Captures metal shaving deposits and friction material debris, protecting the sensitive CVT valves.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-cvt-filter.svg'
          },
          '81': {
            name: 'Fuel Pump Assembly (Honda)',
            oemNumber: '17045-T5A-000',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'In-tank electric fuel pump assembly with sending unit. Restores reliable fuel pressure and flow to fuel rail, solving engine sputtering.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-fuel-pump.png'
          },
          '82': {
            name: 'Throttle Body (Honda)',
            oemNumber: '16400-5A2-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Electronic throttle valve body. Controls the amount of air flowing into the engine based on driver accelerator input. Replaces units causing rough idle or limp mode.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-throttle-body.svg'
          },
          '83': {
            name: 'Alternator Assembly (Honda)',
            oemNumber: '31100-5A2-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: '12V engine alternator. Recharges the battery and powers the vehicles electrical accessories while the engine is running.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-alternator.png'
          },
          '84': {
            name: 'Starter Motor (Honda)',
            oemNumber: '31200-5A2-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Electric starter motor. Cranks the engine for startup. Heavy-duty construction ensures reliable starting performance under hot or cold conditions.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-starter-motor.svg'
          },
          '85': {
            name: 'Car Battery (Honda)',
            oemNumber: '31500-T5A-000',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'High-cranking maintenance-free lead-acid battery. Delivers strong starting power and supports the vehicle electrical loads.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-battery.svg'
          },
          '86': {
            name: 'Oxygen Sensor (Honda)',
            oemNumber: '36531-5A2-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda CR-V 2013-2022'],
            description: 'Exhaust oxygen (O2) sensor. Monitors oxygen levels in exhaust gas to help the engine controller adjust fuel trims for optimal mileage.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-oxygen-sensor.svg'
          },
          '87': {
            name: 'Crankshaft Position Sensor (Honda)',
            oemNumber: '37500-R1A-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Engine crankshaft speed and position sensor. Critical for ignition timing and fuel injection synchronization.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-crankshaft-sensor.svg'
          },
          '88': {
            name: 'Camshaft Position Sensor (Honda)',
            oemNumber: '37510-R1A-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Engine camshaft phase position sensor. Determines cylinder combustion order and coordinates variable valve timing operation.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-camshaft-sensor.svg'
          },
          '89': {
            name: 'MAP Sensor (Honda)',
            oemNumber: '37830-RNA-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'Manifold Absolute Pressure (MAP) sensor. Measures air pressure in intake manifold to calculate correct engine load and fuel injection quantity.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-map-sensor.svg'
          },
          '90': {
            name: 'Ignition Coil Pack (Honda)',
            oemNumber: '30520-5A2-A01',
            category: 'Electrical Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda Civic 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'High voltage direct ignition coil. Fits over the spark plug to deliver intense spark energy, eliminating cylinder misfires.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-ignition-coil.svg'
          },
          '91': {
            name: 'AC Compressor (Honda)',
            oemNumber: '38810-5A2-A01',
            category: 'Cooling System',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Air conditioning refrigerant compressor. Pumps and pressurizes the R134a gas through the AC system to generate ice-cold cabin temperatures.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-ac-compressor.svg'
          },
          '92': {
            name: 'AC Condenser (Honda)',
            oemNumber: '80110-T5A-000',
            category: 'Cooling System',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'AC heat exchanger condenser. Sits in front of the radiator to cool down and liquefy hot high-pressure AC refrigerant.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-ac-condenser.svg'
          },
          '93': {
            name: 'AC Blower Motor (Honda)',
            oemNumber: '79310-T5A-000',
            category: 'Cooling System',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'HVAC cabin blower motor with fan wheel. Circulates cooled or heated air through cabin dashboard vents.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-blower-motor.svg'
          },
          '94': {
            name: 'AC Evaporator Core (Honda)',
            oemNumber: '80211-T5A-000',
            category: 'Cooling System',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'AC evaporator core. Located inside the dashboard HVAC box. Expands coolant gas to cool down the airflow pushed into cabin.',
            stockStatus: 'Available to Order',
            imagePath: '/images/parts-ac-evaporator.svg'
          },
          '95': {
            name: 'Expansion Valve (AC)',
            oemNumber: '80220-T5A-000',
            category: 'Cooling System',
            modelCompatibility: ['Honda Amaze 2013-2024'],
            description: 'AC thermal expansion valve. Meters the liquid refrigerant flow into evaporator core for proper cooling control without freezing.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-expansion-valve.svg'
          },
          '96': {
            name: 'Front Bumper (Honda)',
            oemNumber: '71101-T5A-000',
            category: 'Body Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Genuine front bumper cover. Impact-resistant plastic primed and ready for painting. Perfect factory alignment and gaps.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-front-bumper.svg'
          },
          '97': {
            name: 'Rear Bumper (Honda)',
            oemNumber: '71501-T5A-000',
            category: 'Body Parts',
            modelCompatibility: ['Honda Amaze 2013-2024', 'Honda WR-V 2017-2023', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Genuine rear bumper cover face. Primed plastic bumper skin engineered to restore factory aesthetics.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-rear-bumper.svg'
          },
          '98': {
            name: 'Headlamp Unit (Honda)',
            oemNumber: '33100-T5A-000',
            category: 'Body Parts',
            modelCompatibility: ['Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Front headlamp assembly. Features clear UV-coated polycarbonate lens and internal reflector geometries for optimal light dispersion.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-headlamp.svg'
          },
          '99': {
            name: 'Tail Lamp Unit (Honda)',
            oemNumber: '33500-T5A-000',
            category: 'Body Parts',
            modelCompatibility: ['Honda Jazz 2015-2022', 'Honda WR-V 2017-2023', 'Honda Civic 2016-2021', 'Honda BR-V 2016-2021', 'Honda CR-V 2013-2022'],
            description: 'Rear tail light assembly. Replaces cracked or faded tail lamps. Perfectly matches factory light output and harness connections.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-tail-lamp.svg'
          },
          '100': {
            name: 'Side Door Mirror (Honda)',
            oemNumber: '76200-T5A-000',
            category: 'Body Parts',
            modelCompatibility: ['Honda CR-V 2013-2022'],
            description: 'Side view door mirror assembly. Electric adjustment with heated glass. Primed cover ready for paint.',
            stockStatus: 'In Stock',
            imagePath: '/images/parts-side-mirror.svg'
          }
        };

const ProductDetails = () => {
  const { id } = useParams();
  const catalogProduct = useMemo(
    () => ALL_PRODUCTS.find((item) => item.id === id) || null,
    [id]
  );

  const product = useMemo(
    () => {
      const details = PRODUCT_DETAILS[id];
      if (!catalogProduct || !details) return null;

      return {
        ...details,
        name: catalogProduct.name,
        category: catalogProduct.category,
        oemNumber: catalogProduct.oem,
        imagePath: catalogProduct.img,
        modelCompatibility: catalogProduct.cars.split(',').map((model) => model.trim()),
      };
    },
    [catalogProduct, id]
  );

  const seoConfig = useMemo(() => {
    if (!product) {
      return {
        title: 'Product Not Found | Beena Auto Accessories',
        description: 'This product is not listed in the Beena Auto Accessories catalog.',
        canonical: `/products/${id}`,
        noindex: true,
      };
    }

    const brand = (product.modelCompatibility?.[0] || 'Honda').split(' ')[0];
    const fitmentSummary = product.modelCompatibility.slice(0, 2).join(' and ');
    const imageUrl = product.imagePath?.startsWith('http')
      ? product.imagePath
      : `https://beena-auto.vercel.app${product.imagePath}`;
    return {
      title: `${product.name} | ${product.category} | Beena Auto Mumbai`,
      description: `Find ${product.name} for ${fitmentSummary}. Ask Beena Auto Accessories in Mumbai to confirm exact fitment, price and availability.`,
      keywords: `${product.name}, ${product.category}, ${product.modelCompatibility.join(', ')}, genuine ${brand} spare parts Mumbai, ${brand} ${product.name} price Mumbai, Beena Auto Accessories`,
      canonical: `/products/${id}`,
      ogImage: imageUrl,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            '@id': `https://beena-auto.vercel.app/products/${id}#product`,
            name: product.name,
            description: product.description,
            sku: `BA-${id}`,
            category: product.category,
            image: imageUrl,
            brand: { '@type': 'Brand', name: brand },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://beena-auto.vercel.app/products' },
              { '@type': 'ListItem', position: 3, name: product.name, item: `https://beena-auto.vercel.app/products/${id}` },
            ],
          },
        ],
      },
    };
  }, [product, id]);

  useSEO(seoConfig);

  if (!product) return <NotFound />;

  return (
    <div className="bg-white pb-20 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <li><Link className="hover:text-primary underline underline-offset-2" to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link className="hover:text-primary underline underline-offset-2" to="/products">Parts catalog</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-secondary">{product.name}</li>
          </ol>
        </nav>
        <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-primary mb-8 font-light italic">
          <ArrowLeft size={16} className="mr-2" /> Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-3xl overflow-hidden aspect-square border border-gray-100 flex items-center justify-center p-12">
               <img src={product.imagePath} alt={product.name} fetchPriority="high" decoding="async" className="max-w-full max-h-full object-contain rounded-2xl shadow-xl" />
            </div>
          </div>

          {/* Details */}
          <div>
             <div className="flex flex-wrap items-center gap-3 mb-4">
               <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">{product.category}</span>
               <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest italic">{product.stockStatus}</span>
             </div>
             
             <h1 className="text-4xl font-extrabold text-secondary mb-3 italic tracking-tight leading-tight">{product.name}</h1>

             <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2 mb-6 text-xs text-gray-600">
               <span className="font-bold uppercase tracking-wider text-secondary">Part Ref:</span>
               <span className="font-mono font-semibold tracking-wider">
                 {getMaskedOemPrefix(product.oemNumber)}
                 <span className="blur-[4px] select-none ml-0.5 text-gray-500" aria-hidden="true">XXXXXX</span>
               </span>
               <span className="text-[10px] text-gray-400 italic ml-2">(Verify full fitment via WhatsApp)</span>
             </div>

             <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8">
               <h2 className="text-xs font-bold text-secondary mb-3 uppercase tracking-widest">Compatible Models</h2>
               <div className="flex flex-wrap gap-2 text-xs">
                 {product.modelCompatibility.map((model, idx) => (
                   <span key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 shadow-sm">{model}</span>
                 ))}
               </div>
               <p className="mt-4 text-sm leading-relaxed text-gray-600">
                 To check whether {product.name} fits your car, send the model year, fuel type and transmission with your enquiry.{' '}
                 <Link to="/faq" className="font-bold text-secondary underline underline-offset-2">How to confirm fitment</Link>
               </p>
             </div>

             <p className="text-gray-600 leading-relaxed font-light mb-10 text-lg">
               {product.description}
             </p>

             <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/quote" className="flex-grow bg-secondary text-white py-4 rounded-xl font-bold text-center hover:bg-black transition-all shadow-xl shadow-black/10">
                  Send Inquiry
                </Link>
                <a 
                  href={`https://wa.me/918779732651?text=${encodeURIComponent(`Hello Beena Auto Accessories. Please confirm fitment, price and availability for ${product.name} (BA-${id}). My vehicle model, year, fuel type and transmission are `)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-grow bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center hover:scale-105 transition-transform shadow-xl shadow-green-500/10"
                >
                  <MessageCircle size={20} className="mr-2" /> Ask on WhatsApp
                </a>
             </div>

             <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-10">
                <div className="text-center">
                   <ShieldCheck size={28} className="mx-auto text-primary mb-3" />
                   <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">100% Quality</p>
                </div>
                <div className="text-center">
                   <Truck size={28} className="mx-auto text-primary mb-3" />
                   <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Fast Delivery</p>
                </div>
                <div className="text-center">
                   <RotateCcw size={28} className="mx-auto text-primary mb-3" />
                   <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Expert Support</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
