import React, { forwardRef } from 'react';
import { Card, tokens, makeStyles } from '@fluentui/react-components';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import type {
  ChartTypeRegistry,
  Chart,
  ChartType,
} from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import type { 
  ChartOptions, 
  DashboardChartData, 
  ChartClickHandler,
  ExtendedChart,
  ZoomPluginOptions,
} from '../../types';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  Legend,
  zoomPlugin
);

const useStyles = makeStyles({
  root: {
    position: 'relative',
    width: '100%',
    height: '400px',
    '& canvas': {
      maxWidth: '100%',
      maxHeight: '100%',
    },
  },
  chartContainer: {
    position: 'relative',
    height: '100%',
    padding: '1rem',
  },
  title: {
    marginBottom: '1rem',
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
  },
});

interface DashboardChartProps {
  type: keyof ChartTypeRegistry;
  data: DashboardChartData;
  options?: ChartOptions;
  title?: string;
  onChartClick?: ChartClickHandler;
}

const defaultZoomOptions: ZoomPluginOptions = {
  pan: {
    enabled: true,
    mode: 'xy',
    modifierKey: 'ctrl',
  },
  zoom: {
    wheel: {
      enabled: true,
      modifierKey: 'ctrl',
    },
    pinch: {
      enabled: true,
    },
    mode: 'xy',
    drag: false,
  },
  limits: {
    y: { min: 'original', max: 'original' },
  },
};

const defaultOptions: ChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      display: true,
      grid: {
        display: true,
        drawBorder: false,
      },
      ticks: {
        font: {
          family: tokens.fontFamilyBase,
        },
      },
    },
    y: {
      display: true,
      grid: {
        display: true,
        drawBorder: false,
      },
      ticks: {
        font: {
          family: tokens.fontFamilyBase,
        },
        beginAtZero: true,
      },
    },
  },
  plugins: {
    legend: {
      position: 'top',
      labels: {
        font: {
          family: tokens.fontFamilyBase,
        },
      },
    },
    tooltip: {
      enabled: true,
      mode: 'index',
      intersect: false,
      animation: {
        duration: 200,
      },
    },
    zoom: defaultZoomOptions,
  },
  animation: {
    duration: 750,
    easing: 'easeOutQuart',
  },
};

type ChartRefType = Chart<ChartType, unknown[], unknown>;

const DashboardChart = forwardRef<ExtendedChart, DashboardChartProps>(({
  type,
  data,
  options = {},
  title,
  onChartClick,
}, ref) => {
  const styles = useStyles();
  const chartRef = React.useRef<ChartRefType | null>(null);
  const [chartInstance, setChartInstance] = React.useState<ChartRefType | null>(null);

  React.useEffect(() => {
    if (chartRef.current) {
      setChartInstance(chartRef.current);
    }
  }, []);

  React.useImperativeHandle(ref, () => {
    if (!chartInstance) {
      throw new Error('Chart instance not initialized');
    }

    return chartInstance as unknown as ExtendedChart;
  }, [chartInstance]);

  const chartOptions: ChartOptions = {
    ...defaultOptions,
    ...options,
    onClick: (event, elements) => {
      if (onChartClick && chartInstance) {
        const chartElements = elements.map(element => ({
          index: element.index,
          datasetIndex: element.datasetIndex,
          element: {
            $context: {
              chart: chartInstance
            }
          }
        }));
        onChartClick(event, chartElements);
      }
    },
  };

  const ChartComponent = React.useMemo(() => {
    switch (type) {
      case 'bar':
        return Bar;
      case 'line':
        return Line;
      case 'doughnut':
        return Doughnut;
      case 'radar':
        return Radar;
      default:
        return Line;
    }
  }, [type]);

  return (
    <Card className={styles.root}>
      <div className={styles.chartContainer}>
        {title && <div className={styles.title}>{title}</div>}
        <ChartComponent
          ref={chartRef}
          data={data}
          options={chartOptions}
        />
      </div>
    </Card>
  );
});

DashboardChart.displayName = 'DashboardChart';

export default DashboardChart;
