/* Essay mode option: red "Chapter N" label above each h2. List it before reading.js:
   scripts:
     - /js/reading-chapters.js
     - /js/reading.js
   (Flowershow drops query strings from script paths, so options are separate files.) */
(() => { if (!document.currentScript?.isConnected) return; window.__rsOptions = Object.assign(window.__rsOptions || {}, { chapters: true }); })();
