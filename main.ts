import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Stand-In Doomsday",
  "You are the understudy for the Four Horsemen, and tonight War called in sick.",
  "In the first 30 seconds your phone rings, you grab War's sword by the wrong end, and you chase a runaway omen through a town that has never heard of you.",
  "Each run a different Horseman is sick, a new town is doomed, and the disaster deck reshuffles, so your improvised tools never combine the same way twice.",
].join("\n");

// The entry is exactly these four lines, one trailing newline included.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
