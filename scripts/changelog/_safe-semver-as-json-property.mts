export function safeSemverAsJsonProperty(semver: string) {
	return semver.replace(/[.-]/g, "_")
}
