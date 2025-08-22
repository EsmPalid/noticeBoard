import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
const { createLogger, format, transports } = winston;
const { combine, timestamp, errors, label } = format;

export {
    morganLogger,
    errorLogger,
    databaseLogger,
    performanceLogger,
    securityLogger,
    serviceLogger,
};

const securityLoggerMap = new Map();
const serviceLoggerMap = new Map();
// 보안 및 서비스 Logging은 해당 이벤트가 발생한 파일 이름을 로깅 파일로 사용한다.
// 즉, 카테고리는 같지만 파일 이름이 다른 로깅 파일을 생성해야한다.

// Map 객체는 해당 파일 이름들을 저장하는 역할을 함
// 해당 파일에 처음으로 Logging되면 set()으로 데이터 추가함

const morganLogger = createLogger({
    format: combine(
        format.printf((info) => {
            return JSON.stringify(info, "", 4);
        })
    ),
    transports: [new transports.Console()],
});

const errorLogger = createLogger({
    format: combine(
        label({ label: "uncaughtError" }),
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),

        format.printf((info) => {
            const { uuid, timestamp, label, level, stack } = info;

            return JSON.stringify(
                {
                    uuid,
                    timestamp,
                    label,
                    level,
                    stack,
                },
                "",
                4
            );
        })
    ),
    transports: [
        new transports.Console(),

        new transports.File({
            filename: `UncaughtError.log`,
            dirname: `./log/errorLog`,
        }),
    ],
});

const databaseLogger = createLogger({
    format: combine(
        label({ label: "databaseError" }),
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        format.printf((info) => {
            const { uuid, timestamp, label, level, dbError, path } = info;

            return JSON.stringify(
                {
                    uuid,
                    timestamp,
                    label,
                    level,
                    dbError,
                    path,
                },
                "",
                4
            );
        })
    ),
    transports: [new transports.Console()],
});

const performanceLogger = createLogger({
    format: combine(
        label({ label: "performance" }),
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),

        format.printf((info) => {
            console.log(info);
            const { uuid, level, label, message, timestamp, performanceEntry } =
                info;

            return JSON.stringify(
                {
                    uuid,
                    label,
                    level,
                    timestamp,
                    message,
                    performanceEntry,
                },
                "",
                4
            );
        })
    ),
    transports: [new transports.Console({ level: "info" })],
});

const securityLogger = (fileName) => {
    if (!securityLoggerMap.has(fileName)) {
        const logger = createLogger({
            format: combine(
                label({ label: "security" }),
                timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),

                format.printf((info) => {
                    const { uuid, label, level, timestamp, detail } = info;

                    return JSON.stringify(
                        {
                            uuid,
                            label,
                            level,
                            timestamp,
                            detail,
                        },
                        "",
                        4
                    );
                })
            ),

            transports: [
                new transports.Console(),
                new DailyRotateFile({
                    filename: `${fileName}-%DATE%.log`,
                    dirname: `./log/securityLog/${fileName}`,
                    datePattern: `YYYY-MM-DD`,
                    maxSize: `20m`,
                    maxFiles: `14d`,
                }),
            ],
        });
        securityLoggerMap.set(fileName, logger);
    }

    return securityLoggerMap.get(fileName);
};

const serviceLogger = (fileName) => {
    if (!serviceLoggerMap.has(fileName)) {
        const logger = createLogger({
            format: combine(
                label({ label: "service" }),
                timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),

                format.printf((info) => {
                    const { uuid, label, level, timestamp, detail } = info;

                    return JSON.stringify(
                        {
                            uuid,
                            label,
                            level,
                            timestamp,
                            detail,
                        },
                        "",
                        4
                    );
                })
            ),

            transports: [
                new transports.Console(),
                new DailyRotateFile({
                    filename: `${fileName}-%DATE$.log`,
                    dirname: `log/serviceLog/${fileName}`,
                    datePattern: "YYYY-MM-DD",
                    maxSize: "20m",
                    maxFiles: "7d",
                }),
            ],
        });

        serviceLoggerMap.set(fileName, logger);
    }

    return serviceLogger.get(fileName);
};
