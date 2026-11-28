import research from "./research.json";
import { libraryCatalogue, libraryRoutes } from "./catalogue.mjs";

export const books = libraryCatalogue(research);
export const routes = libraryRoutes(books);
