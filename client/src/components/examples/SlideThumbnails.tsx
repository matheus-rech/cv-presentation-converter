import { useState } from 'react';
import SlideThumbnails from '../SlideThumbnails';

export default function SlideThumbnailsExample() {
  const [activeSlideId, setActiveSlideId] = useState('slide-1');
  
  // Mock slides data
  const [slides, setSlides] = useState([
    {
      id: 'slide-1',
      index: 0,
      title: 'Introduction & Contact',
      content: 'Introduction slide content'
    },
    {
      id: 'slide-2', 
      index: 1,
      title: 'Professional Experience',
      content: 'Experience slide content'
    },
    {
      id: 'slide-3',
      index: 2,
      title: 'Skills & Technologies',
      content: 'Skills slide content'
    },
    {
      id: 'slide-4',
      index: 3,
      title: 'Education & Certifications',
      content: 'Education slide content'
    }
  ]);

  const handleAddSlide = () => {
    const newSlide = {
      id: `slide-${slides.length + 1}`,
      index: slides.length,
      title: `New Slide ${slides.length + 1}`,
      content: 'New slide content'
    };
    setSlides([...slides, newSlide]);
  };

  const handleDeleteSlide = (slideId: string) => {
    setSlides(slides.filter(slide => slide.id !== slideId));
    if (activeSlideId === slideId && slides.length > 1) {
      setActiveSlideId(slides[0].id === slideId ? slides[1].id : slides[0].id);
    }
  };

  return (
    <div className="w-64">
      <SlideThumbnails
        slides={slides}
        activeSlideId={activeSlideId}
        onSlideSelect={setActiveSlideId}
        onSlideAdd={handleAddSlide}
        onSlideDelete={handleDeleteSlide}
      />
    </div>
  );
}