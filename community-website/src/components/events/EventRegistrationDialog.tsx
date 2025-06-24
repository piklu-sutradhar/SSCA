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
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export const EventRegistrationDialog: React.FC<EventRegistrationDialogProps> = ({
  eventId,
  isOpen,
  onOpenChange,
  onSuccess,
}) => {
  const styles = useStyles();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await eventService.registerForEvent(eventId, { name, email });
      if (response.success) {
        onSuccess();
        setName('');
        setEmail('');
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
            <DialogTitle>Register for Event</DialogTitle>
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
