"use client";

import { useRef, useState } from "react";

const PRESETS = [20, 50, 100, 200];

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/jpeg", quality);
  });
}

async function compressToTarget(
  img: HTMLImageElement,
  targetBytes: number
): Promise<{ blob: Blob; quality: number; scale: number } | null> {
  let scale = 1;
  let bestBlob: Blob | null = null;
  let bestQuality = 0.5;

  for (let attempt = 0; attempt < 8; attempt++) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let low = 0.02;
    let high = 0.95;
    let result: Blob | null = null;
    let resultQuality = low;

    for (let i = 0; i < 8; i++) {
      const mid = (low + high) / 2;
      const blob = await canvasToBlob(canvas, mid);
      if (!blob) break;
      if (blob.size <= targetBytes) {
        result = blob;
        resultQuality = mid;
        low = mid;
      } else {
        high = mid;
      }
    }

    if (result) {
      bestBlob = result;
      bestQuality = resultQuality;
      break;
    }

    // Even the lowest quality is too big, shrink the image dimensions and try again
    scale *= 0.75;
    if (scale < 0.05) break;
  }

  if (!bestBlob) return null;
  return { blob: bestBlob, quality: bestQuality, scale };
}

export default function ImageKbCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [originalPreviewUrl, setOriginalPreviewUrl] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [targetKb, setTargetKb] = useState("50");
  const [customTarget, setCustomTarget] = useState(false);

  const [processing, setProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(f: File | null) {
    setError(null);
    setResultUrl(null);
    setResultSize(null);
    if (!f) {
      setFile(null);
      setOriginalPreviewUrl(null);
      return;
    }
    if (!f.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    setFile(f);
    setOriginalSize(f.size);
    setOriginalPreviewUrl(URL.createObjectURL(f));
  }

  async function runCompression() {
    if (!file) return;
    const target = Number(targetKb);
    if (!Number.isFinite(target) || target <= 0) {
      setError("Enter a valid target size in KB.");
      return;
    }
    setProcessing(true);
    setError(null);
    setResultUrl(null);
    setResultSize(null);
    try {
      const img = await loadImage(file);
      const targetBytes = target * 1024;
      const out = await compressToTarget(img, targetBytes);
      if (!out) {
        setError("Could not compress this image small enough. Try a smaller image or a higher target size.");
      } else {
        setResultUrl(URL.createObjectURL(out.blob));
        setResultSize(out.blob.size);
      }
    } catch {
      setError("Something went wrong reading this image. Try a different file.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div>
      <div
        className="flex min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-line bg-card p-6 text-center hover:border-sage"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0] ?? null);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />
        {file ? (
          <p className="text-sm text-ink">
            {file.name} ({(originalSize / 1024).toFixed(0)} KB). Click or drop to replace.
          </p>
        ) : (
          <p className="text-sm text-ink-soft">
            Click to choose an image, or drag and drop it here. Processing happens in your browser, nothing is uploaded.
          </p>
        )}
      </div>

      {originalPreviewUrl && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Original</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={originalPreviewUrl}
              alt="Original upload"
              className="mt-2 max-h-64 w-full rounded-lg border border-line object-contain"
            />
            <p className="mt-1 text-xs text-ink-soft">{(originalSize / 1024).toFixed(1)} KB</p>
          </div>
          {resultUrl && (
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Compressed</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resultUrl}
                alt="Compressed result"
                className="mt-2 max-h-64 w-full rounded-lg border border-line object-contain"
              />
              <p className="mt-1 text-xs text-ink-soft">{((resultSize ?? 0) / 1024).toFixed(1)} KB</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Target file size</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRESETS.map((kb) => (
            <button
              key={kb}
              onClick={() => {
                setCustomTarget(false);
                setTargetKb(String(kb));
              }}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                !customTarget && targetKb === String(kb)
                  ? "border-sage-deep bg-sage-deep text-paper"
                  : "border-line text-ink-soft hover:border-sage"
              }`}
            >
              {kb} KB
            </button>
          ))}
          <button
            onClick={() => setCustomTarget(true)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
              customTarget
                ? "border-sage-deep bg-sage-deep text-paper"
                : "border-line text-ink-soft hover:border-sage"
            }`}
          >
            Custom
          </button>
          {customTarget && (
            <input
              type="number"
              min="1"
              value={targetKb}
              onChange={(e) => setTargetKb(e.target.value)}
              placeholder="KB"
              className="w-24 rounded border border-line bg-card px-3 py-1.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage"
            />
          )}
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={runCompression}
          disabled={!file || processing}
          className="rounded-lg bg-sage-deep px-6 py-2.5 font-mono text-xs uppercase tracking-wide text-paper hover:opacity-90 disabled:opacity-40"
        >
          {processing ? "Compressing…" : `Compress to under ${targetKb} KB`}
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-ink">{error}</p>}

      {resultUrl && resultSize !== null && (
        <div className="mt-6 rounded-lg border border-line bg-card p-5">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Result</p>
          <p className="mt-1 font-display text-3xl text-ink">{(resultSize / 1024).toFixed(1)} KB</p>
          <p className="mt-1 text-xs text-ink-soft">
            Reduced from {(originalSize / 1024).toFixed(1)} KB, a{" "}
            {Math.round((1 - resultSize / originalSize) * 100)}% reduction.
          </p>
          <a
            href={resultUrl}
            download={file ? `compressed-${file.name.replace(/\.[^/.]+$/, "")}.jpg` : "compressed.jpg"}
            className="mt-4 inline-block rounded-lg bg-sage-deep px-6 py-2.5 font-mono text-xs uppercase tracking-wide text-paper hover:opacity-90"
          >
            Download compressed image
          </a>
        </div>
      )}
    </div>
  );
}
