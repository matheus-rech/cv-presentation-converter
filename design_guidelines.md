# CV Presentation Converter Design Guidelines

## Design Approach
**Reference-Based Approach**: Following Google Slides and Canva's clean, professional editor interfaces with intuitive controls and reliable export functionality.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Primary: 213 89% 58% (Google Blue #4285F4)
- Success: 134 61% 41% (Green #34A853) 
- Warning: 4 90% 58% (Red #EA4335)

**Neutral Colors:**
- Background: 0 0% 100% (White #FFFFFF)
- Text: 220 9% 13% (Dark Grey #202124)
- Light Grey: 210 20% 98% (#F8F9FA)

### Typography
- **Primary Font**: Inter via Google Fonts
- **Fallback**: Roboto
- **Hierarchy**: 
  - Headers: 600 weight, 24-32px
  - Body: 400 weight, 14-16px
  - UI Labels: 500 weight, 12-14px

### Layout System
**Spacing**: Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8)
**Grid**: 12-column responsive grid with consistent gutters

## Component Library

### Navigation & Controls
- **Top Toolbar**: Clean horizontal bar with import, export, and view controls
- **Side Panel**: Collapsible properties panel for responsive adjustments
- **Export Menu**: Dropdown with PDF and PowerPoint format options

### Editor Interface
- **Main Canvas**: Central preview area with zoom controls and device frame simulation
- **Breakpoint Switcher**: Mobile/tablet/desktop toggle buttons
- **Responsive Guides**: Visual indicators for different screen sizes

### Import/Upload
- **Drag-and-Drop Zone**: Dashed border area with upload icon and instructions
- **File Browser**: Clean file selection interface with format validation

### Data Display
- **Slide Thumbnails**: Left sidebar with mini previews for navigation
- **Properties Panel**: Right sidebar showing element positioning controls
- **Status Indicators**: Success/error states for import and export operations

## Visual Treatment

### Editor Layout
- **Three-Panel Layout**: Slide navigator (left), main canvas (center), properties (right)
- **Clean Borders**: Subtle 1px borders in light grey between panels
- **Focused States**: Primary blue accent for active elements

### Responsive Preview
- **Device Frames**: Visual device mockups (phone, tablet, desktop) around preview
- **Breakpoint Indicators**: Clear labels and smooth transitions between sizes
- **Grid Overlay**: Optional alignment guides with subtle dotted lines

### Export Interface
- **Format Selection**: Card-based layout showing PDF and PowerPoint options
- **Progress Indicators**: Clean progress bars during export processing
- **Download States**: Clear success confirmations with download buttons

## Animations
**Minimal Approach**: Subtle transitions (200-300ms) for panel toggles and state changes only. No distracting animations during editing workflow.

## Key Interactions
- **Import Flow**: Drag-and-drop with immediate preview generation
- **Responsive Editing**: Real-time preview updates as breakpoints change
- **Export Process**: Clear progress feedback with format-specific options
- **Navigation**: Smooth slide switching with thumbnail highlights

This design prioritizes functionality and clarity over visual flourishes, ensuring users can efficiently convert and optimize their CV presentations across all platforms.