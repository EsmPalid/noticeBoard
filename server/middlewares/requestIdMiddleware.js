import { AsyncLocalStorage } from "async_hooks";
import { v4 as uuidv4 } from "uuid";

export { requestIdMiddleware, getRequestId };

const asyncLocalStorage = new AsyncLocalStorage();

function requestIdMiddleware(req, res, next) {
    const requestId = uuidv4();

    asyncLocalStorage.run({ requestId }, () => {
        next();
    });
}

function getRequestId() {
    const store = asyncLocalStorage.getStore();
    return store?.requestId || "unknown";
}
