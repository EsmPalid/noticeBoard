import { pool } from "../config/database.js";
import { databaseLoggingHandler } from "../utils/logHandler/loggingHandler.js";

const columns = {
    // 테이블의 Column정보를 나타낸다.
    logIn_id: "varchar(255)",
    nick_name: "varchar(255)",
    password: "varchar(255)",
    join_date: "datetime",
    Email: "varchar(255)",
    account_locked: "tinyint(1)",
    client_ip: "varchar(255)",
    identity: "varchar(255)",
    login_location: "varchar(255)",
};

const path = import.meta.filename;

/**
 * @class
 * @classdesc 사용자 정보(User)와 관련된 CRUD 동작을 함, Ex] 회원가입, 사용자 정보 조회 등등
 * @method createUser - 회원가입 기능
 * @method getUserUID - PK값을 기준으로 User 정보 조회
 * @method getUserId - 로그인 서비스에서 사용가능
 * @method getUserNickName - 닉네임 중복 검사에 사용가능
 * @method updateUserNickName - 닉네임 Update
 * @method deleteUser - 사용자 계정 삭제
 */
class UserMD {
    static async createUser(userData) {
        // 사용자 회원가입 기능
        try {
            const userColumn = Object.keys(columns).join(",");

            const values = Object.values(userData);
            const questionMark = values.map(() => "?").join(",");

            const sql = `INSERT INTO user (${userColumn}) VALUES (${questionMark}) `;
            const [resultSetHeader] = await pool.execute(sql, values);

            return resultSetHeader;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    static async getUserUID(id) {
        // 사용자의 id(기본키)를 이용하여 , user 탐색
        try {
            const sql = `SELECT * FROM user where id=?`;
            const [rows, fields] = await pool.execute(sql, [id]);

            const result = rows[0];

            return result;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    static async getUserId(userId) {
        // 사용자의 로그인 ID를 이용하여 , user 탐색
        try {
            const sql = `SELECT * FROM user where logIn_id=?`;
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

    static async getUserNickName(userNickName) {
        // 사용자의 nickName을 이용하여 , user nick_name 탐색
        // 닉네임 중복 검사 등에 사용된다.
        try {
            const sql = `SELECT nick_name FROM user where nick_name=?`;
            const [rows, fields] = await pool.execute(sql, [userNickName]);

            const result = rows[0];

            return result;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    // user 업데이트 , 삭제 미구현/미사용
    static async updateUserNickName(id, userNickName) {
        try {
            const sql = `UPDATE user SET nick_name=? where id=?`;
            const [resultSetHeader] = await pool.execute(sql, [
                userNickName,
                id,
            ]);

            return resultSetHeader;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }

    static async deleteUser(id) {
        try {
            const sql = `DELETE from user where id=?`;
            const [resultSetHeader] = await pool.execute(sql, [id]);

            return resultSetHeader;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            }
            throw err;
        }
    }
}

export default UserMD;
