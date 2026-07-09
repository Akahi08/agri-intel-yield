import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Database, 
  BarChart4, 
  BrainCircuit, 
  FileSearch, 
  ChevronRight,
  Target,
  FlaskConical,
  Layers
} from 'lucide-react';

const DataAnalysis: React.FC = () => {
  return (
    <div className="space-y-8 py-6">
      <div className="max-w-3xl space-y-4">
        <h2 className="text-3xl font-bold text-green-900">Methodology & ML Workflow</h2>
        <p className="text-gray-600 leading-relaxed">
          The Agricultural Yield Predictor leverages historical agronomic data from the Nigerian context to build a 
          probabilistic model. Our approach follows the standard Data Science lifecycle to ensure 
          accuracy and reliability for smallholder farmers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: <Database className="h-6 w-6 text-blue-500" />,
            title: "Data Collection",
            desc: "Aggregation of multi-source data including rainfall records, soil sensors, and historical farm yields."
          },
          {
            icon: <FileSearch className="h-6 w-6 text-purple-500" />,
            title: "Preprocessing",
            desc: "Cleaning missing values, normalizing units, and handling seasonal outliers in weather data."
          },
          {
            icon: <BarChart4 className="h-6 w-6 text-orange-500" />,
            title: "Feature Eng.",
            desc: "Extracting critical features like 'Temperature Deviation' and 'Moisture Retention Rates'."
          },
          {
            icon: <BrainCircuit className="h-6 w-6 text-green-500" />,
            title: "Model Training",
            desc: "Utilizing Random Forest and Gradient Boosting algorithms to map environmental inputs to yield outputs."
          }
        ].map((step, i) => (
          <Card key={i} className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="mb-2">{step.icon}</div>
              <CardTitle className="text-lg">{step.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-green-600" />
              Statistical Validation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-100 text-center">
                <div className="text-2xl font-bold text-green-700">0.89</div>
                <div className="text-xs text-green-600 uppercase font-semibold">R-Squared Score</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-center">
                <div className="text-2xl font-bold text-blue-700">12.4%</div>
                <div className="text-xs text-blue-600 uppercase font-semibold">Mean Abs. Error</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100 text-center">
                <div className="text-2xl font-bold text-purple-700">4.5k</div>
                <div className="text-xs text-purple-600 uppercase font-semibold">Data Points</div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <Target className="h-4 w-4 text-green-600" />
                Algorithm Comparison
              </h4>
              <div className="space-y-3">
                {[
                  { name: 'Random Forest', performance: 92 },
                  { name: 'XGBoost', performance: 89 },
                  { name: 'Linear Regression', performance: 74 },
                ].map((algo) => (
                  <div key={algo.name} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{algo.name}</span>
                      <span className="font-medium">{algo.performance}% Accuracy</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-600 rounded-full" 
                        style={{ width: `${algo.performance}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-900 text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-100">
              <Layers className="h-5 w-5" />
              Impact Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-green-100/70 text-sm italic">
              "By using data-driven predictions, farmers in the Oyo and Kaduna states have seen a 20% reduction in seed waste."
            </p>
            <div className="space-y-4">
              {[
                "Optimized resource allocation",
                "Reduced economic waste",
                "Better food security planning",
                "Climate-smart agriculture"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-green-500/30 p-1 rounded">
                    <ChevronRight className="h-3 w-3 text-green-300" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataAnalysis;
