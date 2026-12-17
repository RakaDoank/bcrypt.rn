import {
	TurboModuleRegistry,
	type TurboModule,
} from "react-native"

export interface Spec extends TurboModule {
	compare(
		password: unknown,
		encrypted: string,
	): Promise<boolean>,

	compareSync(
		password: unknown,
		encrypted: string,
	): boolean,

	genSalt(
		rounds: number,
		minor: string,
	): Promise<string>,

	genSaltSync(
		rounds: number,
		minor: string,
	): string,

	hash(
		password: unknown,
		saltOrRounds: unknown,
	): Promise<string>,

	hashSync(
		password: unknown,
		saltOrRounds: unknown,
	): string,

	getRounds(
		encrypted: string,
	): number,
}

export default TurboModuleRegistry.getEnforcing<Spec>("BcryptRN")
