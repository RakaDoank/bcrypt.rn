import NativeBcryptRN from "./_specs/NativeBcryptRN"

/**
 * @param password The data to be encrypted.
 * @param encrypted The data to be compared against.
 * @return A promise to be either resolved with the comparison result salt or rejected with an Error.
 *
 * @example
 * import * as bcrypt from "bcrypt.rn";
 * const myPlaintextPassword = 's0/\/\P4$$w0rD';
 * const someOtherPlaintextPassword = 'not_bacon';
 *
 * (async () => {
 * 	// Load hash from your password.
 * 	const result1 = await bcrypt.compare(myPlaintextPassword, hash);
 * 	// result1 == true
 *
 * 	const result2 = await bcrypt.compare(someOtherPlaintextPassword, hash);
 * 	// result2 == false
 * })();
 */
export function compare(
	password: string | ArrayBuffer,
	encrypted: string,
) {
	return NativeBcryptRN.compare(password, encrypted)
}

/**
 * @param password The data to be encrypted.
 * @param encrypted The encrypted password to be compared against.
 * @return Either resolved with the comparison result salt or rejected with an Error.
 *
 * @example
 * import * as bcrypt from "bcrypt.rn";
 * const myPlaintextPassword = 's0/\/\P4$$w0rD';
 * const someOtherPlaintextPassword = 'not_bacon';
 *
 * // Load hash from your password DB.
 * bcrypt.compareSync(myPlaintextPassword, hash); // true
 * bcrypt.compareSync(someOtherPlaintextPassword, hash); // false
 */
export function compareSync(
	password: string | ArrayBuffer,
	encrypted: string,
) {
	return NativeBcryptRN.compareSync(password, encrypted)
}

/**
 * @param rounds The cost of processing the data. Default 10.
 * @param minor The minor version of bcrypt to use. Either "a" or "b". Default "b".
 * @return A promise to be either resolved with the generated salt or rejected with an Error.
 *
 * @example
 * import * as bcrypt from "bcrypt.rn";
 * const saltRounds = 10;
 *
 * (async () => {
 *     const salt = await bcrypt.genSalt(saltRounds);
 * })();
 */
export function genSalt(
	rounds: number = 10,
	minor: "a" | "b" = "b",
) {
	return NativeBcryptRN.genSalt(rounds, minor)
}

/**
 * @param rounds The cost of processing the data. Default 10.
 * @param minor The minor version of bcrypt to use. Either "a" or "b". Default "b".
 * @return Either resolved with the generated salt or throwed with an Error.
 *
 * @example
 * import * as bcrypt from "bcrypt.rn";
 * const saltRounds = 10;
 *
 * const salt = bcrypt.genSaltSync(saltRounds);
 */
export function genSaltSync(
	rounds: number = 10,
	minor: "a" | "b" = "b",
) {
	return NativeBcryptRN.genSaltSync(rounds, minor)
}

/**
 * @param encrypted Hash from which the number of rounds used should be extracted.
 * @returns The number of rounds used to encrypt a given hash.
 */
export function getRounds(encrypted: string) {
	return NativeBcryptRN.getRounds(encrypted)
}

/**
 * @param password The data to be encrypted.
 * @param saltOrRounds The salt to be used in encryption. If specified as a number then a
 * salt will be generated with the specified number of rounds and used.
 * @return A promise to be either resolved with the encrypted data salt or rejected with an Error.
 *
 * @example
 * import * as bcrypt from "bcrypt.rn";
 * const saltRounds = 10;
 * const myPlaintextPassword = 's0/\/\P4$$w0rD';
 *
 * (async () => {
 *     // Technique 1 (generate a salt and hash on separate function calls):
 *     const salt = await bcrypt.genSalt(saltRounds);
 *     const hash = await bcrypt.hash(myPlaintextPassword, salt);
 *     // Store hash in your password DB.
 *
 *     // Technique 2 (auto-gen a salt and hash):
 *     const hash2 = await bcrypt.hash(myPlaintextPassword, saltRounds);
 *     // Store hash in your password DB.
 * })();
 */
export function hash(
	password: string | ArrayBuffer,
	saltOrRounds: number | string,
) {
	return NativeBcryptRN.hash(password, saltOrRounds)
}

/**
 * @param password The data to be encrypted.
 * @param saltOrRounds The salt to be used to hash the password. If specified as a number then a
 * salt will be generated with the specified number of rounds and used.
 * @return Either resolved with the encrypted data salt or throwed with an Error.
 *
 * @example
 * import * as bcrypt from "bcrypt.rn";
 * const saltRounds = 10;
 * const myPlaintextPassword = 's0/\/\P4$$w0rD';
 *
 * // Technique 1 (generate a salt and hash on separate function calls):
 * const salt = bcrypt.genSaltSync(saltRounds);
 * const hash = bcrypt.hashSync(myPlaintextPassword, salt);
 * // Store hash in your password DB.
 *
 * // Technique 2 (auto-gen a salt and hash):
 * const hash2 = bcrypt.hashSync(myPlaintextPassword, saltRounds);
 * // Store hash in your password DB.
 */
export function hashSync(
	password: string | ArrayBuffer,
	saltOrRounds: number | string,
): string {
	return NativeBcryptRN.hashSync(password, saltOrRounds)
}
