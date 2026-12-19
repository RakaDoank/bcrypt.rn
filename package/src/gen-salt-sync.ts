import NativeBcryptRN from "./_specs/NativeBcryptRN"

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
	if(
		typeof rounds != "number" ||
		Number.isNaN(rounds) ||
		rounds < 4
	) {
		throw new Error("rounds must be a number and only accepts 4 and greater")
	}

	return NativeBcryptRN.genSaltSync(rounds, minor)
}
