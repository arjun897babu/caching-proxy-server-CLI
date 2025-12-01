import { logger } from "../_default";
import FileManager from '../server/file'

const file = new FileManager()

export default class Cache {

    private storage: Map<string, any>;

    constructor() {
        this.storage = file.load() as Map<string, any>;
    }

    get(key: string) {
        return this.storage.has(key) ? (this.storage.get(key)) : null
    }

    save(key: string, data: any) {
        this.storage.set(key, data);
        file.persist(this.storage);
    }

    clear() {
        this.storage.clear()
        file.clear()
    }
}       