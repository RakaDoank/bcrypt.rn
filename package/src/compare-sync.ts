import NativeBcryptRN from "./_specs/NativeBcryptRN"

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
	return NativeBcryptRN.compareSync(
		typeof password == "string" ? { value: password } : password,
		encrypted,
	)
}
