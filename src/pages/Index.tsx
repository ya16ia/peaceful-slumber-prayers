import { useState, useRef, TouchEvent } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { athkar } from "../data/athkar";

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dragDistance, setDragDistance] = useState(0);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setDragDistance(0);
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
    const distance = touchEndX.current - touchStartX.current;
    setDragDistance(distance);
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchEndX.current - touchStartX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0 && currentPage > 0) {
        goToPrevPage();
      } else if (swipeDistance < 0 && currentPage < athkar.length - 1) {
        goToNextPage();
      }
    }
    setDragDistance(0);
  };

  const goToNextPage = () => {
    if (currentPage < athkar.length - 1 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 0 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-parchment flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-2xl overflow-hidden">
        <div 
          className="relative h-[80vh] flex items-center justify-center touch-pan-x"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Page Content */}
          <div
            className={`w-full h-full p-8 transition-transform duration-300 ease-out`}
            style={{
              transform: `translateX(${dragDistance}px) translateY(${isAnimating ? '100%' : '0'})`,
              opacity: isAnimating ? 0 : 1,
            }}
          >
            <div className="max-w-2xl mx-auto text-right">
              <h1 className="text-2xl md:text-3xl font-bold text-gold mb-6 text-center">
                {athkar[currentPage].title}
              </h1>
              <p className="text-xl md:text-2xl leading-relaxed text-inkBrown whitespace-pre-wrap">
                {athkar[currentPage].content}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-8">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 0}
              className="p-2 rounded-full bg-gold/10 hover:bg-gold/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gold" />
            </button>
            <span className="text-inkBrown">
              {currentPage + 1} / {athkar.length}
            </span>
            <button
              onClick={goToNextPage}
              disabled={currentPage === athkar.length - 1}
              className="p-2 rounded-full bg-gold/10 hover:bg-gold/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gold" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;