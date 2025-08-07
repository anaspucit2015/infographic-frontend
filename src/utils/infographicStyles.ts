
export const FONT_OPTIONS = {
  heading: [
    { label: "Playfair Display", value: "Playfair Display" },
    { label: "Montserrat", value: "Montserrat" },
    { label: "Lexend", value: "Lexend" },
    { label: "Bebas Neue", value: "Bebas Neue" },
    { label: "IBM Plex Sans", value: "IBM Plex Sans" },
    { label: "Poppins", value: "Poppins" },
    { label: "Oswald", value: "Oswald" },
    { label: "Lora", value: "Lora" },
    { label: "Abril Fatface", value: "Abril Fatface" },
    { label: "Josefin Sans", value: "Josefin Sans" },
    { label: "Raleway", value: "Raleway" },
    { label: "Merriweather", value: "Merriweather" },
  ],
  subtitle: [
    { label: "Inter", value: "Inter" },
    { label: "Roboto", value: "Roboto" },
    { label: "Open Sans", value: "Open Sans" },
    { label: "Lato", value: "Lato" },
    { label: "Nunito", value: "Nunito" },
    { label: "Barlow", value: "Barlow" },
    { label: "PT Sans", value: "PT Sans" },
    { label: "Quicksand", value: "Quicksand" },
    { label: "Hind", value: "Hind" },
    { label: "Rubik", value: "Rubik" },
    { label: "Fira Sans", value: "Fira Sans" },
    { label: "Work Sans", value: "Work Sans" },
  ],
  section: [
    { label: "Montserrat", value: "Montserrat" },
    { label: "Ubuntu", value: "Ubuntu" },
    { label: "Quicksand", value: "Quicksand" },
    { label: "Barlow", value: "Barlow" },
    { label: "Nunito", value: "Nunito" },
    { label: "Josefin Sans", value: "Josefin Sans" },
    { label: "Oswald", value: "Oswald" },
    { label: "Hind", value: "Hind" },
    { label: "Roboto Slab", value: "Roboto Slab" },
    { label: "Muli", value: "Muli" },
    { label: "Raleway", value: "Raleway" },
    { label: "Cabin", value: "Cabin" },
  ],
  body: [
    { label: "Lato", value: "Lato" },
    { label: "Inter", value: "Inter" },
    { label: "Open Sans", value: "Open Sans" },
    { label: "Roboto", value: "Roboto" },
    { label: "PT Sans", value: "PT Sans" },
    { label: "Fira Sans", value: "Fira Sans" },
    { label: "Nunito", value: "Nunito" },
    { label: "Work Sans", value: "Work Sans" },
    { label: "Merriweather", value: "Merriweather" },
    { label: "Rubik", value: "Rubik" },
    { label: "Cabin", value: "Cabin" },
    { label: "Hind", value: "Hind" },
  ],
};

export const DEFAULT_FONTS = {
  heading: "Playfair Display",
  subtitle: "Inter",
  section: "Montserrat",
  body: "Lato"
};

export const COLOR_PALETTES = {
  process: ["#39B77B", "#4264C2", "#FED56C", "#EF5F84", "#8246BA", "#FBAF00"],
  tips: ["#87CEEB", "#FFB347", "#EE82EE", "#B5E7A0", "#FC9C8C"],
  comparison: ["#F591A3", "#3066BE", "#BFD6E7", "#9CE4B1"],
  general: ["#6D83F2", "#E6B400", "#D96098", "#60D9BF"],
  breakdown: ["#7D5FFF", "#57CA85", "#F7B32B", "#E83F6F"]
};

export function getDefaultPalette(contentType: string) {
  return (
    COLOR_PALETTES[contentType as keyof typeof COLOR_PALETTES] ||
    COLOR_PALETTES.general
  );
}

/**
 * Helper to output a CSS font-family string from a font name.
 */
export function fontToCSS(name: string): string {
  const safeMap: Record<string, string> = {
    "Playfair Display": "'Playfair Display', serif",
    "Montserrat": "'Montserrat', sans-serif",
    "Lexend": "'Lexend', sans-serif",
    "Bebas Neue": "'Bebas Neue', cursive",
    "IBM Plex Sans": "'IBM Plex Sans', sans-serif",
    "Poppins": "'Poppins', sans-serif",
    "Oswald": "'Oswald', sans-serif",
    "Lora": "'Lora', serif",
    "Abril Fatface": "'Abril Fatface', cursive",
    "Josefin Sans": "'Josefin Sans', sans-serif",
    "Raleway": "'Raleway', sans-serif",
    "Merriweather": "'Merriweather', serif",
    "Inter": "'Inter', sans-serif",
    "Roboto": "'Roboto', sans-serif",
    "Open Sans": "'Open Sans', sans-serif",
    "Lato": "'Lato', sans-serif",
    "Nunito": "'Nunito', sans-serif",
    "Barlow": "'Barlow', sans-serif",
    "PT Sans": "'PT Sans', sans-serif",
    "Quicksand": "'Quicksand', sans-serif",
    "Hind": "'Hind', sans-serif",
    "Rubik": "'Rubik', sans-serif",
    "Fira Sans": "'Fira Sans', sans-serif",
    "Work Sans": "'Work Sans', sans-serif",
    "Ubuntu": "'Ubuntu', sans-serif",
    "Roboto Slab": "'Roboto Slab', serif",
    "Muli": "'Muli', sans-serif",
    "Cabin": "'Cabin', sans-serif",
  };
  return safeMap[name] ?? "sans-serif";
}

