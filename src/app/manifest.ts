import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: "PurchaseFlow", short_name: "PurchaseFlow",
    description: "Track purchases from request to delivery.",
    start_url: "/", scope: "/", display: "standalone", orientation: "any",
    background_color: "#F2F4F0", theme_color: "#0E6B5B",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Purchases", url: "/purchases", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] }],
  };
}
