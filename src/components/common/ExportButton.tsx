import React from 'react';
import {
  Button,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  makeStyles,
} from '@fluentui/react-components';
import {
  ArrowDownloadRegular,
  DocumentPdfRegular,
  TableRegular,
  ImageRegular,
} from '@fluentui/react-icons';
import type { DashboardChartData } from '../../types';

const useStyles = makeStyles({
  exportButton: {
    position: 'absolute',
    top: '0.5rem',
    right: '0.5rem',
    zIndex: 1,
  },
});

interface ExportButtonProps {
  data: DashboardChartData;
  title: string;
  chartRef?: React.RefObject<HTMLCanvasElement>;
}

const ExportButton: React.FC<ExportButtonProps> = ({ data, title, chartRef }) => {
  const styles = useStyles();

  const exportToCSV = () => {
    const csvContent = [
      // Header row
      ['Category', ...data.datasets.map(ds => ds.label || 'Data')].join(','),
      // Data rows
      ...data.labels.map((label, i) => {
        return [
          label,
          ...data.datasets.map(ds => ds.data[i]),
        ].join(',');
      }),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const exportToPNG = () => {
    if (chartRef?.current) {
      const link = document.createElement('a');
      link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = chartRef.current.toDataURL('image/png');
      link.click();
    }
  };

  const exportToJSON = () => {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <Menu>
      <MenuTrigger>
        <Button
          className={styles.exportButton}
          icon={<ArrowDownloadRegular />}
          appearance="subtle"
          title="Export data"
        />
      </MenuTrigger>
      <MenuPopover>
        <MenuList>
          <MenuItem
            icon={<TableRegular />}
            onClick={exportToCSV}
          >
            Export to CSV
          </MenuItem>
          <MenuItem
            icon={<ImageRegular />}
            onClick={exportToPNG}
            disabled={!chartRef?.current}
          >
            Export as Image
          </MenuItem>
          <MenuItem
            icon={<DocumentPdfRegular />}
            onClick={exportToJSON}
          >
            Export to JSON
          </MenuItem>
        </MenuList>
      </MenuPopover>
    </Menu>
  );
};

export default ExportButton;
