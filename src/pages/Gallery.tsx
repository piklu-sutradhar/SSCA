import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  makeStyles,
  tokens,
  Title1,
  Body1,
  Card,
  Text,
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  Image,
  Spinner,
  TabList,
  Tab,
} from '@fluentui/react-components';
import { galleryData } from '../data/galleryData';
import type { GalleryAlbum, GalleryImage } from '../types';
import { getDynamicImages } from '../utils/imageUtils';

const useStyles = makeStyles({
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  albumGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
  },
  photoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1rem',
    padding: '1rem',
  },
  card: {
    cursor: 'pointer',
    transition: 'all 0.3s ease-in-out',
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    '&:hover': {
      transform: 'scale(1.02)',
      backgroundColor: 'rgba(0, 39, 88, 0.95)',
      border: '1px solid rgba(72, 161, 247, 0.3)',
    },
  },
  albumCover: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderTopLeftRadius: tokens.borderRadiusMedium,
    borderTopRightRadius: tokens.borderRadiusMedium,
  },
  cardContent: {
    padding: '1rem',
  },
  photoCard: {
    cursor: 'pointer',
    height: '200px',
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusMedium,
    '&:hover': {
      transform: 'scale(1.05)',
      transition: 'transform 0.2s ease-in-out',
    },
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  modalImage: {
    width: '100%',
    maxHeight: '70vh',
    objectFit: 'contain',
  },
  description: {
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: '0.5rem',
  },
  modalContent: {
    backgroundColor: 'rgba(0, 27, 61, 0.95)',
    border: '1px solid rgba(4, 102, 200, 0.2)',
    color: '#ffffff',
    maxWidth: '90vw',
    maxHeight: '90vh',
  },
  albumTitle: {
    color: '#ffffff',
    fontSize: '1.3rem',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #48A1F7 0%, #0466C8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  photoCount: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: '0.9rem',
    marginTop: '0.5rem',
  },
  dialogTitle: {
    color: '#ffffff',
    fontSize: '1.5rem',
    marginBottom: '1rem',
  },
});

const GalleryPage: React.FC = () => {
  const styles = useStyles();
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [allGalleryData, setAllGalleryData] = useState<GalleryAlbum[]>(galleryData);

  useEffect(() => {
    const loadDynamicImages = async () => {
      try {
        const durgaPujaImages = await getDynamicImages('DurgaPuja2024');
        if (durgaPujaImages.length > 0) {
          // Find the Durga Puja album
          const updatedGalleryData = [...galleryData];
          const durgaPujaAlbum = updatedGalleryData.find(album => album.title === 'Durga Puja 2024');
          
          if (durgaPujaAlbum) {
            durgaPujaAlbum.coverImage = durgaPujaImages[0].url;
            durgaPujaAlbum.images = durgaPujaImages.map((img, index) => ({
              id: `dp-${index + 1}`,
              imageUrl: img.url,
              title: `Durga Puja Celebration ${index + 1}`,
              description: 'Community celebration of Durga Puja festival',
              date: '2024-10-15'
            }));
            setAllGalleryData(updatedGalleryData);
          }
        }
      } catch (error) {
        console.error('Error loading dynamic images:', error);
      }
    };

    loadDynamicImages();
  }, []);

  return (
    <>
      <div className={styles.header}>
        <Title1>Photo Gallery</Title1>
        <br />
        <Body1>
          Explore our community moments through these photo collections.
        </Body1>
      </div>

      <div className={styles.albumGrid}>
        {allGalleryData.map((album) => (
          <Dialog
            key={album.id}
            onOpenChange={() => setSelectedAlbum(album)}
          >
            <DialogTrigger disableButtonEnhancement>
              <Card className={styles.card}>
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className={styles.albumCover}
                />
                <div className={styles.cardContent}>
                  <Text className={styles.albumTitle}>{album.title}</Text>
                  <Text className={styles.description}>{album.description}</Text>
                  <Text className={styles.photoCount}>
                    {album.images.length} {album.images.length === 1 ? 'photo' : 'photos'}
                  </Text>
                </div>
              </Card>
            </DialogTrigger>
            <DialogSurface className={styles.modalContent}>
              <DialogBody>
                <DialogTitle>
                  <Text className={styles.dialogTitle}>{album.title}</Text>
                </DialogTitle>
                <DialogContent>
                  <Body1 style={{ marginBottom: '1rem' }}>{album.description}</Body1>
                  <div className={styles.photoGrid}>
                    {album.images.map((image) => (
                      <Dialog key={image.id}>
                        <DialogTrigger disableButtonEnhancement>
                          <div className={styles.photoCard}>
                            <img
                              src={image.imageUrl}
                              alt={image.title}
                              className={styles.photo}
                            />
                          </div>
                        </DialogTrigger>
                        <DialogSurface className={styles.modalContent}>
                          <DialogBody>
                            <DialogTitle>{image.title}</DialogTitle>
                            <Image
                              src={image.imageUrl}
                              alt={image.title}
                              className={styles.modalImage}
                            />
                            <Body1 style={{ marginTop: '1rem' }}>{image.description}</Body1>
                          </DialogBody>
                        </DialogSurface>
                      </Dialog>
                    ))}
                  </div>
                </DialogContent>
              </DialogBody>
            </DialogSurface>
          </Dialog>
        ))}
      </div>
    </>
  );
};

export default GalleryPage;
