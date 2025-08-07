import React, { useState, useEffect } from 'react';
import {
  makeStyles,
  Table,
  TableHeader,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  Card,
  Button,
  Title3,
} from '@fluentui/react-components';
import { 
  PersonRegular, 
  ArrowDownloadRegular 
} from '@fluentui/react-icons';
import { eventService } from '../../services/api/eventService';
import LoadingState from '../common/LoadingState';

import type { EventAttendee } from '../../types';

interface Event {
  _id: string;
  title: string;
  date: string;
}

const useStyles = makeStyles({
  container: {
    padding: '1.5rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
  },
  select: {
    minWidth: '200px',
  },
  tableContainer: {
    overflowX: 'auto',
  },
});

const EventAttendeeList: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<string>('all');
  const [events, setEvents] = useState<Event[]>([]);
  const [attendees, setAttendees] = useState<EventAttendee[]>([]);
  const [loading, setLoading] = useState(true);
  const styles = useStyles();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventsResponse = await eventService.getAllEvents();
        if (eventsResponse.success && eventsResponse.data) {
          setEvents(eventsResponse.data);
        } else {
          console.error('Failed to fetch events:', eventsResponse);
        }
        await fetchAttendees('all');
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchAttendees = async (eventId: string) => {
    setLoading(true);
    try {
      const response = eventId === 'all' 
        ? await eventService.getAllEventAttendees()
        : await eventService.getEventAttendees(eventId);
      if (response.success && response.data) {
        setAttendees(response.data);
      } else {
        console.error('No attendees or fetch failed:', response);
        setAttendees([]);
      }
    } catch (error) {
      console.error('Error fetching attendees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const eventId = event.target.value;
    setSelectedEvent(eventId);
    fetchAttendees(eventId);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Number of Attendees', 'Attendee Names', 'Registration Date'];
    const csvData = [
      headers.join(','),
      ...attendees.map(attendee => [
        attendee.name,
        attendee.email,
        attendee.phone,
        attendee.numberOfAttendees,
        `"${attendee.attendeeNames.join(', ')}"`,
        attendee.registeredAt ? new Date(attendee.registeredAt).toLocaleDateString() : 'N/A'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `event-attendees-${selectedEvent}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  if (loading) {
    return <LoadingState />;
  }

  return (
    <Card className={styles.container}>
      <div className={styles.header}>
        <Title3>Event Attendees</Title3>
        <div className={styles.actions}>
          <select
            className={styles.select}
            value={selectedEvent}
            onChange={handleEventChange}
            style={{
              padding: '8px 12px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              minWidth: '200px',
              fontSize: '14px',
            }}
          >
            <option value="all">All Events</option>
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.title}
              </option>
            ))}
          </select>
          <Button
            icon={<ArrowDownloadRegular />}
            onClick={exportToCSV}
          >
            Export to CSV
          </Button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        {selectedEvent === 'all' ? (
          // Show all events with their attendees grouped by event
          <>
            {events.map((event) => {
              const eventAttendees = attendees.filter(a => {
                // Handle populated eventId from backend
                let attendeeEventId;
                if (typeof a.eventId === 'object' && a.eventId !== null && a.eventId._id) {
                  // If eventId is populated object with event details
                  attendeeEventId = a.eventId._id;
                } else {
                  // If eventId is just the ObjectId string
                  attendeeEventId = a.eventId;
                }
                
                const eventIdStr = String(event._id);
                const attendeeIdStr = String(attendeeEventId);
                
                return eventIdStr === attendeeIdStr;
              });
              const total = eventAttendees.reduce((sum, a) => sum + (a.numberOfAttendees || 1), 0);
              if (eventAttendees.length === 0) return null;
              return (
                <Card key={event._id} style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <b>{event.title}</b>
                    <span>Total Attendees: <b>{total}</b></span>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHeaderCell>Name</TableHeaderCell>
                        <TableHeaderCell>Email</TableHeaderCell>
                        <TableHeaderCell>Phone</TableHeaderCell>
                        <TableHeaderCell>Number of Attendees</TableHeaderCell>
                        <TableHeaderCell>Attendee Names</TableHeaderCell>
                        <TableHeaderCell>Registration Date</TableHeaderCell>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {eventAttendees.map((attendee) => (
                        <TableRow key={attendee._id}>
                          <TableCell>{attendee.name}</TableCell>
                          <TableCell>{attendee.email}</TableCell>
                          <TableCell>{attendee.phone}</TableCell>
                          <TableCell>{attendee.numberOfAttendees}</TableCell>
                          <TableCell>{attendee.attendeeNames.join(', ')}</TableCell>
                          <TableCell>
                            {attendee.registeredAt ? new Date(attendee.registeredAt).toLocaleDateString() : 'N/A'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Card>
              );
            })}
          </>
        ) : (
          <>
            <div style={{ marginBottom: 8 }}>
              <span>
                Total Attendees:{' '}
                <b>
                  {attendees.reduce((sum, a) => sum + (a.numberOfAttendees || 1), 0)}
                </b>
              </span>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Name</TableHeaderCell>
                  <TableHeaderCell>Email</TableHeaderCell>
                  <TableHeaderCell>Phone</TableHeaderCell>
                  <TableHeaderCell>Number of Attendees</TableHeaderCell>
                  <TableHeaderCell>Attendee Names</TableHeaderCell>
                  <TableHeaderCell>Registration Date</TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendees.map((attendee) => (
                  <TableRow key={attendee._id}>
                    <TableCell>{attendee.name}</TableCell>
                    <TableCell>{attendee.email}</TableCell>
                    <TableCell>{attendee.phone}</TableCell>
                    <TableCell>{attendee.numberOfAttendees}</TableCell>
                    <TableCell>{attendee.attendeeNames.join(', ')}</TableCell>
                    <TableCell>
                      {attendee.registeredAt ? new Date(attendee.registeredAt).toLocaleDateString() : 'N/A'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </div>
    </Card>
  );
};

export default EventAttendeeList;
