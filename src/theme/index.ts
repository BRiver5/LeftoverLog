import { useColorScheme } from "react-native";
import { light, dark, type Palette } from "./colors";
import { typography } from "./typography";
import { spacing, radius } from "./spacing";
import { duration, easing, spring } from "./motion";

export type Theme = {
  colors: Palette;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  motion: { duration: typeof duration; easing: typeof easing; spring: typeof spring };
  scheme: "light" | "dark";
};

export function useTheme(): Theme {
  const scheme = useColorScheme() === "dark" ? "dark" : "light";
  return {
    colors: scheme === "dark" ? dark : light,
    typography,
    spacing,
    radius,
    motion: { duration, easing, spring },
    scheme,
  };
}
