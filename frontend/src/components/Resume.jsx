import { useState, useRef } from "react";
import { FaFilePdf, FaDownload, FaUpload, FaExternalLinkAlt, FaCheckCircle } from "react-icons/fa";

export default function Resume() {
  const [pdfVersion, setPdfVersion] = useState(Date.now());
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  const resumeUrl = `/resume.pdf?v=${pdfVersion}`;

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setStatus({ type: "error", message: "Please select a valid PDF file (.pdf)." });
      return;
    }

    setUploading(true);
    setStatus({ type: "", message: "" });

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("http://localhost:5000/upload-resume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUrl: reader.result }),
        });

        const data = await res.json();
        if (res.ok && data.success) {
          setPdfVersion(Date.now());
          setStatus({ type: "success", message: "Resume PDF updated successfully!" });
        } else {
          setStatus({ type: "error", message: data.message || "Failed to upload PDF." });
        }
      } catch {
        setStatus({
          type: "error",
          message: "Backend server not reachable on port 5000. Start backend or replace frontend/public/resume.pdf directly.",
        });
      } finally {
        setUploading(false);
        e.target.value = "";
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <section id="resume" className="px-6 md:px-20 py-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 tracking-tight text-white">
          My <span className="text-indigo-400">Resume</span>
        </h2>
        <p className="text-center text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
          View or download my latest PDF resume, or upload an updated PDF anytime.
        </p>

        {/* LIGHT-ON-DARK CONTRAST EXECUTIVE CARD */}
        <div className="rounded-2xl bg-slate-100 text-slate-900 shadow-2xl border border-white/60 overflow-hidden">
          {/* TOP TOOLBAR */}
          <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200">
                <FaFilePdf className="text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Supriya_Vishwakarma_Resume.pdf</h3>
                <p className="text-xs text-slate-500">Official PDF Document</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition"
              >
                <FaExternalLinkAlt className="text-xs" />
                Open PDF
              </a>

              <a
                href={resumeUrl}
                download="Supriya_Vishwakarma_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
              >
                <FaDownload className="text-xs" />
                Download
              </a>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 text-slate-700 text-sm font-semibold transition disabled:opacity-50"
              >
                <FaUpload className="text-xs" />
                {uploading ? "Uploading..." : "Upload New PDF"}
              </button>
            </div>
          </div>

          {/* STATUS MESSAGE */}
          {status.message && (
            <div
              className={`px-6 py-3 text-sm font-medium flex items-center gap-2 border-b ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-rose-50 text-rose-700 border-rose-200"
              }`}
            >
              {status.type === "success" && <FaCheckCircle />}
              <span>{status.message}</span>
            </div>
          )}

          {/* EMBEDDED PDF PREVIEW */}
          <div className="bg-slate-200/70 p-4 md:p-6">
            <iframe
              key={pdfVersion}
              src={`${resumeUrl}#toolbar=0&navpanes=0`}
              title="Supriya Vishwakarma Resume PDF"
              className="w-full h-[640px] rounded-xl border border-slate-300 bg-white shadow-inner"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
