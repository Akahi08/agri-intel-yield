import { CropType, SoilType, CROP_COEFFICIENTS, SOIL_MODIFIERS } from '../data/agricultural_data';

export interface PredictorInput {
  crop: CropType;
  rainfall: number;
  temperature: number;
  soilType: SoilType;
  soilMoisture: number;
  growthStage: 'Initial' | 'Mid-Season' | 'Late-Season';
}

export function predictYield(input: PredictorInput): number {
  const { crop, rainfall, temperature, soilType, soilMoisture, growthStage } = input;
  const coefficients = CROP_COEFFICIENTS[crop];
  const soilModifier = SOIL_MODIFIERS[soilType];

  // Base calculation: start with base yield
  let predictedYield = coefficients.baseYield;

  // Rainfall effect: linear contribution
  predictedYield += rainfall * coefficients.rainfallEffect;

  // Temperature effect: bell curve centered at optimal
  const tempDiff = Math.abs(temperature - coefficients.tempOptimal);
  const tempFactor = Math.max(0, 1 - (tempDiff * coefficients.tempSensitivity));
  predictedYield *= (0.5 + 0.5 * tempFactor);

  // Soil Moisture effect: bell curve centered at optimal
  const moistureDiff = Math.abs(soilMoisture - coefficients.soilMoistureOptimal);
  const moistureFactor = Math.max(0, 1 - (moistureDiff / 100));
  predictedYield *= (0.8 + 0.2 * moistureFactor);

  // Soil Type modifier
  predictedYield *= soilModifier;

  // Growth Stage modifier
  const growthModifiers = {
    'Initial': 0.8,
    'Mid-Season': 1.0,
    'Late-Season': 0.9
  };
  predictedYield *= growthModifiers[growthStage];

  // Add some "stochastic" noise to mimic real ML models
  const noise = (Math.random() - 0.5) * 0.1 * predictedYield;
  predictedYield += noise;

  return Math.max(0, parseFloat(predictedYield.toFixed(2)));
}
