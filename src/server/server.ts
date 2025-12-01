import express, { Application } from "express";
import { logger } from "../_default";
import Middleware from "./middleware";
const middleWare = new Middleware();

export default class Server {

    private server: Application
    constructor() {
        this.server = express();
    }

    async startServer(port: number, origin: string) {

        this.server.use(express.json());

        this.server.use(middleWare.reqMiddleware(origin))

        this.server.listen(port, () => {
            logger.server(port, origin)
        })
    }

}