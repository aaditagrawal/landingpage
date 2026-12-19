import { bookSections } from "../src/data/books.ts";
import { mediaSections } from "../src/data/movies.ts";
import { musicSections } from "../src/data/music.ts";
import { places } from "../src/data/places.ts";

type Section = "places" | "books" | "movies" | "music";
let section: Section = "places";

export function visit(next: Section) {
  section = next;
}

export function validMarkers(): boolean {
  if (section !== "places") return true;
  return (
    places.filter((place) => place.home).length === 1 &&
    places.every(
      (place) =>
        place.id.length > 0 &&
        places.filter((other) => other.id === place.id).length === 1 &&
        place.lat >= -90 &&
        place.lat <= 90 &&
        place.lng >= -180 &&
        place.lng <= 180,
    )
  );
}

export function namedCards(): boolean {
  if (section === "books")
    return bookSections.every((s) => s.books.every((book) => book.title.length > 0));
  if (section === "movies")
    return mediaSections.every((s) => s.items.every((item) => item.title.length > 0));
  if (section === "music")
    return musicSections.every((section) =>
      section.tracks.every((track) => track.title.length > 0 && track.artist.length > 0),
    );
  return true;
}
