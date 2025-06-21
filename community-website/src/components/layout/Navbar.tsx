import React from 'react';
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
  PeopleRegular,
  CalendarRegular,
  HomeRegular,
  InfoRegular,
  ImageRegular,
  MailRegular,
  ChevronDownRegular,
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
    gap: '1rem',
    fontSize: tokens.fontSizeBase600,
    fontWeight: tokens.fontWeightSemibold,
    textDecoration: 'none',
    color: 'inherit',
  },
  logo: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #7000FF 0%, #9E47FF 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    color: '#fff',
    fontWeight: tokens.fontWeightSemibold,
    boxShadow: '0 4px 12px rgba(112, 0, 255, 0.3)',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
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
    '&:hover': {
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

const userNavItems: NavItem[] = [
  { to: '/profile', label: 'Profile', icon: PersonRegular, roles: ['user', 'admin'] },
  { to: '/my-events', label: 'My Events', icon: CalendarRegular, roles: ['user', 'admin'] },
  { to: '/admin', label: 'Dashboard', icon: SettingsRegular, roles: ['admin'] },
  { to: '/admin/events', label: 'Manage Events', icon: CalendarRegular, roles: ['admin'] },
  { to: '/admin/users', label: 'Manage Users', icon: PeopleRegular, roles: ['admin'] },
];

const Navbar = () => {
  const styles = useStyles();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const userRole = user ? user.role : 'guest';

  const filteredUserNavItems = userNavItems.filter(item => 
    item.roles?.includes(userRole as 'user' | 'admin')
  );

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          <div className={styles.logo}>S</div>
          SSCA
        </Link>

        <nav className={styles.nav}>
          {mainNavItems.map((item) => (
            <Link key={item.to} to={item.to} className={styles.link}>
              {React.createElement(item.icon)}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.userSection}>
          {user ? (
            <>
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
                    {filteredUserNavItems.map((item) => (
                      <MenuItem
                        key={item.to}
                        icon={React.createElement(item.icon)}
                        onClick={() => navigate(item.to)}
                      >
                        {item.label}
                      </MenuItem>
                    ))}
                    <MenuItem icon={<SignOutRegular />} onClick={handleLogout}>
                      Sign Out
                    </MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
            </>
          ) : (
            <>
              <Button
                appearance="subtle"
                onClick={() => navigate('/login')}
                className={styles.authButton}
              >
                Sign In
              </Button>
              <Button
                appearance="primary"
                onClick={() => navigate('/register')}
                className={styles.registerButton}
              >
                Register
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
