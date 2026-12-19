#!/usr/bin/env bun

import * as bun from "bun"

import * as node_childProcess from "node:child_process"
import * as node_fs from "node:fs"
import * as node_path from "node:path"
import * as node_util from "node:util"

const
	workspaceRoot =
		node_path.join(import.meta.dirname, ".."),

	packagePath =
		node_path.join(workspaceRoot, "package"),

	libPath =
		{
			__dirname: node_path.join(packagePath, "lib"),
			commonjs: node_path.join(packagePath, "lib", "commonjs"),
			module: node_path.join(packagePath, "lib", "module"),
			typescript: node_path.join(packagePath, "lib", "typescript"),
		},

	srcPath =
		node_path.join(packagePath, "src"),

	srcEntrypoints =
		[]

{
	const glob = new bun.Glob("*.ts")
	for await(
		const path of
		glob.scan({
			cwd: srcPath,
			absolute: true,
		})
	) {
		srcEntrypoints.push(path)
	}
}

node_fs.rmSync(libPath.__dirname, { recursive: true, force: true })

const childProcessExec = node_util.promisify(node_childProcess.exec)

await Promise.all([

	Bun.build({
		entrypoints: [
			node_path.join(srcPath, "index.ts"),
		],
		external: ["react-native"],
		format: "cjs",
		outdir: libPath.commonjs,
		treeShaking: true,
	}),

	Bun
		.build({
			entrypoints: srcEntrypoints.filter(point => !point.endsWith("index.ts")),
			external: ["react-native"],
			format: "esm",
			outdir: libPath.module,
			splitting: true,
		})
		.then(() => {
			return node_fs.promises.copyFile(
				node_path.join(srcPath, "index.ts"),
				node_path.join(libPath.module, "index.js"),
			)
		}),

	childProcessExec(
		"bunx tsc"
			+ " --project tsconfig.react-native.json"
			+ " --noEmit false"
			+ " --emitDeclarationOnly"
			+ " --declarationMap"
			+ " --outDir ./lib/typescript",
		{
			cwd: packagePath,
		},
	),

])
