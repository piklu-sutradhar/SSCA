import * as React from 'react';
import { makeStyles, tokens, Text, Title1, Body1 } from '@fluentui/react-components';

const useStyles = makeStyles({
  hero: {
    background: 'linear-gradient(135deg, #003F88 0%, #0466C8 100%)',
    color: '#ffffff',
    padding: '6rem 1rem',
    textAlign: 'center',
    marginBottom: '3rem',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: '0 4px 20px rgba(4, 102, 200, 0.3)',
    border: '1px solid rgba(72, 161, 247, 0.2)',
  },
    welcomeText: {
      marginBottom: '2rem',
      fontSize: '3rem',
      fontWeight: '600',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
    },
  description: {
    maxWidth: '800px',
    margin: '0 auto',
    fontSize: '1.2rem',
    lineHeight: '1.8',
  },
  section: {
    marginBottom: '4rem',
    padding: '2rem',
    backgroundColor: 'rgba(0, 8, 20, 0.95)',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    backdropFilter: 'blur(10px)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  featureCard: {
    padding: '2rem',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    borderRadius: tokens.borderRadiusMedium,
    transition: 'all 0.3s ease-in-out',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    '&:hover': {
      transform: 'translateY(-5px)',
      backgroundColor: 'rgba(0, 39, 88, 0.95)',
      border: '1px solid rgba(72, 161, 247, 0.3)',
    },
  },
  featureTitle: {
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '1rem',
  }
});

const HomePage: React.FC = () => {
  const styles = useStyles();

  return (
    <>
      <section className={styles.hero}>
        <Title1 className={styles.welcomeText}>
          Welcome to Sylhetoba Sanatan Cultural Association
        </Title1>
        <br />
        <Body1 className={styles.description}>
          Uniting the Sylheti community in Winnipeg through cultural and religious activities, 
          fostering connection, tradition, and shared values.
        </Body1>
      </section>

      <section className={styles.section}>
        <Title1>Our Mission</Title1>
        <br />
        <Body1>
          The Sylhetoba Sanatan Cultural Association (SSCA) is dedicated to preserving and 
          promoting the rich cultural heritage of the Sylheti community in Winnipeg. Through 
          various cultural and religious activities, we aim to create a strong sense of 
          community and pass our traditions to future generations.
        </Body1>
      </section>

      <section className={styles.section}>
        <Title1>Featured Programs</Title1>
        <br />
        <div className={styles.grid}>
          <div className={styles.featureCard}>
            <Text as="h3" size={500} className={styles.featureTitle}>Cultural Events</Text>
            <br />
            <Body1>
              Regular celebrations of festivals and cultural programs that bring our community together.
            </Body1>
          </div>
          <div className={styles.featureCard}>
            <Text as="h3" size={500} className={styles.featureTitle}>Religious Activities</Text>
            <br />
            <Body1>
              Organization of pujas and religious ceremonies following Sanatan traditions.
            </Body1>
          </div>
          <div className={styles.featureCard}>
            <Text as="h3" size={500} className={styles.featureTitle}>Community Support</Text>
            <br />
            <Body1>
              Support services and resources for Sylheti families in Winnipeg.
            </Body1>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
