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
  Select,
  Option,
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
          console.log('Fetched events:', eventsResponse.data);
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
        console.log('Fetched attendees:', response.data);
        setAttendees(response.data);
      } else {
        console.log('No attendees or fetch failed:', response);
        setAttendees([]);
      }
    } catch (error) {
      console.error('Error fetching attendees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventChange = (event: any) => {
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
          <Select
            className={styles.select}
            value={selectedEvent}
            onChange={handleEventChange}
          >
            <Option value="all">All Events</Option>
            {events.map((event) => (
              <Option key={event._id} value={event._id}>
                {event.title}
              </Option>
            ))}
          </Select>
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
          // Group by event if possible, otherwise show all attendees in one table
          attendees.some(a => a.eventId) ? (
            events.map((event) => {
              const eventAttendees = attendees.filter(a => {
                const attendeeEventId = typeof a.eventId === 'object' && a.eventId !== null ? a.eventId._id : a.eventId;
                return String(attendeeEventId) === String(event._id);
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
            })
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
          )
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
