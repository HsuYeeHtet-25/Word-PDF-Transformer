import { execFile } from "child_process";
import fs from "fs/promises";
import libre from "libreoffice-convert";
import path from "path";
import { promisify } from "util";

const convertAsync = promisify(libre.convert);
const execFileAsync = promisify(execFile);

function getLibreOfficeCommand() {
  if (process.platform === "win32") {
    // Windows default installation path for LibreOffice
    return "C:\\Program Files\\LibreOffice\\program\\soffice.exe";
  }
  // Linux / macOS standard command
  return "libreoffice";
}

export async function convertWordToPdf(inputPath, outputPath) {
  const inputBuffer = await fs.readFile(inputPath);
  const pdfBuffer = await convertAsync(inputBuffer, ".pdf", undefined);
  await fs.writeFile(outputPath, pdfBuffer);
}

export async function convertPdfToWord(inputPath, outputPath) {
  const outDir = path.dirname(outputPath);
  const inputBaseName = path.basename(inputPath, path.extname(inputPath));
  const generatedPath = path.join(outDir, `${inputBaseName}.docx`);

  await execFileAsync(
    "libreoffice",
    [
      "--headless",
      "--infilter=writer_pdf_import",
      "--convert-to",
      "docx",
      "--outdir",
      outDir,
      inputPath,
    ],
    { timeout: 120000 }
  );

  try {
    await fs.access(generatedPath);
  } catch {
    throw new Error(
      "PDF to Word conversion failed. The PDF may be scanned, encrypted, or unsupported."
    );
  }

  if (generatedPath !== outputPath) {
    await fs.rename(generatedPath, outputPath);
  }
}
