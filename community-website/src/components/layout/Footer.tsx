import * as React from 'react';
import { Link } from 'react-router-dom';
import { makeStyles, Text } from '@fluentui/react-components';

const useStyles = makeStyles({
  footer: {
    background: 'linear-gradient(to right, rgba(0, 8, 20, 0.95), rgba(0, 27, 61, 0.95))',
    backdropFilter: 'blur(10px)',
    padding: '4rem 0 2rem',
    marginTop: '4rem',
    boxShadow: '0 -2px 12px rgba(0, 0, 0, 0.3)',
    borderTop: '1px solid rgba(4, 102, 200, 0.2)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      textAlign: 'center',
    },
  },
  section: {
    '& h3': {
      marginBottom: '1.5rem',
      background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontSize: '1.2rem',
      fontWeight: '600',
    },
    '& div': {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
    },
  },
  footerLink: {
    color: '#ffffff',
    textDecoration: 'none',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      color: '#64B3FF',
      transform: 'translateX(5px)',
    },
  },
  copyright: {
    textAlign: 'center',
    marginTop: '3rem',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(4, 102, 200, 0.2)',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '1rem',
  }
});

const Footer: React.FC = () => {
  const styles = useStyles();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <Text as="h3" size={500}>Contact Us</Text>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}>
            <Text>Email: info@ssca.org</Text>
            <Text>Phone: (123) 456-7890</Text>
            <Text>Winnipeg, Canada</Text>
          </div>
        </div>
        <div className={styles.section}>
          <Text as="h3" size={500}>Quick Links</Text>
          <div>
            <Link to="/events" className={styles.footerLink}>Events Calendar</Link>
            <Link to="/gallery" className={styles.footerLink}>Photo Gallery</Link>
            <Link to="/about" className={styles.footerLink}>About Us</Link>
            <Link to="/contact" className={styles.footerLink}>Contact Us</Link>
          </div>
        </div>
        <div className={styles.section}>
          <Text as="h3" size={500}>Follow Us</Text>
          <div>
            <a href="https://www.facebook.com/profile.php?id=100094580612752" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
              Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
              Instagram
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
              Twitter
            </a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        <Text>© {year} Sylhetoba Sanatan Cultural Association. All rights reserved.</Text>
      </div>
    </footer>
  );
};

export default Footer;
