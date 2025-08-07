import { useState } from 'react';
import {
  makeStyles,
  Title1,
  Card,
  Input,
  Button,
  Label,
  Text,
  tokens,
  TabList,
  Tab,
} from '@fluentui/react-components';
import type { SelectTabEvent, SelectTabData } from '@fluentui/react-components';
import { useAuth } from '../contexts/AuthContext';

const useStyles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
  },
  card: {
    padding: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  tabs: {
    marginBottom: '1.5rem',
  },
  error: {
    color: tokens.colorPaletteRedForeground1,
    marginTop: '0.5rem',
  },
  success: {
    color: tokens.colorPaletteGreenForeground1,
    marginTop: '0.5rem',
  },
});

const Profile = () => {
  const styles = useStyles();
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState('profile');
  const [message, setMessage] = useState({ type: '', text: '' });

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleTabSelect = (_event: SelectTabEvent, data: SelectTabData) => {
    setSelectedTab(data.value as string);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement profile update
    setMessage({ type: 'success', text: 'Profile updated successfully!' });
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (profileData.newPassword !== profileData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }
    // TODO: Implement password update
    setMessage({ type: 'success', text: 'Password updated successfully!' });
  };

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title1>Profile Settings</Title1>
        <Text>Manage your account settings and preferences</Text>
      </div>

      <Card className={styles.card}>
        <TabList selectedValue={selectedTab} onTabSelect={handleTabSelect} className={styles.tabs}>
          <Tab value="profile">Profile Information</Tab>
          <Tab value="password">Change Password</Tab>
        </TabList>

        {selectedTab === 'profile' && (
          <form onSubmit={handleUpdateProfile} className={styles.form}>
            <div className={styles.field}>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={profileData.name}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={profileData.email}
                onChange={handleChange}
              />
            </div>

            <Button type="submit" appearance="primary">
              Update Profile
            </Button>
          </form>
        )}

        {selectedTab === 'password' && (
          <form onSubmit={handleUpdatePassword} className={styles.form}>
            <div className={styles.field}>
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                name="currentPassword"
                type="password"
                value={profileData.currentPassword}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                value={profileData.newPassword}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={profileData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <Button type="submit" appearance="primary">
              Update Password
            </Button>
          </form>
        )}

        {message.text && (
          <Text className={message.type === 'error' ? styles.error : styles.success}>
            {message.text}
          </Text>
        )}
      </Card>
    </div>
  );
};

export default Profile;
