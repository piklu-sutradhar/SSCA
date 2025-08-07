import React from 'react';
import { makeStyles, Title1, Title2, Body1, Button, tokens } from '@fluentui/react-components';
import { useNavigate } from 'react-router-dom';
import coverphoto from '../assets/coverphoto.jpg';

const useStyles = makeStyles({
  root: {
    maxWidth: '100%',
    overflow: 'hidden',
  },
  hero: {
    position: 'relative',
    width: '100%',
    height: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    textAlign: 'center',
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 27, 61, 0.95)), url(${coverphoto})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    '@media (max-width: 600px)': {
      height: 'auto',
      minHeight: '320px',
      padding: '1rem 0.5rem',
      flexDirection: 'column',
    },
  },
  heroContent: {
    maxWidth: '800px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    animation: 'fadeIn 1s ease-in',
    '@media (max-width: 600px)': {
      padding: '1rem',
      gap: '1rem',
      maxWidth: '100%',
    },
  },
  title: {
    fontSize: '4rem',
    fontWeight: tokens.fontWeightSemibold,
    lineHeight: '1.2',
    marginBottom: '1rem',
    background: 'linear-gradient(135deg, #fff 0%, #48A1F7 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    '@media (max-width: 600px)': {
      fontSize: '2rem',
      marginBottom: '0.5rem',
    },
  },
  subtitle: {
    fontSize: '1.5rem',
    opacity: 0.9,
    marginBottom: '2rem',
    '@media (max-width: 600px)': {
      fontSize: '1.1rem',
      marginBottom: '1rem',
    },
  },
  section: {
    padding: '5rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    '@media (max-width: 600px)': {
      padding: '2rem 0.5rem',
    },
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
    '@media (max-width: 600px)': {
      gridTemplateColumns: '1fr',
      gap: '1rem',
      marginTop: '1.5rem',
    },
  },
  card: {
    padding: '2rem',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    transition: 'transform 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    '&:hover': {
      transform: 'translateY(-4px)',
    },
    '@media (max-width: 600px)': {
      padding: '1rem',
      gap: '0.5rem',
    },
  },
  buttons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '2rem',
    '@media (max-width: 600px)': {
      flexDirection: 'column',
      gap: '0.5rem',
      marginTop: '1rem',
    },
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    color: '#fff',
    padding: '0.75rem 2rem',
    fontSize: '1.1rem',
    border: 'none',
    '&:hover': {
      background: 'linear-gradient(135deg, #0466C8 0%, #48A1F7 100%)',
    },
    '@media (max-width: 600px)': {
      fontSize: '1rem',
      padding: '0.5rem 1rem',
    },
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#fff',
    padding: '0.75rem 2rem',
    fontSize: '1.1rem',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    '@media (max-width: 600px)': {
      fontSize: '1rem',
      padding: '0.5rem 1rem',
    },
  },
  '@keyframes fadeIn': {
    '&from': {
      opacity: 0,
      transform: 'translateY(20px)',
    },
    '&to': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
});

const Home = () => {
  const styles = useStyles();
  const navigate = useNavigate();

  return (
    <div className={styles.root}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <Title1 className={styles.title}>Welcome to Sylhetoba Sanatan Cultural Association</Title1>
          <Body1 className={styles.subtitle}>
            Join our vibrant cultural community and be part of something special. Together we celebrate our heritage, share our traditions, and grow stronger.
          </Body1>
          <div className={styles.buttons}>
            <Button 
              className={styles.primaryButton}
              onClick={() => navigate('/events')}
            >
              Explore Events
            </Button>
            <Button 
              className={styles.secondaryButton}
              onClick={() => navigate('/about')}
            >
              About Us
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <Title2>What We Offer</Title2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <Title2>Community Events</Title2>
            <Body1>
              Regular events that bring our community together. From cultural celebrations to educational workshops.
            </Body1>
          </div>
          <div className={styles.card}>
            <Title2>Support Network</Title2>
            <Body1>
              A strong network of members who support and help each other grow.
            </Body1>
          </div>
          <div className={styles.card}>
            <Title2>Cultural Exchange</Title2>
            <Body1>
              Opportunities to share and learn about different cultures, traditions, and experiences.
            </Body1>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
