import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const TopProgressBar: React.FC = () => {
  const location = useLocation();
  const [progress, setProgress] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimers = () => {
    timerRef.current.forEach((t) => clearTimeout(t));
    timerRef.current = [];
  };

  useEffect(() => {
    clearAllTimers();
    setIsVisible(true);
    setProgress(15);

    // Step sequence to simulate fast page progress transition
    const t1 = setTimeout(() => setProgress(45), 60);
    const t2 = setTimeout(() => setProgress(80), 160);
    const t3 = setTimeout(() => setProgress(100), 300);
    const t4 = setTimeout(() => {
      setIsVisible(false);
      setProgress(0);
    }, 500);

    timerRef.current = [t1, t2, t3, t4];

    return () => {
      clearAllTimers();
    };
  }, [location.pathname, location.search, location.hash]);

  if (!isVisible && progress === 0) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <div
        className="h-full bg-gradient-to-r from-[#f87b57] via-[#da684a] to-[#c85335] transition-all duration-200 ease-out relative shadow-[0_0_12px_#da684a]"
        style={{ width: `${progress}%` }}
      >
        {/* Glow tip at the edge of the progress bar */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-white/40 blur-[2px] rounded-full" />
      </div>
    </div>
  );
};

export default TopProgressBar;
