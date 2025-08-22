import UserCertificationMD from "../models/userCertificationModel.js";
import jwt from "jsonwebtoken";

export let accessTokenSecreKey = process.env.SECRET_KEY;
// AccessToken 전용 비밀키
let secretKey = process.env.SECRET_KEY;
// RefreshToken 전용 비밀키

export const createRefreshToken = async (id, logIn_id, nick_name, identity) => {
    const payload = {
        // payload 부분
        id: id,
        logIn_id: logIn_id,
        nick_name: nick_name,
        identity: identity,
    };

    const options = {
        // option을 설정하는 곳
        algorithm: "HS256",
        expiresIn: "7d",
    };

    const refreshToken = jwt.sign(payload, secretKey, options);
    // RefreshToken 생성

    const tokenResult = await UserCertificationMD.getRefreshToken(id);
    // 사용자 id를 기준으로 , user_certification Table에 Data가 존재하는지 확인함
    // 없다면 , 새롭게 Data를 Insert함
    // 있다면 , 기존의 Data를 Update 함

    if (tokenResult === undefined) {
        // RefreshToken을 Insert함
        await UserCertificationMD.insertRefreshToken(id, refreshToken);
    } else {
        // RefreshToekn을 Update함
        const result = await UserCertificationMD.updateRefreshToken(
            id,
            refreshToken
        );
    }

    return refreshToken;
};

export const createAccessToken = async (refreshToken) => {
    const decode = jwt.verify(refreshToken, secretKey, (err, decode) => {
        // RefreshToken의 유효기간을 검사하는 과정이다.
        if (err) {
            // RefreshToken의 유효기간이 지남 또는 적절치 않음
            return false;
        } else {
            return decode;
        }
    });

    if (decode) {
        const { id, nick_name } = decode;

        const rows = await UserCertificationMD.getRefreshToken(id);

        const { refresh_token } = rows;

        if (refreshToken === refresh_token) {
            // Client로부터 받은 RefreshToken과
            // UserId에 해당하는 RefreshToken이 같은지 확인함
            const payload = {
                id: id,
                nick_name: nick_name,
            };
            const option = {
                algorithm: "HS256",
                expiresIn: "1d",
            };

            const accessToken = jwt.sign(payload, accessTokenSecreKey, option);
            // 만약 , accessToken의 비밀키를 일정 시간마다 변경한다고 가정할 때를 대비해
            // refreshToken과 accessToken은 다른 비밀키 변수를 갖는다.
            // 처음에는 모두 같은 환경변수에게 값을 가져오기 때문에 , 차이가 없음

            return accessToken;
            // accessToken의 값은 Server에 저장하지 않으므로 바로 반환한다.
        }
    } else {
        // Token 자체는 유효하나 , 사용자가 다름
        return false;
    }
};
