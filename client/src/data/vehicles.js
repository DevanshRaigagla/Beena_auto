import { useMemo, useSyncExternalStore } from 'react';

export const VEHICLE_STORAGE_KEY = 'beena_selected_vehicle';
export const VEHICLE_CHANGE_EVENT = 'beena-vehicle-change';

export const VEHICLE_CATALOG = {
  Honda: {
    City: {
      modelId: 'honda-city',
      generations: {
        '5th Gen (2020–Present)': ['1.5L i-VTEC Petrol (MT)', '1.5L i-VTEC Petrol (CVT)', '1.5L i-DTEC Diesel (MT)', '1.5L e:HEV Hybrid (e-CVT)'],
        '4th Gen (2014–2020)': ['1.5L i-VTEC Petrol (MT)', '1.5L i-VTEC Petrol (CVT)', '1.5L i-DTEC Diesel (MT)'],
        '3rd Gen (2008–2013)': ['1.5L i-VTEC Petrol (MT)', '1.5L i-VTEC Petrol (AT)'],
        '2nd Gen ZX (2003–2008)': ['1.5L i-DSI / VTEC Petrol (MT)', '1.5L VTEC Petrol (CVT)'],
      },
    },
    Amaze: {
      modelId: 'honda-amaze',
      generations: {
        '2nd Gen (2018–Present)': ['1.2L i-VTEC Petrol (MT)', '1.2L i-VTEC Petrol (CVT)', '1.5L i-DTEC Diesel (MT)', '1.5L i-DTEC Diesel (CVT)'],
        '1st Gen (2013–2018)': ['1.2L i-VTEC Petrol (MT)', '1.2L i-VTEC Petrol (AT)', '1.5L i-DTEC Diesel (MT)'],
      },
    },
    Civic: {
      modelId: 'honda-civic',
      generations: {
        '10th Gen (2019–2021)': ['1.8L i-VTEC Petrol (CVT)', '1.6L i-DTEC Diesel (MT)'],
        '8th Gen (2006–2013)': ['1.8L i-VTEC Petrol (MT)', '1.8L i-VTEC Petrol (AT)'],
      },
    },
    Jazz: {
      modelId: 'honda-jazz',
      generations: {
        '3rd Gen (2015–2023)': ['1.2L i-VTEC Petrol (MT)', '1.2L i-VTEC Petrol (CVT)', '1.5L i-DTEC Diesel (MT)'],
        '2nd Gen (2009–2014)': ['1.2L i-VTEC Petrol (MT)'],
      },
    },
    'WR-V': {
      modelId: 'honda-wr-v',
      generations: {
        '1st Gen (2017–2023)': ['1.2L i-VTEC Petrol (MT)', '1.5L i-DTEC Diesel (MT)'],
      },
    },
    'CR-V': {
      modelId: 'honda-cr-v',
      generations: {
        '5th Gen (2018–2022)': ['2.0L i-VTEC Petrol (CVT)', '1.6L i-DTEC Diesel (AT AWD)'],
        '4th Gen (2013–2017)': ['2.0L i-VTEC Petrol (AT)', '2.4L i-VTEC Petrol (AT AWD)'],
        '3rd Gen (2007–2012)': ['2.0L i-VTEC Petrol (MT/AT)', '2.4L i-VTEC Petrol (AT)'],
      },
    },
    Elevate: {
      modelId: 'honda-elevate',
      generations: {
        '1st Gen (2023–Present)': ['1.5L i-VTEC Petrol (MT)', '1.5L i-VTEC Petrol (CVT)'],
      },
    },
  },
  BMW: {
    '3 Series': {
      modelId: 'bmw-3',
      generations: {
        'G20 (2019–Present)': ['320d Diesel (AT)', '330i Petrol (AT)', 'M340i xDrive (AT)'],
        'F30 (2012–2019)': ['320d Diesel (AT)', '320i / 328i Petrol (AT)'],
        'E90 (2006–2012)': ['320d Diesel (AT)', '320i / 325i Petrol (AT)'],
      },
    },
    '5 Series': {
      modelId: 'bmw-5',
      generations: {
        'G30 (2017–Present)': ['520d Diesel (AT)', '530d M-Sport Diesel (AT)', '530i Petrol (AT)'],
        'F10 (2010–2017)': ['520d Diesel (AT)', '525d / 530d Diesel (AT)', '520i Petrol (AT)'],
      },
    },
    X5: {
      modelId: 'bmw-x5',
      generations: {
        'G05 (2019–Present)': ['xDrive30d Diesel (AT)', 'xDrive40i Petrol (AT)'],
        'F15 (2014–2018)': ['xDrive30d Diesel (AT)', 'M50d Diesel (AT)'],
        'E70 (2007–2013)': ['xDrive30d Diesel (AT)', 'xDrive35i Petrol (AT)'],
      },
    },
  },
  Mercedes: {
    'C-Class': {
      modelId: 'mercedes-c',
      generations: {
        'W206 (2022–Present)': ['C200 Petrol (AT)', 'C220d Diesel (AT)', 'C300d Diesel (AT)'],
        'W205 (2014–2022)': ['C200 Petrol (AT)', 'C220d / C250d Diesel (AT)'],
        'W204 (2007–2014)': ['C200 CGI Petrol (AT)', 'C220 CDI Diesel (AT)'],
      },
    },
    'E-Class': {
      modelId: 'mercedes-e',
      generations: {
        'W213 LWB (2017–Present)': ['E200 Petrol (AT)', 'E220d Diesel (AT)', 'E350d V6 Diesel (AT)'],
        'W212 (2009–2016)': ['E200 / E250 Petrol (AT)', 'E220 / E250 CDI Diesel (AT)', 'E350 CDI Diesel (AT)'],
      },
    },
    GLE: {
      modelId: 'mercedes-gle',
      generations: {
        'V167 (2020–Present)': ['GLE 300d 4MATIC (AT)', 'GLE 400d / 450 4MATIC (AT)'],
        'W166 (2015–2019)': ['GLE 250d 4MATIC (AT)', 'GLE 350d 4MATIC (AT)'],
      },
    },
  },
};

export function loadSavedVehicle() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(VEHICLE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.brand || !VEHICLE_CATALOG[parsed.brand]) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveVehicle(vehicle) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VEHICLE_STORAGE_KEY, JSON.stringify(vehicle));
    window.dispatchEvent(new CustomEvent(VEHICLE_CHANGE_EVENT, { detail: vehicle }));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function clearSavedVehicle() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(VEHICLE_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(VEHICLE_CHANGE_EVENT, { detail: null }));
  } catch {
    // Ignore
  }
}

export function doesProductMatchVehicle(product, vehicle) {
  if (!vehicle || !vehicle.brand) return true;

  const carsLower = product.cars.toLowerCase();
  const brandLower = vehicle.brand.toLowerCase();
  if (!carsLower.includes(brandLower)) return false;

  if (vehicle.model) {
    const modelLower = vehicle.model.toLowerCase();
    const matched = carsLower.includes(modelLower);
    if (!matched) return false;
  }

  if (vehicle.engine) {
    const engineLower = vehicle.engine.toLowerCase();
    const nameLower = product.name.toLowerCase();

    const isManualOnlySelection = engineLower.includes('(mt)') && !engineLower.includes('at');
    const isAutoOrCvtSelection =
      engineLower.includes('cvt') || (engineLower.includes('(at') && !engineLower.includes('mt'));
    const isDieselSelection = engineLower.includes('diesel') || engineLower.includes('i-dtec');

    // Manual cars do not use CVT belts/filters
    if (isManualOnlySelection && nameLower.includes('cvt')) {
      return false;
    }

    // Automatic / CVT cars do not use manual clutch plates/cylinders/flywheels
    if (
      isAutoOrCvtSelection &&
      (nameLower.includes('manual clutch') ||
        nameLower.includes('clutch pressure plate') ||
        nameLower.includes('clutch release bearing') ||
        nameLower.includes('clutch master cylinder') ||
        nameLower.includes('clutch slave cylinder') ||
        nameLower.includes('clutch kit'))
    ) {
      return false;
    }

    // Diesel cars do not use spark plugs or ignition coils
    if (isDieselSelection && (nameLower.includes('spark plug') || nameLower.includes('ignition coil'))) {
      return false;
    }
  }

  return true;
}

export function formatVehicleLabel(vehicle) {
  if (!vehicle || !vehicle.brand) return '';
  return [vehicle.brand, vehicle.model, vehicle.generation, vehicle.engine].filter(Boolean).join(' · ');
}

function subscribeVehicle(callback) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(VEHICLE_CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(VEHICLE_CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getVehicleSnapshot() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(VEHICLE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerVehicleSnapshot() {
  return null;
}

export function useSavedVehicle() {
  const raw = useSyncExternalStore(subscribeVehicle, getVehicleSnapshot, getServerVehicleSnapshot);
  return useMemo(() => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.brand || !VEHICLE_CATALOG[parsed.brand]) return null;
      return parsed;
    } catch {
      return null;
    }
  }, [raw]);
}
