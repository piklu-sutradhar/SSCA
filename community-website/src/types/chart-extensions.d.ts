import type { Chart, ChartType } from 'chart.js';

declare module 'chart.js' {
  interface ChartTypeRegistry {
    derivedLine: ChartType;
  }
}

interface ZoomPluginOptions {
  pan?: {
    enabled?: boolean;
    mode?: 'x' | 'y' | 'xy';
    modifierKey?: 'ctrl' | 'alt' | 'shift' | 'meta';
    speed?: number;
    threshold?: number;
  };
  zoom?: {
    wheel?: {
      enabled?: boolean;
      speed?: number;
      modifierKey?: 'ctrl' | 'alt' | 'shift' | 'meta';
    };
    pinch?: {
      enabled?: boolean;
    };
    mode?: 'x' | 'y' | 'xy';
    drag?: boolean;
  };
  limits?: {
    x?: { min: number | 'original'; max: number | 'original' };
    y?: { min: number | 'original'; max: number | 'original' };
  };
}

interface ExtendedChart extends Omit<Chart, 'destroy'> {
  update(mode?: 'none' | 'hide' | 'show' | 'reset'): void;
  destroy(): void;
}

declare module 'chartjs-plugin-zoom' {
  const plugin: import('chart.js').Plugin;
  export default plugin;
}

export type { ChartType, ZoomPluginOptions, ExtendedChart };
