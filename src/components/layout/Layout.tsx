import * as React from 'react';
import { makeStyles } from '@fluentui/react-components';
import Navbar from './Navbar';
import Footer from './Footer';

const useStyles = makeStyles({
  main: {
    minHeight: 'calc(100vh - 64px)', // Account for navbar height
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    flex: '1 0 auto',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
    width: '100%',
  }
});

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const styles = useStyles();

  return (
    <div className={styles.main}>
      <Navbar />
      <main className={styles.content}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
