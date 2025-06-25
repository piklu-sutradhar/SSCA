// Function to get all images from a directory
export const getDynamicImages = async (directory: string) => {
  // Use Vite's import.meta.glob to get all images in the directory
  const imageFiles = import.meta.glob('/src/assets/**/*.{png,jpg,jpeg,gif}', { eager: true });
  
  // Filter images that match our directory
  const directoryPath = `/src/assets/${directory}`;
  const filteredImages = Object.entries(imageFiles)
    .filter(([path]) => path.startsWith(directoryPath))
    .map(([path, module]) => ({
      path,
      url: (module as { default: string }).default
    }));

  return filteredImages;
};
