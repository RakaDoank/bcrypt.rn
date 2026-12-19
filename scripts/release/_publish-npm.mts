import * as node_childProcess from "node:child_process"

import SemverPrerelease from "semver/functions/prerelease.js"

import packageJson from "../../package/package.json" with { type: "json" }

import {
	Paths,
} from "./_paths.mts"

const isCI = process.env.CI === "true"

export function publishNpm(tarballFilename: string) {

	let publishCommand =
		"npm publish"
			+ ` ./${tarballFilename}`
			+ " --access public"

	if(!isCI) {
		publishCommand += " --dry-run"
	}

	const prereleaseTag = SemverPrerelease(packageJson.version)
	if(typeof prereleaseTag?.[0] == "string") {
		publishCommand += ` --tag ${prereleaseTag[0]}`
	}

	node_childProcess.execSync(
		publishCommand,
		{
			cwd: Paths.package,
			stdio: "inherit",
		},
	)

}
