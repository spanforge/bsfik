import { books, routes as libraryRoutes } from "../content/library/data";
import { isReading } from "../content/library/catalogue.mjs";
import { routes } from "./ramanama/catalogue";
import { privateRoute } from "./ramanama/enhancements";

export default function sitemap() {
  const hidden = new Set(books.filter((book) => !isReading(book)).map((book) => "library/book/" + book.slug));
  return [
    { url: "https://www.bsfik.org", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.bsfik.org/books", changeFrequency: "monthly" },
    ...[...routes, ...libraryRoutes].filter((route) => !privateRoute(route) && !["library/research-candidates", "library/source-listings"].includes(route) && route !== "hanuman/chalisa" && !hidden.has(route)).map((route) => ({
      url: "https://www.bsfik.org/ramanama" + (route ? "/" + route : ""),
      changeFrequency: route === "offering" ? "daily" : "monthly",
    })),
  ];
}
