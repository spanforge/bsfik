import { routes } from "../../../../content/library/data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(routes.filter((route) => !route.startsWith("library/book/")).map((route) => "/ramanama/" + route));
}

