export type CropType = 'Maize' | 'Cassava' | 'Yam' | 'Cocoa';
export type SoilType = 'Sandy' | 'Loamy' | 'Clayey';

export interface HistoricalRecord {
  year: number;
  crop: CropType;
  rainfall: number;
  temperature: number;
  yield: number; // Tons per Hectare
}

export const CROP_COEFFICIENTS: Record<CropType, {
  baseYield: number;
  rainfallEffect: number;
  tempOptimal: number;
  tempSensitivity: number;
  soilMoistureOptimal: number;
  growthDurationMonths: number;
}> = {
  Maize: {
    baseYield: 1.5,
    rainfallEffect: 0.002,
    tempOptimal: 26,
    tempSensitivity: 0.1,
    soilMoistureOptimal: 60,
    growthDurationMonths: 4,
  },
  Cassava: {
    baseYield: 10.2,
    rainfallEffect: 0.001,
    tempOptimal: 27,
    tempSensitivity: 0.05,
    soilMoistureOptimal: 50,
    growthDurationMonths: 10,
  },
  Yam: {
    baseYield: 12.5,
    rainfallEffect: 0.0015,
    tempOptimal: 28,
    tempSensitivity: 0.08,
    soilMoistureOptimal: 70,
    growthDurationMonths: 8,
  },
  Cocoa: {
    baseYield: 0.8,
    rainfallEffect: 0.0005,
    tempOptimal: 25,
    tempSensitivity: 0.15,
    soilMoistureOptimal: 65,
    growthDurationMonths: 60, // Perennial, but using 5 years as a cycle reference or just for harvest calc
  },
};

export const SOIL_MODIFIERS: Record<SoilType, number> = {
  Sandy: 0.8,
  Loamy: 1.2,
  Clayey: 0.9,
};

export const HISTORICAL_DATA: HistoricalRecord[] = [
  { year: 2018, crop: 'Maize', rainfall: 1200, temperature: 27, yield: 2.1 },
  { year: 2019, crop: 'Maize', rainfall: 1100, temperature: 28, yield: 1.9 },
  { year: 2020, crop: 'Maize', rainfall: 1300, temperature: 26, yield: 2.4 },
  { year: 2021, crop: 'Maize', rainfall: 950, temperature: 29, yield: 1.6 },
  { year: 2022, crop: 'Maize', rainfall: 1250, temperature: 27, yield: 2.2 },
  
  { year: 2018, crop: 'Cassava', rainfall: 1400, temperature: 28, yield: 11.5 },
  { year: 2019, crop: 'Cassava', rainfall: 1350, temperature: 29, yield: 10.8 },
  { year: 2020, crop: 'Cassava', rainfall: 1500, temperature: 27, yield: 12.5 },
  { year: 2021, crop: 'Cassava', rainfall: 1200, temperature: 30, yield: 9.2 },
  { year: 2022, crop: 'Cassava', rainfall: 1450, temperature: 28, yield: 11.9 },

  { year: 2018, crop: 'Yam', rainfall: 1300, temperature: 29, yield: 13.5 },
  { year: 2019, crop: 'Yam', rainfall: 1250, temperature: 30, yield: 12.8 },
  { year: 2020, crop: 'Yam', rainfall: 1400, temperature: 28, yield: 14.2 },
  { year: 2021, crop: 'Yam', rainfall: 1100, temperature: 31, yield: 11.5 },
  { year: 2022, crop: 'Yam', rainfall: 1350, temperature: 29, yield: 13.9 },

  { year: 2018, crop: 'Cocoa', rainfall: 1600, temperature: 26, yield: 0.9 },
  { year: 2019, crop: 'Cocoa', rainfall: 1550, temperature: 27, yield: 0.85 },
  { year: 2020, crop: 'Cocoa', rainfall: 1700, temperature: 25, yield: 0.95 },
  { year: 2021, crop: 'Cocoa', rainfall: 1400, temperature: 28, yield: 0.75 },
  { year: 2022, crop: 'Cocoa', rainfall: 1650, temperature: 26, yield: 0.92 },
];
