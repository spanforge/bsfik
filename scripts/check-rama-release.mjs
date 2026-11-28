import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { artwork, journeys, kandas, masters, offeringFor } from "../app/ramanama/enhancements.js";
import { chalisa } from "../app/ramanama/chalisa.js";
import { mantras, routes, tracks } from "../app/ramanama/catalogue.js";
import { initial, validateBackup } from "../app/ramanama/storage.js";
import { libraryCatalogue, libraryRoutes, isReading } from "../content/library/catalogue.mjs";

const inventory = JSON.parse(readFileSync(new URL("../content/library/research.json", import.meta.url), "utf8").replace(/^\uFEFF/, ""));
const books = libraryCatalogue(inventory);
const all = [...routes, ...libraryRoutes(books)];
assert.equal(all.length, new Set(all).size, "Every route must be unique");
assert.equal(kandas.length, 7);
assert.equal(masters.length, 9);
assert.equal(journeys.length, 5);
assert.equal(chalisa.length, 43);
assert.ok(chalisa.every(([text, meaning]) => text.split(" | ").length === 2 && meaning.length));
assert.equal(offeringFor("2026-11-28")[0], "service");
assert.equal(offeringFor("2026-11-27")[0], "company");
assert.equal(offeringFor("2026-11-28", []), null);
assert.notEqual(offeringFor("2026-11-28")[0], offeringFor("2026-11-29")[0]);
for (const id of [...Object.keys(artwork), "rama-hero-portrait"]) {
  for (const width of [720, 1200]) {
    for (const format of ["avif", "webp"]) assert.ok(existsSync(new URL("../public/ramanama/artwork/" + id + "-" + width + "." + format, import.meta.url)));
  }
}
const data = { history: [], journal: [], routine: null, checks: {} };
assert.deepEqual(validateBackup({ version: 1, data }, mantras).bookmarks, {});
const saved = { ...data, journeys: { "beginning-rama-nama": [0, 2] }, favourites: { [tracks[0].id]: true }, bookmarks: { RN002: true }, readingStatus: { RN002: "reading" } };
assert.deepEqual(validateBackup({ version: 2, data: saved }, mantras), saved);
assert.throws(() => validateBackup({ version: 2, data: { ...data, bookmarks: { broken: true } } }, mantras));
assert.throws(() => validateBackup({ version: 2, data: { ...data, journeys: { sample: [9999] } } }, mantras));
assert.deepEqual(initial.journeys, {});
assert.ok(books.filter(isReading).every((book) => book.sourceUrl));
for (const track of tracks) {
  assert.ok(track.licenseUrl && track.sourceUrl);
  assert.equal(readFileSync(new URL("../public" + track.url, import.meta.url)).length, track.bytes);
}
console.log("Checked routes, asset variants, reader verses, daily rotation, backup versions, catalogue schema and local recording bytes.");
