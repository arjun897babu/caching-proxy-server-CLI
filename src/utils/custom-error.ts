import { HttpStatusCode } from "axios"

export default class CustomError extends Error {
    statusCode: typeof HttpStatusCode
    constructor(message: string, statusCode: typeof HttpStatusCode) {
        super(message);
        this.statusCode = statusCode
    }
}