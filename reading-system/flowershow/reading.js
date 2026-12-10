/* Essay mode for rufuspollock.com: the Reading System (ux-patterns/reading-system) on Flowershow.
   Add to a page's frontmatter:   scripts: /js/reading.js
   Options: list an option script before it (Flowershow drops query strings from script paths):
     /js/reading-chapters.js   red "Chapter N" label above each h2
   It adds the class rs-essay to <html> (styles are in custom.css) and turns footnotes into sidenotes:
   in the margin on wide screens, tap to open on phones. Without it the page still reads well.
   A Flowershow page script: safe to run many times, and it undoes itself on flowershow:page-leave. */
(() => {
  const me = document.currentScript;
  if (!me?.isConnected) return;
  const mdx = document.querySelector(".rendered-mdx:not(.is-plain)");
  if (!mdx || mdx.hasAttribute("data-rs-essay")) return;
  const given = window.__rsOptions || {};
  delete window.__rsOptions;   // options apply to this page only
  const opts = { has: (k) => !!given[k] };
  const html = document.documentElement;
  const added = [];      // nodes this script inserted
  const marked = [];     // [element, className] pairs this script set
  const mark = (el, cls) => { el.classList.add(cls); marked.push([el, cls]); };

  mdx.setAttribute("data-rs-essay", "");
  mark(html, "rs-essay");
  if (opts.has("chapters")) mark(html, "rs-chapters");
  if (opts.has("nodropcap")) mark(html, "rs-nodropcap");

  // footnotes -> sidenotes. The original markers are hidden, not removed, so Flowershow's own tree is left intact.
  const section = mdx.querySelector("section[data-footnotes], .footnotes");
  let made = 0;
  mdx.querySelectorAll("sup a[data-footnote-ref]").forEach((a) => {
    const id = decodeURIComponent((a.getAttribute("href") || "").slice(1));
    const li = id && document.getElementById(id);
    if (!li) return;
    const n = (a.textContent || "").trim();
    const body = li.cloneNode(true);
    body.querySelectorAll("a[data-footnote-backref]").forEach((b) => b.remove());
    body.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    const inner = body.innerHTML.replace(/^\s*<p>/, "").replace(/<\/p>\s*$/, "").replace(/<\/p>\s*<p>/g, "<br><br>").trim();
    const sn = document.createElement("span");
    sn.className = "rs-sn";
    const noteId = "rs-sn-" + (++made);
    sn.innerHTML = `<button type="button" class="rs-sn-ref" aria-expanded="false" aria-controls="${noteId}" aria-label="Note ${n}">${n}</button><span class="rs-sn-note" id="${noteId}" role="note"><span class="rs-sn-n">${n}</span> ${inner}</span>`;
    sn.querySelector("button").addEventListener("click", (e) => {
      const open = sn.classList.toggle("rs-open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });
    const sup = a.closest("sup");
    sup.after(sn);
    added.push(sn);
    mark(sup, "rs-sn-src");
  });
  if (made && section) { section.setAttribute("data-rs-sidenoted", ""); }

  // reading progress line under the navbar
  let bar = null;
  const update = () => {
    if (!bar) return;
    const r = mdx.getBoundingClientRect();
    const done = (window.innerHeight * 0.5 - r.top) / Math.max(1, r.height);
    bar.style.width = Math.min(100, Math.max(0, done * 100)) + "%";
  };
  if (!opts.has("noprogress")) {
    bar = document.createElement("div");
    bar.className = "rs-progress";
    document.body.appendChild(bar);
    added.push(bar);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  const leave = () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    document.removeEventListener("flowershow:page-leave", leave);
    added.forEach((el) => el.remove());
    marked.forEach(([el, cls]) => el.classList.remove(cls));
    if (section) section.removeAttribute("data-rs-sidenoted");
    mdx.removeAttribute("data-rs-essay");
  };
  document.addEventListener("flowershow:page-leave", leave);
})();
