export enum BuiltCMD {
    CLEAR_CACHE = 'clear-cache',
    PORT = 'port',
    ORIGIN = 'origin'
}

export interface ICLI {
    port?: number;
    origin?: number;
    "clear-cache"?: boolean;
} 