#!/usr/bin/env bun

import * as node_childProcess from "node:child_process"
import * as node_fs from "node:fs"
import * as node_path from "node:path"

const
	root =
		node_path.join(import.meta.dirname, ".."),

	/**
	 * https://docs.github.com/en/actions/reference/workflows-and-actions/variables
	 */
	isCI =
		process.env.CI === "true"

export function packPackage(
	{
		packageJson,
		packagePath,
	}: {
		packageJson: typeof import("../package/package.json"),
		packagePath: string,
	},
): string {

	const packageJsonPath = node_path.join(packagePath, "package.json")
	let isPackageJsonModified = false

	// apply the publishConfig in the package.json
	// since this PNPM feature is not supported in Bun package manager
	if(packageJson.publishConfig) {
		isPackageJsonModified = true
		const newPackageJson = { ...packageJson, ...packageJson.publishConfig }
		// @ts-expect-error remove publishConfig property
		delete newPackageJson.publishConfig
		node_fs.writeFileSync(
			packageJsonPath,
			JSON.stringify(newPackageJson, null, "\t"),
			"utf8",
		)
	}

	node_childProcess.execSync(
		"bun pm pack",
		{
			cwd: packagePath,
			stdio: "inherit",
		},
	)

	// restore the original package.json in local environment
	if(isPackageJsonModified && !isCI) {
		node_fs.writeFileSync(
			packageJsonPath,
			JSON.stringify(packageJson, null, "\t"),
			"utf8",
		)
	}

	return packageJson.name
		+ `-${packageJson.version}`
		+ ".tgz"

}

if(import.meta.main) {
	const
		packagePath =
			node_path.join(root, "package"),

		packageJson =
			require(`../package/package.json`) as typeof import("../package/package.json")

	packPackage({
		packageJson,
		packagePath,
	})
}
