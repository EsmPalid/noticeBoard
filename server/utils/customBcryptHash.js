import bcrypt from "bcrypt";

export { createPwHash, verifyPwHash };

/**
 * Password 해시값을 생성함
 *
 * @param {string} password
 * @param {number} saltRounds
 * @returns {hash}
 */
const createPwHash = (password) => {
    // password의 Hash값을 생성하는데 사용한다.
    // password ,  Hash 함수를 사용해 Hash로 만들 password
    // saltRounds , password를 Hashing할 때 사용하는 Salt의 복잡도
    // 10~12 숫자값 사용권장 , 기본값 10

    const saltRounds = 10;

    const hash = bcrypt.hashSync(password, saltRounds);

    return hash;
};

/**
 * 해시값을 검증함
 *
 * @param {hash} verifiedHash       // 값을 검증할 hash 값
 * @param {hash} storedPassword     // 저장된 password hash 값
 * @returns {boolean}
 */

const verifyPwHash = (verifiedHash, storedPassword) => {
    // verifiedHash , 검증할 값
    // storedPassword , 저장된 password값 (해시값)

    if (verifiedHash && storedPassword) {
        const result = bcrypt.compareSync(verifiedHash, storedPassword);

        return result;
    }
};
