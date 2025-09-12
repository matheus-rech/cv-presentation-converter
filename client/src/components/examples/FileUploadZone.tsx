import FileUploadZone from '../FileUploadZone';

export default function FileUploadZoneExample() {
  const handleFileSelect = (file: File) => {
    console.log('File uploaded in example:', file.name);
  };

  return (
    <div className="max-w-md mx-auto">
      <FileUploadZone 
        onFileSelect={handleFileSelect}
        acceptedTypes=".html,.htm"
        maxSizeMB={10}
      />
    </div>
  );
}