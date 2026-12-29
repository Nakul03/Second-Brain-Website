try {
    process.loadEnvFile(); // reads Backend/.env (Node 20.12+)
} catch {
    // no .env file: use the variables set by the host
}

function required(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Set ${name} in Backend/.env`);
    return value;
}

export const JWT_SECRET = required("JWT_SECRET");
export const MONGO_URI = required("MONGO_URI");
