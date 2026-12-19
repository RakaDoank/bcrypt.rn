#!/usr/bin/env bun

import * as node_fs from "node:fs"

import SemverValid from "semver/functions/valid.js"

import yargs from "yargs"
import * as YargsHelper from "yargs/helpers"

import packageJson from "../../package/package.json" with { type: "json" }

import {
	packPackage,
} from "../pack-package.mts"

import {
	githubRelease,
} from "./_github-release.mts"

import {
	Paths,
} from "./_paths.mts"

import {
	publishNpm,
} from "./_publish-npm.mts"

if(!import.meta.main) {
	throw new Error("This file is supposed to be executed as a script")
}

yargs(YargsHelper.hideBin(process.argv))
	.command(
		"$0 <semver>",
		"Package semver with or without the leading v",
		_yargs => {
			return _yargs.positional(
				"semver",
				{
					type: "string",
				},
			)
		},
		_args => {
			let packageVersion = _args.semver

			if(packageVersion?.startsWith("v")) {
				packageVersion = packageVersion.slice(1)
			}

			if(!packageVersion || !SemverValid(packageVersion)) {
				throw new Error(`Version "${packageVersion}" is not a valid semver`)
			}

			const changelogFile = Paths.changelogFile(packageVersion)
			if(!node_fs.existsSync(changelogFile)) {
				throw new Error(`A changelog file at ${changelogFile} was not found`)
			}

			const newPackageJson = { ...packageJson }
			newPackageJson.version = packageVersion

			node_fs.writeFileSync(
				Paths.packageJson,
				JSON.stringify(
					newPackageJson,
					null,
					"\t",
				),
			)

			const tarballFilename = packPackage({
				packageJson: { ...newPackageJson },
				packagePath: Paths.package,
			})

			publishNpm(tarballFilename)

			if(process.env.CI === "true") {
				githubRelease({
					tarballFilename,
					semver: packageVersion,
				})
			}

			if(process.env.CI !== "true") {
				// restore the package.json
				node_fs.writeFileSync(
					Paths.packageJson,
					JSON.stringify(
						packageJson,
						null,
						"\t",
					),
					"utf8",
				)
			}
		},
	)
	.help()
	.demandCommand(1)
	.parseSync()
