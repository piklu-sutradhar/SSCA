import React from 'react';
import { makeStyles, Title1, Title2, Title3, Body1, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  section: {
    marginBottom: '4rem',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    padding: '3rem',
    borderRadius: tokens.borderRadiusLarge,
    border: '1px solid rgba(4, 102, 200, 0.2)',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  title: {
    marginBottom: '1.5rem',
    color: '#ffffff',
    textAlign: 'center',
    '& h1, & h2': {
      background: 'linear-gradient(135deg, #fff 0%, #48A1F7 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
  },
  sectionContent: {
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
    marginBottom: '2rem',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  committee: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    width: '100%',
    maxWidth: '1100px',
    margin: '2rem auto 0',
    '@media (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '@media (max-width: 680px)': {
      gridTemplateColumns: '1fr',
    },
  },
  committeeTitle: {
    textAlign: 'center',
    marginBottom: '3rem',
    '& h2': {
      background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '1rem',
    },
    '& p': {
      color: 'rgba(255, 255, 255, 0.8)',
      maxWidth: '600px',
      margin: '0 auto',
    },
  },
  memberCard: {
    padding: '2rem 1rem',
    backgroundColor: 'rgba(0, 39, 88, 0.95)',
    minWidth: '280px',
    borderRadius: tokens.borderRadiusLarge,
    border: '1px solid rgba(4, 102, 200, 0.2)',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    '&:hover': {
      transform: 'translateY(-4px)',
      border: '1px solid rgba(72, 161, 247, 0.3)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    },
  },
  position: {
    color: '#fff',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '0.5rem',
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  name: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '1.2rem',
    marginBottom: '0.5rem',
    fontWeight: tokens.fontWeightSemibold,
    background: 'linear-gradient(135deg, #fff 0%, #e0e0e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
});

interface CommitteeMember {
  position: string;
  name: string;
  imageUrl?: string;
}

const committeeMembers: CommitteeMember[] = [
  { position: 'President', name: 'Sanjit Das', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Vice President', name: 'Manna Raj Roy', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'General Secretary', name: 'Goutam Roy', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Joint Secretary', name: 'Sumit Mahanta', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Treasurer', name: 'Iman Dhar', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Cultural Secretary', name: 'Mrinal Roy', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Joint Cultural Secretary', name: 'Anindita Das', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Publication Secretary', name: 'Prashanto Kumar Deb', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Member at Large', name: 'Bipasha Sen', imageUrl: 'https://via.placeholder.com/150' },
];

const About = () => {
  const styles = useStyles();

  return (
    <div className={styles.root}>
      <section className={styles.section}>
        <Title1 className={styles.title}>About SSCA</Title1>
        <div className={styles.sectionContent}>
          <Body1>
            The Sylhetoba Sanatan Cultural Association (SSCA) is dedicated to fostering a strong, 
            inclusive community through cultural exchange, support networks, and engaging events. 
            Our mission is to bring people together, celebrate diversity, and create lasting 
            connections that enrich our community.
          </Body1>
        </div>
      </section>

      <section className={styles.section}>
        <Title2 className={styles.title}>Our Committee</Title2>
        <div className={styles.sectionContent}>
          <Body1>
            Meet our dedicated committee members who work tirelessly to serve our community
            and organize engaging events.
          </Body1>
        </div>
        <div className={styles.committee}>
          {committeeMembers.map((member, index) => (
            <div key={index} className={styles.memberCard}>
              <img
                src={member.imageUrl}
                alt={member.name}
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  marginBottom: '1rem',
                  border: '3px solid rgba(72, 161, 247, 0.3)',
                }}
              />
              <Title3 className={styles.position}>{member.position}</Title3>
              <Body1 className={styles.name}>{member.name}</Body1>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <Title2 className={styles.title}>Our Vision</Title2>
        <div className={styles.sectionContent}>
          <Body1>
            We envision a vibrant, connected community where everyone feels welcome and valued. 
            Through our various initiatives and events, we strive to:
          </Body1>
        </div>
        <div className={styles.sectionContent} style={{ textAlign: 'left', maxWidth: '600px' }}>
          <ul style={{ 
            listStyle: 'none',
            padding: 0,
            color: 'rgba(255, 255, 255, 0.9)',
          }}>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: '#48A1F7',
                marginRight: '1rem',
                fontSize: '1.2rem'
              }}>•</span>
              <Body1>Promote cultural understanding and appreciation</Body1>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: '#48A1F7',
                marginRight: '1rem',
                fontSize: '1.2rem'
              }}>•</span>
              <Body1>Create opportunities for meaningful connections</Body1>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: '#48A1F7',
                marginRight: '1rem',
                fontSize: '1.2rem'
              }}>•</span>
              <Body1>Support community members in their personal and professional growth</Body1>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: '#48A1F7',
                marginRight: '1rem',
                fontSize: '1.2rem'
              }}>•</span>
              <Body1>Preserve and share our rich cultural heritage</Body1>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
