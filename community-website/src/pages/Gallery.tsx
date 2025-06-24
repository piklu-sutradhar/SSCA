import * as React from 'react';
import {
  makeStyles,
  tokens,
  Title1,
  Body1,
  Card,
  Text,
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogBody,
  DialogTitle,
  Image,
  Spinner
} from '@fluentui/react-components';
import { eventService } from '../services/api/eventService';
import type { Event } from '../types';

const useStyles = makeStyles({
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  galleryGrid: {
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
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderTopLeftRadius: tokens.borderRadiusMedium,
    borderTopRightRadius: tokens.borderRadiusMedium,
  },
  cardContent: {
    padding: '1rem',
  },
  modalImage: {
    width: '100%',
    maxHeight: '70vh',
    objectFit: 'contain',
  },
  description: {
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: '0.5rem',
  },
  modalContent: {
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    color: '#ffffff',
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: '1.1rem',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  }
});

const GalleryPage: React.FC = () => {
  const styles = useStyles();
  const [events, setEvents] = React.useState<Event[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventService.getAllEvents();
        if (response.success && response.data) {
          setEvents(response.data);
        } else {
          setError(response.error?.message || 'Failed to fetch events');
        }
      } catch (err) {
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', color: 'red', marginTop: '2rem' }}>
        <Text>{error}</Text>
      </div>
    );
  }

  return (
    <>
      <div className={styles.header}>
        <Title1>Gallery</Title1>
        <br />
        <Body1>
          Explore moments from our community events and celebrations.
        </Body1>
      </div>

      <div className={styles.galleryGrid}>
        {events.map((item) => (
          <Dialog key={item.id}>
            <DialogTrigger disableButtonEnhancement>
              <Card className={styles.card}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className={styles.cardImage}
                />
                <div className={styles.cardContent}>
                  <Text className={styles.cardTitle}>{item.title}</Text>
                  <Text className={styles.description}>{item.description}</Text>
                </div>
              </Card>
            </DialogTrigger>
            <DialogSurface className={styles.modalContent}>
              <DialogBody>
              <DialogTitle>{item.title}</DialogTitle>
              <br />
              <Image
                  src={item.imageUrl}
                  alt={item.title}
                  className={styles.modalImage}
                />
                <Body1>{item.description}</Body1>
              </DialogBody>
            </DialogSurface>
          </Dialog>
        ))}
      </div>
    </>
  );
};

export default GalleryPage;
