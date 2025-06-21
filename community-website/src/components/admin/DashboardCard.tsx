import { makeStyles, Card, Title3, Text, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  card: {
    padding: '1.5rem',
  },
  title: {
    color: tokens.colorNeutralForeground2,
    marginBottom: '0.5rem',
  },
  value: {
    fontSize: '2rem',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorBrandForeground1,
    marginBottom: '0.5rem',
  },
  trend: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  positive: {
    color: tokens.colorPaletteGreenForeground1,
  },
  negative: {
    color: tokens.colorPaletteRedForeground1,
  },
  icon: {
    marginBottom: '1rem',
    fontSize: '1.5rem',
    color: tokens.colorBrandForeground1,
  },
});

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    label: string;
    isPositive: boolean;
  };
}

const DashboardCard = ({ title, value, icon, trend }: DashboardCardProps) => {
  const styles = useStyles();

  return (
    <Card className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <Title3 className={styles.title}>{title}</Title3>
      <Text className={styles.value}>{value}</Text>
      {trend && (
        <div className={styles.trend}>
          <Text className={trend.isPositive ? styles.positive : styles.negative}>
            {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
          </Text>
          <Text size={200}>{trend.label}</Text>
        </div>
      )}
    </Card>
  );
};

export default DashboardCard;
