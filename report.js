/* Staff report: one page, one renderer for the on-page view and the PDF. Synthetic demo data only. */
(function () {
  const css = `
  .rpt { --r-ink:#141b26; --r-muted:#5f6b7c; --r-line:#e4e9f0; --r-soft:#f5f8fc; --r-navy:#0f2a4a; --r-blue:#2f6fb2;
         --r-amber:#9a5600; --r-amber-bg:#fff3e0; --r-green:#1b7a45; --r-green-bg:#e6f5ec; --r-grey:#6b7686; --r-grey-bg:#eef1f5;
         font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--r-ink);
         font-size: 12.5px; line-height: 1.5; background: #fff; }
  .rpt * { box-sizing: border-box; }
  .rpt .r-top { display:flex; justify-content:space-between; align-items:center; gap:12px; font-size:10.5px; color:var(--r-muted);
                padding-bottom:12px; border-bottom:1px solid var(--r-line); }
  .rpt .r-badge { display:inline-flex; align-items:center; gap:6px; font-weight:700; color:#b42318; background:#fdecea;
                  border-radius:99px; padding:3px 10px; letter-spacing:.04em; font-size:10px; white-space:nowrap; }
  .rpt .r-badge::before { content:""; width:6px; height:6px; border-radius:50%; background:#e0564b; }
  .rpt .r-head { padding:20px 0 14px; }
  .rpt .r-kicker { font-size:10.5px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--r-blue); margin:0 0 6px; }
  .rpt h1 { font-size:26px; line-height:1.12; margin:0; letter-spacing:-.02em; color:var(--r-navy); }
  .rpt .r-sub { margin:6px 0 0; color:var(--r-muted); font-size:12.5px; }
  .rpt .r-sum { display:flex; flex-wrap:wrap; gap:6px 18px; background:var(--r-soft); border-radius:12px; padding:12px 16px; font-size:12.5px; }
  .rpt .r-sum b { font-size:17px; color:var(--r-navy); margin-right:4px; font-variant-numeric:tabular-nums; }
  .rpt h2 { font-size:11px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--r-navy);
            margin:22px 0 8px; padding-bottom:7px; border-bottom:2px solid var(--r-navy); }
  .rpt .r-find { display:grid; grid-template-columns:28px minmax(0,1fr); gap:12px; padding:12px 0; border-bottom:1px solid var(--r-line); break-inside:avoid; }
  .rpt .r-find:last-of-type { border-bottom:0; }
  .rpt .r-n { width:26px; height:26px; border-radius:8px; background:var(--r-navy); color:#fff; font-weight:700; display:grid; place-items:center; font-size:12px; }
  .rpt .r-find h3 { margin:2px 0 6px; font-size:13.5px; }
  .rpt blockquote { margin:0 0 8px; padding:1px 0 1px 12px; border-left:3px solid var(--r-blue); font-size:13px; line-height:1.45; color:#22324a; }
  .rpt .r-math { margin:0; font-size:12px; }
  .rpt .r-rule { display:inline-block; margin-top:4px; font-size:10.5px; font-weight:600; color:var(--r-amber); background:var(--r-amber-bg); border-radius:6px; padding:1px 8px; }
  .rpt .r-checks { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:28px; list-style:none; margin:0; padding:0; }
  .rpt .r-checks li { display:flex; justify-content:space-between; align-items:baseline; gap:10px; padding:6px 0; border-bottom:1px solid var(--r-line); }
  .rpt .r-checks small { display:block; color:var(--r-muted); font-size:10.5px; }
  .rpt .pill { flex:none; font-size:10px; font-weight:700; border-radius:99px; padding:2px 9px; white-space:nowrap; }
  .rpt .pill.flagged { color:var(--r-amber); background:var(--r-amber-bg); }
  .rpt .pill.clear { color:var(--r-green); background:var(--r-green-bg); }
  .rpt .pill.notrun { color:var(--r-grey); background:var(--r-grey-bg); }
  .rpt .r-stmt p { margin:0 0 6px; }
  .rpt .r-foot { margin-top:20px; padding-top:10px; border-top:1px solid var(--r-line); font-size:10.5px; color:var(--r-muted); }
  @media (max-width: 560px) {
    .rpt { font-size:12px; } .rpt h1 { font-size:22px; }
    .rpt .r-checks { grid-template-columns:minmax(0,1fr); }
    .rpt .r-top span:last-child { display:none; }
  }`;
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const label = { flagged: "Flagged", clear: "Clear", "not run": "Not run" };

  window.renderReport = function (s) {
    const x = s.simple;
    const count = (st) => x.checks.filter((c) => c[1] === st).length;
    const flagged = count("flagged"), notRun = count("not run");
    let h = `<article class="rpt">
      <div class="r-top"><span class="r-badge">SYNTHETIC DEMO</span><span>Made-up business, made-up numbers</span></div>
      <header class="r-head">
        <p class="r-kicker">Staff report</p>
        <h1>${esc(s.name)}</h1>
        <p class="r-sub">${esc(s.kind)} · ${esc(x.read)}</p>
      </header>
      <div class="r-sum">
        <span><b>12</b>checks</span><span><b>${flagged}</b>flagged</span>${notRun ? `<span><b>${notRun}</b>not run</span>` : ""}
        <span><b>${s.findings.length}</b>findings spoken to the client</span>
      </div>

      <h2>What the advisor told the client</h2>`;
    s.findings.forEach((f, i) => {
      const [math, rule] = x.math[i];
      h += `<section class="r-find"><div class="r-n">${i + 1}</div><div>
        <h3>${esc(f.h)}</h3>
        <blockquote>“${esc(f.said)}”</blockquote>
        <p class="r-math">${esc(math)}</p><span class="r-rule">${esc(rule)}</span>
      </div></section>`;
    });
    h += `
      <h2>All 12 checks</h2>
      <ul class="r-checks">${x.checks.map(([n, st, why]) =>
        `<li><span>${esc(n)}${why ? `<small>${esc(why)}</small>` : ""}</span><span class="pill ${st.replace(" ", "")}">${label[st]}</span></li>`).join("")}</ul>

      <h2>Statement check</h2>
      <div class="r-stmt">${x.statement.map((p) => `<p>${esc(p)}</p>`).join("")}</div>

      <p class="r-foot">Every number is worked out in code from the statements, never guessed. The advisor speaks up to 3 findings per check-in, in approved wording only. Synthetic demo: not financial advice. NYU Tandon · TMI Capstone.</p>
    </article>`;
    return h;
  };
})();
