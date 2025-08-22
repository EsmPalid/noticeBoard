import { pool } from "../config/database.js";
import { databaseLoggingHandler } from "../utils/logHandler/loggingHandler.js";

const [rows] = await pool.execute(`show columns from article`);

// init DB columns metadata

const columns = rows.map((row) => row.Field);
const columnsString = columns.join(",");
const questionMark = columns.map(() => "?").join(",");

const path = import.meta.filename;

class ArticleMD {
    static async createArtice() {
        /*...*/
    }
    static async deleteArticle() {
        /*...*/
    }
    static async updateArticle() {
        /*...*/
    }

    static async getArticle({
        page,
        maxPage = 10,
        whereBy,
        // category & writer & views & likes
        whereParams,
        orderBy,
        // id | views | likes
        orderByOption = "DESC",
    }) {
        try {
            const offset = (page - 1) * maxPage;

            const sql = `SELECT * FROM article where 1=1 ${whereBy} ORDER BY ${orderBy} ${orderByOption} LIMIT ? OFFSET ?`;
            /*
            whereBy는 "AND [컬럼명]=?" 구조이기 때문에 SQL 인젝션 공격에 취약하지 않다.
            [컬렴명]은 category, writer, views, likes 등으로 정해져있다.

                다중 쿼리만 허용하지 않는다면, article 테이블이라서 SQL 인젝션 공격이 크게 의미가 없을듯함(아마도)

            orderBY와 orderByOption 또한 값이 정해져있다.
            */

            const [rows, fields] = await pool.query(sql, [
                ...whereParams,
                maxPage,
                offset,
            ]);

            return rows;
        } catch (err) {
            if (err.errno) {
                databaseLoggingHandler(path, err);
            } else {
            }
            console.log(err);
        }
    }
}

export default ArticleMD;
