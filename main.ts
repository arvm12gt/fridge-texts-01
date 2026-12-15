import { mkdirSync, writeFileSync } from "node:fs";

// The fridge as accomplice, not complainer: Sunday's kale was the
// new-person promise; by 3am Wednesday the buttered noodles over the
// sink are on their third night. The last beat escalates from witness
// to co-conspirator — it kept the kale's secret, and it will keep yours.
const entry =
  "You bought kale Sunday like a new person. It's 3am Wednesday, third night of buttered noodles over the sink. I kept the kale's secret. I'll keep yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${[...entry].length}`);
