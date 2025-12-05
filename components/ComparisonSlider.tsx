import React, { useState, useRef, useEffect, useCallback } from 'react';

interface ComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ beforeImage, afterImage }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [percentage, setPercentage] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleStart = () => {
    setIsResizing(true);
  };

  const handleEnd = () => {
    setIsResizing(false);
  };

  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const { left, width } = containerRef.current.getBoundingClientRect();
      const x = clientX - left;
      const newPercentage = Math.min(Math.max((x / width) * 100, 0), 100);
      setPercentage(newPercentage);
    }
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing) return;
      handleMove(e.clientX);
    },
    [isResizing, handleMove]
  );

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isResizing) return;
      handleMove(e.touches[0].clientX);
    },
    [isResizing, handleMove]
  );

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isResizing, onMouseMove, onTouchMove]);

  return (
    <div className="w-full max-w-6xl mx-auto my-20 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#181A20] dark:text-white">
          The Transformation
        </h2>
        <p className="mt-4 text-lg text-[#4C4F56] dark:text-gray-300">
          Visualize the impact of transitioning from traditional hiring to Pearl Talent's elite network.
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl select-none cursor-ew-resize group"
        onMouseDown={(e) => {
            handleStart();
            handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
            handleStart();
            handleMove(e.touches[0].clientX);
        }}
      >
        {/* AFTER Image (Background Layer - Right Side Conceptually) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={afterImage}
            alt="After"
            className="w-full h-full object-cover"
            draggable={false}
          />
          {/* Label for AFTER */}
          <div 
            className="absolute right-10 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20 transition-opacity duration-300"
            style={{ opacity: percentage < 90 ? 1 : 0 }}
          >
            <span className="text-white font-display font-bold text-2xl tracking-widest">AFTER</span>
          </div>
        </div>

        {/* BEFORE Image (Foreground Layer - Clipped width) */}
        <div
          className="absolute inset-y-0 left-0 h-full overflow-hidden border-r-4 border-white/80 shadow-2xl"
          style={{ width: `${percentage}%` }}
        >
          <div className="relative w-full h-full">
             {/* Note: We must ensure the image maintains aspect ratio relative to the parent container, not just this clipped div. 
                 By setting the width of the img to the container's width (100vw equivalent relative calculation or fixed), we prevent squishing.
                 A better way in CSS for comparison sliders is to set the inner image width to the PARENT's width.
             */}
             <img
                src={beforeImage}
                alt="Before"
                className="absolute top-0 left-0 max-w-none h-full object-cover"
                style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
                draggable={false}
             />
             
             {/* Dark overlay for "Before" to make it look less vibrant */}
             <div className="absolute inset-0 bg-gray-900/40 mix-blend-multiply pointer-events-none"></div>

             {/* Label for BEFORE */}
             <div 
               className="absolute left-10 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20 transition-opacity duration-300"
               style={{ opacity: percentage > 10 ? 1 : 0 }}
            >
                <span className="text-white font-display font-bold text-2xl tracking-widest">BEFORE</span>
             </div>
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute inset-y-0 slider-handle-line w-1 bg-white cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20 flex items-center justify-center pointer-events-none"
          style={{ left: `${percentage}%` }}
        >
          <div className="w-10 h-10 -ml-[2px] bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
            <span className="material-icons-outlined text-primary text-xl">code</span>
          </div>
        </div>

        {/* Instructions Overlay (Fades out on interaction) */}
        <div 
            className={`absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm font-medium transition-opacity duration-500 pointer-events-none ${isResizing ? 'opacity-0' : 'opacity-100'}`}
        >
            Drag to compare
        </div>
      </div>
    </div>
  );
};

export default ComparisonSlider;
