import { createDarkTheme, createLightTheme, type BrandVariants } from "@fluentui/react-components";

const brandVariants: BrandVariants = {
  10: "#0A0A0A",
  20: "#141414",
  30: "#1F1F1F",
  40: "#292929",
  50: "#333333",
  60: "#3D3D3D",
  70: "#474747",
  80: "#525252",
  90: "#7000FF",
  100: "#8A24FF",
  110: "#9E47FF",
  120: "#B06AFF",
  130: "#C18DFF",
  140: "#D1B0FF",
  150: "#E1D3FF",
  160: "#F0F6FF"
};

export const customLightTheme = createLightTheme(brandVariants);
export const customDarkTheme = createDarkTheme(brandVariants);
export const customTheme = customDarkTheme;

export default customTheme;
