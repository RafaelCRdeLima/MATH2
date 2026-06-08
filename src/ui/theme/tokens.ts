export interface AppTheme {
  colors: {
    background: string;
    surface: string;
    text: string;
    mutedText: string;
    primary: string;
    success: string;
    locked: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radii: {
    sm: number;
    md: number;
  };
}

export const defaultTheme: AppTheme = {
  colors: {
    background: "#F7FAFC",
    surface: "#FFFFFF",
    text: "#172033",
    mutedText: "#5C667A",
    primary: "#276EF1",
    success: "#16825D",
    locked: "#8A94A6"
  },
  fonts: {
    heading: "System",
    body: "System"
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32
  },
  radii: {
    sm: 4,
    md: 8
  }
};
