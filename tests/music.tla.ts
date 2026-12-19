import { groupTracks } from "../src/data/music.ts";

type Album = "" | "A" | "B";
let albums: Album[] = [];

export function append(album: Album) {
  if (albums.length < 3) albums.push(album);
}

export function tracksAppearOnceInFirstSeenGroups(): boolean {
  const tracks = albums.map((album, i) => ({ album, title: String(i), artist: "artist" }));
  const groups = groupTracks(tracks);
  let index = 0;
  for (const track of tracks) {
    const peers = tracks.filter((other) => other.album === track.album);
    if (track.album && peers[0].title !== track.title) continue;
    const group = groups[index++];
    if (!track.album || peers.length === 1) {
      if (group.kind !== "track" || group.track.title !== track.title) return false;
    } else {
      if (
        group.kind !== "album" ||
        group.album !== track.album ||
        group.tracks.length !== peers.length
      )
        return false;
      if (peers.some((peer, i) => peer.title !== group.tracks[i].title)) return false;
    }
  }
  return index === groups.length;
}
