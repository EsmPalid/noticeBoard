import {
    morganLogger,
    databaseLogger,
    errorLogger,
    performanceLogger,
    securityLogger,
    serviceLogger,
} from "./lib/logger.js";

import { getRequestId } from "../../middlewares/requestIdMiddleware.js";

export {
    securityLoggingHandler,
    errorLoggingHandler,
    morganLoggingHandler,
    databaseLoggingHandler,
    performanceLoggingHandler,
};

/**
 * @typedef {Object} SecurityParam
 * @property {string} message - required
 * @property {string} fileName - required ,해당 값을 FileName으로 log file을 생성함
 * @property {object} [detail] - optional
 */

/**
 * @summary - req/res Log를 수행하는 handler
 * @param {String} morganFormat - MorganFormat String
 */

const morganLoggingHandler = (morganFormat) => {
    /*
        Request / Response 로깅
        애시당초 Reqeust/Response 기록을 필터링 없이 전부 기록하는 것은 리소스 낭비잖아?

        어떤 기준으로 필터링할지 설계가 필요함

    */
    const json = JSON.parse(morganFormat);

    // morganLogger.log("info", json);
};

/**
 * @summary - Database Erro와 관련된 Log를 수행하는 handler (일반적으로 Query Error)
 * @description - Query 에러가 아닌 DB 자체에 에러는 DB 서버에서 로깅해야함
 * @param {string} path
 * @param {DatabaseError} obj
 */
const databaseLoggingHandler = (path, obj) => {
    const uuid = getRequestId();
    databaseLogger.log("info", { path: path, uuid: uuid, dbError: obj });
};

/**
 * @summary Uncaught Error와 관련된 Log를 수행하는 handler
 * @param {Error} obj - required
 */
const errorLoggingHandler = (obj) => {
    const uuid = getRequestId();
    errorLogger.log("error", { uuid: uuid, stack: obj.stack });
};

/**
 * @summary - Performance과 관련된 Log를 수행하는 handler
 * @param {PerformanceEntry} obj
 */
const performanceLoggingHandler = (obj) => {
    const uuid = getRequestId();
    performanceLogger.log("info", {
        uuid: uuid,
        performanceEntry: obj,
    });
};

/**
 * @summary - 보안과 관련된 Log를 수행하는 handler
 * @param {"error"|"warn"|"info"} level - required
 * @param {SecurityParam} obj - required
 */
const securityLoggingHandler = (level, obj) => {
    const fileName = obj.fileName;

    if (!fileName) {
        throw new Error("securityLoggingHandler required 'fileName' property");
    }

    obj.uuid = getRequestId();

    securityLogger(fileName).log(level, { detail: obj });
};

/**
 * @summary - 주요 Service와 관련된 Log를 수행하는 handler
 * @param {???} obj - 일단 대기
 */
const serviceLoggingHandler = (obj) => {
    /*
        01.생각해보면 Service 종류도 어려가지로 많음 더 세분화할 수 있음
        Domain 지식이 더 필요함
    */
    serviceLogger.log("info", { detail: obj });
};
