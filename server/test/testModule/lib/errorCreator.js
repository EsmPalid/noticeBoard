import createError from "http-errors";
import * as Types from "../schema/errorSchema.js";

/**
 * @param {Types.httpErrorObjectSchema} options
 * @return {boolean}
 */

/**
 * @param  {...any} arg
 * @returns {Error} HTTPError
 * @private
 */
const errorCreator = (...arg) => {
    let status = 500;
    let obj = {};
    let tempObj;

    for (let key in arg) {
        let value = arg[key];
        let type = typeof value;

        if (type === "object") {
            // tempObj를 사용하는 이유는 obj의 key 순서를 보장하기 위해서임
            // obj에 arg[key]값을 바로 넣으면, ObjectType의 매개변수가 들어오면 매번 key 순서가 변경됨
            tempObj = arg[key];
        } else if (type === "number") {
            status = value;
        }
    }

    for (let key in httpErrorObjectSchema) {
        if (tempObj[key] === undefined) {
            obj[key] = null;
        } else {
            obj[key] = tempObj[key];
        }
    }

    return createError(status, obj);
};

export default errorCreator;
