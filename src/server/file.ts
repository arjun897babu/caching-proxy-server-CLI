import { existsSync, readFileSync, unlinkSync, writeFileSync } from "fs";
import path from "path"
import { logger } from "../_default";

export default class File {

    private filePath: string

    constructor() {
        this.filePath = path.join(process.cwd(), "cache.json");
    }

    load() {
        
        try {
            if (!existsSync(this.filePath)) return new Map()
            const raw = readFileSync(this.filePath, "utf-8");
            if (!raw) return new Map()
            const parsed = JSON.parse(raw);
            return new Map(Object.entries(parsed));
        } catch (error) {
            logger.error("Failed to load cache from disk");
        }
    }
    persist(data: Map<string, any>) {
        try {

            const obj = Object.fromEntries(data);
            writeFileSync(this.filePath, JSON.stringify(obj, null, 2), "utf-8");

            logger.success("Persisted cache to disk.");
        } catch (error) {
            logger.error("Failed to persist cache to disk");
        }
    }
    clear() {
        if (existsSync(this.filePath)) {
            unlinkSync(this.filePath)
        }
    }
}