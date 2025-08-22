import jwt from "jsonwebtoken";
import createError from "http-errors";
import { accessTokenSecreKey } from "../services/tokenService.js";

const authenticateToken = (req, res, next) => {
    // 권한이 필요한 Path(경로)에 Middleware로써 사용해야함

    const authHeader = req.headers["authorization"];
    const token = authHeader.split(" ")[1];

    try {
        if (token == null) return res.sendStatus(401);

        jwt.verify(token, accessTokenSecreKey, (err) => {
            if (err) {
                // AccessToken의 유효기간이 지났거나
                // 잘못된 값이 들어왔을 경우
                createError(401, "토큰 인증에 실패하였음");
            } else {
                // AccessToken 인증이 끝난 경우 다음 Route로 이동
                next();
            }
        });
    } catch (err) {
        if (createError.isHttpError(err)) {
            next(err);
        } else {
            next(
                createError(500, "예기치 못한 Error", {
                    isLogging: true,
                    path: import.meta.filename,
                })
            );
        }
    }
};

export default authenticateToken;
