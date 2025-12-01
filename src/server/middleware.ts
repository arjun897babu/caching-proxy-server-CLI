
import { NextFunction, Response, Request } from "express";
import { logger } from "../_default";
import axios from "axios";
import { HttpStatusCode } from "axios";
import Cache from "./cache";
import { AxiosError } from "axios";

const cache = new Cache()

export default class Middleware {

    reqMiddleware = (originURL: string) => {

        return async (req: Request, res: Response, next: NextFunction) => {
            try {


                /*
                *
                * Uncomment this block only when requests are being made directly from a browser.
                * Browsers automatically request `/favicon.ico` on page load.
                * 
                * */

                //  if (req.path === "/favicon.ico") {
                //     return res.status(HttpStatusCode.NoContent).end();
                // }


                const forwardURL = `${originURL}${req.url}`;
                const cacheKey = `${req.method}:${forwardURL}`

                logger.warning(`Forwarding to ${forwardURL}`);


                if (req.method === "GET") {

                    const cachedData = cache.get(cacheKey);

                    if (cachedData) {
                        logger.success(`Cache HIT for ${cacheKey}`);
                        res.setHeader("X-Cache", "HIT");

                        return res.status(HttpStatusCode.Ok).json({
                            status: "success",
                            data: cachedData,
                        });
                    }
                }

                logger.warning(`Cache MISS for ${cacheKey}, forwarding to ${forwardURL}`);

                const { data = [] } = await axios.get(forwardURL);

                if (req.method === "GET") {
                    cache.save(cacheKey, data);
                }

                res.setHeader("X-Cache", "MISS");

                logger.success("Data fetched successfully");

                return res.status(HttpStatusCode.Ok).json({
                    status: "success",
                    data,
                });


            } catch (err) {
                if (err instanceof AxiosError) {
                    logger.error(err)
                    return res
                        .status(HttpStatusCode.NotFound)
                        .json({ status: "error", message: "Origin request is not found" });
                }
                return res
                    .status(HttpStatusCode.InternalServerError)
                    .json({ status: "error", message: "Error forwarding proxy request" });
            }
        }
    }

}