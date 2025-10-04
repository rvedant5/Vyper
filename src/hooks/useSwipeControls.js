import { useEffect, useRef } from 'react';

export const useSwipeControls = (elementRef, onDirectionChange, isActive) => {
  const touchStartRef = useRef({ x: 0, y: 0 });
  const minSwipeDistance = 30;

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !isActive) return;

    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
      };
    };

    const handleTouchEnd = (e) => {
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;

      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      // Check if swipe is long enough
      if (absX < minSwipeDistance && absY < minSwipeDistance) {
        return;
      }

      // Determine direction based on larger delta
      if (absX > absY) {
        // Horizontal swipe
        if (deltaX > 0) {
          onDirectionChange({ x: 1, y: 0 }); // Right
        } else {
          onDirectionChange({ x: -1, y: 0 }); // Left
        }
      } else {
        // Vertical swipe
        if (deltaY > 0) {
          onDirectionChange({ x: 0, y: 1 }); // Down
        } else {
          onDirectionChange({ x: 0, y: -1 }); // Up
        }
      }
    };

    element.addEventListener('touchstart', handleTouchStart, { passive: true });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, [elementRef, onDirectionChange, isActive]);
};
