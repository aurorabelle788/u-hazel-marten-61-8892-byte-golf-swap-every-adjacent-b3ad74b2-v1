import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n").map((line) => line.replace(/(.)(.)/gsu, "$2$1"));
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), lines.join("\n"));
