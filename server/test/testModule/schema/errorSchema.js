export { httpErrorObjectSchema };

/**
 * @typedef {Object} httpErrorObjectSchema
 * @property {string} [path] - Error가 발생한 위치
 * @property {Cause} errorObject - Error Object
 * @property {requestInfo} requestInformation - Request Information  Ex]  requestID, userName, clientIP 등등
 * @property {logDetail} [logDetail] - 자세히 logging할 추가 내용
 * @property {string} [responseMessage] - Client로 보낼 내용
 * @property {boolean} isLogging
 */

/**
 * @typedef {Object} Cause - Error Object
 */

/**
 * @typedef {Object} requestInfo
 * @property {Hash} requestId
 * @property {number} [userUid]
 * @property {string} [userName]
 * @property {string} [nickName]
 */
/**
 * @typedef {Object} logDetail
 */

const httpErrorObjectSchema = {
    path: "string",
    cause: "object",
    requestInfo: {
        requestId: "hash",
        userUid: "number",
        userName: "string",
        nickName: "string",
    },
    logDetail: {
        // 추가 확장용
        // 일단 대기...
    },
    responseMessage: "string",
    isLogging: "boolean",
};
