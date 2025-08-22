import Joi from "joi";
import { userAuthentication } from "../services/userService.js";

/**
 * @summary 로그인 Process
 */
export const logInProcess = async (req, res, next) => {
    const { userLogInId, userPw } = req.body;

    try {
        const schema = Joi.object({
            userLogInId: Joi.string().required(),
            userPw: Joi.string().required(),
        });

        const { error } = schema.validate({
            userLogInId: userLogInId,
            userPw: userPw,
        });

        if (!error) {
            const result = await userAuthentication({
                userLogInId,
                userPw,
            });

            if (result.isSuccess) {
                const { accessToken, refreshToken } = result.data;

                res.cookie("accessToken", accessToken, {
                    httpOnly: true,
                    maxAge: 1000 * 60 * 60 * 1,
                });
                res.cookie("refreshToken", refreshToken, {
                    httpOnly: true,
                    maxAge: 1000 * 60 * 60 * 7,
                });

                res.status(200).json({ test: "testing" });
            } else {
                res.status(400).end();
            }

            // 또는 set-Cookie 헤더로?
        } else {
            res.status(400).end();
        }
    } catch (err) {
        next(err);
    }
};
