import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, File, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void;
  acceptedTypes?: string;
  maxSizeMB?: number;
  className?: string;
}

export default function FileUploadZone({
  onFileSelect,
  acceptedTypes = ".html,.htm",
  maxSizeMB = 10,
  className
}: FileUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');

  const validateFile = (file: File): boolean => {
    setError('');
    
    // Check file type
    const validTypes = acceptedTypes.split(',').map(t => t.trim().toLowerCase());
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!validTypes.includes(fileExtension)) {
      setError(`Please select a valid HTML file (${acceptedTypes})`);
      return false;
    }

    // Check file size
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File size must be less than ${maxSizeMB}MB`);
      return false;
    }

    return true;
  };

  const handleFileSelect = (file: File) => {
    if (validateFile(file)) {
      setSelectedFile(file);
      onFileSelect(file);
      console.log('File selected:', file.name);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setError('');
  };

  return (
    <Card 
      className={cn(
        "relative border-2 border-dashed transition-all duration-200",
        isDragOver ? "border-primary bg-primary/5" : "border-border",
        error ? "border-destructive" : "",
        className
      )}
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      data-testid="upload-zone"
    >
      <div className="p-8 text-center">
        {selectedFile ? (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-primary">
              <File className="w-8 h-8" />
              <span className="font-medium" data-testid="text-filename">{selectedFile.name}</span>
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={clearFile}
                data-testid="button-clear-file"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              File ready for processing ({(selectedFile.size / 1024).toFixed(1)} KB)
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <Upload className={cn(
                "w-12 h-12 transition-colors",
                isDragOver ? "text-primary" : "text-muted-foreground"
              )} />
            </div>
            <div className="space-y-2">
              <h3 className="font-medium">Drop your HTML CV presentation here</h3>
              <p className="text-sm text-muted-foreground">
                or click to browse files (max {maxSizeMB}MB)
              </p>
            </div>
            <Button variant="outline" data-testid="button-browse">
              Browse Files
            </Button>
          </div>
        )}
        
        {error && (
          <p className="mt-4 text-sm text-destructive" data-testid="text-error">
            {error}
          </p>
        )}
        
        <input
          type="file"
          accept={acceptedTypes}
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          data-testid="input-file"
        />
      </div>
    </Card>
  );
}