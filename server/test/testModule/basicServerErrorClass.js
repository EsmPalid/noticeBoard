import errorCreator from "./lib/errorCreator.js";
import { httpErrorObjectSchema } from "./schema/errorSchema.js";

class HttpErrorFormatter {
    /**
     * @param {Cause} err <required>
     * @param {httpErrorObjectSchema} obj <optional>
     * @returns {Error} HTTPError
     * @public
     */
    static unexpectedError = (err, obj) => {
        // = internalServer Error
        if (!err) {
            throw Error("unexpetedError() required Error Object argument");
        }

        const objFormat = {
            isLogging: true,
            isResponse: true,
            responseCotent: {
                message: "InternalServer Error",
            },
            cause: err,
        };

        if (obj) {
            Object.assign(objFormat, obj);
        }

        return errorCreator(500, objFormat);
    };

    /**
     * @param {string} message <optional>
     * @param {httpErrorObjectSchema} options <optional>
     * @returns {Error} HTTPError
     */
    static badRequestError = (str, obj) => {
        if (str !== null && typeof str === "object") {
            // badRequestError(obj)
            obj = str;
        }

        const objFormat = {
            isLogging: false,
            isResponse: false,
            responseCotent: {
                message: str || null,
            },
        };

        Object.assign(objFormat, obj);

        return errorCreator(400, objFormat);
    };
}

export default HttpErrorFormatter;
