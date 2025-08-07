import React from 'react';
import {
  makeStyles,
  Dropdown,
  Option,
  Input,
  tokens,
  Label,
  Button,
} from '@fluentui/react-components';
import { CalendarRegular, FilterRegular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    padding: '1rem',
    backgroundColor: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    marginBottom: '1rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    marginLeft: 'auto',
  },
});

export type TimeRange = 'last7days' | 'last30days' | 'last90days' | 'custom';

interface TimeRangeFilterProps {
  selectedRange: TimeRange;
  onRangeChange: (range: TimeRange) => void;
  startDate?: string;
  endDate?: string;
  onCustomRangeChange: (start: string | undefined, end: string | undefined) => void;
  onApplyFilter: () => void;
  onResetFilter: () => void;
}

const TimeRangeFilter: React.FC<TimeRangeFilterProps> = ({
  selectedRange,
  onRangeChange,
  startDate,
  endDate,
  onCustomRangeChange,
  onApplyFilter,
  onResetFilter,
}) => {
  const styles = useStyles();

  const handleStartDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onCustomRangeChange(event.target.value, endDate);
  };

  const handleEndDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onCustomRangeChange(startDate, event.target.value);
  };

  const today = new Date().toISOString().split('T')[0];
  const maxStartDate = endDate || today;
  const minEndDate = startDate || '2020-01-01'; // Set a reasonable minimum date

  return (
    <div className={styles.root}>
      <div className={styles.field}>
        <Label>Time Range</Label>
        <Dropdown
          value={selectedRange}
          onOptionSelect={(_, data) => 
            onRangeChange(data.optionValue as TimeRange)
          }
        >
          <Option value="last7days">Last 7 Days</Option>
          <Option value="last30days">Last 30 Days</Option>
          <Option value="last90days">Last 90 Days</Option>
          <Option value="custom">Custom Range</Option>
        </Dropdown>
      </div>

      {selectedRange === 'custom' && (
        <>
          <div className={styles.field}>
            <Label>Start Date</Label>
            <Input
              type="date"
              value={startDate}
              onChange={handleStartDateChange}
              max={maxStartDate}
              contentBefore={<CalendarRegular />}
            />
          </div>
          <div className={styles.field}>
            <Label>End Date</Label>
            <Input
              type="date"
              value={endDate}
              onChange={handleEndDateChange}
              min={minEndDate}
              max={today}
              contentBefore={<CalendarRegular />}
            />
          </div>
        </>
      )}

      <div className={styles.actions}>
        <Button
          icon={<FilterRegular />}
          appearance="primary"
          onClick={onApplyFilter}
        >
          Apply Filter
        </Button>
        <Button
          icon={<CalendarRegular />}
          appearance="subtle"
          onClick={onResetFilter}
        >
          Reset
        </Button>
      </div>
    </div>
  );
};

export default TimeRangeFilter;
