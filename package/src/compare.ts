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
	return NativeBcryptRN.compare(
		typeof password == "string" ? { value: password } : password,
		encrypted,
	)
}
