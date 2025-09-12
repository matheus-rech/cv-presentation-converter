import { useState } from 'react';
import TopToolbar from '../TopToolbar';

export default function TopToolbarExample() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(true);
  const [canUndo, setCanUndo] = useState(true);
  const [canRedo, setCanRedo] = useState(false);

  const handleFileUpload = () => {
    console.log('File upload triggered');
  };

  const handleExport = () => {
    console.log('Export triggered');
  };

  const handleSave = () => {
    setHasUnsavedChanges(false);
    console.log('Save triggered');
  };

  const handleUndo = () => {
    setCanRedo(true);
    console.log('Undo triggered');
  };

  const handleRedo = () => {
    setCanUndo(true);
    console.log('Redo triggered');
  };

  const handleSettings = () => {
    console.log('Settings triggered');
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    console.log('Theme toggle triggered');
  };

  return (
    <TopToolbar
      onFileUpload={handleFileUpload}
      onExport={handleExport}
      onSave={handleSave}
      onUndo={handleUndo}
      onRedo={handleRedo}
      onSettings={handleSettings}
      canUndo={canUndo}
      canRedo={canRedo}
      isDarkMode={isDarkMode}
      onThemeToggle={handleThemeToggle}
      hasUnsavedChanges={hasUnsavedChanges}
    />
  );
}