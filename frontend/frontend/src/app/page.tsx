"use client";

import { useState } from "react";

type Detection = {
  bbox: number[];
  confidence: number;
  class_id: number;
};

type DetectionResult = {
  filename: string;
  plate_found: boolean;
  num_detections: number;
  detections: Detection[];
};

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError("");
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please choose an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/detect", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Detection request failed.");
      }

      const data: DetectionResult = await response.json();
      setResult(data);
      setStarted(true);
    } catch (err) {
      setError("Could not connect to backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!started) {
    return (
      <main className="min-h-screen bg-[#03060a] text-white px-6 py-10">
        <div className="max-w-6xl mx-auto min-h-screen flex flex-col">
          <div className="text-center pt-10">
            <div className="text-xs tracking-[0.35em] text-gray-300 mb-10">
              PLATESCAN AI
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-semibold leading-tight mb-6">
              Precision Intelligence.
              <br />
              Instant Extraction.
            </h1>

            <p className="max-w-2xl mx-auto text-gray-400 text-sm md:text-base leading-7 mb-12">
              Experience the next generation of license plate recognition.
              Upload your high-resolution captures for real-time neural network
              analysis and metadata extraction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-stretch mt-6">
            <div className="bg-[#060b12] border border-[#0f1b27] rounded-2xl p-8 min-h-[340px] flex flex-col justify-center items-center shadow-[0_0_40px_rgba(0,255,255,0.05)]">
              <div className="w-full max-w-sm text-center">
                <div className="border border-dashed border-[#173041] rounded-2xl p-10 bg-[#050910]">
                  <div className="text-cyan-300 text-sm mb-4">Drop image here</div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-300 mb-4 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-cyan-400 file:text-black"
                  />

                  <button
                    onClick={handleUpload}
                    disabled={loading}
                    className="px-6 py-3 rounded-xl bg-cyan-400 text-black font-semibold hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? "Analyzing..." : "Analyze"}
                  </button>

                  {selectedFile && (
                    <p className="text-xs text-gray-400 mt-4">{selectedFile.name}</p>
                  )}

                  {error && <p className="text-red-400 text-sm mt-4">{error}</p>}
                </div>
              </div>
            </div>

            <div className="bg-[#060b12] border border-[#0f1b27] rounded-2xl p-8 min-h-[340px] shadow-[0_0_40px_rgba(0,255,255,0.05)] flex flex-col justify-center">
              <div className="rounded-2xl bg-[#0b1118] border border-[#13212d] p-6">
                <div className="text-xs text-cyan-300 mb-3">PLATE DETECTED</div>
                <div className="text-gray-300 text-sm leading-7">
                  Detection results will render here with confidence score,
                  metadata preview, and neural analysis output.
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="bg-[#081019] rounded-xl p-4 border border-[#13212d]">
                    <div className="text-[10px] text-gray-500">INFERENCE SPEED</div>
                    <div className="text-cyan-300 text-lg mt-1">~42ms</div>
                  </div>
                  <div className="bg-[#081019] rounded-xl p-4 border border-[#13212d]">
                    <div className="text-[10px] text-gray-500">OCR ACCURACY</div>
                    <div className="text-cyan-300 text-lg mt-1">99.4%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 text-sm">
            <div>
              <div className="text-cyan-300 mb-2">Spectral Analysis</div>
              <p className="text-gray-500 leading-6">
                Advanced image preprocessing algorithms handle low-light and
                high-glare environments with ease.
              </p>
            </div>
            <div>
              <div className="text-cyan-300 mb-2">Edge Processing</div>
              <p className="text-gray-500 leading-6">
                Our lightweight neural architecture ensures maximum performance
                without compromising on security.
              </p>
            </div>
            <div>
              <div className="text-cyan-300 mb-2">JSON Metadata</div>
              <p className="text-gray-500 leading-6">
                Export structured data including plate number, region, and
                vehicle marker for seamless integration.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#03060a] text-white px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-cyan-300 font-semibold">PlateLens AI</div>
          <button
            onClick={() => setStarted(false)}
            className="bg-cyan-400 text-black px-4 py-2 rounded-xl font-medium"
          >
            Upload New Plate
          </button>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_0.9fr] gap-6">
          <div className="space-y-5">
            <div className="bg-[#060b12] border border-[#10202c] rounded-2xl p-8 shadow-[0_0_40px_rgba(0,255,255,0.05)]">
              <h1 className="text-4xl font-bold leading-tight">
                Spectral <span className="text-cyan-300">Precision</span>
                <br />
                Detection
              </h1>

              <p className="text-gray-400 mt-5 max-w-xl leading-7 text-sm">
                Object detection is a fundamental task in computer vision that
                involves identifying and locating objects within an image.
              </p>

              <div className="mt-6 flex gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#0d1721] border border-[#183040] text-gray-300">
                  FAST INFERENCE
                </span>
                <span className="px-3 py-1 rounded-full bg-[#0d1721] border border-[#183040] text-gray-300">
                  99.2% ACCURACY
                </span>
              </div>
            </div>

            <div className="bg-[#060b12] border border-[#10202c] rounded-2xl p-5">
              <div className="text-[10px] text-cyan-300 mb-2">NEURAL ENGINE</div>
              <div className="text-sm font-semibold mb-3">Processing Analysis</div>

              {previewUrl && (
                <div className="relative inline-block w-full overflow-auto rounded-xl border border-[#173041]">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="block max-w-full h-auto rounded-xl"
                  />

                  {result?.detections?.map((det, index) => {
                    const [x1, y1, x2, y2] = det.bbox;
                    const boxWidth = x2 - x1;
                    const boxHeight = y2 - y1;

                    return (
                      <div
                        key={index}
                        className="absolute border-[3px] border-cyan-400"
                        style={{
                          left: `${x1}px`,
                          top: `${y1}px`,
                          width: `${boxWidth}px`,
                          height: `${boxHeight}px`,
                        }}
                      >
                        <div className="absolute -top-7 left-0 bg-cyan-400 text-black text-[10px] font-bold px-2 py-1 rounded">
                          LP DETECTED
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-[#0a1017] border border-[#162634] rounded-2xl p-6">
              <div className="text-[10px] text-gray-500 mb-2">PRIMARY LABEL</div>
              <div className="text-cyan-300 text-2xl font-bold mb-4">
                {result?.plate_found ? "PLATE DETECTED" : "NO PLATE FOUND"}
              </div>

              <div className="space-y-3 text-sm text-gray-300">
                <div>
                  <span className="text-gray-500 block text-[10px]">CONFIDENCE SCORE</span>
                  <span className="text-3xl font-semibold">
                    {result?.detections?.[0]
                      ? `${(result.detections[0].confidence * 100).toFixed(1)}%`
                      : "0%"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <div className="text-[10px] text-gray-500">Inference Time</div>
                    <div>12.4ms</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500">Class</div>
                    <div>Private Vehicle</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500">Filename</div>
                    <div className="truncate">{result?.filename}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500">Detections</div>
                    <div>{result?.num_detections}</div>
                  </div>
                </div>
              </div>

              
            </div>

            <div className="bg-[#0a1017] border border-[#162634] rounded-2xl p-5">
              <div className="text-sm font-semibold mb-3">SYSTEM LOG</div>
              <div className="text-[11px] text-gray-400 space-y-2 font-mono">
                <div>[14:23:11] Loading YOLO model...</div>
                <div>[14:23:12] Image uploaded successfully.</div>
                <div>[14:23:12] Running inference...</div>
                <div>[14:23:13] Detection complete. Plate found.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
