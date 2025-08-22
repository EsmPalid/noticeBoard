import Joi from "joi";
import { userCreate, userDuplicateCheck } from "../services/userService.js";

export { signUpProcess, checkNickname, checkLogInId };

/**
 * @summary 회원가입 Process
 */
const signUpProcess = async (req, res, next) => {
    const userData = req.body;

    let { userLogInId, nickName, userPw, email } = userData;

    const idRegexp = /^(?=.*[a-zA-Z0-9-_])(?!.*[^a-zA-Z0-9-_]).{6,12}$/;
    // 영문, 숫자, -_ 기호를 사용하여 6자리 이상 12이하의 패턴

    const pwRegexp =
        /^(?=.*[A-Za-z])(?=.*[\p{N}])(?=.*[\p{P}\p{S}])(?!.*[^A-Za-z\p{N}\p{P}\p{S}]).{8,16}$/;
    // 영문, 숫자, 특수문자를 조합하여 8자리 이상 15이하의 패턴
    // 영문, 숫자, 특수문자를 제외한 다른 문자 입력시 매칭되지 않음

    try {
        const schema = Joi.object({
            userLogInId: Joi.string().required().pattern(new RegExp(idRegexp)),
            userPw: Joi.string().required().pattern(new RegExp(pwRegexp, "u")),
            nickName: Joi.string().required(),
            email: Joi.string().required(),
        });

        const { error } = schema.validate({
            userLogInId: userLogInId,
            userPw: userPw,
            nickName: nickName,
            email: email,
        });

        if (!error) {
            const login_location = req.headers["user-agent"];
            const client_ip = req.socket.remoteAddress;

            const result = await userCreate({
                userLogInId,
                nickName,
                userPw,
                email,
                login_location,
                client_ip,
            });

            if (result.isSuccess) {
                res.status(200).end();
            } else {
                res.status(400).end();
            }
        } else {
            res.status(400).end();
        }
    } catch (err) {
        next(err);
    }
};

/**
 * @summary 닉네임 중복검사
 */
const checkNickname = async (req, res, next) => {
    const { nickName } = req.body;

    try {
        const { error } = Joi.string().required().validate(nickName);

        if (!error && (await userDuplicateCheck("nickName", nickName))) {
            res.json({ result: true });
        } else {
            res.json({ result: false });
        }
    } catch (err) {
        next(err);
    }
};

/**
 * @summary ID 중복검사
 */
const checkLogInId = async (req, res, next) => {
    const { userLogInId } = req.body;

    try {
        const { error } = Joi.string().required().validate(userLogInId);

        if (!error && (await userDuplicateCheck("userLogInId", userLogInId))) {
            res.json({ result: true });
        } else {
            res.json({ result: false });
        }
    } catch (err) {
        next(err);
    }
};
