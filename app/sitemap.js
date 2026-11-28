import { routes as libraryRoutes } from "../content/library/data";

export default function sitemap() {
  return [
    { url: "https://bsfik.org", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://www.bsfik.org/ramanama", changeFrequency: "monthly", priority: 0.8 },
    ...libraryRoutes.map((route) => ({ url: "https://www.bsfik.org/ramanama/" + route, changeFrequency: "monthly" })),
  ];
}

