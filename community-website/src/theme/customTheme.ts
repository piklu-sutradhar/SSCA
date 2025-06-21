import { createDarkTheme, createLightTheme, type BrandVariants } from "@fluentui/react-components";

const brandVariants: BrandVariants = {
  10: "#000204",
  20: "#001322",
  30: "#002041",
  40: "#002c5c",
  50: "#003875",
  60: "#00458f",
  70: "#0052a9",
  80: "#085fc3",
  90: "#236cd4",
  100: "#367ce2",
  110: "#478bf1",
  120: "#5999ff",
  130: "#6aa6ff",
  140: "#7bb3ff",
  150: "#8bc0ff",
  160: "#9bccff"
};

export const customLightTheme = createLightTheme(brandVariants);
export const customDarkTheme = createDarkTheme(brandVariants);
export const customTheme = customLightTheme;

export default customTheme;
