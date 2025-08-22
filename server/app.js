import express from "express";
import { rateLimit } from "express-rate-limit";
import { swaggerUi, specs } from "./swagger/config.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import corsMiddleware from "./middlewares/corsMiddleware.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authenticateToken from "./middlewares/authenticateToken.js";
import publicRouter from "./routes/publicRouter.js";
import morganMiddleware from "./middlewares/morganMiddleware.js";
import { requestIdMiddleware } from "./middlewares/requestIdMiddleware.js";

const app = express();
const port = 8080;

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    message: { error: "Too many request, please try again later" },
    standardHeaders: "draft-8",
    lagacyHeaders: false,
});
app.use(express.static("public"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(requestIdMiddleware);
app.use(cookieParser());
app.use(corsMiddleware);
app.use(morganMiddleware);
app.use(limiter);

app.use("/api/public", publicRouter);
// 로그인 없이 이용할 수 있는 Service

app.use("/api/user", authenticateToken);
// 로그인 후 이용가능한 Service

app.use((err, req, res, next) => {
    console.log("start Error middleware");
    errorMiddleware(req, res, err);
});

app.use((req, res, next) => {
    res.status(404).send("404Not Found");
});

app.listen(port, `0.0.0.0`, () => {
    console.log(`Server listening, port:${port}`);
});
