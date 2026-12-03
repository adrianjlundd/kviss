import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const files = (await readdir("dist", { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name !== "sw.js")
  .map(entry => (entry.parentPath + "/" + entry.name).replaceAll("\\", "/").replace(/^.*?dist\//, ""))
  .sort();
const hash = createHash("sha256");
for (const file of files) hash.update(file).update(await readFile("dist/" + file));
const template = await readFile("scripts/offline-worker.js", "utf8");
const version = hash.update(template).digest("hex").slice(0, 16);
await writeFile("dist/sw.js", template.replace("__VERSION__", version).replace("/*FILES*/[]", JSON.stringify(files)));
