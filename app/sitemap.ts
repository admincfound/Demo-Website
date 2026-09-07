import type { MetadataRoute } from "next";
import { serviceDetails, conditionDetails, resourceDetails } from "./lib/content";
import { galleryAlbums } from "./lib/gallery";

const base = "https://biofixhealthcare.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/conditions", "/resources", "/gallery", "/appointment", "/contact"];
  return [
    ...pages.map(path => ({ url: `${base}${path}`, lastModified: new Date() })),
    ...serviceDetails.map(item => ({ url: `${base}/services/${item.slug}`, lastModified: new Date() })),
    ...conditionDetails.map(item => ({ url: `${base}/conditions/${item.slug}`, lastModified: new Date() })),
    ...resourceDetails.map(item => ({ url: `${base}/resources/${item.slug}`, lastModified: new Date() })),
    ...galleryAlbums.map(item => ({ url: `${base}/gallery/${item.slug}`, lastModified: new Date() })),
  ];
}
