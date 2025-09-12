import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Smartphone, Tablet, Monitor, RotateCcw, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DeviceBreakpoint, ResponsiveAdjustment } from '@shared/schema';

interface ResponsiveControlsProps {
  currentDevice: DeviceBreakpoint;
  selectedElement?: string;
  adjustments: ResponsiveAdjustment[];
  onAdjustmentChange: (adjustment: ResponsiveAdjustment) => void;
  onResetDevice: (device: DeviceBreakpoint) => void;
  onSaveAdjustments: () => void;
  className?: string;
}

const deviceIcons = {
  mobile: Smartphone,
  tablet: Tablet,
  desktop: Monitor
};

const commonProperties = [
  { key: 'fontSize', label: 'Font Size', unit: 'px' },
  { key: 'padding', label: 'Padding', unit: 'px' },
  { key: 'margin', label: 'Margin', unit: 'px' },
  { key: 'width', label: 'Width', unit: '%' },
  { key: 'height', label: 'Height', unit: 'px' }
];

export default function ResponsiveControls({
  currentDevice,
  selectedElement,
  adjustments,
  onAdjustmentChange,
  onResetDevice,
  onSaveAdjustments,
  className
}: ResponsiveControlsProps) {
  const [localValues, setLocalValues] = useState<Record<string, string>>({});
  
  const Icon = deviceIcons[currentDevice];

  const getAdjustmentValue = (property: string): string => {
    const adjustment = adjustments.find(adj => 
      adj.elementId === selectedElement && adj.property === property
    );
    
    if (!adjustment) return '';
    
    switch (currentDevice) {
      case 'mobile':
        return adjustment.mobileValue || '';
      case 'tablet':
        return adjustment.tabletValue || '';
      case 'desktop':
        return adjustment.desktopValue || '';
      default:
        return '';
    }
  };

  const handleValueChange = (property: string, value: string) => {
    setLocalValues(prev => ({ ...prev, [`${property}-${currentDevice}`]: value }));
    
    if (selectedElement) {
      const existingAdjustment = adjustments.find(adj => 
        adj.elementId === selectedElement && adj.property === property
      );

      const newAdjustment: ResponsiveAdjustment = {
        elementId: selectedElement,
        property,
        mobileValue: existingAdjustment?.mobileValue,
        tabletValue: existingAdjustment?.tabletValue,
        desktopValue: existingAdjustment?.desktopValue,
        [`${currentDevice}Value`]: value
      };

      onAdjustmentChange(newAdjustment);
      console.log(`Adjusted ${property} for ${currentDevice}:`, value);
    }
  };

  const handleReset = () => {
    onResetDevice(currentDevice);
    setLocalValues({});
    console.log(`Reset adjustments for ${currentDevice}`);
  };

  const handleSave = () => {
    onSaveAdjustments();
    console.log('Saved all responsive adjustments');
  };

  return (
    <Card className={cn("p-4", className)}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-primary" />
            <h3 className="font-medium capitalize">{currentDevice} Settings</h3>
          </div>
          <Badge variant="outline" className="text-xs">
            {adjustments.length} adjustments
          </Badge>
        </div>

        {/* Selected Element */}
        {selectedElement ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="text-xs font-medium">Selected Element:</Label>
              <Badge variant="secondary" className="text-xs" data-testid="text-selected-element">
                {selectedElement}
              </Badge>
            </div>

            <Separator />

            {/* Property Controls */}
            <div className="space-y-3">
              {commonProperties.map((prop) => {
                const currentValue = getAdjustmentValue(prop.key) || 
                  localValues[`${prop.key}-${currentDevice}`] || '';

                return (
                  <div key={prop.key} className="space-y-1">
                    <Label htmlFor={prop.key} className="text-xs">
                      {prop.label}
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id={prop.key}
                        type="text"
                        value={currentValue}
                        onChange={(e) => handleValueChange(prop.key, e.target.value)}
                        placeholder={`Enter ${prop.label.toLowerCase()}`}
                        className="text-sm"
                        data-testid={`input-${prop.key}-${currentDevice}`}
                      />
                      <span className="text-xs text-muted-foreground w-8">
                        {prop.unit}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <div className="space-y-2">
              <Icon className="w-8 h-8 mx-auto opacity-50" />
              <p className="text-sm">Select an element to adjust</p>
              <p className="text-xs">Click on any element in the preview</p>
            </div>
          </div>
        )}

        <Separator />

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            disabled={!selectedElement}
            className="flex-1"
            data-testid={`button-reset-${currentDevice}`}
          >
            <RotateCcw className="w-3 h-3 mr-2" />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            disabled={adjustments.length === 0}
            className="flex-1"
            data-testid="button-save-adjustments"
          >
            <Save className="w-3 h-3 mr-2" />
            Save
          </Button>
        </div>
      </div>
    </Card>
  );
}