import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Upload, Download, Save, Undo, Redo, Settings, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopToolbarProps {
  onFileUpload: () => void;
  onExport: () => void;
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSettings: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  isDarkMode?: boolean;
  onThemeToggle: () => void;
  hasUnsavedChanges?: boolean;
  className?: string;
}

export default function TopToolbar({
  onFileUpload,
  onExport,
  onSave,
  onUndo,
  onRedo,
  onSettings,
  canUndo = false,
  canRedo = false,
  isDarkMode = false,
  onThemeToggle,
  hasUnsavedChanges = false,
  className
}: TopToolbarProps) {
  const handleAction = (action: string, callback: () => void) => {
    callback();
    console.log(`${action} triggered`);
  };

  return (
    <div className={cn(
      "flex items-center justify-between p-3 border-b border-border bg-background",
      className
    )}>
      {/* Left Section - File Operations */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleAction('File upload', onFileUpload)}
            data-testid="button-upload"
          >
            <Upload className="w-4 h-4 mr-2" />
            Import HTML
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleAction('Export', onExport)}
            data-testid="button-export"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
        
        <Separator orientation="vertical" className="h-6" />
        
        <div className="flex items-center gap-1">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleAction('Save', onSave)}
            className={hasUnsavedChanges ? "bg-primary/10" : ""}
            data-testid="button-save"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
            {hasUnsavedChanges && (
              <Badge variant="secondary" className="ml-2 text-xs">•</Badge>
            )}
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleAction('Undo', onUndo)}
            disabled={!canUndo}
            data-testid="button-undo"
          >
            <Undo className="w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleAction('Redo', onRedo)}
            disabled={!canRedo}
            data-testid="button-redo"
          >
            <Redo className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Center Section - Brand */}
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-semibold text-primary">CV Converter</h1>
        <Badge variant="outline" className="text-xs">
          Beta
        </Badge>
      </div>

      {/* Right Section - Settings & Theme */}
      <div className="flex items-center gap-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleAction('Settings', onSettings)}
          data-testid="button-settings"
        >
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleAction('Theme toggle', onThemeToggle)}
          data-testid="button-theme-toggle"
        >
          {isDarkMode ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}