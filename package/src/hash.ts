import NativeBcryptRN from "./_specs/NativeBcryptRN"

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
	if(
		typeof saltOrRounds != "string" &&
		typeof saltOrRounds != "number"
	) {
		throw new Error("saltOrRounds must be a string of salt or a number of rounds")
	}

	if(typeof saltOrRounds == "number" && saltOrRounds < 4) {
		throw new Error("rounds must be a number and only accepts 4 and greater")
	}

	return NativeBcryptRN.hash(
		typeof password == "string" ? { value: password } : password,
		{ value: saltOrRounds },
	)
}
