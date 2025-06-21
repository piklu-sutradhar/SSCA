import * as React from 'react';
import { makeStyles, tokens, Text, Title1, Title2, Body1, Card, CardHeader } from '@fluentui/react-components';

const useStyles = makeStyles({
  header: {
    background: 'linear-gradient(135deg, #003F88 0%, #0466C8 100%)',
    padding: '3rem 2rem',
    borderRadius: tokens.borderRadiusLarge,
    marginBottom: '3rem',
    boxShadow: '0 4px 20px rgba(4, 102, 200, 0.3)',
    border: '1px solid rgba(72, 161, 247, 0.2)',
    color: '#ffffff',
  },
  section: {
    marginBottom: '3rem',
    padding: '2rem',
    backgroundColor: 'rgba(0, 8, 20, 0.95)',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    backdropFilter: 'blur(10px)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '2rem',
    marginTop: '2rem',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  valueCard: {
    height: '100%',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
      transform: 'translateY(-5px)',
      backgroundColor: 'rgba(0, 39, 88, 0.95)',
      border: '1px solid rgba(72, 161, 247, 0.3)',
    },
  },
  valueTitle: {
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  list: {
    color: 'rgba(255, 255, 255, 0.9)',
    '& li': {
      marginBottom: '1rem',
      paddingLeft: '1rem',
    }
  }
});

const AboutPage: React.FC = () => {
  const styles = useStyles();

  const values = [
    {
      title: 'Cultural Preservation',
      description: 'Maintaining and celebrating the rich cultural heritage of Sylhet through various programs and events.'
    },
    {
      title: 'Religious Observance',
      description: 'Organizing and facilitating religious ceremonies and festivals following Sanatan traditions.'
    },
    {
      title: 'Community Building',
      description: 'Creating a strong, supportive network for Sylheti families in Winnipeg.'
    },
    {
      title: 'Education',
      description: 'Promoting awareness and understanding of Sylheti culture and traditions among younger generations.'
    }
  ];

  return (
    <>
      <div className={styles.header}>
        <Title1>About SSCA</Title1>
        <br />
        <Body1>
          The Sylhetoba Sanatan Cultural Association (SSCA) was established to serve as a 
          cultural and religious hub for the Sylheti community in Winnipeg, Canada.
        </Body1>
      </div>

      <section className={styles.section}>
        <Title2>Our History</Title2>
        <br />
        <Body1>
          Founded by a group of dedicated community members, SSCA has grown from a small 
          cultural group into a vibrant organization that serves the Sylheti community in 
          Winnipeg. Our journey began with the vision of preserving our cultural heritage 
          while adapting to our new home in Canada.
        </Body1>
      </section>

      <section className={styles.section}>
        <Title2>Our Values</Title2>
        <br />
        <div className={styles.grid}>
          {values.map((value, index) => (
            <Card key={index} className={styles.valueCard}>
              <CardHeader
                header={<Text weight="semibold" className={styles.valueTitle}>{value.title}</Text>}
              />
              <Body1>
                {value.description}
              </Body1>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <Title2>Our Impact</Title2>
        <br />
        <Body1>
          Over the years, SSCA has made significant contributions to the cultural landscape 
          of Winnipeg. Through our various programs and initiatives, we have:
        </Body1>
        <ul>
          <li>
            <Body1>
              Organized numerous cultural events celebrating Sylheti traditions and festivals
            </Body1>
          </li>
          <li>
            <Body1>
              Provided a platform for community members to connect and support each other
            </Body1>
          </li>
          <li>
            <Body1>
              Facilitated religious ceremonies and spiritual gatherings
            </Body1>
          </li>
          <li>
            <Body1>
              Created educational programs to pass on our cultural heritage to future generations
            </Body1>
          </li>
        </ul>
      </section>
    </>
  );
};

export default AboutPage;
