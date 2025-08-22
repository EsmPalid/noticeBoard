interface voidFunc {
    (str: string, num: number): void;
}
interface strFunc {
    (str: string, num: string): string;
}

type func = (x: number, y: number) => number;

const f1: voidFunc = (x: number) => {
    return true;
};

const f2: func = (): number => {
    return 123;
};

const f3: strFunc = (): string => {
    return "123";
};
