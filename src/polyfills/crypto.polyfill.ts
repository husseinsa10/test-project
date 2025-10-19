// Polyfill for crypto.randomUUID() in Node.js v18
import { v4 as uuidv4 } from 'uuid';

if (!global.crypto) {
  global.crypto = {} as any;
}

if (!global.crypto.randomUUID) {
  global.crypto.randomUUID =
    (): `${string}-${string}-${string}-${string}-${string}` =>
      uuidv4() as `${string}-${string}-${string}-${string}-${string}`;
}
