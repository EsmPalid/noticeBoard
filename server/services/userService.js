import { format } from "date-fns";
import UserMD from "../models/userModel.js";
import { createRefreshToken, createAccessToken } from "./tokenService.js";
import { createPwHash, verifyPwHash } from "../utils/customBcryptHash.js";

export { userAuthentication, userCreate, userDuplicateCheck };

/**
 * @summary - 로그인 인증 및 토큰 생성
 */
const userAuthentication = async ({ userLogInId, userPw }) => {
    const reqeustUserPw = userPw;
    const requestUserLoginID = userLogInId;

    const user = await UserMD.getUserId(requestUserLoginID);
    // 사용자 정보를 Loging ID를 기준으로 가져옴

    if (user) {
        const { password, id, logIn_id, nick_name, identity } = user;
        const storedPassword = password;

        const hashResult = verifyPwHash(reqeustUserPw, storedPassword);
        // password를 검증하는 기능의 함수

        if (hashResult) {
            // password의 검증 결과가 정상적일 경우, Token 값들을 생성하여
            // Controller에 전달한다.
            const refreshToken = await createRefreshToken(
                id,
                logIn_id,
                nick_name,
                identity
            );
            const accessToken = await createAccessToken(refreshToken);

            return {
                isSuccess: true,
                data: { refreshToken: refreshToken, accessToken: accessToken },
            };
        } else {
            return {
                isSuccess: false,
                statusCode: 400,
            };
        }
    } else {
        return {
            isSuccess: false,
            statusCode: 400,
        };
    }
};

/**
 * @summary - 사용자 계정을 만드는 기능
 */
const userCreate = async ({
    userLogInId,
    nickName,
    userPw,
    email,
    login_location,
    client_ip,
}) => {
    // 전달받은 User 정보를 기반으로, 새로운 계정을 생성하는 Logic

    // DB에 사용자를 추가하는 Business 로직

    const createHashPwResult = createPwHash(userPw);
    const password = createHashPwResult;

    const now = new Date();
    const joinDate = format(now, "yyyy-MM-dd HH:mm:ss");
    const userData = {
        logIn_id: userLogInId,
        nick_name: nickName,
        password: password,
        join_date: joinDate,
        Email: email,
        account_locked: false,
        client_ip: client_ip,
        identity: "normal",
        login_location: login_location,
    };

    if (
        (await userDuplicateCheck("userLogInId", userLogInId)) &&
        (await userDuplicateCheck("nickName", nickName))
    ) {
        await UserMD.createUser(userData);

        return {
            isSuccess: true,
        };
    } else {
        return {
            isSuccess: false,
            statusCode: 400,
        };
    }
};

/**
 * @summary 함수 유저ID, 닉네임 등의 중복체크 기능
 * @param {"userLogInId"|"nickName"} columnName
 * @param {string} value
 * @returns {Promise<boolean>}
 */
const userDuplicateCheck = async (columnName, compareValue) => {
    switch (columnName) {
        // columnName의 값에 따라서, 중복 체크할 내용이 바뀐다.

        case "userLogInId":
            const getUserIdSchema = await UserMD.getUserId(compareValue);

            if (getUserIdSchema) {
                // 중복된 값이 존재함
                return false;
            } else {
                return true;
            }
            break;

        case "nickName":
            const getUserNickNameSchema = await UserMD.getUserNickName(
                compareValue
            );
            if (getUserNickNameSchema) {
                // 중복된 값이 존재함
                return false;
            } else {
                return true;
            }
            break;
    }

    return false;
};
