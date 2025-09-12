import { useState } from 'react';
import ResponsiveControls from '../ResponsiveControls';
import type { DeviceBreakpoint, ResponsiveAdjustment } from '@shared/schema';

export default function ResponsiveControlsExample() {
  const [currentDevice, setCurrentDevice] = useState<DeviceBreakpoint>('mobile');
  const [selectedElement, setSelectedElement] = useState('header-title');
  const [adjustments, setAdjustments] = useState<ResponsiveAdjustment[]>([
    {
      elementId: 'header-title',
      property: 'fontSize',
      mobileValue: '24px',
      tabletValue: '32px',
      desktopValue: '40px'
    },
    {
      elementId: 'header-title',
      property: 'padding',
      mobileValue: '16px',
      tabletValue: '20px',
      desktopValue: '24px'
    }
  ]);

  const handleAdjustmentChange = (newAdjustment: ResponsiveAdjustment) => {
    setAdjustments(prev => {
      const existingIndex = prev.findIndex(adj => 
        adj.elementId === newAdjustment.elementId && adj.property === newAdjustment.property
      );
      
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], ...newAdjustment };
        return updated;
      } else {
        return [...prev, newAdjustment];
      }
    });
  };

  const handleResetDevice = (device: DeviceBreakpoint) => {
    setAdjustments(prev => prev.map(adj => ({
      ...adj,
      [`${device}Value`]: undefined
    })));
  };

  const handleSaveAdjustments = () => {
    console.log('Saving adjustments:', adjustments);
  };

  return (
    <div className="max-w-sm">
      <div className="mb-4 space-y-2">
        <div className="flex gap-2">
          {(['mobile', 'tablet', 'desktop'] as DeviceBreakpoint[]).map(device => (
            <button
              key={device}
              onClick={() => setCurrentDevice(device)}
              className={`px-3 py-1 text-xs rounded-md capitalize ${
                currentDevice === device 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {device}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {['header-title', 'content-section', 'footer-links'].map(element => (
            <button
              key={element}
              onClick={() => setSelectedElement(element)}
              className={`px-2 py-1 text-xs rounded ${
                selectedElement === element 
                  ? 'bg-accent text-accent-foreground' 
                  : 'bg-muted/50 text-muted-foreground'
              }`}
            >
              {element}
            </button>
          ))}
        </div>
      </div>
      
      <ResponsiveControls
        currentDevice={currentDevice}
        selectedElement={selectedElement}
        adjustments={adjustments}
        onAdjustmentChange={handleAdjustmentChange}
        onResetDevice={handleResetDevice}
        onSaveAdjustments={handleSaveAdjustments}
      />
    </div>
  );
}