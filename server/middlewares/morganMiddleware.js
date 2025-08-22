import morgan from "morgan";
import fs from "fs";
import { format } from "date-fns";
import { getRequestId } from "./requestIdMiddleware.js";
import { morganLoggingHandler } from "../utils/logHandler/loggingHandler.js";

morgan.token("id", () => {
    return getRequestId();
});
morgan.token("dateByKR", () => {
    return format(new Date(), "[yyyy-MM-dd/hh:mm:ss]");
});

const morganMiddleware = morgan(
    (tokens, req, res) => {
        return JSON.stringify({
            uuid: tokens.id(req, res),
            timestamp: tokens.dateByKR(req, res),
            label: "morgan",
            remote_addr: tokens["remote-addr"](req, res),
            method: tokens.method(req, res),
            url: tokens.url(req, res),
            status: Number.parseFloat(tokens.status(req, res)),
            content_length: tokens.res(req, res, "content-length"),
            response_time: Number.parseFloat(tokens["response-time"](req, res)),
        });

        // https://betterstack.com/community/guides/logging/how-to-install-setup-and-use-winston-and-morgan-to-log-node-js-applications/

        // Logging in an Express application using Winston and Morgan 문단 참조

        // 반환값이 Object면 안된다.(JSON 타입이면 안된다)
    },
    {
        skip: (req, res) => {
            return res.statusCode === 404;
            // true일 경우 skip함
        },
        stream: {
            write: (obj) => {
                morganLoggingHandler(obj);
            },
        },
    }
);

export default morganMiddleware;
