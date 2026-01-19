import { PrismaClient} from "@prisma/client/extension";

declare global {
    var prisma: PrismaClient | undefined;
}

const db = globalThis.prisma || new PrismaClient({
    log: process.env.NODE_ENV === "development"
        ? ["query", "info", "warn", "error"]
        : ["warn", "error"],
})

if (process.env.NODE_ENV === "development") {
    globalThis.prisma = db;
}
export default db;