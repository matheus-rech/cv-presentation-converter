import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Tablet, Monitor, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DeviceBreakpoint } from '@shared/schema';

interface DevicePreviewProps {
  content: string;
  currentDevice: DeviceBreakpoint;
  onDeviceChange: (device: DeviceBreakpoint) => void;
  className?: string;
}

const deviceConfig = {
  mobile: {
    icon: Smartphone,
    label: 'Mobile',
    width: 375,
    height: 667,
    maxWidth: '375px'
  },
  tablet: {
    icon: Tablet,
    label: 'Tablet', 
    width: 768,
    height: 1024,
    maxWidth: '768px'
  },
  desktop: {
    icon: Monitor,
    label: 'Desktop',
    width: 1200,
    height: 800,
    maxWidth: '100%'
  }
};

export default function DevicePreview({
  content,
  currentDevice,
  onDeviceChange,
  className
}: DevicePreviewProps) {
  const [zoomLevel, setZoomLevel] = useState(100);
  
  const config = deviceConfig[currentDevice];
  const Icon = config.icon;

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 200));
    console.log('Zoom in triggered');
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 50));
    console.log('Zoom out triggered');
  };

  const handleDeviceSwitch = (device: DeviceBreakpoint) => {
    onDeviceChange(device);
    console.log(`Switched to ${device} view`);
  };

  return (
    <div className={cn("flex flex-col space-y-4", className)}>
      {/* Device Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {Object.entries(deviceConfig).map(([device, config]) => {
            const Icon = config.icon;
            return (
              <Button
                key={device}
                variant={currentDevice === device ? "default" : "outline"}
                size="sm"
                onClick={() => handleDeviceSwitch(device as DeviceBreakpoint)}
                className="gap-2"
                data-testid={`button-device-${device}`}
              >
                <Icon className="w-4 h-4" />
                {config.label}
              </Button>
            );
          })}
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="secondary" data-testid="text-zoom-level">
            {zoomLevel}%
          </Badge>
          <Button 
            size="icon" 
            variant="outline" 
            onClick={handleZoomOut}
            disabled={zoomLevel <= 50}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button 
            size="icon" 
            variant="outline" 
            onClick={handleZoomIn}
            disabled={zoomLevel >= 200}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Preview Frame */}
      <Card className="relative overflow-hidden border-border" data-testid="preview-frame">
        <div className="p-4 bg-muted/30">
          <div className="flex items-center gap-2 mb-4">
            <Icon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{config.label} Preview</span>
            <Badge variant="outline" className="text-xs">
              {config.width} × {config.height}
            </Badge>
          </div>
          
          <div 
            className="bg-background border border-border rounded-md overflow-hidden shadow-sm mx-auto"
            style={{ 
              maxWidth: config.maxWidth,
              transform: `scale(${zoomLevel / 100})`,
              transformOrigin: 'top center',
              transition: 'transform 0.2s ease-in-out'
            }}
            data-testid="preview-content"
          >
            {content ? (
              <div 
                className="w-full min-h-[400px] p-4"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            ) : (
              <div className="w-full h-[400px] flex items-center justify-center text-muted-foreground bg-muted/20">
                <div className="text-center space-y-2">
                  <Icon className="w-12 h-12 mx-auto opacity-50" />
                  <p>No presentation loaded</p>
                  <p className="text-xs">Upload an HTML file to preview</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}