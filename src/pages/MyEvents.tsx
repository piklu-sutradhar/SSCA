import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  makeStyles,
  Title1,
  Card,
  Text,
  Button,
  tokens,
  TabList,
  Tab,
  Spinner,
} from '@fluentui/react-components';
import type { SelectTabEvent, SelectTabData } from '@fluentui/react-components';
import { CalendarMonthRegular, MapRegular } from '@fluentui/react-icons';
import type { Event } from '../types';
import { eventService } from '../services/api/eventService';

const useStyles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
  },
  tabs: {
    marginBottom: '1.5rem',
  },
  eventsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  eventCard: {
    padding: '1.5rem',
  },
  eventHeader: {
    marginBottom: '1rem',
  },
  eventTitle: {
    fontSize: tokens.fontSizeBase600,
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '0.5rem',
  },
  eventDetail: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
    color: tokens.colorNeutralForeground2,
  },
  noEvents: {
    textAlign: 'center',
    padding: '2rem',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    padding: '2rem',
  },
  error: {
    color: tokens.colorPaletteRedForeground1,
    padding: '1rem',
  },
});

const MyEvents = () => {
  const styles = useStyles();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('upcoming');
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, [selectedTab]);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      const response = await eventService.getAllEvents();
      if (response.success && response.data) {
        // Filter events based on the selected tab
        // This is mock filtering - in a real app, you'd have proper API endpoints
        const filteredEvents = response.data.filter(event => {
          const eventDate = new Date(event.date);
          const now = new Date();
          return selectedTab === 'upcoming' 
            ? eventDate >= now 
            : eventDate < now;
        });
        setEvents(filteredEvents);
        setError('');
      } else {
        setError('Failed to fetch events');
      }
    } catch {
      setError('An error occurred while fetching events');
    }
    setIsLoading(false);
  };

  const handleTabSelect = (_event: SelectTabEvent, data: SelectTabData) => {
    setSelectedTab(data.value as string);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Spinner />
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title1>My Events</Title1>
        <Text>Track your event participation and registrations</Text>
      </div>

      <TabList selectedValue={selectedTab} onTabSelect={handleTabSelect} className={styles.tabs}>
        <Tab value="upcoming">Upcoming Events</Tab>
        <Tab value="past">Past Events</Tab>
      </TabList>

      {error && (
        <Card>
          <Text className={styles.error}>{error}</Text>
        </Card>
      )}

      {!error && events.length === 0 ? (
        <Card className={styles.noEvents}>
          <Text>No {selectedTab} events found</Text>
          <Button 
            appearance="primary" 
            onClick={() => navigate('/events')}
            style={{ marginTop: '1rem' }}
          >
            Browse Events
          </Button>
        </Card>
      ) : (
        <div className={styles.eventsGrid}>
          {events.map((event) => (
            <Card key={event._id} className={styles.eventCard}>
              <div className={styles.eventHeader}>
                <Text className={styles.eventTitle}>{event.title}</Text>
                <div className={styles.eventDetail}>
                  <CalendarMonthRegular />
                  <Text>{formatDate(event.date)}</Text>
                </div>
                <div className={styles.eventDetail}>
                  <MapRegular />
                  <Text>{event.location}</Text>
                </div>
              </div>
              <Button 
                appearance="primary"
                onClick={() => navigate(`/events/${event._id}`)}
              >
                View Details
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEvents;
