import { mkdirSync, writeFileSync } from "node:fs";

// BTC call for tomorrow: $50,000 on short-covering after the $40,800 flush; dead on a close below $45,500.
const call = "BTC reclaims $50,000 tomorrow as shorts keep covering Saturday's $40,800 flush;";
const dead = "the call is dead on a daily close below $45,500.";
const entry = [call, dead].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
