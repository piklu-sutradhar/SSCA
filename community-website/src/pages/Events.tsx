import { useState } from 'react';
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
});

// Mock data - will be replaced with API calls
const mockEvents: Event[] = [
  {
    _id: '1',
    id: '1',
    title: 'Community Cleanup Day',
    date: '2025-07-15',
    description: 'Join us for our monthly community cleanup event. Help keep our neighborhood clean and beautiful!',
    location: 'Central Park',
    organizer: 'Environmental Committee',
    participants: [],
  },
  {
    _id: '2',
    id: '2',
    title: 'Summer Food Festival',
    date: '2025-07-20',
    description: 'Experience diverse cuisines from our local community members. Food, music, and fun!',
    location: 'Community Center',
    organizer: 'Cultural Committee',
    participants: [],
  },
  {
    _id: '3',
    id: '3',
    title: 'Youth Sports Tournament',
    date: '2025-07-25',
    description: 'Annual sports tournament for youth ages 8-14. Multiple sports and activities.',
    location: 'Community Sports Complex',
    organizer: 'Youth Sports Committee',
    participants: [],
  },
  {
    _id: '4',
    id: '4',
    title: 'Senior Technology Workshop',
    date: '2025-08-01',
    description: 'Learn basic computer skills, smartphone usage, and internet safety.',
    location: 'Community Library',
    organizer: 'Education Committee',
    participants: [],
  },
  {
    _id: '5',
    id: '5',
    title: 'Community Garden Workshop',
    date: '2025-08-05',
    description: 'Learn gardening basics and help maintain our community garden.',
    location: 'Community Garden',
    organizer: 'Garden Committee',
    participants: [],
  },
  {
    _id: '6',
    id: '6',
    title: 'Art in the Park',
    date: '2025-08-10',
    description: 'Local artists showcase their work in an outdoor exhibition.',
    location: 'Memorial Park',
    organizer: 'Arts Committee',
    participants: [],
  },
];

const Events = () => {
  const styles = useStyles();
  const [isLoading] = useState(false);
  const [error] = useState('');

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title1>Community Events</Title1>
        <Text>Join us at these upcoming community events</Text>
      </div>

      <LoadingState isLoading={isLoading} error={error}>
        <div className={styles.grid}>
          {mockEvents.map((event) => (
            <Card key={event._id} className={styles.card}>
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
              <Button appearance="primary">Register</Button>
            </Card>
          ))}
        </div>
      </LoadingState>
    </div>
  );
};

export default Events;
