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
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    padding: '1rem 2rem',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  brand: {
    fontSize: tokens.fontSizeBase600,
    fontWeight: tokens.fontWeightSemibold,
    textDecoration: 'none',
    color: 'inherit',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  link: {
    textDecoration: 'none',
    color: 'inherit',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem',
    borderRadius: tokens.borderRadiusMedium,
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: tokens.colorBrandBackgroundHover,
    },
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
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
          Community Hub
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
              >
                Sign In
              </Button>
              <Button
                appearance="primary"
                onClick={() => navigate('/register')}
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
