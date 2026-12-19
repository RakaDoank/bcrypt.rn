import * as node_childProcess from "node:child_process"

import {
	Paths,
} from "./_paths.mts"

export function githubRelease(
	data: {
		tarballFilename: string,
		semver: string,
	},
) {

	const gitTag = `v${data.semver}`

	// Create GitHub Release
	node_childProcess.execSync(
		`gh release create ${gitTag}` +
			` --title ${gitTag}` +
			` --notes-file ./package/.changelogs/v${data.semver}.md`,
		{
			cwd: Paths.workspaceRoot,
		},
	)

	// Upload the tarball
	node_childProcess.execSync(
		`gh release upload ${gitTag}` +
			` ./package/${data.tarballFilename}` +
			` --clobber`,
		{
			cwd: Paths.workspaceRoot,
			stdio: "inherit",
		},
	)

}
