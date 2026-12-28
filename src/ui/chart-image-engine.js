"use strict";

/*
 * The Android APK runs from the device, not from the Render website.
 * Keep this URL pointed at the deployed Super Analyzer backend.
 */
const SUPER_ANALYZER_API_BASE =
  "https://super-analyzer.onrender.com";

const ChartImageEngine = {
  maxBytes: 10 * 1024 * 1024,
  allowedTypes: ["image/jpeg", "image/png", "image/webp"],

  async prepareImage(file) {
    if (!file || !this.allowedTypes.includes(file.type)) {
      throw new Error("Choose a JPG, PNG or WebP chart image.");
    }
    if (file.size > this.maxBytes) {
      throw new Error("Chart image must be 10 MB or smaller.");
    }
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read the selected image."));
      reader.readAsDataURL(file);
    });
    if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:")) {
      throw new Error("The selected image could not be prepared.");
    }
    return { name: file.name, type: file.type, size: file.size, dataUrl };
  },

  async checkServer() {
    const response = await fetch(
      `${SUPER_ANALYZER_API_BASE}/api/health`,
      { method: "GET" }
    );
    if (!response.ok) {
      throw new Error("Super Analyzer's hosted AI server is not responding.");
    }
    return response.json();
  },

  async analyze(image, context = {}) {
    let response;
    try {
      response = await fetch(
        `${SUPER_ANALYZER_API_BASE}/api/vision/chart-analysis`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image, context })
        }
      );
    } catch {
      throw new Error("Cannot reach the Super Analyzer server. Check the internet connection and server deployment.");
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new Error("The analysis server returned an invalid response.");
    }
    if (!response.ok) {
      throw new Error(payload.error || `Chart analysis failed (HTTP ${response.status}).`);
    }
    if (!payload || payload.success !== true || typeof payload.analysis !== "string") {
      throw new Error("The analysis server returned an incomplete result.");
    }
    return payload;
  }
};

if (typeof window !== "undefined") window.ChartImageEngine = ChartImageEngine;
if (typeof module !== "undefined" && module.exports) module.exports = ChartImageEngine;
