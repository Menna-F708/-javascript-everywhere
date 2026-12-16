 
import fs from "node:fs/promises";
import path from "node:path";

export async function readJson(file, fallback) {
  try {
    const data = await fs.readFile(file, "utf-8");

    try {
      return JSON.parse(data);
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error(`Invalid JSON in file: ${file}`, {
          cause: error,
        });
      }

      throw error;
    }
  } catch (error) {
    if (error.code === "ENOENT") {
      return fallback;
    }

    throw error;
  }
}

export async function writeJsonAtomic(file, value) {
  const folder = path.dirname(file);

  await fs.mkdir(folder, { recursive: true });

  const tempFile = file + ".tmp";

  const data = JSON.stringify(value, null, 2);

  await fs.writeFile(tempFile, data, "utf-8");

  await fs.rename(tempFile, file);
}
