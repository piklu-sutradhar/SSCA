import * as React from 'react';
import {
  makeStyles,
  tokens,
  Title1,
  Body1,
  Input,
  Textarea,
  Button,
  Card,
  Text
} from '@fluentui/react-components';
import type { ContactFormData } from '../types';

const useStyles = makeStyles({
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem',
    background: 'rgba(0, 8, 20, 0.95)',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    '& h1': {
      background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '1rem',
    },
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    padding: '2rem',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    borderRadius: tokens.borderRadiusLarge,
    marginBottom: '2rem',
    border: '1px solid rgba(4, 102, 200, 0.2)',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  infoCard: {
    marginTop: '3rem',
    padding: '2rem',
    background: 'linear-gradient(135deg, rgba(0, 27, 61, 0.95), rgba(0, 39, 88, 0.95))',
    border: '1px solid rgba(4, 102, 200, 0.2)',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
    marginTop: '1rem',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  }
});

const ContactPage: React.FC = () => {
  const styles = useStyles();
  const [formData, setFormData] = React.useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title1>Contact Us</Title1>
        <br />
        <Body1>
          Get in touch with us for any inquiries about our community or events.
        </Body1>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <Text weight="semibold">Name</Text>
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            appearance="filled-lighter"
            size="large"
          />
        </div>

        <div className={styles.formGroup}>
          <Text weight="semibold">Email</Text>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            appearance="filled-lighter"
            size="large"
          />
        </div>

        <div className={styles.formGroup}>
          <Text weight="semibold">Subject</Text>
          <Input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            appearance="filled-lighter"
            size="large"
          />
        </div>

        <div className={styles.formGroup}>
          <Text weight="semibold">Message</Text>
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            resize="vertical"
            style={{ minHeight: '150px' }}
          />
        </div>

        <Button 
          type="submit" 
          appearance="primary"
          size="large"
          style={{
            backgroundColor: '#0466C8',
            fontSize: '1.1rem',
            padding: '1.5rem',
          }}
        >
          Send Message
        </Button>
      </form>

      <Card className={styles.infoCard}>
        <Title1>Additional Contact Information</Title1>
        <br />
        <div className={styles.infoGrid}>
          <div>
            <Text weight="semibold">Email</Text>
            <Body1>info@ssca.org</Body1>
          </div>
          <div>
            <Text weight="semibold">Phone</Text>
            <Body1>(123) 456-7890</Body1>
          </div>
          <div>
            <Text weight="semibold">Address</Text>
            <Body1>
              123 Community Street
              <br />
              Winnipeg, MB
              <br />
              Canada
            </Body1>
          </div>
          <div>
            <Text weight="semibold">Office Hours</Text>
            <Body1>
              Monday - Friday
              <br />
              9:00 AM - 5:00 PM
            </Body1>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ContactPage;
