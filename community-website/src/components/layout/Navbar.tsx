import React, { useState } from 'react';
import logo from '../../assets/logo.jpg';
import { Link, useNavigate } from 'react-router-dom';
import {
  makeStyles,
  Menu,
  MenuTrigger,
  MenuList,
  MenuItem,
  MenuPopover,
  Button,
  tokens,
} from '@fluentui/react-components';
import {
  PersonRegular,
  SignOutRegular,
  SettingsRegular,
  CalendarRegular,
  HomeRegular,
  InfoRegular,
  ImageRegular,
  MailRegular,
  ChevronDownRegular,
  MoreHorizontalRegular,
  DismissRegular,
} from '@fluentui/react-icons';
import { useAuth } from '../../contexts/AuthContext';

const useStyles = makeStyles({
  navbar: {
    backgroundColor: 'rgba(10, 10, 10, 0.8)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    color: tokens.colorNeutralForegroundOnBrand,
    padding: '1rem 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    fontSize: tokens.fontSizeBase600,
    fontWeight: tokens.fontWeightSemibold,
    textDecoration: 'none',
    color: 'inherit',
    ':hover': {
      opacity: 0.9,
    },
  },
  logo: {
    width: '60px',
    height: '60px',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    transition: 'transform 0.2s ease',
    '> img': {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    ':hover': {
      transform: 'scale(1.05)',
    },
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    '@media (max-width: 600px)': {
      display: 'none',
      position: 'absolute',
      top: '70px',
      left: 0,
      width: '100%',
      flexDirection: 'column',
      background: 'rgba(10,10,10,0.98)',
      zIndex: 999,
      padding: '1rem 0',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    },
  },
  navOpen: {
    '@media (max-width: 600px)': {
      display: 'flex',
    },
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '2rem',
    cursor: 'pointer',
    '@media (max-width: 600px)': {
      display: 'block',
    },
  },
  closeBtn: {
    display: 'none',
    position: 'absolute',
    top: '10px',
    right: '20px',
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '2rem',
    cursor: 'pointer',
    zIndex: 1001,
    '@media (max-width: 600px)': {
      display: 'block',
    },
  },
  link: {
    textDecoration: 'none',
    color: 'rgba(255, 255, 255, 0.8)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 0.8rem',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    position: 'relative',
    ':hover': {
      color: '#fff',
      backgroundColor: 'rgba(112, 0, 255, 0.15)',
    },
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  authButton: {
    color: 'rgba(255, 255, 255, 0.8)',
    '&:hover': {
      color: '#fff'
    }
  },
  registerButton: {
    background: 'linear-gradient(135deg, #7000FF 0%, #9E47FF 100%)',
    boxShadow: '0 4px 12px rgba(112, 0, 255, 0.3)',
  },
  userButton: {
    color: 'rgba(255, 255, 255, 0.8)',
    backgroundColor: 'rgba(112, 0, 255, 0.1)',
    transition: 'all 0.2s ease',
    '&:hover': {
      color: '#fff',
      backgroundColor: 'rgba(112, 0, 255, 0.2)',
    }
  },
});

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  roles?: Array<'user' | 'admin'>;
}

  const mainNavItems: NavItem[] = [
    { to: '/', label: 'Home', icon: HomeRegular },
    { to: '/about', label: 'About', icon: InfoRegular },
    { to: '/events', label: 'Events', icon: CalendarRegular },
    { to: '/gallery', label: 'Gallery', icon: ImageRegular },
    { to: '/contact', label: 'Contact', icon: MailRegular },
  ];

  const adminNavItem: NavItem = { 
    to: '/admin/login', 
    label: 'Admin Portal', 
    icon: SettingsRegular 
  };

const Navbar = () => {
  const styles = useStyles();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Close menu on navigation (mobile)
  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand} onClick={handleNavClick}>
          <div className={styles.logo}>
            <img src={logo} alt="SSCA Logo" />
          </div>
          <span title="Sylhetoba Sanatan Cultural Association">SSCA</span>
        </Link>

        {/* Hamburger button for mobile */}
        <button
          className={styles.hamburger}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <DismissRegular /> : <MoreHorizontalRegular />}
        </button>

        {/* Nav links */}
        <nav
          className={
            menuOpen
              ? `${styles.nav} ${styles.navOpen}`
              : styles.nav
          }
        >
          {/* Close button inside menu for mobile */}
          <button
            className={styles.closeBtn}
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            style={{ display: menuOpen ? 'block' : 'none' }}
          >
            <DismissRegular />
          </button>
          {mainNavItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={styles.link}
              onClick={handleNavClick}
            >
              {React.createElement(item.icon)}
              {item.label}
            </Link>
          ))}
          {!user && (
            <Link
              to={adminNavItem.to}
              className={styles.link}
              onClick={handleNavClick}
            >
              {React.createElement(adminNavItem.icon)}
              {adminNavItem.label}
            </Link>
          )}
        </nav>

        <div className={styles.userSection}>
          {user && (
            <Menu>
              <MenuTrigger>
                <Button
                  appearance="subtle"
                  icon={React.createElement(PersonRegular)}
                  iconPosition="before"
                  className={styles.userButton}
                >
                  {user.name}
                  {React.createElement(ChevronDownRegular)}
                </Button>
              </MenuTrigger>
              <MenuPopover>
                <MenuList>
                  <MenuItem
                    icon={<HomeRegular />}
                    onClick={() => {
                      navigate('/admin');
                      handleNavClick();
                    }}
                  >
                    Dashboard
                  </MenuItem>
                  <MenuItem
                    icon={<CalendarRegular />}
                    onClick={() => {
                      navigate('/admin/events');
                      handleNavClick();
                    }}
                  >
                    Manage Events
                  </MenuItem>
                  <MenuItem
                    icon={<SignOutRegular />}
                    onClick={() => {
                      handleLogout();
                      handleNavClick();
                    }}
                  >
                    Sign Out
                  </MenuItem>
                </MenuList>
              </MenuPopover>
            </Menu>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
