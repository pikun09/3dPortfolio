"use client";

import { useEffect, useState } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulate loading progress with realistic curve
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Trigger fade out animation
          setTimeout(() => {
            setFadeOut(true);
            // Call onComplete after fade out completes
            setTimeout(() => {
              onComplete();
            }, 600);
          }, 500);
          return 100;
        }
        // Slower progress curve (easing)
        const remaining = 100 - prev;
        return prev + (remaining > 50 ? 3 : remaining > 20 ? 2 : 1);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`preloader ${fadeOut ? "fade-out" : ""}`}>
      <div className="preloader-content">
        <div className="loader-container">
          <div className="loader-line">
            <div
              className="loader-progress"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="loader-text">{Math.round(progress)}%</div>
        </div>
      </div>
    </div>
  );
}
