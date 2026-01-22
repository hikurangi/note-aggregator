import { PlatformError } from "@effect/platform/Error"
import { Effect } from "effect/Effect"

interface FileSystemReader {
	readDirectory: (directory: string) => Effect<Array<string>, PlatformError>,
}

interface FileReader {
	readFileString: (path: string) => Effect<string, PlatformError, never>
}

export const readDirectory = <T extends FileSystemReader>(fs: T, directory: string) => fs.readDirectory(directory)
export const getFilesWithExtension = (extension: string, files: Array<string>) => files.filter(file => file.endsWith(extension))
export const readFile = <T extends FileReader>(fs: T, filePath: string) => fs.readFileString(filePath)
