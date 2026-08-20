import express from "express";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";
import upload from "../middleware/upload.js";
import { convertPdfToWord, convertWordToPdf } from "../services/converter.js";
import { compressPdf } from "../services/compress.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, "..", "output");

const router = express.Router();

async function cleanupFiles(...filePaths) {
  await Promise.all(
    filePaths.map(async (filePath) => {
      if (!filePath) return;
      try {
        await fs.unlink(filePath);
      } catch {
        // ignore missing files
      }
    })
  );
}

router.post("/word-to-pdf", upload.single("file"), async (req, res, next) => {
  const uploadedPath = req.file?.path;
  let convertedPath = null;
  let compressedPath = null;

  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    if (![".doc", ".docx"].includes(ext)) {
      return res.status(400).json({ error: "Please upload a .doc or .docx file" });
    }

    convertedPath = path.join(outputDir, `${uuidv4()}.pdf`);
    await convertWordToPdf(uploadedPath, convertedPath);

    compressedPath = path.join(outputDir, `${uuidv4()}-compressed.pdf`);
    await compressPdf(convertedPath, compressedPath);

    const pdfBuffer = await fs.readFile(compressedPath);
    const baseName = path.basename(req.file.originalname, ext);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${baseName}.pdf"`,
    });
    res.send(pdfBuffer);
  } catch (error) {
    next(error);
  } finally {
    await cleanupFiles(uploadedPath, convertedPath, compressedPath);
  }
});

router.post("/pdf-to-word", upload.single("file"), async (req, res, next) => {
  const uploadedPath = req.file?.path;
  let convertedPath = null;

  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    if (ext !== ".pdf") {
      return res.status(400).json({ error: "Please upload a .pdf file" });
    }

    convertedPath = path.join(outputDir, `${uuidv4()}.docx`);
    await convertPdfToWord(uploadedPath, convertedPath);

    const docxBuffer = await fs.readFile(convertedPath);
    const baseName = path.basename(req.file.originalname, ext);

    res.set({
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${baseName}.docx"`,
    });
    res.send(docxBuffer);
  } catch (error) {
    next(error);
  } finally {
    await cleanupFiles(uploadedPath, convertedPath);
  }
});

export default router;
