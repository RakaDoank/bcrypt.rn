import NativeBcryptRN from "./_specs/NativeBcryptRN"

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

	return NativeBcryptRN.hashSync(
		typeof password == "string" ? { value: password } : password,
		{ value: saltOrRounds },
	)
}
