import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HISTORICAL_DATA } from '@/data/agricultural_data';
import { Download, Filter, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const DatasetView: React.FC = () => {
  return (
    <div className="space-y-6 py-6">
      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
          <div>
            <CardTitle className="text-2xl font-bold text-green-900">Historical Yield Dataset</CardTitle>
            <CardDescription>
              Raw records used to train and calibrate the prediction engine.
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="gap-2 border-green-200 text-green-700 hover:bg-green-50">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Search crops or years..." className="pl-9" />
            </div>
          </div>
          
          <div className="rounded-md border border-gray-100 overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50/50">
                <TableRow>
                  <TableHead className="w-[100px]">Year</TableHead>
                  <TableHead>Crop Type</TableHead>
                  <TableHead>Rainfall (mm)</TableHead>
                  <TableHead>Avg Temp (°C)</TableHead>
                  <TableHead className="text-right">Yield (Tons/Ha)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {HISTORICAL_DATA.map((record, index) => (
                  <TableRow key={`${record.crop}-${record.year}-${index}`}>
                    <TableCell className="font-medium">{record.year}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        record.crop === 'Cocoa' ? 'bg-amber-100 text-amber-800' :
                        record.crop === 'Maize' ? 'bg-yellow-100 text-yellow-800' :
                        record.crop === 'Yam' ? 'bg-orange-100 text-orange-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {record.crop}
                      </span>
                    </TableCell>
                    <TableCell>{record.rainfall}</TableCell>
                    <TableCell>{record.temperature}</TableCell>
                    <TableCell className="text-right font-semibold text-green-700">
                      {record.yield}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 text-center text-xs text-gray-400">
            Showing {HISTORICAL_DATA.length} verified historical records
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DatasetView;
