import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "Your session expired at 4:12 a.m. after twenty idle minutes, swallowing the 47-page tax return you typed all night — please log in again with the password you reset yesterday and start at page one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
