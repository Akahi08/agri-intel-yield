import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import YieldPredictor from '@/components/YieldPredictor';
import DataAnalysis from '@/components/DataAnalysis';
import DatasetView from '@/components/DatasetView';
import { Sprout, BarChart3, Database, Leaf } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('predictor');

  // Note: I put the components in src/components/ but my imports above had an extra 'components/'
  // I will fix the import paths below.

  return (
    <div className="min-h-screen bg-[#fcfdfa] text-foreground">
      {/* Hero Header */}
      <header className="relative h-[300px] w-full overflow-hidden">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/bb0c49a9-beef-4e6b-b2be-0ec887a09698/hero-agriculture-2c5785fa-1783637151705.webp" 
          alt="Nigerian Farmland" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-500 p-2 rounded-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="text-green-300 font-bold tracking-widest text-xs uppercase">Precision Agriculture</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
            Agricultural Yield <span className="text-green-400">Predictor</span>
          </h1>
          <p className="text-green-100/80 max-w-xl text-lg font-medium">
            Empowering Nigerian farmers with data-driven insights to optimize crop production and reduce waste.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:px-8">
        <Tabs defaultValue="predictor" className="w-full" onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-8 border-b border-green-100 pb-2">
            <TabsList className="bg-green-50/50 p-1">
              <TabsTrigger value="predictor" className="gap-2 data-[state=active]:bg-green-600 data-[state=active]:text-white">
                <Sprout className="h-4 w-4" />
                Predictor Tool
              </TabsTrigger>
              <TabsTrigger value="analysis" className="gap-2 data-[state=active]:bg-green-600 data-[state=active]:text-white">
                <BarChart3 className="h-4 w-4" />
                ML Analysis
              </TabsTrigger>
              <TabsTrigger value="dataset" className="gap-2 data-[state=active]:bg-green-600 data-[state=active]:text-white">
                <Database className="h-4 w-4" />
                Historical Data
              </TabsTrigger>
            </TabsList>
            
            <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-green-700 uppercase tracking-wider">
              <span>Region: Nigeria</span>
              <div className="h-4 w-px bg-green-200" />
              <span>Model: v1.0.4-beta</span>
            </div>
          </div>

          <TabsContent value="predictor">
            <YieldPredictor />
          </TabsContent>
          
          <TabsContent value="analysis">
            <DataAnalysis />
          </TabsContent>
          
          <TabsContent value="dataset">
            <DatasetView />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="bg-green-900 text-green-100/50 py-12 mt-12 border-t border-green-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-5 w-5 text-green-400" />
              <span className="text-white font-bold text-lg italic">AgroPredict.ng</span>
            </div>
            <p className="text-sm">
              A data science initiative to support food security in West Africa through machine learning and precision farming.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="text-sm space-y-2">
              <li>Documentation</li>
              <li>Nigerian Agricultural Bureau</li>
              <li>Open Data Portal</li>
            </ul>
          </div>
          <div className="text-sm">
            <p>© {new Date().getFullYear()} Agricultural Yield Predictor Project. Built for Nigerian Farmers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
