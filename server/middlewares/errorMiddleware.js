const errorMiddleware = (req, res, err) => {
    // Uncaught Error를 처리하는 Middleware

    if (err instanceof Error && err.errno === undefined) {
        console.log(err);
    }

    res.status(500).end();
};

export default errorMiddleware;
