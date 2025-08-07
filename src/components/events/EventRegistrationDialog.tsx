import { useState } from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogContent,
  DialogActions,
  Button,
  Input,
  Label,
  makeStyles,
  Text,
  tokens,
} from '@fluentui/react-components';
import { eventService } from '../../services/api/eventService';

const useStyles = makeStyles({
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  error: {
    color: tokens.colorPaletteRedForeground1,
    marginTop: '0.5rem',
  }
});

interface EventRegistrationDialogProps {
  eventId: string;
  eventTitle: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export const EventRegistrationDialog: React.FC<EventRegistrationDialogProps> = ({
  eventId,
  eventTitle,
  isOpen,
  onOpenChange,
  onSuccess,
}) => {
  const styles = useStyles();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [numberOfAttendees, setNumberOfAttendees] = useState(1);
  const [attendeeNames, setAttendeeNames] = useState<string[]>(['']);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAttendeesChange = (value: number) => {
    const newNumber = Math.max(1, Math.min(10, value));
    setNumberOfAttendees(newNumber);
    
    // Adjust attendee names array
    if (newNumber > attendeeNames.length) {
      setAttendeeNames([...attendeeNames, ...Array(newNumber - attendeeNames.length).fill('')]);
    } else {
      setAttendeeNames(attendeeNames.slice(0, newNumber));
    }
  };

  const handleAttendeeNameChange = (index: number, value: string) => {
    const newNames = [...attendeeNames];
    newNames[index] = value;
    setAttendeeNames(newNames);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    if (attendeeNames.some(name => !name.trim())) {
      setError('Please provide names for all attendees');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await eventService.registerForEvent(eventId, { 
        name, 
        email, 
        phone,
        numberOfAttendees,
        attendeeNames: attendeeNames.map(n => n.trim())
      });
      if (response.success) {
        onSuccess();
        setName('');
        setEmail('');
        setPhone('');
      } else {
        setError(response.error?.message || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred during registration');
    }

    setIsSubmitting(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(_, { open }) => onOpenChange(open)}>
      <DialogSurface>
        <form onSubmit={handleSubmit}>
          <DialogBody>
            <DialogTitle>Register for {eventTitle}</DialogTitle>
            <DialogContent>
              <div className={styles.form}>
                <div className={styles.field}>
                  <Label htmlFor="name" required>Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(_, { value }) => setName(value)}
                    required
                    placeholder="Enter your name"
                  />
                </div>
                <div className={styles.field}>
                  <Label htmlFor="email" required>Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(_, { value }) => setEmail(value)}
                    required
                    placeholder="Enter your email"
                  />
                </div>
                <div className={styles.field}>
                  <Label htmlFor="phone" required>Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(_, { value }) => setPhone(value)}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className={styles.field}>
                  <Label htmlFor="attendees" required>Number of Attendees</Label>
                  <Input
                    id="attendees"
                    type="number"
                    value={numberOfAttendees.toString()}
                    onChange={(_, { value }) => handleAttendeesChange(Number(value))}
                    min={1}
                    max={10}
                    required
                  />
                </div>
                <Text>Attendee Names:</Text>
                {attendeeNames.map((attendeeName, index) => (
                  <div key={index} className={styles.field}>
                    <Label required>Attendee {index + 1}</Label>
                    <Input
                      value={attendeeName}
                      onChange={(_, { value }) => handleAttendeeNameChange(index, value)}
                      required
                      placeholder={`Enter attendee ${index + 1} name`}
                    />
                  </div>
                ))}
                {error && (
                  <Text className={styles.error}>{error}</Text>
                )}
              </div>
            </DialogContent>
            <DialogActions>
              <Button
                appearance="secondary"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                appearance="primary"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Registering...' : 'Register'}
              </Button>
            </DialogActions>
          </DialogBody>
        </form>
      </DialogSurface>
    </Dialog>
  );
};
