import NativeBcryptRN from "./_specs/NativeBcryptRN"

/**
 * @param encrypted Hash from which the number of rounds used should be extracted.
 * @returns The number of rounds used to encrypt a given hash.
 */
export function getRounds(encrypted: string) {
	return NativeBcryptRN.getRounds(encrypted)
}
