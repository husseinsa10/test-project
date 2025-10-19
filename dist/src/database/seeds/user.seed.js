"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashUserPasswords = exports.userSeeds = void 0;
const bcrypt = __importStar(require("bcryptjs"));
exports.userSeeds = [
    {
        email: 'admin@example.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'User',
        isActive: true,
    },
    {
        email: 'john.doe@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
    },
    {
        email: 'jane.smith@example.com',
        password: 'password123',
        firstName: 'Jane',
        lastName: 'Smith',
        isActive: true,
    },
    {
        email: 'bob.wilson@example.com',
        password: 'password123',
        firstName: 'Bob',
        lastName: 'Wilson',
        isActive: true,
    },
    {
        email: 'alice.brown@example.com',
        password: 'password123',
        firstName: 'Alice',
        lastName: 'Brown',
        isActive: false,
    },
];
const hashUserPasswords = async (users) => {
    return Promise.all(users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
    })));
};
exports.hashUserPasswords = hashUserPasswords;
//# sourceMappingURL=user.seed.js.map