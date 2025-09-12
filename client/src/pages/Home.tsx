import { useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import TopToolbar from '@/components/TopToolbar';
import FileUploadZone from '@/components/FileUploadZone';
import DevicePreview from '@/components/DevicePreview';
import SlideThumbnails from '@/components/SlideThumbnails';
import ResponsiveControls from '@/components/ResponsiveControls';
import ExportPanel from '@/components/ExportPanel';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import type { DeviceBreakpoint, ExportFormat, ResponsiveAdjustment } from '@shared/schema';

interface Slide {
  id: string;
  index: number;
  title: string;
  content: string;
}

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [currentDevice, setCurrentDevice] = useState<DeviceBreakpoint>('desktop');
  const [selectedElement, setSelectedElement] = useState<string>('');
  const [adjustments, setAdjustments] = useState<ResponsiveAdjustment[]>([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [activeSlideId, setActiveSlideId] = useState('slide-1');
  const [presentationContent, setPresentationContent] = useState<string>('');
  const [showUpload, setShowUpload] = useState(true);

  // Real CV data from uploaded presentation
  const [slides, setSlides] = useState<Slide[]>([
    {
      id: 'slide-1',
      index: 0,
      title: 'Personal Information & Contact',
      content: `
        <div style="font-family: Inter, sans-serif; padding: 40px; max-width: 1000px; margin: 0 auto; background: white;">
          <div style="display: flex; align-items: center; gap: 40px; margin-bottom: 40px;">
            <div style="width: 160px; height: 160px; border-radius: 50%; background: linear-gradient(135deg, #4285F4, #34A853); display: flex; align-items: center; justify-content: center; color: white; font-size: 48px; font-weight: bold;">
              CV
            </div>
            <div>
              <h1 style="color: #4285F4; font-size: 3rem; margin-bottom: 10px; font-weight: 700;">Dr. [Your Name]</h1>
              <p style="color: #666; font-weight: 400; font-size: 1.8rem; margin-bottom: 20px;">Medical Professional & Researcher</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 40px;">
            <div>
              <h3 style="font-weight: bold; font-size: 1.2rem; margin-bottom: 20px; color: #333;">Contact Information</h3>
              <div style="space-y: 16px; font-size: 1rem; color: #666;">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                  <span style="font-size: 18px;">📧</span>
                  <span>professional.email@domain.com</span>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                  <span style="font-size: 18px;">📱</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                  <span style="font-size: 18px;">📍</span>
                  <span>Medical Center, City</span>
                </div>
              </div>
            </div>
            <div>
              <h3 style="font-weight: bold; font-size: 1.2rem; margin-bottom: 20px; color: #333;">Languages</h3>
              <div style="space-y: 16px;">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                  <span style="font-size: 24px;">🇺🇸</span>
                  <div>
                    <p style="font-weight: 600; font-size: 1rem; color: #333; margin: 0;">English</p>
                    <p style="font-size: 0.875rem; color: #666; margin: 0;">Native</p>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                  <span style="font-size: 24px;">🇮🇹</span>
                  <div>
                    <p style="font-weight: 600; font-size: 1rem; color: #333; margin: 0;">Italian</p>
                    <p style="font-size: 0.875rem; color: #666; margin: 0;">Native</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 style="font-weight: bold; font-size: 1.2rem; margin-bottom: 20px; color: #333;">Professional ID</h3>
              <div style="space-y: 16px;">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                  <div style="width: 32px; height: 32px; background: #34A853; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">
                    MD
                  </div>
                  <div>
                    <p style="font-weight: 600; font-size: 1rem; color: #333; margin: 0;">Medical License</p>
                    <p style="font-family: monospace; font-size: 0.875rem; color: #666; margin: 0;">MD-123456</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'slide-2',
      index: 1,
      title: 'Education & Professional Background',
      content: `
        <div style="font-family: Inter, sans-serif; padding: 60px; max-width: 1000px; margin: 0 auto; background: white;">
          <h1 style="text-align: center; font-size: 2.5rem; font-weight: bold; margin-bottom: 48px; color: #333;">Education & Professional Background</h1>
          <div style="space-y: 32px;">
            <div style="padding: 24px; border-radius: 8px; background: #F9FAFB; border: 1px solid #E5E7EB;">
              <h3 style="font-weight: bold; font-size: 1.125rem; margin-bottom: 8px; color: #111827;">Medical Degree</h3>
              <p style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 4px;">Doctor of Medicine (M.D.)</p>
              <p style="font-size: 0.875rem; color: #6B7280; margin-bottom: 0;">University Medical School • 2015-2021</p>
            </div>
            <div style="padding: 24px; border-radius: 8px; background: #1F2937; color: white;">
              <h3 style="font-weight: bold; font-size: 1.125rem; margin-bottom: 8px;">Residency Training</h3>
              <p style="font-size: 1.25rem; font-weight: 600; margin-bottom: 16px;">Neurosurgery Residency</p>
              <div style="font-size: 0.75rem; color: #D1D5DB; line-height: 1.4;">
                <p style="margin: 4px 0;"><span style="font-weight: bold;">Institution:</span> Premier Medical Center</p>
                <p style="margin: 4px 0;"><span style="font-weight: bold;">Duration:</span> 2021-2027</p>
                <p style="font-weight: 600; padding-top: 8px;">Current (In Progress)</p>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'slide-3',
      index: 2,
      title: 'Research Focus & Achievements',
      content: `
        <div style="font-family: Inter, sans-serif; padding: 60px; max-width: 1000px; margin: 0 auto; background: white;">
          <h1 style="text-align: center; font-size: 2.5rem; font-weight: bold; margin-bottom: 48px; color: #333;">Research Focus & Achievements</h1>
          <div style="padding: 32px; border-radius: 12px; background: #1F2937; color: white;">
            <h3 style="font-weight: bold; font-size: 1.25rem; text-align: center; margin-bottom: 8px;">Research Focus & Achievements</h3>
            <p style="text-align: center; font-size: 0.875rem; margin-bottom: 24px; color: #D1D5DB;">
              Advancing medical technology through innovative research and clinical applications
            </p>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center;">
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="padding: 12px; border: 2px solid #6B7280; border-radius: 50%; margin-bottom: 8px;">
                  <span style="font-size: 24px;">🧠</span>
                </div>
                <h4 style="font-weight: 600; font-size: 0.875rem; margin-bottom: 4px;">Neuroplasticity</h4>
                <p style="font-size: 0.75rem; color: #9CA3AF;">Brain adaptation research</p>
              </div>
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="padding: 12px; border: 2px solid #6B7280; border-radius: 50%; margin-bottom: 8px;">
                  <span style="font-size: 24px;">⚡</span>
                </div>
                <h4 style="font-weight: 600; font-size: 0.875rem; margin-bottom: 4px;">Neural Networks</h4>
                <p style="font-size: 0.75rem; color: #9CA3AF;">AI-driven diagnostics</p>
              </div>
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="padding: 12px; border: 2px solid #6B7280; border-radius: 50%; margin-bottom: 8px;">
                  <span style="font-size: 24px;">📊</span>
                </div>
                <h4 style="font-weight: 600; font-size: 0.875rem; margin-bottom: 4px;">Data Analysis</h4>
                <p style="font-size: 0.75rem; color: #9CA3AF;">Statistical modeling</p>
              </div>
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="padding: 12px; border: 2px solid #6B7280; border-radius: 50%; margin-bottom: 8px;">
                  <span style="font-size: 24px;">📝</span>
                </div>
                <h4 style="font-weight: 600; font-size: 0.875rem; margin-bottom: 4px;">Publications</h4>
                <p style="font-size: 0.75rem; color: #9CA3AF;">Peer-reviewed research</p>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ]);

  const handleFileSelect = (file: File) => {
    // todo: remove mock functionality - replace with actual file processing
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setPresentationContent(content);
      setShowUpload(false);
      setHasUnsavedChanges(true);
      console.log('HTML file loaded successfully');
    };
    reader.readAsText(file);
  };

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
        return prev + 15;
      });
    }, 200);

    // todo: remove mock functionality - replace with actual export logic
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(`Exported to ${format} format`);
  };

  const handleAdjustmentChange = (adjustment: ResponsiveAdjustment) => {
    setAdjustments(prev => {
      const existingIndex = prev.findIndex(adj => 
        adj.elementId === adjustment.elementId && adj.property === adjustment.property
      );
      
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], ...adjustment };
        return updated;
      }
      return [...prev, adjustment];
    });
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    setHasUnsavedChanges(false);
    console.log('Presentation saved');
  };

  const getCurrentSlideContent = () => {
    if (presentationContent) return presentationContent;
    const currentSlide = slides.find(slide => slide.id === activeSlideId);
    return currentSlide?.content || '';
  };

  if (showUpload && !presentationContent) {
    return (
      <div className="min-h-screen bg-background">
        <TopToolbar
          onFileUpload={() => console.log('Upload button clicked')}
          onExport={() => console.log('Export button clicked')}
          onSave={() => console.log('Save button clicked')}
          onUndo={() => console.log('Undo button clicked')}
          onRedo={() => console.log('Redo button clicked')}
          onSettings={() => console.log('Settings button clicked')}
          isDarkMode={theme === 'dark'}
          onThemeToggle={toggleTheme}
          hasUnsavedChanges={hasUnsavedChanges}
        />
        
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-8">
          <div className="max-w-2xl w-full space-y-8 text-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Transform Your CV Presentation
              </h2>
              <p className="text-lg text-muted-foreground">
                Upload your HTML CV presentation and optimize it for perfect display across all devices
              </p>
            </div>
            
            <FileUploadZone 
              onFileSelect={handleFileSelect}
              className="max-w-lg mx-auto"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
              <Card className="p-4 text-center">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">📱</span>
                </div>
                <h3 className="font-medium mb-2">Responsive Design</h3>
                <p className="text-sm text-muted-foreground">
                  Optimize for mobile, tablet, and desktop viewing
                </p>
              </Card>
              
              <Card className="p-4 text-center">
                <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-chart-2 font-bold">📄</span>
                </div>
                <h3 className="font-medium mb-2">Multi-Format Export</h3>
                <p className="text-sm text-muted-foreground">
                  Export to PDF, PowerPoint, and optimized HTML
                </p>
              </Card>
              
              <Card className="p-4 text-center">
                <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-destructive font-bold">⚡</span>
                </div>
                <h3 className="font-medium mb-2">Live Preview</h3>
                <p className="text-sm text-muted-foreground">
                  See changes in real-time across device sizes
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopToolbar
        onFileUpload={() => setShowUpload(true)}
        onExport={() => console.log('Export menu opened')}
        onSave={handleSave}
        onUndo={() => console.log('Undo triggered')}
        onRedo={() => console.log('Redo triggered')}
        onSettings={() => console.log('Settings opened')}
        canUndo={adjustments.length > 0}
        canRedo={false}
        isDarkMode={theme === 'dark'}
        onThemeToggle={toggleTheme}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      <ResizablePanelGroup direction="horizontal" className="min-h-[calc(100vh-64px)]">
        {/* Left Panel - Slide Navigator */}
        <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
          <div className="h-full p-4 border-r border-border bg-muted/20">
            <SlideThumbnails
              slides={slides}
              activeSlideId={activeSlideId}
              onSlideSelect={setActiveSlideId}
              onSlideAdd={() => {
                const newSlide = {
                  id: `slide-${slides.length + 1}`,
                  index: slides.length,
                  title: `New Slide ${slides.length + 1}`,
                  content: '<div>New slide content</div>'
                };
                setSlides([...slides, newSlide]);
              }}
              onSlideDelete={(slideId) => {
                setSlides(slides.filter(slide => slide.id !== slideId));
                if (activeSlideId === slideId && slides.length > 1) {
                  setActiveSlideId(slides[0].id === slideId ? slides[1].id : slides[0].id);
                }
              }}
            />
          </div>
        </ResizablePanel>

        <ResizableHandle />

        {/* Center Panel - Preview */}
        <ResizablePanel defaultSize={50} minSize={30}>
          <div className="h-full p-4">
            <DevicePreview
              content={getCurrentSlideContent()}
              currentDevice={currentDevice}
              onDeviceChange={setCurrentDevice}
              className="h-full"
            />
          </div>
        </ResizablePanel>

        <ResizableHandle />

        {/* Right Panel - Controls */}
        <ResizablePanel defaultSize={30} minSize={25} maxSize={40}>
          <div className="h-full p-4 border-l border-border bg-muted/20 space-y-4 overflow-y-auto">
            <ResponsiveControls
              currentDevice={currentDevice}
              selectedElement={selectedElement}
              adjustments={adjustments}
              onAdjustmentChange={handleAdjustmentChange}
              onResetDevice={(device) => {
                setAdjustments(prev => prev.map(adj => ({
                  ...adj,
                  [`${device}Value`]: undefined
                })));
              }}
              onSaveAdjustments={handleSave}
            />
            
            <ExportPanel
              onExport={handleExport}
              isExporting={isExporting}
              exportProgress={exportProgress}
            />
            
            {/* Mock Element Selection */}
            <Card className="p-4">
              <h4 className="font-medium mb-3 text-sm">Quick Select Element</h4>
              <div className="space-y-2">
                {['header-title', 'content-text', 'skill-badges', 'contact-info'].map(element => (
                  <Button
                    key={element}
                    variant={selectedElement === element ? "default" : "outline"}
                    size="sm"
                    className="w-full justify-start text-xs"
                    onClick={() => setSelectedElement(element)}
                    data-testid={`button-select-${element}`}
                  >
                    {element.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}