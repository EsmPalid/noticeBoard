import { pool } from "../config/database.js";
import { databaseLoggingHandler } from "../utils/logHandler/loggingHandler.js";

const columns = {
    // user_certification 테이블의 Column 정보를 나타낸다.
    id: "int(10) unsigned",
    refresh_token: "varchar(512)",
    connection: "tinyint(1)", // boolean 타입, 무슨 용도였더라? AccessToken 발급 방지였던가?
};

const path = import.meta.filename;

/**
 * @class
 * @classdesc RefreshToekn의 탐색, 삽입, 삭제 등등 동작을 함
 * @method insertRefreshToken - 처음 RefreshToekn을 생성한 경우 실행함, 그 이후 updateRefreshToken을 사용
 * @method getRefreshToken - AccessToken을 새로 생성할 경우 사용함
 * @method updateRefreshToken - RefreshToken 수정 (로그인 서비스)
 * @method deleteRefreshToken - RefreshToken 삭제
 */
class UserCertificationMD {
    static async insertRefreshToken(userId, refreshToken) {
        // user id 이용 , refresh_token 삽입

        try {
            const parameterArray = [userId, refreshToken, 1];
            const userCertificationColumns = Object.keys(columns).join(",");
            const questionMark = parameterArray.map(() => "?").join(", ");

            const sql = `INSERT INTO user_certification (${userCertificationColumns}) VALUES (${questionMark})`;

            const [resultSetHeader] = await pool.execute(sql, parameterArray);

            return resultSetHeader;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    static async getRefreshToken(userId) {
        // user id 이용 , refresh_token 탐색
        try {
            const sql = `SELECT refresh_token FROM user_certification where id=?`;
            const [rows, fields] = await pool.execute(sql, [userId]);

            const result = rows[0];

            return result;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    static async updateRefreshToken(userId, refreshToken) {
        // user id 이용 , refresh_token 업데이트

        try {
            const sql = `UPDATE user_certification SET refresh_token =?  where id=?`;
            const [resultSetHeader] = await pool.execute(sql, [
                refreshToken,
                userId,
            ]);

            return resultSetHeader;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    static async deleteRefreshToken(userId) {
        // user id 이용 , Tuple(가로 행) 삭제
        try {
            const sql = `DELETE FROM user_certification where id=?`;
            const [resultSetHeader] = await pool.execute(sql, [userId]);

            return resultSetHeader;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }
}

export default UserCertificationMD;
