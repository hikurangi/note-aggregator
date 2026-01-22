import { NodeContext, NodePath, NodeRuntime } from "@effect/platform-node"
import { Path } from "@effect/platform"
import { FileSystem } from "@effect/platform"
import { Array, Console, Effect } from "effect"

import { DIRECTORY, FILE_EXTENSION, OUTPUT_FILE } from "./constants"
import { getFilesWithExtension, readDirectory, readFile } from "./ingest"

const program = Effect.gen(function* () {
	// TODO: should I push this lower?
	const fs = yield* FileSystem.FileSystem
	const path = yield* Path.Path
	// 1. read folder contents
	const directoryContents = yield* readDirectory(fs, DIRECTORY)
	// Array<String>

	// 2. filter for the file type we're after
	const filesWithExtension = getFilesWithExtension(FILE_EXTENSION, directoryContents)

	// 3. read each file
	const fileContents = yield* Effect.forEach(filesWithExtension, file => readFile(fs, path.join(DIRECTORY, file)))

	const combined = Array.zip(filesWithExtension, fileContents)
	
	yield* Console.log({
		directoryContents,
		filesWithExtension,
		fileContents,
		combined
	});
})

NodeRuntime.runMain(program.pipe(Effect.provide(NodeContext.layer)))

