import React from 'react';
import { Button, Tooltip } from '@fluentui/react-components';
import { SaveRegular } from '@fluentui/react-icons';
import type { ExtendedChart } from '../../types/chart-extensions';

interface ChartExporterProps {
  chartId: string;
  chartInstances: Record<string, ExtendedChart | null>;
  fileName?: string;
  format?: 'png' | 'jpeg' | 'pdf';
}

const ChartExporter: React.FC<ChartExporterProps> = ({
  chartId,
  chartInstances,
  fileName = 'chart-export',
  format = 'png',
}) => {
  const handleExport = () => {
    const chart = chartInstances[chartId];
    if (!chart) return;

    const canvas = chart.canvas;
    if (!canvas) return;

    // For PNG and JPEG
    if (format === 'png' || format === 'jpeg') {
      const link = document.createElement('a');
      link.download = `${fileName}.${format}`;
      link.href = canvas.toDataURL(`image/${format}`);
      link.click();
      link.remove();
    }
    // For PDF
    else if (format === 'pdf') {
      import('jspdf').then(({ default: jsPDF }) => {
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });

        const imgData = canvas.toDataURL('image/png', 1.0);
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${fileName}.pdf`);
      });
    }
  };

  return (
    <Tooltip content={`Export as ${format.toUpperCase()}`} relationship="label">
      <Button
        icon={<SaveRegular />}
        appearance="subtle"
        onClick={handleExport}
      />
    </Tooltip>
  );
};

export default ChartExporter;
