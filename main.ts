import * as fs from "node:fs";
import * as path from "node:path";

// Read the quoted post URL out of POST.json and hand it to the
// competition as the entry text, exactly as written, nothing added.
// No trailing newline, no extra whitespace — the URL alone.
const here = path.dirname(process.argv[1]);
const saved = JSON.parse(fs.readFileSync(path.join(here, "POST.json"), "utf8")) as { url: string };
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", saved.url, "utf8");
