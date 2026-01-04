// src/hooks/useLoading.js
import { useState, useEffect } from "react";

const useLoading = (initialState = true, delay = 1500) => {
  const [isLoading, setIsLoading] = useState(initialState);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isLoading) {
      // Simulate loading progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 100);

      // Auto hide after delay
      const timer = setTimeout(() => {
        setIsLoading(false);
        setProgress(100);
      }, delay);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [isLoading, delay]);

  const startLoading = () => {
    setIsLoading(true);
    setProgress(0);
  };

  const stopLoading = () => {
    setIsLoading(false);
    setProgress(100);
  };

  return {
    isLoading,
    progress,
    startLoading,
    stopLoading,
  };
};

export default useLoading;
