/**
 * Performance Monitoring Hook
 * Tracks component render times, API latency, and user interactions
 */

import { useEffect, useRef, useCallback } from 'react';

interface PerformanceMetrics {
  renderTime: number;
  lastRenderTime: number;
  apiLatency: number[];
  averageLatency: number;
}

const metrics: Record<string, PerformanceMetrics> = {};

/**
 * Track performance metrics for a component
 */
export const usePerformanceMonitor = (componentName: string) => {
  const renderStartTime = useRef<number>(0);

  useEffect(() => {
    renderStartTime.current = performance.now();

    return () => {
      const renderEndTime = performance.now();
      const renderTime = renderEndTime - renderStartTime.current;

      if (!metrics[componentName]) {
        metrics[componentName] = {
          renderTime: 0,
          lastRenderTime: 0,
          apiLatency: [],
          averageLatency: 0
        };
      }

      metrics[componentName].renderTime = renderTime;
      metrics[componentName].lastRenderTime = renderEndTime;

      if (process.env.NODE_ENV === 'development') {
        if (renderTime > 16) {
          console.warn(
            `⚠️ Slow render detected in ${componentName}: ${renderTime.toFixed(2)}ms (target: <16ms)`
          );
        }
      }
    };
  });

  return {
    recordApiLatency: useCallback((latency: number) => {
      if (!metrics[componentName]) {
        metrics[componentName] = {
          renderTime: 0,
          lastRenderTime: 0,
          apiLatency: [],
          averageLatency: 0
        };
      }

      metrics[componentName].apiLatency.push(latency);
      metrics[componentName].averageLatency =
        metrics[componentName].apiLatency.reduce((a, b) => a + b, 0) /
        metrics[componentName].apiLatency.length;

      if (process.env.NODE_ENV === 'development') {
        console.log(
          `📊 ${componentName} API latency: ${latency.toFixed(0)}ms (avg: ${metrics[componentName].averageLatency.toFixed(0)}ms)`
        );
      }
    }, [componentName]),

    getMetrics: useCallback(() => {
      return metrics[componentName] || null;
    }, [componentName])
  };
};

/**
 * Get all collected metrics
 */
export const getAllPerformanceMetrics = () => {
  return metrics;
};

/**
 * Log performance summary
 */
export const logPerformanceSummary = () => {
  if (process.env.NODE_ENV !== 'development') return;

  console.group('📈 Performance Summary');
  
  Object.entries(metrics).forEach(([componentName, data]) => {
    console.log(`${componentName}:`, {
      lastRenderTime: `${data.lastRenderTime.toFixed(2)}ms`,
      averageApiLatency: `${data.averageLatency.toFixed(0)}ms`,
      totalApiCalls: data.apiLatency.length
    });
  });
  
  console.groupEnd();
};

/**
 * Clear metrics (useful for testing)
 */
export const clearPerformanceMetrics = () => {
  Object.keys(metrics).forEach((key) => delete metrics[key]);
};
