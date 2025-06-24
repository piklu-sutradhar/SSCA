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
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '1rem',
    marginBottom: '3rem',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    borderRadius: tokens.borderRadiusLarge,
    padding: '2rem',
    boxShadow: tokens.shadow4,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    cursor: 'pointer',
    transition: 'all 0.3s ease-in-out',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    '&:hover': {
      transform: 'scale(1.02)',
      backgroundColor: 'rgba(0, 39, 88, 0.95)',
      border: '1px solid rgba(72, 161, 247, 0.3)',
    },
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderTopLeftRadius: tokens.borderRadiusMedium,
    borderTopRightRadius: tokens.borderRadiusMedium,
  },
  cardContent: {
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    height: 'calc(100% - 200px)', // subtract image height
  },
  contentArea: {
    flex: '1 1 auto',
  },
  title: {
    color: '#ffffff',
    fontSize: '1.1rem',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '0.5rem',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '0.9rem',
  },
  description: {
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '1rem',
    fontSize: '0.95rem',
  },
  button: {
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    color: '#ffffff',
    border: 'none',
    width: '100%',
    marginTop: 'auto',
    padding: '0.75rem',
    '&:hover': {
      background: 'linear-gradient(135deg, #0466C8 0%, #48A1F7 100%)',
    },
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
        <Title1 style={{ 
          background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem'
        }}>
          Upcoming Events
        </Title1>
        <Text size={500} style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
          Join us at these upcoming events
        </Text>
      </div>

      <LoadingState isLoading={isLoading} error={error}>
        <div className={styles.grid}>
          {events.map((event) => (
            <Card key={event._id} className={styles.card}>
              <img src={event.imageUrl} alt={event.title} className={styles.image} />
              <div className={styles.cardContent}>
                <div className={styles.contentArea}>
                  <Text className={styles.title}>{event.title}</Text>
                  <div className={styles.detail}>
                    <Text>📅 {new Date(event.date).toLocaleDateString()}</Text>
                  </div>
                  <div className={styles.detail}>
                    <Text>📍 {event.location}</Text>
                  </div>
                  <div className={styles.detail}>
                    <Text>👤 {event.organizer}</Text>
                  </div>
                  <Text className={styles.description}>{event.description}</Text>
                </div>
                <Button
                className={styles.button}
                onClick={() => {
                  setSelectedEvent(event);
                  setIsRegistrationOpen(true);
                }}
              >
                Register
                </Button>
              </div>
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
