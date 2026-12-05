import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Seerat Parashakti Foundation",
    short_name: "Parashakti",
    description:
      "Free legal aid, awareness and education for women and children in Haryana.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7f2",
    theme_color: "#e8177f",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
