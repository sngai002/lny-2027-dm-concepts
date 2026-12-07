/* Shared breadcrumb + prev/next for every mockup page. Hidden inside index thumbnails. */
(function () {
  if (window.self !== window.top) return;

  var rounds = [
    { index: "index.html", label: "Concepts", pages: [
      ["1-shan-top-fold.html", "1 Top Fold 譱"],
      ["2a-three-goats-herd-on-the-hill.html", "2A Herd on the Hill"],
      ["2b-three-goats-three-doors.html", "2B Three Doors"],
      ["3a-kindness-hidden-goat.html", "3A Hidden Goat"],
      ["3b-kindness-grows.html", "3B Kindness Grows"],
      ["4-shan-seal-fold.html", "4 Seal Fold 譱"],
      ["5-shan-gatefold.html", "5 Gate Fold 譱"] ]}
  ];

  var file = decodeURIComponent(location.pathname.split("/").pop());
  var round, i = -1;
  rounds.forEach(function (r) { r.pages.forEach(function (p, k) { if (p[0] === file) { round = r; i = k; } }); });
  if (!round) return;

  var prev = round.pages[(i - 1 + round.pages.length) % round.pages.length];
  var next = round.pages[(i + 1) % round.pages.length];

  var css = document.createElement("style");
  css.textContent =
    ".lny-nav{position:fixed;top:12px;left:12px;z-index:2147483000;display:flex;align-items:center;gap:2px;" +
    "padding:4px;border-radius:999px;background:rgba(251,248,243,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);" +
    "box-shadow:0 1px 0 rgba(24,28,98,.06),0 8px 24px -12px rgba(24,28,98,.35);font:500 12px/1 'PF Din Text',Arial,sans-serif;letter-spacing:.02em}" +
    ".lny-nav a{color:var(--ntu-blue,#181C62);text-decoration:none;padding:8px 12px;border-radius:999px;white-space:nowrap}" +
    ".lny-nav a:hover{background:rgba(24,28,98,.07)}" +
    ".lny-nav a:focus-visible{outline:2px solid var(--ntu-blue,#181C62);outline-offset:1px}" +
    ".lny-nav .sep{color:rgba(24,28,98,.3);padding:0 2px}" +
    ".lny-nav .cur{padding:8px 10px;color:var(--ntu-blue,#181C62);font-weight:700;white-space:nowrap}" +
    ".lny-nav .arrow{padding:8px 10px;font-size:14px}" +
    "@media (max-width:720px){.lny-nav .round{display:none}}";
  document.head.appendChild(css);

  var nav = document.createElement("nav");
  nav.className = "lny-nav";
  nav.setAttribute("aria-label", "Mockup navigation");
  nav.innerHTML =
    '<a href="' + round.index + '" title="Back to overview">← All</a>' +
    '<span class="sep">/</span>' +
    '<a class="round" href="' + round.index + '">' + round.label + '</a>' +
    '<span class="sep round">/</span>' +
    '<span class="cur" aria-current="page">' + round.pages[i][1] + '</span>' +
    '<a class="arrow" href="' + prev[0] + '" title="Previous: ' + prev[1] + '" aria-label="Previous: ' + prev[1] + '">‹</a>' +
    '<a class="arrow" href="' + next[0] + '" title="Next: ' + next[1] + '" aria-label="Next: ' + next[1] + '">›</a>';
  document.body.appendChild(nav);
})();
