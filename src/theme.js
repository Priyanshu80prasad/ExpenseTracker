import { useColorScheme } from "react-native";

export const lightColors = {
  background: "#f2f4f8",
  card: "#ffffff",
  text: "#1a1a1a",
  subText: "#777777",
  border: "#d9dde3",
  primary: "#1565c0",
  success: "#2e7d32",
  danger: "#d32f2f",
  track: "#e0e0e0",
  shadow: "#000000",
};

export const darkColors = {
  background: "#121212",
  card: "#1e1e1e",
  text: "#f1f1f1",
  subText: "#a0a0a0",
  border: "#333333",
  primary: "#64b5f6",
  success: "#66bb6a",
  danger: "#ef5350",
  track: "#333333",
  shadow: "#000000",
};

export const cardShadow = (colors) => ({
  shadowColor: colors.shadow,
  shadowOpacity: 0.12,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 2 },
  elevation: 3,
});

export default function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return { isDark, colors: isDark ? darkColors : lightColors };
}
