import { useEffect, useState, useCallback } from 'react';
import {
  makeStyles,
  Title1,
  Text,
  tokens,
  Button,
  Tooltip,
} from '@fluentui/react-components';
import {
  PersonAddRegular,
  PeopleTeamRegular,
  DocumentRegular,
  CalendarLtrRegular,
  ChevronLeftRegular,
  ZoomInRegular,
  ZoomOutRegular,
  ArrowResetRegular,
} from '@fluentui/react-icons';
import DashboardCard from '../../components/admin/DashboardCard';
import DashboardChart from '../../components/admin/DashboardChart';
import ActivityFeed from '../../components/admin/ActivityFeed';
import TimeRangeFilter from '../../components/admin/TimeRangeFilter';
import { dashboardService } from '../../services/api/dashboardService';
import type { 
  DashboardData,
  TimeRange,
  DateRange,
  ExtendedChartDataset,
  ChartElement,
  ExtendedChart,
} from '../../types';

const styles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  chartWrapper: {
    position: 'relative',
    backgroundColor: tokens.colorNeutralBackground2,
    padding: '1rem',
    borderRadius: tokens.borderRadiusMedium,
  },
  chartControls: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    display: 'flex',
    gap: '0.5rem',
    zIndex: 1,
  },
  drillupButton: {
    position: 'absolute',
    top: '1rem',
    left: '1rem',
    zIndex: 1,
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  activityFeedWrapper: {
    backgroundColor: tokens.colorNeutralBackground2,
    padding: '1rem',
    borderRadius: tokens.borderRadiusMedium,
  },
});

interface DrilldownState {
  active: boolean;
  parentData?: {
    labels: string[];
    datasets: ExtendedChartDataset[];
    title: string;
  };
  currentTitle: string;
}

const Dashboard: React.FC = () => {
  const classes = styles();
  const [data, setData] = useState<DashboardData | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>('last30days');
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [drilldownState, setDrilldownState] = useState<DrilldownState>({
    active: false,
    currentTitle: '',
  });
  const [chartInstances, setChartInstances] = useState<Record<string, ExtendedChart | null>>({});

  const fetchDashboardData = useCallback(async (
    selectedRange: TimeRange = timeRange,
    selectedDateRange: DateRange = dateRange
  ) => {
    try {
      const response = await dashboardService.getDashboardData(selectedRange, selectedDateRange);
      if (response.success && response.data) {
        setData(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  }, [timeRange, dateRange]);

  useEffect(() => {
    const initialDateRange = dashboardService.getDateRangeFromTimeRange(timeRange);
    setDateRange(initialDateRange);
    fetchDashboardData(timeRange, initialDateRange);
    
    const unsubscribe = dashboardService.subscribeToUpdates((newData) => {
      setData(newData);
    });
    return () => unsubscribe();
  }, [fetchDashboardData, timeRange]);

  const handleChartClick = useCallback((chartId: string) => (_event: unknown, elements: ChartElement[]) => {
    if (elements.length > 0 && data) {
      const chart = chartInstances[chartId];
      if (!chart) return;

      const element = elements[0];
      const { index, datasetIndex } = element;
      const dataset = chart.data.datasets[datasetIndex] as ExtendedChartDataset;
      
      if (dataset.drilldown) {
        setDrilldownState({
          active: true,
          parentData: {
            labels: chart.data.labels as string[],
            datasets: chart.data.datasets as ExtendedChartDataset[],
            title: drilldownState.currentTitle || 'Previous View',
          },
          currentTitle: chart.data.labels?.[index] as string,
        });

        chart.data.labels = dataset.drilldown.labels;
        chart.data.datasets = [{
          label: chart.data.labels?.[index] as string,
          data: dataset.drilldown.data,
          backgroundColor: dataset.drilldown.backgroundColor || tokens.colorBrandBackground,
          borderColor: dataset.drilldown.borderColor || tokens.colorBrandStroke1,
          tension: 0.4,
        }];
        chart.update();
      }
    }
  }, [data, drilldownState.currentTitle, chartInstances]);

  const handleDrillUp = useCallback((chartId: string) => () => {
    const chart = chartInstances[chartId];
    if (!chart || !drilldownState.active || !drilldownState.parentData) return;

    setDrilldownState({
      active: false,
      currentTitle: '',
    });
    
    chart.data.labels = drilldownState.parentData.labels;
    chart.data.datasets = drilldownState.parentData.datasets;
    chart.update();
  }, [drilldownState, chartInstances]);

  const handleZoom = useCallback((chartId: string, zoomIn: boolean) => () => {
    const chart = chartInstances[chartId];
    if (!chart) return;

    Object.values(chart.scales).forEach(scale => {
      const range = scale.max - scale.min;
      const center = (scale.max + scale.min) / 2;
      scale.options.min = center - range * (zoomIn ? 0.25 : 1);
      scale.options.max = center + range * (zoomIn ? 0.25 : 1);
    });
    chart.update();
  }, [chartInstances]);

  const handleResetZoom = useCallback((chartId: string) => () => {
    const chart = chartInstances[chartId];
    if (!chart) return;

    Object.values(chart.scales).forEach(scale => {
      scale.options.min = undefined;
      scale.options.max = undefined;
    });
    chart.update();
  }, [chartInstances]);

  const handleRangeChange = useCallback((newRange: TimeRange) => {
    setTimeRange(newRange);
    if (newRange !== 'custom') {
      const newDateRange = dashboardService.getDateRangeFromTimeRange(newRange);
      setDateRange(newDateRange);
      fetchDashboardData(newRange, newDateRange);
    }
  }, [fetchDashboardData]);

  const handleCustomRangeChange = useCallback((start: string | undefined, end: string | undefined) => {
    setDateRange({ startDate: start, endDate: end });
  }, []);

  const handleApplyFilter = useCallback(() => {
    fetchDashboardData(timeRange, dateRange);
  }, [fetchDashboardData, timeRange, dateRange]);

  const handleResetFilter = useCallback(() => {
    const initialRange: TimeRange = 'last30days';
    const initialDateRange = dashboardService.getDateRangeFromTimeRange(initialRange);
    setTimeRange(initialRange);
    setDateRange(initialDateRange);
    fetchDashboardData(initialRange, initialDateRange);
  }, [fetchDashboardData]);

  const handleChartRef = useCallback((chartId: string) => (instance: ExtendedChart | null) => {
    setChartInstances(prev => ({
      ...prev,
      [chartId]: instance,
    }));
  }, []);

  if (!data) {
    return <div>Loading dashboard data...</div>;
  }

  return (
    <div className={classes.root}>
      <div className={classes.header}>
        <Title1>Dashboard</Title1>
        <Text>Overview of platform metrics and performance</Text>
      </div>

      <TimeRangeFilter
        selectedRange={timeRange}
        onRangeChange={handleRangeChange}
        startDate={dateRange.startDate}
        endDate={dateRange.endDate}
        onCustomRangeChange={handleCustomRangeChange}
        onApplyFilter={handleApplyFilter}
        onResetFilter={handleResetFilter}
      />

      <div className={classes.grid}>
        <DashboardCard
          title="New Users"
          value={data.userGrowth}
          trend={{ value: data.userGrowth, label: 'vs last period', isPositive: data.userGrowth > 0 }}
          icon={<PersonAddRegular />}
        />
        <DashboardCard
          title="Total Users"
          value={data.totalUsers}
          icon={<PeopleTeamRegular />}
        />
        <DashboardCard
          title="Active Events"
          value={data.totalEvents}
          trend={{ value: data.eventGrowth, label: 'vs last month', isPositive: data.eventGrowth > 0 }}
          icon={<CalendarLtrRegular />}
        />
        <DashboardCard
          title="Documents"
          value={152}
          trend={{ value: 12, label: 'new this month', isPositive: true }}
          icon={<DocumentRegular />}
        />
      </div>

      <div className={classes.chartsGrid}>
        <div className={classes.chartWrapper}>
          {drilldownState.active && (
            <Button
              icon={<ChevronLeftRegular />}
              appearance="subtle"
              onClick={handleDrillUp('userTrends')}
              className={classes.drillupButton}
            >
              Back to {drilldownState.parentData?.title || 'Overview'}
            </Button>
          )}
          <div className={classes.chartControls}>
            <Tooltip content="Zoom In" relationship="label">
              <Button
                icon={<ZoomInRegular />}
                appearance="subtle"
                onClick={handleZoom('userTrends', true)}
              />
            </Tooltip>
            <Tooltip content="Zoom Out" relationship="label">
              <Button
                icon={<ZoomOutRegular />}
                appearance="subtle"
                onClick={handleZoom('userTrends', false)}
              />
            </Tooltip>
            <Tooltip content="Reset View" relationship="label">
              <Button
                icon={<ArrowResetRegular />}
                appearance="subtle"
                onClick={handleResetZoom('userTrends')}
              />
            </Tooltip>
          </div>
          <DashboardChart
            type="line"
            title={drilldownState.active ? drilldownState.currentTitle : "User Growth Trends"}
            data={{
              labels: data.userTrends.labels,
              datasets: [{
                label: 'Users',
                data: data.userTrends.values,
                borderColor: tokens.colorBrandStroke1,
                tension: 0.4,
                drilldown: {
                  labels: ['New', 'Returning', 'Inactive'],
                  data: [45, 35, 20],
                  backgroundColor: [
                    tokens.colorPaletteGreenBackground2,
                    tokens.colorBrandBackground2,
                    tokens.colorPaletteRedBackground2,
                  ],
                  borderColor: [
                    tokens.colorPaletteGreenBorder2,
                    tokens.colorBrandStroke2,
                    tokens.colorPaletteRedBorder2,
                  ],
                },
              }],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                tooltip: {
                  mode: 'index' as const,
                  intersect: false,
                },
                legend: {
                  position: 'top' as const,
                },
              },
            }}
            onChartClick={handleChartClick('userTrends')}
            ref={handleChartRef('userTrends')}
          />
        </div>
      </div>

      <div className={classes.metricsGrid}>
        <div className={classes.activityFeedWrapper}>
          <ActivityFeed
            initialActivities={data.recentActivity}
            maxItems={5}
            title="Recent Activity"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
