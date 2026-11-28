import { z } from "zod";

export const categories = [
  ["ramayana", "Ramayana"],
  ["ramayana-commentary", "Ramayana commentary"],
  ["rama-nama", "Rama Nama"],
  ["rama-prayers", "Rama prayers"],
  ["hanuman", "Hanuman"],
  ["hanuman-prayers", "Hanuman prayers"],
  ["supporting-practice", "Supporting spiritual practice"],
  ["research-candidates", "Sources pending"],
];

const https = z.url().refine((url) => url.startsWith("https://"));
const record = z.object({
  id: z.string().regex(/^RN\d{3}$/), title: z.string().min(1), author: z.string().nullable(),
  category: z.string().min(1), kind: z.enum(["book", "booklet", "prayer", "section", "set"]),
  source: z.string().nullable(), sourceUrl: https.nullable(), pdfUrl: https.nullable(),
  language: z.string().nullable(), verificationStatus: z.enum(["catalogue", "third-party-pdf-catalogue", "text-catalogue", "pdf-indexed", "item-html", "print-catalogue-only", "unverified"]),
  reviewedOn: z.iso.date(), publish: z.boolean(), edition: z.string().nullable(), translator: z.string().nullable(),
  description: z.string().min(1).optional(), alternateTitles: z.array(z.string()).optional(),
  rights: z.string().optional(), rightsEvidenceUrl: https.optional(), reviewer: z.string().min(1).optional(),
  pageCount: z.number().int().positive().optional(), checksum: z.string().regex(/^[a-f0-9]{64}$/i).optional(),
  pdfCheckedOn: z.iso.date().optional(),
});

const slugify = (title) => title.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function libraryCatalogue(inventory) {
  const seen = new Set();
  return z.array(record).parse(inventory).flatMap((item) => {
    if (seen.has(item.id)) throw Error("Duplicate library ID " + item.id);
    seen.add(item.id);
    if (!item.publish) return [];
    const category = categories.find(([, title]) => title === item.category || (title === "Sources pending" && item.category === "Research candidates"));
    if (!category) throw Error("Unknown library category for " + item.id);
    const author = item.author?.replace(/; R\. T\. H\. Griffith \(translator\)$/, "");
    const translator = item.translator ?? (item.id === "RN002" ? "R. T. H. Griffith" : null);
    const printOnly = item.verificationStatus === "print-catalogue-only";
    const listing = ["catalogue", "third-party-pdf-catalogue", "text-catalogue"].includes(item.verificationStatus);
    return [{
      id: item.id, slug: slugify(item.title) + "-" + item.id.toLowerCase(), title: item.title,
      author, translator, edition: item.edition, description: item.description,
      alternateTitles: item.alternateTitles ?? [], category: category[0], language: item.language,
      kind: item.kind === "book" && /\(set\)$/i.test(item.title) ? "set" : item.kind,
      source: item.source, sourceUrl: item.sourceUrl, checkedOn: item.reviewedOn,
      access: !item.sourceUrl ? "pending" : printOnly ? "print" : item.pdfCheckedOn && item.pdfUrl ? "download" : listing ? "listing" : "source",
      format: printOnly ? "Print listing" : item.pdfCheckedOn && item.pdfUrl ? "Verified PDF" : item.verificationStatus === "item-html" ? "Online reading" : item.verificationStatus === "pdf-indexed" ? "Archive PDF source" : item.sourceUrl ? "Source listing" : null,
      downloadUrl: !printOnly && item.pdfCheckedOn ? item.pdfUrl : null,
      pageCount: item.pageCount, rights: item.rights, rightsEvidenceUrl: item.rightsEvidenceUrl, reviewer: item.reviewer,
    }];
  });
}

export function isReading(book) { return book.access === "source" || book.access === "download"; }

export function libraryRoutes(books) {
  const present = new Set(books.map(({ category }) => category));
  return ["library", "library/bibliography", "library/source-listings", "library/editorial-policy", ...categories.filter(([id]) => present.has(id)).map(([id]) => "library/" + id), ...books.map(({ slug }) => "library/book/" + slug)];
}
