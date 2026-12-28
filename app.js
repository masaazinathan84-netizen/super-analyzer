"use strict";


/* ================================
   SUPER ANALYZER APP
================================ */


const navButtons =
  document.querySelectorAll(".nav-btn");


const pages =
  document.querySelectorAll(".page");


const splash =
  document.getElementById("appSplash");


const runButton =
  document.getElementById("globalAnalyze");


const consensus =
  document.getElementById("consensus");


const bias =
  document.getElementById("bias");


const analysisText =
  document.getElementById("analysisText");


/* ================================
   SPLASH SCREEN
================================ */

window.addEventListener(
  "load",
  () => {

    setTimeout(
      () => {

        if (splash) {
          splash.classList.add("hidden");
        }

      },
      1700
    );

  }
);


/* ================================
   NAVIGATION
================================ */

navButtons.forEach(
  (button) => {

    button.addEventListener(
      "click",
      () => {

        const section =
          button.dataset.section;


        if (!section) {
          return;
        }


        navButtons.forEach(
          (item) => {
            item.classList.remove(
              "active"
            );
          }
        );


        pages.forEach(
          (page) => {
            page.classList.remove(
              "active"
            );
          }
        );


        button.classList.add(
          "active"
        );


        const target =
          document.getElementById(
            section
          );


        if (target) {
          target.classList.add(
            "active"
          );
        }


        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

      }
    );

  }
);


/* ================================
   CHART ANALYSIS
================================ */

if (runButton) {
  runButton.addEventListener("click", () => {
    const analystNav = document.querySelector('[data-section="analyst"]');
    if (analystNav) analystNav.click();
    const upload = document.getElementById("chartImageInput");
    if (upload) upload.focus();
    if (analysisText) {
      analysisText.textContent =
        "Upload a chart in Chart Intelligence to request an AI vision analysis. Live market scanning is not enabled until a market-data provider is configured.";
    }
  });
}

if (window.ChartUploadController) {
  window.ChartUploadController.initialize();
} else {
  console.error("Chart upload controller did not load.");
}


/* ================================
   APP INITIALIZATION
================================ */

function initializeSuperAnalyzer() {

  console.log(
    "Super Analyzer initialized."
  );

  console.log(
    "Premium interface loaded."
  );

  console.log(
    "AI architecture ready."
  );

}


initializeSuperAnalyzer();
