import { books, routes as libraryRoutes } from "../../../content/library/data";
import { categories } from "../../../content/library/catalogue.mjs";
import PracticeApp from "../practice-app";
import { content } from "../content";
import { mantras, routes, tracks } from "../catalogue";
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
  const subject = libraryTitle ?? article?.headline ?? article?.title ?? mantra?.name ?? track?.title;
  const title = subject ? subject + " | Rama Nama" : "Rama Nama | BSFIK";
  const description = article?.description ?? mantra?.meaning ?? track?.description ?? (libraryTitle ? "Explore the Rama Nama Library and its reading sources." : "Chant. Remember. Live the Dharma.");
  return {
    title,
    description,
    manifest: "/ramanama/manifest.webmanifest",
    icons: { icon: "/ramanama/icon-192.png", apple: "/ramanama/icon-192.png" },
    appleWebApp: { capable: true, title: "Rama Nama" },
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/ramanama/lord-rama.webp"] },
  };
}

export const viewport = { themeColor: "#EDE4D3", colorScheme: "light dark" };

export default async function Page({ params }) {
  const { screen = [] } = await params;
  const route = screen.join("/");
  if (!routes.includes(route) && !libraryRoutes.includes(route)) notFound();
  const library = route === "library" || route.startsWith("library/") ? {
    categories: categories.filter(([id]) => books.some((book) => book.category === id)),
    books: route === "library" ? books : books.filter(({ slug, category }) => route === "library/book/" + slug || route === "library/" + category),
  } : undefined;
  return <PracticeApp route={route} library={library} />;
}






