// The porch light glowed softly over the quiet steps.
import { mkdirSync, writeFileSync } from "node:fs";

const lateExcuse = "Sorry I'm late, a goose stopped traffic and started directing cars like it owned the intersection.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lateExcuse, "utf8");
