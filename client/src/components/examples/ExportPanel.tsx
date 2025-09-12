import { useState } from 'react';
import ExportPanel from '../ExportPanel';
import type { ExportFormat } from '@shared/schema';

export default function ExportPanelExample() {
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const handleExport = async (format: ExportFormat) => {
    setIsExporting(true);
    setExportProgress(0);
    
    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate actual export process
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  return (
    <div className="max-w-md">
      <ExportPanel
        onExport={handleExport}
        isExporting={isExporting}
        exportProgress={exportProgress}
      />
    </div>
  );
}