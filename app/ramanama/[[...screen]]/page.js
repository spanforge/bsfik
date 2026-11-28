import { books, routes as libraryRoutes } from "../../../content/library/data";
import { categories } from "../../../content/library/catalogue.mjs";
import PracticeApp from "../practice-app";
import { content } from "../content";
import { mantras, routes, tracks } from "../catalogue";
import { enhancementMeta, privateRoute } from "../enhancements";
import { isReading } from "../../../content/library/catalogue.mjs";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...routes, ...libraryRoutes].map((route) => ({ screen: route ? route.split("/") : [] }));
}

export async function generateMetadata({ params }) {
  const { screen = [] } = await params;
  const path = "/ramanama" + (screen.length ? "/" + screen.join("/") : "");
  const url = "https://www.bsfik.org" + path;
  const route = screen.join("/");
  const article = content.find(({ category, id }) => route === category + "/" + id);
  const mantra = mantras.find(({ slug }) => route === "mantras/" + slug);
  const track = tracks.find(({ id }) => route === "listen/" + id);
  const libraryBook = books.find(({ slug }) => route === "library/book/" + slug);
  const libraryTitle = route === "library" ? "Rama Nama Library" : route === "library/editorial-policy" ? "Library editorial policy" : libraryBook?.title ?? categories.find(([id]) => route === "library/" + id)?.[1];
  const subject = enhancementMeta[route]?.[0] ?? libraryTitle ?? article?.headline ?? article?.title ?? mantra?.name ?? track?.title;
  const title = subject ? subject + " | Rama Nama" : route.split("/").at(-1).replace(/(^|-)([a-z])/g, (_, sep, letter) => (sep ? " " : "") + letter.toUpperCase()) + " | Rama Nama";
  const description = enhancementMeta[route]?.[1] ?? article?.description ?? mantra?.meaning ?? track?.description ?? (libraryTitle ? "Explore the Rama Nama Library and its reading sources." : "Explore " + (subject ?? route.split("/").at(-1).replaceAll("-", " ")) + " in Rama Nama, a BSFIK offering.");
  return {
    title,
    description,
    manifest: "/ramanama/manifest.webmanifest",
    icons: { icon: "/ramanama/icon-192.png", apple: "/ramanama/icon-192.png" },
    appleWebApp: { capable: true, title: "Rama Nama" },
    robots: privateRoute(route) || route === "hanuman/chalisa" || ["library/research-candidates", "library/source-listings"].includes(route) || libraryBook && !isReading(libraryBook) ? { index: false, follow: true } : undefined,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/ramanama/artwork/og-ramanama.webp"] },
  };
}

export const viewport = { themeColor: "#FBF5E9", colorScheme: "light dark" };

export default async function Page({ params }) {
  const { screen = [] } = await params;
  const route = screen.join("/");
  if (!routes.includes(route) && !libraryRoutes.includes(route)) notFound();
  const library = route === "library" || route.startsWith("library/") ? {
    categories: categories.filter(([id]) => books.some((book) => book.category === id)),
    books: route === "library" ? books.filter(isReading) : route === "library/bibliography" ? books.filter((book) => book.access === "print") : route === "library/source-listings" ? books.filter((book) => book.access === "listing") : books.filter(({ slug, category }) => route === "library/book/" + slug || route === "library/" + category),
  } : undefined;
  const selected = library?.books.find((book) => route === "library/book/" + book.slug && isReading(book));
  const article = content.find((item) => route === item.category + "/" + item.id);
  const schema = selected ? { "@type": "Book", name: selected.title, ...(selected.author && { author: { "@type": "Person", name: selected.author } }), url: selected.sourceUrl }
    : article ? { "@type": "Article", headline: article.headline ?? article.title, description: article.description, author: { "@type": "Organization", name: "BSFIK" } } : null;
  const indexedScreens = screen.filter((part, index) => index === screen.length - 1 || routes.includes(screen.slice(0, index + 1).join("/")) || libraryRoutes.includes(screen.slice(0, index + 1).join("/")));
  const breadcrumbs = indexedScreens.length > 0 && { "@type": "BreadcrumbList", itemListElement: ["Rama Nama", ...indexedScreens].map((name, index) => ({ "@type": "ListItem", position: index + 1, name: index === indexedScreens.length ? selected?.title ?? article?.title ?? enhancementMeta[route]?.[0] ?? name.replaceAll("-", " ") : name.replaceAll("-", " "), item: "https://www.bsfik.org/ramanama" + (index ? "/" + screen.slice(0, screen.indexOf(name) + 1).join("/") : "") })) };
  const structured = { "@context": "https://schema.org", "@graph": [breadcrumbs, schema].filter(Boolean) };
  return <><PracticeApp route={route} library={library} />{structured["@graph"].length > 0 && !privateRoute(route) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replaceAll("<", "\\u003c") }} />}</>;
}






