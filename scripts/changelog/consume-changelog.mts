import * as node_fs from "node:fs"
import * as node_path from "node:path"

import SemverValid from "semver/functions/valid.js"

import {
	simpleGit,
} from "simple-git"

import yargs from "yargs"
import * as YargsHelpers from "yargs/helpers"

import {
	safeSemverAsJsonProperty,
} from "./_safe-semver-as-json-property.mts"

const
	workspaceRoot =
		node_path.join(import.meta.dirname, "..", ".."),

	packagePath =
		node_path.join(workspaceRoot, "package")

async function main(
	/**
	 * Without the leading "v"
	 */
	semver: string,
) {

	const git = simpleGit()

	const nextDraftJsonPath = node_path.join(packagePath, ".changelogs", "next-draft.json")

	const nextDraftJson = JSON.parse(
		node_fs.readFileSync(
			nextDraftJsonPath,
			"utf8",
		),
	) as Record<string, Record<string, string>[]>

	const parsedSemver = safeSemverAsJsonProperty(semver)

	if(!nextDraftJson[parsedSemver]) {
		throw new Error(`There is no changelog for the v${semver}`)
	}

	let markdown = `# v${semver}`
	markdown += "\n"

	nextDraftJson[parsedSemver]?.forEach(log => {
		markdown += `\n- ${log.hash!.slice(0, 7)} @${log.author_name} — ${log.message}`
	})

	markdown += "\n" // add empty line at the end

	node_fs.writeFileSync(
		node_path.join(packagePath, ".changelogs", `v${semver}.md`),
		markdown,
		"utf8",
	)

	delete nextDraftJson[parsedSemver]

	node_fs.writeFileSync(
		nextDraftJsonPath,
		JSON.stringify(nextDraftJson, null, "\t"),
		"utf8",
	)

	await git.add([
		"package/.changelogs/next-draft.json",
		`package/.changelogs/v${semver}.md`,
	])
	await git.commit("chore(bcrypt.rn): consume changelog")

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
