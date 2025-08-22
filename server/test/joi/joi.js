import Joi from "joi";

const schema = Joi.object({
    name: Joi.string()
        .min(3)
        .max(10)
        .rule({ message: "testing rule() method!" }),
    age: Joi.number()
        .cast("string")
        .raw(true)
        .cache(Joi.cache.provision({ max: 10 })),
});

const method = (value, helpers) => {
    if (value === "1") {
        throw new Error("nope");
    }
    if (value === "2") {
        return 3;
    }
    if (value === "4") {
        return helpers.error("any.invalid");
    }
    if (value === "5") {
        return undefined;
    }

    return value;
};

const method2 = function () {
    console.log("hi");
    return "arg";
};

const schema2 = Joi.string().custom(method, "custom validation");

// cache() 메서드는 cache.provision()을 매개변수로 받음
// cache.provision()은 매개변수로 options객체를 받고
// options객체는 max속성을 보여함

// max <number>     LRU Cache의 크기를 정함
// Default값 , 1000

console.log(schema.validate({ name: "kim", age: 26 }));
console.log(schema.validate({ name: "Pack", age: 30 }));
console.log(schema.validate({ name: "Pack", age: 40 }));
console.log(schema.validate({ name: "Pack", age: 50 }));
console.log(schema.validate({ name: "kim", age: 30 }));
console.log(schema.$_terms.keys[1].schema._cache);

console.log(Joi.attempt({ name: "kim", age: 26 }, schema));

console.log(schema);

// Cache를 어떻게 사용하는지는 알았는데
// 이걸 언제쓸까?
