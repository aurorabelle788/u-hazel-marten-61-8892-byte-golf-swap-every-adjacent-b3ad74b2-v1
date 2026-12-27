import fs from "node:fs";
const [name] = fs.readdirSync("/input");
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), fs.readFileSync("/input/" + name, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
