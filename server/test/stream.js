import fs from "fs";
import fse from "fs-extra";
import { Readable, Writable } from "stream";

/*
await fs.promises.writeFile("./log/test.log", "hello, world");
const read = await fs.promises.readFile("./log/test.log", "utf8");
console.log(read);

const openFs = await fs.promises.open("./log/test.log", "r");
const openFs1 = await fs.promises.open("./log/test.log", "w");
const openFs2 = await fs.promises.open("./log/test.log", "w");

console.log(await openFs.read({ buffer: Buffer.alloc(5) }));
console.log(openFs1);
console.log(openFs2.fd);
*/
