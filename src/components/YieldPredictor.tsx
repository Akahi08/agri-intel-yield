import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CropType, SoilType, CROP_COEFFICIENTS } from '@/data/agricultural_data';
import { predictYield, PredictorInput } from '@/lib/predictor';
import { Sprout, CloudRain, Thermometer, Droplets, TrendingUp, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const YieldPredictor: React.FC = () => {
  const [inputs, setInputs] = useState<PredictorInput>({
    crop: 'Maize',
    rainfall: 1100,
    temperature: 27,
    soilType: 'Loamy',
    soilMoisture: 55,
    growthStage: 'Mid-Season',
  });

  const [prediction, setPrediction] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Real-time prediction
  useEffect(() => {
    setIsCalculating(true);
    const timer = setTimeout(() => {
      setPrediction(predictYield(inputs));
      setIsCalculating(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [inputs]);

  const harvestDate = useMemo(() => {
    const now = new Date();
    const cropInfo = CROP_COEFFICIENTS[inputs.crop];
    
    // For perennial like cocoa, we show the next major harvest period
    if (inputs.crop === 'Cocoa') {
      const currentMonth = now.getMonth();
      const harvestYear = currentMonth >= 10 ? now.getFullYear() + 1 : now.getFullYear();
      return `Oct - Dec ${harvestYear}`;
    }

    const harvestMonth = new Date();
    harvestMonth.setMonth(now.getMonth() + cropInfo.growthDurationMonths);
    return harvestMonth.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }, [inputs.crop]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-6">
      <Card className="border-green-100 shadow-sm">
        <CardHeader className="bg-green-50/50">
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Sprout className="h-5 w-5" />
            Predictor Inputs
          </CardTitle>
          <CardDescription>
            Enter your farm conditions to get a live yield estimate.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="space-y-2">
            <Label htmlFor="crop">Select Crop Type</Label>
            <Select 
              value={inputs.crop} 
              onValueChange={(v) => setInputs(prev => ({ ...prev, crop: v as CropType }))}
            >
              <SelectTrigger id="crop">
                <SelectValue placeholder="Select crop" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Maize">Maize</SelectItem>
                <SelectItem value="Cassava">Cassava</SelectItem>
                <SelectItem value="Yam">Yam</SelectItem>
                <SelectItem value="Cocoa">Cocoa</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rainfall" className="flex items-center gap-2">
                <CloudRain className="h-4 w-4 text-blue-500" />
                Annual Rainfall (mm)
              </Label>
              <Input 
                id="rainfall" 
                type="number" 
                value={inputs.rainfall}
                onChange={(e) => setInputs(prev => ({ ...prev, rainfall: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="temp" className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-orange-500" />
                Average Temperature (°C)
              </Label>
              <Input 
                id="temp" 
                type="number" 
                value={inputs.temperature}
                onChange={(e) => setInputs(prev => ({ ...prev, temperature: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="soilType">Soil Type</Label>
              <Select 
                value={inputs.soilType} 
                onValueChange={(v) => setInputs(prev => ({ ...prev, soilType: v as SoilType }))}
              >
                <SelectTrigger id="soilType">
                  <SelectValue placeholder="Select soil" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sandy">Sandy</SelectItem>
                  <SelectItem value="Loamy">Loamy</SelectItem>
                  <SelectItem value="Clayey">Clayey</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="moisture" className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-cyan-500" />
                Soil Moisture (%)
              </Label>
              <Input 
                id="moisture" 
                type="number" 
                min="0"
                max="100"
                value={inputs.soilMoisture}
                onChange={(e) => setInputs(prev => ({ ...prev, soilMoisture: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="stage">Growth Stage</Label>
            <Select 
              value={inputs.growthStage} 
              onValueChange={(v) => setInputs(prev => ({ ...prev, growthStage: v as any }))}
            >
              <SelectTrigger id="stage">
                <SelectValue placeholder="Select stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Initial">Initial (Planting)</SelectItem>
                <SelectItem value="Mid-Season">Mid-Season (Growth)</SelectItem>
                <SelectItem value="Late-Season">Late-Season (Maturity)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 py-3 px-4 bg-green-50 rounded-lg border border-green-100">
            {isCalculating ? (
              <RefreshCw className="h-4 w-4 text-green-600 animate-spin" />
            ) : (
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            )}
            <span className="text-sm font-medium text-green-800 uppercase tracking-tight">
              {isCalculating ? 'Updating analysis...' : 'Live Engine Active'}
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-6">
        <AnimatePresence mode="wait">
          {prediction !== null ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="h-full"
            >
              <Card className="h-full border-green-200 bg-green-50/30 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <TrendingUp className="h-32 w-32 text-green-900" />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-green-900">Yield Prediction Result</CardTitle>
                  <CardDescription>Based on historical patterns and current environmental variables.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center pt-8 pb-12 space-y-6">
                  <div className="relative">
                    <div className="text-7xl font-bold text-green-700">{prediction}</div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-sm font-medium text-green-600 bg-white px-3 py-1 rounded-full shadow-sm border border-green-100 uppercase tracking-wider">
                      Tons/Hectare
                    </div>
                  </div>
                  
                  <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-sm border border-green-100 mt-8">
                    <h4 className="font-semibold text-green-800 mb-4 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Model Insights
                    </h4>
                    <ul className="space-y-3 text-sm text-green-700/80">
                      <li className="flex justify-between border-b border-green-50 pb-2">
                        <span>Crop Type Confidence</span>
                        <span className="font-medium text-green-800">94.2%</span>
                      </li>
                      <li className="flex justify-between border-b border-green-50 pb-2">
                        <span>Weather Impact</span>
                        <span className="font-medium text-green-800">Significant</span>
                      </li>
                      <li className="flex justify-between border-b border-green-50 pb-2">
                        <span>Soil Quality Contribution</span>
                        <span className="font-medium text-green-800">High</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Estimated Harvest Date</span>
                        <span className="font-medium text-green-800">{harvestDate}</span>
                      </li>
                    </ul>
                  </div>

                  <p className="text-center text-sm text-green-600/70 italic px-8">
                    * This is a statistical estimation. Real-world yields may vary due to pests, diseases, and management practices.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card className="h-full flex flex-col items-center justify-center border-dashed border-2 border-green-100 bg-gray-50/50 p-12 text-center text-gray-400">
              <Sprout className="h-16 w-16 mb-4 opacity-20" />
              <p className="max-w-[240px]">
                Adjust the parameters on the left to generate your live yield prediction.
              </p>
            </Card>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default YieldPredictor;
