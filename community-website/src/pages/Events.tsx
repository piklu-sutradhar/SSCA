import { useState, useEffect } from 'react';
import {
  makeStyles,
  Title1,
  Card,
  Text,
  Button,
  tokens,
} from '@fluentui/react-components';
import type { Event } from '../types';
import { LoadingState } from '../components/common/LoadingState';
import { eventService } from '../services/api/eventService';
import { useAuth } from '../contexts/AuthContext';
import { EventRegistrationDialog } from '../components/events/EventRegistrationDialog';

const useStyles = makeStyles({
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
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginTop: '2rem',
  },
  card: {
    padding: '1.5rem',
  },
  title: {
    fontSize: tokens.fontSizeBase600,
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '0.5rem',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
    color: tokens.colorNeutralForeground2,
  },
  description: {
    marginBottom: '1rem',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: tokens.borderRadiusMedium,
    marginBottom: '1rem',
  },
});


const Events = () => {
  const styles = useStyles();
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventService.getAllEvents();
        if (response.success && response.data) {
          setEvents(response.data);
          setError('');
        } else {
          setError('Failed to fetch events');
        }
      } catch (error) {
        setError('An error occurred while fetching events');
      }
      setIsLoading(false);
    };

    fetchEvents();
  }, []);

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title1>Community Events</Title1>
        <Text>Join us at these upcoming community events</Text>
      </div>

      <LoadingState isLoading={isLoading} error={error}>
        <div className={styles.grid}>
          {events.map((event) => (
            <Card key={event._id} className={styles.card}>
              <img src={event.imageUrl} alt={event.title} className={styles.image} />
              <Text className={styles.title}>{event.title}</Text>
              <div className={styles.detail}>
                <Text>Date: {new Date(event.date).toLocaleDateString()}</Text>
              </div>
              <div className={styles.detail}>
                <Text>Location: {event.location}</Text>
              </div>
              <div className={styles.detail}>
                <Text>Organizer: {event.organizer}</Text>
              </div>
              <Text className={styles.description}>{event.description}</Text>
              <Button 
                appearance="primary"
                onClick={() => {
                  setSelectedEvent(event);
                  setIsRegistrationOpen(true);
                }}
              >
                Register
              </Button>
            </Card>
          ))}
        </div>
      </LoadingState>

      {selectedEvent && (
        <EventRegistrationDialog
          eventId={selectedEvent._id}
          eventTitle={selectedEvent.title}
          isOpen={isRegistrationOpen}
          onOpenChange={setIsRegistrationOpen}
          onSuccess={() => {
            setIsRegistrationOpen(false);
            setSelectedEvent(null);
          }}
        />
      )}
    </div>
  );
};

export default Events;
