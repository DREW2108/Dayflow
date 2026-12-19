import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const webDirectory = join(projectRoot, "..", "www");
const webFiles = [
    "index.html",
    "style.css",
    "app.js",
    "icons.js",
    "manifest.webmanifest",
    "sw.js",
    "icon.svg",
    "icon-192.png",
    "icon-512.png"
];

await mkdir(webDirectory, { recursive: true });

for (const file of webFiles) {
    await copyFile(join(projectRoot, "..", file), join(webDirectory, file));
}
