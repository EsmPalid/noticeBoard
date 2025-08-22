import mysql from "mysql2";
import { env } from "process";

const poolConfig = {
    host: "maxScale",
    user: "maxscale_user",
    port: 3306,
    password: "1234",
    database: "noticeBoard",
    connectionLimit: 100,
    queueLimit: 100,
    connectTimeout: 3000,
};

switch (env.serverStatus) {
    case "development":
        poolConfig.host = "localhost";
        poolConfig.user = "root";
        break;

    case "docker":
        poolConfig.host = "maxScale";
        poolConfig.user = "maxscale_user";
        break;

    case "production":
        /* 미정 */
        break;

    default:
        console.error(`잘못된 serverStatus임 serverStatus=${env.serverStatus}`);
}

const pool = mysql.createPool(poolConfig).promise();

export { poolConfig, pool };
