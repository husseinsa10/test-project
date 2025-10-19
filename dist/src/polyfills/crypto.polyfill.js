"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const uuid_1 = require("uuid");
if (!global.crypto) {
    global.crypto = {};
}
if (!global.crypto.randomUUID) {
    global.crypto.randomUUID =
        () => (0, uuid_1.v4)();
}
//# sourceMappingURL=crypto.polyfill.js.map