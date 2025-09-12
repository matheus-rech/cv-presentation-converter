import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Slide {
  id: string;
  index: number;
  title: string;
  thumbnail?: string;
  content: string;
}

interface SlideThumbnailsProps {
  slides: Slide[];
  activeSlideId: string;
  onSlideSelect: (slideId: string) => void;
  onSlideAdd?: () => void;
  onSlideDelete?: (slideId: string) => void;
  className?: string;
}

export default function SlideThumbnails({
  slides,
  activeSlideId,
  onSlideSelect,
  onSlideAdd,
  onSlideDelete,
  className
}: SlideThumbnailsProps) {
  const handleSlideClick = (slideId: string) => {
    onSlideSelect(slideId);
    console.log('Slide selected:', slideId);
  };

  const handleAddSlide = () => {
    onSlideAdd?.();
    console.log('Add slide triggered');
  };

  const handleDeleteSlide = (e: React.MouseEvent, slideId: string) => {
    e.stopPropagation();
    onSlideDelete?.(slideId);
    console.log('Delete slide triggered:', slideId);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-sm">Slides</h3>
        <Badge variant="secondary" data-testid="text-slide-count">
          {slides.length}
        </Badge>
      </div>

      {/* Slide Thumbnails */}
      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        {slides.map((slide, index) => (
          <Card
            key={slide.id}
            className={cn(
              "relative p-3 cursor-pointer transition-all duration-200 hover-elevate",
              activeSlideId === slide.id 
                ? "ring-2 ring-primary bg-primary/5" 
                : "hover:bg-accent/50"
            )}
            onClick={() => handleSlideClick(slide.id)}
            data-testid={`slide-thumbnail-${slide.id}`}
          >
            <div className="flex items-start gap-3">
              {/* Slide Number */}
              <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-md flex items-center justify-center">
                <span className="text-xs font-medium" data-testid={`text-slide-number-${index}`}>
                  {index + 1}
                </span>
              </div>

              {/* Slide Preview */}
              <div className="flex-1 min-w-0">
                <div className="aspect-[4/3] bg-background border border-border rounded-sm mb-2 overflow-hidden">
                  {slide.thumbnail ? (
                    <img
                      src={slide.thumbnail}
                      alt={`Slide ${index + 1} preview`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-muted/20">
                      <FileText className="w-6 h-6" />
                    </div>
                  )}
                </div>
                
                <div className="space-y-1">
                  <h4 className="text-xs font-medium truncate" data-testid={`text-slide-title-${slide.id}`}>
                    {slide.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Slide {index + 1}
                  </p>
                </div>
              </div>

              {/* Delete Button */}
              {onSlideDelete && slides.length > 1 && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => handleDeleteSlide(e, slide.id)}
                  data-testid={`button-delete-slide-${slide.id}`}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              )}
            </div>
          </Card>
        ))}

        {/* Add Slide Button */}
        {onSlideAdd && (
          <Button
            variant="outline"
            className="w-full border-dashed hover-elevate"
            onClick={handleAddSlide}
            data-testid="button-add-slide"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Slide
          </Button>
        )}
      </div>
    </div>
  );
}