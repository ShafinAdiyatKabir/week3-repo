import os from 'os';
import { bytesToSize } from './freeMemory.mjs';

console.log("Operating System: " + os.type() + " " + os.release() + " " + os.platform());
console.log("Free Memory: " + bytesToSize(os.freemem()));
console.log("Total memory: " + bytesToSize(os.totalmem()));
