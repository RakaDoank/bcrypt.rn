import * as node_path from "node:path"

const
	workspaceRoot =
		node_path.join(import.meta.dirname, "..", ".."),

	packagePath =
		node_path.join(workspaceRoot, "package")

export const Paths = {

	workspaceRoot,

	package: packagePath,

	packageJson: node_path.join(packagePath, "package.json"),

	changelogFile(semver: string) {
		return node_path.join(
			this.package,
			".changelogs",
			`v${semver}.md`,
		)
	},

} as const

