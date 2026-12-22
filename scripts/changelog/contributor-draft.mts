#!/usr/bin/env bun

import * as node_fs from "node:fs"
import * as node_path from "node:path"

import SemverValid from "semver/functions/valid.js"

import {
	simpleGit,
} from "simple-git"

import yargs from "yargs"
import * as YargsHelpers from "yargs/helpers"

import draftJson from "../../package/.changelogs/next-draft.json" with { type: "json" }

import {
	safeSemverAsJsonProperty,
} from "./_safe-semver-as-json-property.mts"

async function main(
	semver: string,
) {
	const git = simpleGit({ strict: true })

	const log = await git.log([
		"main",
		"--max-count=1",
		"--",
		"package/android",
		"package/apple",
		"package/cpp",
		"package/src",
		"package/bcrypt.rn.podspec",
		"package/react-native.config.js",
		"package/package.json",
		"scripts/bob-the-builder.mts",
		"scripts/pack-package.mts",
	])

	// const log = await git.log({
	// 	maxCount: 1,
	// })

	if(!log.latest) {
		throw new Error("Something unexpected to get latest GIT log")
	}

	const newDraftJson = { ...draftJson } as Record<string, Record<string, string>[]>
	const parsedSemver = safeSemverAsJsonProperty(semver)
	if(!newDraftJson[parsedSemver]) {
		newDraftJson[parsedSemver] = [log.latest as never]
	} else {
		newDraftJson[parsedSemver].unshift(log.latest as never)
	}

	node_fs.writeFileSync(
		node_path.join(import.meta.dirname, "..", "..", "package", ".changelogs", "next-draft.json"),
		JSON.stringify(
			newDraftJson,
			null,
			"\t",
		) + "\n",
		"utf8",
	)

	await git.add("package/.changelogs/next-draft.json")
	await git.commit("chore(bcrypt.rn): add log to the draft")

	console.log("The file changes have been committed")
}

yargs(YargsHelpers.hideBin(process.argv))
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
		async _args => {
			let packageVersion = _args.semver

			if(packageVersion?.startsWith("v")) {
				packageVersion = packageVersion.slice(1)
			}

			if(!packageVersion || !SemverValid(packageVersion)) {
				throw new Error(`Version "${packageVersion}" is not a valid semver`)
			}

			await main(packageVersion)
		},
	)
	.help()
	.demandCommand(1)
	.parse()
