import { useState, useEffect } from 'react';
import {
  makeStyles,
  Title1,
  Text,
  Button,
  Table,
  TableHeader,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  TableCellLayout,
  Dialog,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogActions,
  Input,
  Field,
} from '@fluentui/react-components';
import { EditRegular, DeleteRegular, AddRegular } from '@fluentui/react-icons';
import type { Event, EventFormData } from '../../types';
import { eventService } from '../../services/api/eventService';
import { LoadingState } from '../../components/common/LoadingState';

const useStyles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  table: {
    marginTop: '1rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
});

const EventManagement = () => {
  const styles = useStyles();
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [formData, setFormData] = useState<EventFormData>({
    title: '',
    description: '',
    date: '',
    location: '',
    imageUrl: '',
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      console.log('Fetching events...');
      const response = await eventService.getAllEvents();
      console.log('Events response:', response);
      if (response.success && response.data) {
        console.log('Setting events:', response.data);
        setEvents(response.data);
        setError('');
      } else {
        console.error('Failed response:', response);
        setError('Failed to fetch events');
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      setError('An error occurred while fetching events');
    }
    setIsLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdd = () => {
    setSelectedEvent(null);
    setFormData({
      title: '',
      description: '',
      date: '',
      location: '',
      imageUrl: '',
    });
    setIsFormOpen(true);
  };

  const handleEdit = (event: Event) => {
    setSelectedEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date,
      location: event.location,
      imageUrl: event.imageUrl,
    });
    setIsFormOpen(true);
  };

  const handleDelete = async (eventId: string) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        const response = await eventService.deleteEvent(eventId);
        if (response.success) {
          await fetchEvents();
        } else {
          setError('Failed to delete event');
        }
      } catch {
        setError('An error occurred while deleting the event');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (selectedEvent) {
        const response = await eventService.updateEvent(selectedEvent._id, formData);
        if (response.success) {
          setIsFormOpen(false);
          await fetchEvents();
        } else {
          setError('Failed to update event');
        }
      } else {
        const response = await eventService.createEvent(formData);
        if (response.success) {
          setIsFormOpen(false);
          await fetchEvents();
        } else {
          setError('Failed to create event');
        }
      }
    } catch {
      setError('An error occurred while saving the event');
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <Title1>Event Management</Title1>
          <Text>Create, edit, and manage community events</Text>
        </div>
        <Button appearance="primary" icon={<AddRegular />} onClick={handleAdd}>
          Add Event
        </Button>
      </div>

      <LoadingState isLoading={isLoading} error={error}>
        <Table className={styles.table}>
          <TableHeader>
            <TableRow>
              <TableHeaderCell>Image</TableHeaderCell>
              <TableHeaderCell>Title</TableHeaderCell>
              <TableHeaderCell>Date</TableHeaderCell>
              <TableHeaderCell>Location</TableHeaderCell>
              <TableHeaderCell>Actions</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.map((event) => (
              <TableRow key={event._id}>
                <TableCell>
                  <TableCellLayout>
                    <img 
                      src={event.imageUrl} 
                      alt={event.title}
                      style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                    />
                  </TableCellLayout>
                </TableCell>
                <TableCell>
                  <TableCellLayout>{event.title}</TableCellLayout>
                </TableCell>
                <TableCell>
                  <TableCellLayout>
                    {new Date(event.date).toLocaleDateString()}
                  </TableCellLayout>
                </TableCell>
                <TableCell>
                  <TableCellLayout>{event.location}</TableCellLayout>
                </TableCell>
                <TableCell>
                  <div className={styles.actions}>
                    <Button 
                      icon={<EditRegular />}
                      appearance="subtle"
                      onClick={() => handleEdit(event)}
                    />
                    <Button
                      icon={<DeleteRegular />}
                      appearance="subtle"
                      onClick={() => handleDelete(event._id)}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </LoadingState>

      <Dialog open={isFormOpen} onOpenChange={(_, { open }) => setIsFormOpen(open)}>
        <DialogSurface>
          <form onSubmit={handleSubmit}>
            <DialogTitle>{selectedEvent ? 'Edit Event' : 'Create Event'}</DialogTitle>
            <DialogBody>
              <div className={styles.form}>
                <Field label="Title" required>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </Field>
                <Field label="Description" required>
                  <Input
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </Field>
                <Field label="Date" required>
                  <Input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </Field>
                <Field label="Location" required>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                  />
                </Field>
                <Field label="Image URL" required>
                  <Input
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    required
                    placeholder="https://example.com/image.jpg"
                    type="url"
                  />
                </Field>
              </div>
            </DialogBody>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setIsFormOpen(false)}>
                Cancel
              </Button>
              <Button appearance="primary" type="submit">
                {selectedEvent ? 'Update' : 'Create'}
              </Button>
            </DialogActions>
          </form>
        </DialogSurface>
      </Dialog>
    </div>
  );
};

export default EventManagement;
