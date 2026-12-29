"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MONGO_URI = exports.JWT_SECRET = void 0;
try {
    process.loadEnvFile(); // reads Backend/.env (Node 20.12+)
}
catch (_a) {
    // no .env file: use the variables set by the host
}
function required(name) {
    const value = process.env[name];
    if (!value)
        throw new Error(`Set ${name} in Backend/.env`);
    return value;
}
exports.JWT_SECRET = required("JWT_SECRET");
exports.MONGO_URI = required("MONGO_URI");
