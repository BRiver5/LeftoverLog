// Палитра приложения. Это единственный файл, где должны жить цветовые значения —
// компоненты и экраны берут цвета только отсюда, магические hex-коды в JSX запрещены.
//
// ВАЖНО: при старте нового приложения из шаблона поменяй accent (и, если нужно,
// background/surface) на свои — дизайн не должен повторяться от приложения к приложению,
// даже если тема совпадает.

export const light = {
  background: "#F4FAF9",
  backgroundAlt: "#EAF4F1",
  surface: "#FFFFFF",
  surfaceAlt: "#E3F0EC",
  border: "#D7E8E3",
  ink: "#16241F",
  inkMuted: "#5B7A72",
  inkFaint: "#93B0A8",
  onAccent: "#FFFFFF",
  accent: "#1D8F74",
  danger: "#D64545",
  success: "#2E9E5B",
};

export const dark = {
  background: "#10201B",
  backgroundAlt: "#142722",
  surface: "#182D27",
  surfaceAlt: "#1E3830",
  border: "#274038",
  ink: "#E8F5F0",
  inkMuted: "#9FC0B6",
  inkFaint: "#6B8A80",
  onAccent: "#FFFFFF",
  accent: "#35B894",
  danger: "#E2726A",
  success: "#56C286",
};

export type Palette = typeof light;
