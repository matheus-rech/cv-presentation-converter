import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { FileDown, FileText, Presentation, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ExportFormat } from '@shared/schema';

interface ExportOption {
  format: ExportFormat;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features: string[];
}

interface ExportPanelProps {
  onExport: (format: ExportFormat) => Promise<void>;
  isExporting?: boolean;
  exportProgress?: number;
  className?: string;
}

const exportOptions: ExportOption[] = [
  {
    format: 'pdf',
    icon: FileText,
    title: 'PDF Export',
    description: 'High-quality PDF with preserved design',
    features: ['Vector graphics', 'Print-ready', 'Cross-platform']
  },
  {
    format: 'pptx',
    icon: Presentation,
    title: 'PowerPoint Export',
    description: 'Editable presentation format',
    features: ['Editable slides', 'Animation support', 'Office compatible']
  },
  {
    format: 'html',
    icon: FileDown,
    title: 'Optimized HTML',
    description: 'Responsive HTML bundle',
    features: ['Self-contained', 'Responsive design', 'Web-ready']
  }
];

export default function ExportPanel({
  onExport,
  isExporting = false,
  exportProgress = 0,
  className
}: ExportPanelProps) {
  const [lastExport, setLastExport] = useState<{ format: ExportFormat; success: boolean } | null>(null);

  const handleExport = async (format: ExportFormat) => {
    try {
      setLastExport(null);
      await onExport(format);
      setLastExport({ format, success: true });
      console.log(`Export to ${format} completed successfully`);
    } catch (error) {
      setLastExport({ format, success: false });
      console.error(`Export to ${format} failed:`, error);
    }
  };

  return (
    <Card className={cn("p-6", className)}>
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="font-semibold">Export Presentation</h3>
          <p className="text-sm text-muted-foreground">
            Choose your preferred format for download
          </p>
        </div>

        {/* Export Progress */}
        {isExporting && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent" />
              <span>Exporting presentation...</span>
            </div>
            <Progress value={exportProgress} className="h-2" data-testid="progress-export" />
          </div>
        )}

        {/* Export Options */}
        <div className="space-y-3">
          {exportOptions.map((option) => {
            const Icon = option.icon;
            const wasLastExport = lastExport?.format === option.format;
            const exportSuccess = wasLastExport && lastExport?.success;
            const exportFailed = wasLastExport && !lastExport?.success;

            return (
              <Card 
                key={option.format}
                className={cn(
                  "p-4 transition-all duration-200 hover-elevate",
                  exportSuccess && "ring-2 ring-chart-2",
                  exportFailed && "ring-2 ring-destructive"
                )}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{option.title}</h4>
                      {exportSuccess && (
                        <CheckCircle className="w-4 h-4 text-chart-2" data-testid={`icon-success-${option.format}`} />
                      )}
                      {exportFailed && (
                        <AlertCircle className="w-4 h-4 text-destructive" data-testid={`icon-error-${option.format}`} />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {option.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {option.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <Button
                      onClick={() => handleExport(option.format)}
                      disabled={isExporting}
                      size="sm"
                      data-testid={`button-export-${option.format}`}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Export Status */}
        {lastExport && (
          <div className={cn(
            "p-3 rounded-lg text-sm",
            lastExport.success 
              ? "bg-chart-2/10 text-chart-2 border border-chart-2/20" 
              : "bg-destructive/10 text-destructive border border-destructive/20"
          )}>
            {lastExport.success ? (
              <span data-testid="text-export-success">
                ✓ Export to {lastExport.format.toUpperCase()} completed successfully
              </span>
            ) : (
              <span data-testid="text-export-error">
                ✗ Export to {lastExport.format.toUpperCase()} failed. Please try again.
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}