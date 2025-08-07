import { useEffect, useState } from 'react';
import {
  makeStyles,
  Card,
  Text,
  Title2,
  tokens,
  Badge,
} from '@fluentui/react-components';
import {
  PeopleRegular,
  CalendarRegular,
  AlertRegular,
} from '@fluentui/react-icons';
import dashboardWS from '../../services/websocket/dashboardWebSocket';
import type { DashboardMessage } from '../../services/websocket/dashboardWebSocket';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '1rem',
  },
  badge: {
    backgroundColor: tokens.colorBrandBackground,
  },
  activityItem: {
    padding: '1rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    transition: 'all 0.3s ease',
    '&.new': {
      backgroundColor: tokens.colorBrandBackgroundInverted,
      transform: 'translateX(-4px)',
    },
  },
  icon: {
    color: tokens.colorBrandForeground1,
    fontSize: '1.2rem',
  },
  content: {
    flex: 1,
  },
  timestamp: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
  empty: {
    textAlign: 'center',
    padding: '2rem',
    color: tokens.colorNeutralForeground2,
  },
});

interface Activity {
  id: string;
  type: 'user' | 'event';
  action: string;
  subject: string;
  timestamp: string;
  isNew?: boolean;
}

interface ActivityFeedProps {
  initialActivities?: Activity[];
  maxItems?: number;
  title?: string;
}

const ActivityFeed = ({
  initialActivities = [],
  maxItems = 10,
  title = 'Recent Activity',
}: ActivityFeedProps) => {
  const styles = useStyles();
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [newActivityCount, setNewActivityCount] = useState(0);

  useEffect(() => {
    // Only connect if not already connected
    if (!dashboardWS.isSocketConnected()) {
      dashboardWS.connect();
    }

    const handleMessage = (message: DashboardMessage) => {
      if (message.type === 'activity') {
        // Type assertion for the activity data
        const activityData = message.data as Omit<Activity, 'isNew'>;
        const newActivity: Activity = {
          ...activityData,
          isNew: true,
        };

        setActivities(prev => {
          const updated = [newActivity, ...prev].slice(0, maxItems);
          // Remove "new" flag after 5 seconds
          setTimeout(() => {
            setActivities(current =>
              current.map(item =>
                item.id === newActivity.id ? { ...item, isNew: false } : item
              )
            );
          }, 5000);
          return updated;
        });

        setNewActivityCount(prev => prev + 1);
      }
    };

    dashboardWS.addMessageHandler(handleMessage);

    return () => {
      dashboardWS.removeMessageHandler(handleMessage);
      // Don't disconnect here as other components might be using the same WebSocket
    };
  }, [maxItems]);

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'user':
        return <PeopleRegular className={styles.icon} />;
      case 'event':
        return <CalendarRegular className={styles.icon} />;
      default:
        return <AlertRegular className={styles.icon} />;
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title2>{title}</Title2>
        {newActivityCount > 0 && (
          <Badge
            appearance="filled"
            className={styles.badge}
          >
            {newActivityCount} new
          </Badge>
        )}
      </div>

      {activities.length > 0 ? (
        activities.map((activity) => (
          <Card
            key={activity.id}
            className={`${styles.activityItem} ${activity.isNew ? 'new' : ''}`}
          >
            {getActivityIcon(activity.type)}
            <div className={styles.content}>
              <Text weight="semibold">{activity.subject}</Text>
              <Text>{activity.action}</Text>
              <Text className={styles.timestamp}>
                {new Date(activity.timestamp).toLocaleString()}
              </Text>
            </div>
          </Card>
        ))
      ) : (
        <Card className={styles.empty}>
          <Text>No recent activity</Text>
        </Card>
      )}
    </div>
  );
};

export default ActivityFeed;
