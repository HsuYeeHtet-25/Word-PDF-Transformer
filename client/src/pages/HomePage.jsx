import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const MODES = {
  WORD_TO_PDF: "word-to-pdf",
  PDF_TO_WORD: "pdf-to-word",
};

export default function HomePage() {
  const [mode, setMode] = useState(MODES.WORD_TO_PDF);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("");
  const fileInputRef = useRef(null);

  const isWordToPdf = mode === MODES.WORD_TO_PDF;
  const accept = isWordToPdf ? ".doc,.docx" : ".pdf";
  const endpoint = isWordToPdf
    ? "/api/convert/word-to-pdf"
    : "/api/convert/pdf-to-word";

  function resetDownload() {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl(null);
    setDownloadName("");
  }

  function handleModeChange(newMode) {
    setMode(newMode);
    setFile(null);
    setError("");
    resetDownload();
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFileChange(e) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setError("");
    resetDownload();
  }

  function handleDrop(e) {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      setFile(dropped);
      setError("");
      resetDownload();
    }
  }

  async function handleConvert() {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError("");
    resetDownload();

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Conversion failed. Please try again.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const disposition = response.headers.get("Content-Disposition");
      let filename = isWordToPdf ? "converted.pdf" : "converted.docx";
      if (disposition) {
        const match = disposition.match(/filename="(.+)"/);
        if (match) filename = match[1];
      }

      setDownloadUrl(url);
      setDownloadName(filename);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-base-200">
      <nav className="navbar bg-base-100 shadow-sm px-6">
        <div className="flex-1">
          <Link to="/" className="text-xl font-bold text-primary">
            DocConvert
          </Link>
        </div>
        <div className="flex-none">
          <Link to="/" className="btn btn-ghost btn-sm">
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-center mb-2">
          Document Converter
        </h1>
        <p className="text-center text-base-content/60 mb-8">
          Choose a direction, upload your file, and download the result.
        </p>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body gap-6">
            {/* Mode Toggle */}
            <div className="flex justify-center">
              <div className="join">
                <button
                  className={`join-item btn ${isWordToPdf ? "btn-primary" : "btn-outline"}`}
                  onClick={() => handleModeChange(MODES.WORD_TO_PDF)}
                >
                  Word → PDF
                </button>
                <button
                  className={`join-item btn ${!isWordToPdf ? "btn-secondary" : "btn-outline"}`}
                  onClick={() => handleModeChange(MODES.PDF_TO_WORD)}
                >
                  PDF → Word
                </button>
              </div>
            </div>

            {/* File Drop Zone */}
            <div
              className="border-2 border-dashed border-base-300 rounded-xl p-10 text-center cursor-pointer hover:border-primary transition-colors"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept={accept}
                className="hidden"
                onChange={handleFileChange}
              />
              <div className="text-5xl mb-3">{isWordToPdf ? "📝" : "📄"}</div>
              <p className="font-medium">
                {file ? file.name : "Click or drag & drop your file here"}
              </p>
              <p className="text-sm text-base-content/50 mt-1">
                {isWordToPdf
                  ? "Accepts .doc and .docx files (max 25 MB)"
                  : "Accepts .pdf files (max 25 MB)"}
              </p>
            </div>

            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}

            {/* Convert Button */}
            <button
              className="btn btn-primary btn-block"
              onClick={handleConvert}
              disabled={!file || loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Converting{isWordToPdf ? " & Compressing" : ""}...
                </>
              ) : (
                `Convert to ${isWordToPdf ? "PDF" : "Word"}`
              )}
            </button>

            {/* Download Button */}
            {downloadUrl && (
              <div className="flex flex-col items-center gap-3 pt-2">
                <div className="alert alert-success">
                  <span>
                    Conversion complete
                    {isWordToPdf ? " — PDF compressed and ready!" : "!"}
                  </span>
                </div>
                <a
                  href={downloadUrl}
                  download={downloadName}
                  className="btn btn-success btn-lg gap-2"
                >
                  ⬇ Download {isWordToPdf ? "PDF" : "Word"} File
                </a>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
