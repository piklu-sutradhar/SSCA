import React, { useState, useEffect } from 'react';
import { makeStyles, Title1, Title2, Title3, Body1, tokens, Spinner } from '@fluentui/react-components';
import { committeeService } from '../services/api/committeeService';
import type { CommitteeMember } from '../services/api/committeeService';

const useStyles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    '@media (max-width: 600px)': {
      padding: '1rem 0.5rem',
    },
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
    '@media (max-width: 600px)': {
      padding: '1.2rem 0.5rem',
      marginBottom: '2rem',
    },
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
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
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
    '@media (max-width: 600px)': {
      gridTemplateColumns: '1fr',
      gap: '1rem',
      margin: '1rem 0 0 0',
      maxWidth: '100%',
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
    '@media (max-width: 600px)': {
      minWidth: 0,
      width: '100%',
      padding: '1rem 0.5rem',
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


const About = () => {
  const styles = useStyles();
  const [members, setMembers] = useState<CommitteeMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await committeeService.getCommitteeMembers();
        setMembers(data);
        setError(null);
      } catch (err) {
        setError('Failed to load committee members. Please try again later.');
        console.error('Error fetching committee members:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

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
{loading ? (
  <div style={{ display: 'flex', justifyContent: 'center', width: '100%', padding: '2rem' }}>
    <Spinner size="large" label="Loading committee members..." />
  </div>
) : error ? (
  <div style={{ color: 'red', textAlign: 'center', width: '100%', padding: '2rem' }}>
    {error}
  </div>
) : (
  [...members].sort((a, b) => a.order - b.order).map((member, index) => (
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
)))}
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
