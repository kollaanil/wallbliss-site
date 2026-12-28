/* WallBliss admin — screens for design originals (engine: assets/originals.js).
   • Designs page: a folder bar (connect / status / storage), a "Missing originals" filter, and a small
     status on every design picture (Original saved · Saving 64% · No original · …).
   • Edit design: an "Original file (for printing)" box: open it in Drive, replace it, or attach one,
     with a side-by-side check before anything is uploaded. */
(function () {
  "use strict";
  var O = window.WBOriginals, A = window.WBAdmin;
  if (!O || !A) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = A.esc;

  var css = document.createElement("style");
  css.textContent =
    ".og-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 8px 8px 14px;min-height:46px;border-radius:999px;background:var(--surface);border:1px solid var(--line-strong);font-size:.9rem;cursor:pointer;color:var(--ink-2)}" +
    ".og-bar:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.og-bar b{color:var(--ink)}" +
    ".og-l{display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".og-mini{display:inline-block;width:52px;height:4px;border-radius:4px;background:var(--line);overflow:hidden;flex:none}.og-mini i{display:block;height:100%;background:#1F6E6A;transition:width .3s}" +
    ".og-go{font-weight:700;color:var(--muted);padding:0 8px;font-size:1.1rem}.og-miss{font-weight:700;color:#A2531B;white-space:nowrap;padding-right:6px}" +
    ".og-act{border:0;border-radius:999px;background:var(--ink);color:#fff;font:700 .82rem var(--font-body);padding:8px 13px;min-height:34px;cursor:pointer;white-space:nowrap;flex:none}" +
    ".og-bar.up{background:#EEF7F6;border-color:#9CC9C4}.og-bar.warn{background:#FFF3E6;border-color:#E8B98A}.og-bar.bad{background:#FDEEEE;border-color:#E7A3A3}.og-bar.bad .og-act{background:#B42318}" +
    ".og-tip{font-size:.84rem;color:var(--muted);background:var(--surface);border:1px dashed var(--line-strong);border-radius:10px;padding:8px 12px;margin:0}" +
    ".og-sheet{border:0;padding:0;background:transparent;max-width:none;max-height:none;width:100%;height:100%;margin:0;inset:0}" +
    ".og-sheet::backdrop{background:rgba(30,27,24,.45)}" +
    ".ogs-in{position:fixed;left:0;right:0;bottom:0;max-height:86vh;overflow:auto;background:var(--surface);border-radius:20px 20px 0 0;padding:8px 18px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(0,0,0,.2);font-size:.9rem}" +
    "@media (min-width:700px){.ogs-in{left:50%;right:auto;bottom:auto;top:50%;transform:translate(-50%,-50%);width:min(480px,92vw);border-radius:18px;padding:16px 20px 20px}.ogs-grab{display:none}}" +
    ".ogs-grab{width:40px;height:5px;border-radius:5px;background:var(--line-strong);margin:0 auto 10px}" +
    ".ogs-h{display:flex;justify-content:space-between;align-items:center}.ogs-h b{font:700 1.2rem var(--font-display,Georgia)}.ogs-close{border:0;background:none;font-size:1.6rem;line-height:1;color:var(--muted);cursor:pointer;padding:4px 8px}" +
    ".ogs-meta{color:var(--muted);font-size:.8rem;margin:2px 0 0;overflow-wrap:anywhere}" +
    ".ogs-sec{font:700 .7rem var(--font-body);letter-spacing:.1em;color:var(--muted);margin:16px 0 4px}" +
    ".ogs-job{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.ogs-job img,.ogs-ph{width:40px;height:40px;border-radius:8px;object-fit:cover;background:var(--wall);flex:none}" +
    ".ogs-job .t{flex:1;min-width:0;display:grid;gap:3px}.ogs-job .t b{font-size:.88rem;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ogs-job .t small{color:var(--muted);font-size:.78rem}.ogs-job.bad .og-prog i{background:#B42318}" +
    ".ogs-list{max-height:44vh;overflow:auto;overscroll-behavior:contain;margin-top:6px}.ogs-all{display:block;margin-top:2px}" +
    ".ogs-job.now{background:#EEF7F6;margin:0 -8px;padding:8px;border-radius:10px;border-top-color:transparent}" +
    ".ogs-job.done .t b{color:var(--ink-2)}.ogs-ok{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;background:#E3F3EA;color:#1A7F4B;font-weight:800}" +
    ".ogs-x{border:1px solid var(--line-strong);background:var(--surface);border-radius:50%;width:32px;height:32px;flex:none;cursor:pointer;color:var(--muted);font-size:.85rem}" +
    ".ogs-row{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.ogs-row b{color:var(--ink)}.ogs-stor{display:block;margin-top:6px}.ogs-stor.warn i{background:#D97706}.ogs-stor.bad i{background:#B42318}" +
    ".ogs-btns{display:flex;gap:8px;margin-top:10px}.ogs-btns:empty{display:none}.ogs-btns .og-btn{flex:1;min-height:44px}" +
    ".ogs-note{margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--surface-2);font-size:.85rem}.ogs-note.warn{background:#FFF3E6}.ogs-note.bad{background:#FDEEEE;color:#8A1C12}" +
    ".ogs-tip{font-size:.8rem;color:var(--muted);margin:6px 0 0}" +
    ".ogs-links{margin-top:12px;display:grid}.ogs-links button{display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;border:0;border-top:1px solid var(--line);background:none;padding:12px 2px;font:600 .9rem var(--font-body);color:var(--ink);cursor:pointer}" +
    ".ogs-links button small{display:block;font-weight:400;color:var(--muted);font-size:.76rem;margin-top:2px}.ogs-links .red{color:#B42318}" +
    ".og-btn{border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);border-radius:999px;padding:8px 14px;font:700 .84rem var(--font-body);cursor:pointer;min-height:38px}" +
    ".og-btn.pri{background:var(--ink);color:#fff;border-color:var(--ink)}.og-btn:disabled{opacity:.6;cursor:wait}" +
    ".og-more{position:relative}.og-more summary{list-style:none;cursor:pointer}.og-more summary::-webkit-details-marker{display:none}" +
    ".og-more[open] .og-menu{display:grid}.og-menu{display:none;position:absolute;right:0;top:calc(100% + 6px);z-index:30;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 30px -10px rgba(36,27,20,.3);padding:6px;min-width:220px}" +
    ".og-menu button{border:0;background:none;text-align:left;padding:10px 12px;border-radius:8px;font:600 .88rem var(--font-body);color:var(--ink);cursor:pointer}.og-menu button:hover{background:var(--surface-2)}" +
    ".oc{position:absolute;left:8px;bottom:8px;z-index:3;font:700 .7rem/1 var(--font-body);padding:5px 8px;border-radius:999px;background:rgba(255,253,249,.95);box-shadow:0 2px 8px rgba(0,0,0,.15);pointer-events:none;white-space:nowrap}" +
    ".oc.saved{color:#1B6B4A}.oc.missing,.oc.trash,.oc.failed{color:#9A4A00;background:#FFF3DC}.oc.uploading,.oc.queued,.oc.wifi{color:#0F6B6E}" +
    ".og-sec{border:1px solid var(--line-strong);border-radius:12px;padding:12px 14px;display:grid;gap:10px;background:var(--surface-2)}" +
    ".og-sec.warn{border-style:dashed;background:#FFFBF2;border-color:#E9C98B}.og-sec .t{font-weight:700;color:var(--ink);font-size:.92rem}.og-sec.warn .t{color:#9A4A00}" +
    ".og-sec.drag{outline:2px dashed var(--accent);outline-offset:3px}" +
    ".og-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.og-row .grow{flex:1;min-width:180px;font-size:.88rem}.og-row .grow b{display:block;color:var(--ink);overflow-wrap:anywhere}.og-row .grow small{color:var(--muted)}" +
    ".og-prog{height:6px;border-radius:3px;background:var(--line);overflow:hidden}.og-prog i{display:block;height:100%;background:var(--accent);transition:width .3s}" +
    ".og-cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px}.og-cmp figure{margin:0;display:grid;gap:4px}.og-cmp .bx{aspect-ratio:4/3;border-radius:10px;overflow:hidden;background:var(--wall);display:grid;place-items:center;color:var(--muted);font-size:.8rem;text-align:center;padding:6px}" +
    ".og-cmp img{width:100%;height:100%;object-fit:contain}.og-cmp figcaption{font-size:.78rem;color:var(--muted)}" +
    ".og-dup{font-size:.84rem;color:#9A4A00;background:#FFF3DC;border-radius:8px;padding:8px 10px}";
  document.head.appendChild(css);

  /* ---------------- Designs page: folder bar + filter chip ---------------- */
  var tb = $('[data-pane="designs"] .toolbar'), bar = document.createElement("div");
  bar.className = "og-bar"; bar.id = "og-bar"; tb.parentNode.insertBefore(bar, tb);
  var chips = $(".chips", tb), chip = document.createElement("button");
  chip.className = "fchip"; chip.type = "button"; chip.dataset.df = "noorig"; chip.hidden = true; chips.appendChild(chip);
  chip.onclick = function () { A.setFilter("noorig"); };

  function design(code) { return A.designs().filter(function (x) { return x.code === code; })[0] || null; }
  /* designs marked "no original needed" (low-res uploads) don't count as missing */
  function skipped(code) { var d = design(code); return !!(d && d.noOrig) && !O.has(code); }
  function codes() { return A.designs().filter(function (d) { return d.img && !d.builtIn; }).map(function (d) { return d.code; }); }
  function counts() {
    var c = codes(), saved = c.filter(function (x) { return O.status(x).s === "saved"; }).length, skip = c.filter(skipped).length;
    return { all: c.length - skip, saved: saved, skip: skip, missing: c.filter(function (x) { return !O.has(x) && !skipped(x); }).length };
  }
  function setNoOrig(code, on) {
    var d = A.db().designs.filter(function (x) { return x.code === code; })[0]; if (!d) return;
    if (on) d.noOrig = true; else delete d.noOrig;
    A.save(); A.autoPublish(on ? code + ": marked as not needing an original" : code + ": original expected");
    paintBar();
  }
  /* plain words for why an upload stopped */
  function reason(j) {
    var e = String(j.err || ""), at = j.pctAt ? " at " + j.pctAt + "%" : "";
    if (/connection dropped/i.test(e)) return "the connection dropped" + at;
    if (/expired/i.test(e)) return "Drive's upload link expired";
    if (/no longer in this browser/i.test(e)) return "the file is no longer on this device; attach it again";
    if (/Drive said 5\d\d/.test(e)) return "Google Drive had a hiccup";
    if (/Drive said 403/.test(e)) return "Drive refused (folder permission)";
    return e ? e.replace(/\.$/, "") : "unknown";
  }
  function ago(t) { if (!t) return ""; var m = Math.round((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; }

  /* One slim strip above the search: what's saved, what's uploading, or what needs a tap. The button on its right
     fixes the problem in one tap; anywhere else opens the details sheet (queue, storage, Drive actions). */
  function snap() {
    var st = O.state(), n = counts(), up = O.pending().filter(function (j) { return j.op === "upload"; });
    var bt = O.batch ? O.batch() : [], bd = bt.filter(function (b) { return b.done; });
    return { st: st, n: n, up: up, bt: bt, bd: bd, busy: up.filter(function (j) { return j.busy; })[0], failed: up.filter(function (j) { return j.failed; }),
      wifi: up.filter(function (j) { return j.wait && !j.failed; }), q: st.quota, used: st.quota && +st.quota.limit ? +st.quota.usage / +st.quota.limit : 0 };
  }
  function mini(p) { return '<span class="og-mini"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></span>'; }
  function paintBar() {
    var x = snap(), st = x.st, n = x.n, cls = "", left, right;
    if (st.need === "folder") { cls = "warn"; left = "☁ Connect Drive to keep originals"; right = '<button class="og-act" type="button" data-og="connect">Connect</button>'; }
    else if (st.full) { cls = "bad"; left = "! Drive is full" + (x.up.length ? " · " + x.up.length + " waiting" : ""); right = '<span class="og-go">›</span>'; }
    else if (st.need === "reconnect") { cls = "warn"; left = "☁ Reconnect Drive" + (x.up.length ? " · " + x.up.length + " waiting" : ""); right = '<button class="og-act" type="button" data-og="connect">Reconnect</button>'; }
    else if (x.busy) { cls = "up"; var tot = Math.max(x.bt.length, x.up.length), nth = Math.min(tot, x.bd.length + 1);
      left = '⟳ Saving <b>' + esc(x.busy.code) + '</b>' + (tot > 1 ? " · " + nth + " of " + tot : "") + " " + mini(x.busy.pct || 0) + " " + (x.busy.pct || 0) + "%"; right = '<span class="og-go">›</span>'; }
    else if (x.failed.length) { cls = "bad"; left = "! " + x.failed.length + " couldn’t upload (" + esc(x.failed.map(function (j) { return j.code; }).slice(0, 2).join(", ")) + (x.failed.length > 2 ? "…" : "") + ")"; right = '<button class="og-act" type="button" data-og="retry">Retry</button>'; }
    else if (x.wifi.length) { left = "⏸ " + x.wifi.length + " waiting for Wi-Fi"; right = '<button class="og-act" type="button" data-og="retry">Upload now</button>'; }
    else if (x.bt.length > 1 && x.bd.length === x.bt.length && Date.now() - Math.max.apply(null, x.bd.map(function (b) { return b.doneAt || 0; })) < 15 * 60000) { cls = "up"; left = "✓ " + x.bd.length + " of " + x.bt.length + " originals uploaded"; right = '<span class="og-go">›</span>'; }
    else if (!O.known()) { left = "☁ Checking Drive…"; right = '<span class="og-go">›</span>'; }
    else if (!n.missing) { cls = "up"; left = "✓ All " + n.all + " originals saved"; right = '<span class="og-go">›</span>'; }
    else { left = "☁ Originals <b>" + n.saved + "/" + n.all + "</b> " + mini(n.all ? n.saved / n.all * 100 : 0); right = '<span class="og-miss">' + n.missing + ' missing ›</span>'; }
    if (!cls && x.used >= .8) cls = "warn";
    bar.className = "og-bar " + cls; bar.setAttribute("role", "button"); bar.tabIndex = 0; bar.setAttribute("aria-label", "Design originals: details");
    bar.innerHTML = '<span class="og-l">' + left + '</span>' + right;
    chip.hidden = !O.known() || st.need === "folder";
    chip.innerHTML = 'No original <b style="color:#9A4A00">' + n.missing + '</b>';
    if (sheet.open) paintSheet();
  }
  function act(k) {
    if (k === "connect") return O.connect();                              // straight from the tap: Google's window may open
    if (k === "retry") { if (O.needsTap()) O.connect().then(function () { O.retry(); }); else O.retry(); return; }
    if (k === "refresh") { if (O.needsTap()) O.connect(); else O.refresh(); return; }
    if (k === "folder") { if (confirm("Change the originals folder for both of you? Originals already saved stay where they are.")) O.changeFolder(); return; }
    if (k === "disconnect") { if (confirm("Disconnect Drive on this device? Uploads waiting here pause until you reconnect.")) O.disconnect(); return; }
    if (k === "wait") return O.waitAll();
    if (k === "clearbatch") return O.clearBatch();
    if (k === "missing") { sheet.close(); A.setFilter("noorig"); var g = $("#d-grid"); if (g) g.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
    if (k === "drive") {
      return O.linkMany().then(function (r) {
        if (!r) return;
        WB.notify((r.done.length ? r.done.length + " original" + (r.done.length > 1 ? "s" : "") + " matched: " + r.done.slice(0, 6).join(", ") + (r.done.length > 6 ? "…" : "") : "No files matched.") +
          (r.skip.length ? " Skipped " + r.skip.length + ": " + r.skip.slice(0, 2).join("; ") + (r.skip.length > 2 ? "…" : "") : ""), { ms: 9000 });
        A.renderDesigns();
      });
    }
  }
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-og]");
    if (b) { e.stopPropagation(); return act(b.dataset.og); }
    openSheet();
  });
  bar.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target === bar) { e.preventDefault(); openSheet(); } });

  /* ---------------- the details sheet ---------------- */
  var sheet = document.createElement("dialog"); sheet.className = "og-sheet"; sheet.id = "og-sheet"; sheet.setAttribute("aria-label", "Design originals"); document.body.appendChild(sheet);
  function openSheet() { paintSheet(); if (!sheet.open) { if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", ""); } }
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet) return sheet.close();                          // tap on the dimmed background
    var b = e.target.closest("[data-ogs],[data-og],[data-ogx]"); if (!b) return;
    if (b.dataset.ogs === "close") return sheet.close();
    if (b.dataset.ogx) { var j = O.pending().filter(function (q) { return q.id === b.dataset.ogx; })[0]; if (j && confirm("Stop uploading " + j.code + "’s original from this device?")) { O.cancelJob(j.id); } return; }
    act(b.dataset.og);
  });
  function doneRow(b) {
    var d = design(b.code) || {}, t = b.doneAt ? new Date(b.doneAt) : null;
    return '<div class="ogs-job done">' + (d.img ? '<img src="' + esc(WB.thumb ? WB.thumb(d) || d.img : d.img) + '" alt="">' : '<span class="ogs-ph"></span>') +
      '<span class="t"><b>' + esc(b.code) + (d.name ? " · " + esc(d.name) : "") + '</b><small>Saved to Drive' + (b.size ? " · " + O.mb(b.size) : "") + (t ? " · " + t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "") + '</small></span>' +
      '<span class="ogs-ok" aria-label="Saved">✓</span></div>';
  }
  function jobRow(j) {
    var d = design(j.code) || {}, st = j.failed ? "Stopped" + (j.pctAt ? " at " + j.pctAt + "%" : "") + " · " + reason(j) : j.busy ? (j.pct || 0) + "% · " + O.mb(j.size || 0) + (O.coarse() ? " · keep this page open" : "") : j.wait ? "Waiting for Wi-Fi · " + O.mb(j.size || 0) : "Waiting · " + O.mb(j.size || 0);
    return '<div class="ogs-job' + (j.failed ? " bad" : j.busy ? " now" : "") + '">' + (d.img ? '<img src="' + esc(WB.thumb ? WB.thumb(d) || d.img : d.img) + '" alt="">' : '<span class="ogs-ph"></span>') +
      '<span class="t"><b>' + esc(j.code) + (d.name ? " · " + esc(d.name) : " · design deleted") + '</b><small>' + esc(st) + '</small>' +
      (j.busy || j.failed ? '<span class="og-prog"><i style="width:' + (j.busy ? j.pct || 0 : j.pctAt || 0) + '%"></i></span>' : "") + '</span>' +
      '<button type="button" class="ogs-x" data-ogx="' + esc(j.id) + '" aria-label="Stop uploading ' + esc(j.code) + '">✕</button></div>';
  }
  var sheetT = 0;
  function paintSheet() {
    sheetT = Date.now();
    var x = snap(), st = x.st, n = x.n, f = O.folder(), h = '<div class="ogs-grab"></div><div class="ogs-h"><b>Design originals</b><button type="button" class="ogs-close" data-ogs="close" aria-label="Close">×</button></div>';
    h += '<p class="ogs-meta">' + esc(["Google Drive" + (f.folderName ? " · " + f.folderName : ""), st.email || "", st.at ? "checked " + ago(st.at) : ""].filter(Boolean).join(" · ")) + '</p>';
    if (st.need === "folder") h += '<div class="ogs-note">Keep every design’s original file in the studio Google Drive. Connect once and pick the “Design originals” folder.</div><div class="ogs-btns"><button class="og-btn pri" type="button" data-og="connect">Connect originals folder</button></div>';
    else if (st.need === "reconnect") h += '<div class="ogs-note warn">Google asks to reconnect about once an hour.' + (x.up.length ? " " + x.up.length + " original" + (x.up.length > 1 ? "s" : "") + " wait on this device." : "") + '</div><div class="ogs-btns"><button class="og-btn pri" type="button" data-og="connect">Reconnect Drive</button></div>';
    if (st.full) h += '<div class="ogs-note bad">The studio Drive is full. Free space in Drive or upgrade storage, then tap Retry.</div><div class="ogs-btns"><button class="og-btn pri" type="button" data-og="retry">Retry</button></div>';
    if (x.failed.length) h += '<p class="ogs-sec">NEEDS ATTENTION</p>' + x.failed.map(jobRow).join("") + '<p class="ogs-tip">Retry checks Drive first, so nothing is uploaded twice.</p><div class="ogs-btns"><button class="og-btn pri" type="button" data-og="retry">Retry</button></div>';
    var rest = x.up.filter(function (j) { return !j.failed; });
    var inBatch = {}; x.bt.forEach(function (b) { inBatch[b.id] = 1; });
    var extra = rest.filter(function (j) { return !inBatch[j.id]; });
    if (x.bt.length || rest.length) {
      /* the whole batch: in progress first, then waiting, then the ones already saved (newest first), so progress reads 3 of 10 */
      var tot = x.bt.length + extra.length, nd = x.bd.length, rank = function (b) { return b.job && b.job.busy ? 0 : b.job && !b.job.failed ? 1 : b.done ? 3 : 2; };
      var rows = x.bt.filter(function (b) { return !(b.job && b.job.failed); }).sort(function (a, b) { return rank(a) - rank(b) || (b.doneAt || 0) - (a.doneAt || 0); });
      h += '<p class="ogs-sec">' + (nd === tot ? "UPLOADED ON THIS DEVICE" : "UPLOADING ON THIS DEVICE") + ' · ' + nd + ' OF ' + tot + ' SAVED</p>' +
        '<span class="og-prog ogs-all"><i style="width:' + Math.round(nd / Math.max(1, tot) * 100) + '%"></i></span>' +
        '<div class="ogs-list">' + extra.map(jobRow).join("") + rows.map(function (b) { return b.done ? doneRow(b) : jobRow(b.job); }).join("") + '</div>' +
        (nd && nd === tot ? '<div class="ogs-btns"><button class="og-btn" type="button" data-og="clearbatch">Clear this list</button></div>' : "");
      var waitable = rest.some(function (j) { return !j.busy && !j.wait; });
      h += '<div class="ogs-btns">' + (x.wifi.length ? '<button class="og-btn" type="button" data-og="retry">Upload now</button>' : waitable ? '<button class="og-btn" type="button" data-og="wait">⏸ Wait for Wi-Fi</button>' : "") + '</div>';
    }
    if (st.need !== "folder") {
      var q = x.q;
      h += '<p class="ogs-sec">SAVED IN DRIVE</p><div class="ogs-row"><b>' + (O.known() ? n.saved + " of " + n.all + " designs" : "Checking…") + (n.skip ? ' <small class="muted">· ' + n.skip + ' not needed</small>' : "") + '</b><span class="muted">' + (q && +q.limit ? O.mb(+q.usage) + " of " + O.mb(+q.limit) : "") + '</span></div>' +
        (q && +q.limit ? '<span class="og-prog ogs-stor' + (x.used >= .95 ? " bad" : x.used >= .8 ? " warn" : "") + '"><i style="width:' + Math.round(x.used * 100) + '%"></i></span>' : "");
      if (O.known() && n.missing) h += '<div class="ogs-btns"><button class="og-btn pri" type="button" data-og="missing">Show ' + n.missing + ' missing</button></div>';
      h += '<div class="ogs-links"><button type="button" data-og="drive"><span>Add files uploaded from the Drive app<small>File names must start with the code, e.g. WB-0219 Lotus.png</small></span>›</button>' +
        '<button type="button" data-og="refresh"><span>↻ Check Drive again</span>›</button><button type="button" data-og="folder"><span>📁 Change folder</span>›</button>' +
        (O.needsTap() ? "" : '<button type="button" class="red" data-og="disconnect"><span>Disconnect Drive on this device</span>›</button>') + '</div>';
    }
    var o1 = sheet.querySelector(".ogs-in"), o2 = sheet.querySelector(".ogs-list"), s1 = o1 ? o1.scrollTop : 0, s2 = o2 ? o2.scrollTop : 0;
    sheet.innerHTML = '<div class="ogs-in">' + h + '</div>';
    var n1 = sheet.querySelector(".ogs-in"), n2 = sheet.querySelector(".ogs-list"); if (n1) n1.scrollTop = s1; if (n2) n2.scrollTop = s2;
  }
  /* "No original" filter: one line on how to fix them */
  var tip = document.createElement("p"); tip.className = "og-tip"; tip.hidden = true;
  tip.innerHTML = "These designs have no original file in Drive. Open one → <b>Edit</b> → choose the original → <b>Save</b>. Or upload them in the Google Drive app and use <b>Add files uploaded from the Drive app</b>.";
  var grid0 = $("#d-grid"); grid0.parentNode.insertBefore(tip, grid0);

  /* ---------------- status on each design picture ---------------- */
  var LABEL = { saved: "☁ Original saved", missing: "⚠ No original", trash: "⚠ Original in Drive trash", failed: "⚠ Original upload failed", queued: "⟳ Original waiting", wifi: "⟳ Waiting for Wi-Fi" };
  function decorate() {
    tip.hidden = chip.getAttribute("aria-pressed") !== "true";
    if (O.state().need === "folder" || !O.known() && !O.pending().length) { $$("#d-grid .oc").forEach(function (x) { x.remove(); }); return; }
    $$("#d-grid .d-card").forEach(function (c) {
      var b = c.querySelector(".pic[data-edit]"); if (!b) return;
      var code = b.dataset.edit, d = A.designs().filter(function (x) { return x.code === code; })[0]; if (!d || !d.img) return;
      var st = O.status(code), t = st.s === "uploading" ? "⟳ Saving original " + (st.pct || 0) + "%" : skipped(code) ? "" : LABEL[st.s];
      var el = b.querySelector(".oc");
      if (!t) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement("span"); b.appendChild(el); }
      el.className = "oc " + st.s; el.textContent = t;
    });
  }

  /* ---------------- Edit design: the "Original file" box ---------------- */
  var box = document.createElement("div"), cur = null, pick = null, editFile = null;
  box.id = "d-orig";
  var imgField = $("#d-dlg .body .field"); imgField.parentNode.insertBefore(box, imgField.nextSibling);
  var input = document.createElement("input"); input.type = "file"; input.hidden = true; document.body.appendChild(input);
  input.onchange = function () { if (this.files[0]) choose(this.files[0]); this.value = ""; };

  function section(d) { cur = d; pick = null; editFile = null; paintSection(); saveLabel(); }
  /* the dialog's main button says what Save will do */
  function saveLabel() {
    var b = $("#d-save"); if (!b) return;
    if (!pick || !cur) { b.textContent = "Save design"; return; }
    var s = O.status(cur.code), replacing = s.s === "saved" || s.s === "uploading" || s.s === "queued";
    b.innerHTML = pick.wait ? "Save <small style=\"font-weight:500;opacity:.8\">(upload original on Wi-Fi)</small>"
      : (replacing ? "Save + replace original" : "Save + upload original") + ' <small style="font-weight:500;opacity:.8">' + O.mb(pick.file.size) + "</small>";
  }
  /* closing with a picked original that isn't saved: ask once */
  var dlg = $("#d-dlg");
  function guardClose(e) {
    if (!pick || !cur) return false;
    var ok = confirm("Upload the original you picked?\n\n" + pick.file.name + " (" + O.mb(pick.file.size) + ") isn’t uploaded yet.\n\nOK: save the design and upload it\nCancel: discard the file");
    if (ok) { if (e) e.preventDefault(); $("#d-save").click(); return true; }
    URL.revokeObjectURL(pick.url); pick = null; saveLabel(); return false;
  }
  dlg.addEventListener("cancel", function (e) { if (pick && cur) { e.preventDefault(); if (!guardClose(e)) dlg.close(); } });   // Esc
  dlg.addEventListener("click", function (e) {
    var b = e.target.closest("[data-close]"); if (!b || !pick || !cur) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (!guardClose(e)) dlg.close();
  }, true);
  function paintSection() {
    var d = cur;
    if (!d || !d.img || d.builtIn) { box.hidden = true; return; }
    box.hidden = false;
    var st = O.state();
    if (st.need === "folder") { box.className = "og-sec"; box.innerHTML = '<span class="t">Original file (for printing)</span><div class="og-row"><span class="grow"><small>Connect the studio Google Drive to keep the original print file of every design.</small></span><button class="og-btn pri" type="button" data-oa="connect">Connect originals folder</button></div>'; return; }
    if (pick) return paintPick();
    var s = O.status(d.code), f = s.file, h;
    if (s.s === "saved") {
      box.className = "og-sec";
      h = '<span class="t">Original file (for printing)</span><div class="og-row"><span style="font-size:22px" aria-hidden="true">☁</span><span class="grow"><b>' + esc(f.name) + '</b><small>' +
        [f.w ? f.w + " × " + f.h + " px" : "", O.mb(f.size), "saved " + O.day(f.at) + (f.by ? " by " + esc(f.by) : ""), "in " + esc(O.folder().folderName || "Design originals")].filter(Boolean).join(" · ") +
        '</small></span><button class="og-btn pri" type="button" data-oa="open">Open in Drive ↗</button><button class="og-btn" type="button" data-oa="pick">Replace</button></div>';
    } else if (s.s === "uploading" || s.s === "queued" || s.s === "wifi" || s.s === "failed") {
      var j = s.job; box.className = "og-sec" + (s.s === "failed" ? " warn" : "");
      h = '<span class="t">Original file (for printing)</span><div class="og-row"><span class="grow"><b>' + esc(j.fname || "") + '</b><small>' + O.mb(j.size || 0) + " · " +
        (s.s === "uploading" ? "uploading " + (s.pct || 0) + "%" : s.s === "queued" ? (O.needsTap() ? "waiting: reconnect Drive to upload" : "waiting to upload") : s.s === "wifi" ? "waiting for Wi-Fi" : "couldn’t upload: " + esc(reason(j)) + ". Retry checks Drive first.") + '</small></span>' +
        (s.s === "failed" || s.s === "wifi" || (s.s === "queued" && O.needsTap()) ? '<button class="og-btn pri" type="button" data-oa="retry">' + (s.s === "wifi" ? "Upload now" : O.needsTap() ? "Reconnect & upload" : "Retry") + '</button>' : "") +
        (s.s !== "uploading" ? '<button class="og-btn" type="button" data-oa="cancel">Cancel</button>' : "") +
        (s.s === "failed" ? '<button class="og-btn" type="button" data-oa="link">Already in Drive? Link it</button>' : "") + '</div>' +
        (s.s === "uploading" ? '<div class="og-prog"><i style="width:' + (s.pct || 0) + '%"></i></div>' : "");
    } else if (skipped(d.code) && s.s !== "trash") {
      box.className = "og-sec";
      h = '<span class="t">Original file (for printing)</span><div class="og-row"><span class="grow"><small>No original kept for this design (marked as not needed, e.g. a low-resolution file).</small></span>' +
        '<button class="og-btn" type="button" data-oa="need">Expect an original</button><button class="og-btn pri" type="button" data-oa="pick">Attach original</button></div>';
    } else {
      box.className = "og-sec warn";
      h = '<span class="t">⚠ ' + (s.s === "trash" ? "The original is in Drive’s trash" : s.s === "unknown" ? "Original not checked yet" : "No original saved for this design") + '</span>' +
        '<div class="og-row"><span class="grow"><small>' + (s.s === "trash" ? "Restore “" + esc(f.name) + "” from Drive’s trash (kept 30 days), or attach the file again." : s.s === "unknown" ? "Connect Drive on this device to check." : "Drop the original print file here (any type: JPG, PNG, TIFF, PSD, PDF…), or") + '</small></span>' +
        (s.s === "unknown" ? '<button class="og-btn pri" type="button" data-oa="connect">Connect Drive</button>' : s.s === "trash" ? '<button class="og-btn" type="button" data-oa="open">Open in Drive ↗</button><button class="og-btn pri" type="button" data-oa="pick">Attach again</button>' : '<button class="og-btn" type="button" data-oa="noneed">Not needed</button><button class="og-btn" type="button" data-oa="link">Already in Drive? Link it</button><button class="og-btn pri" type="button" data-oa="pick">Attach original</button>') + '</div>';
    }
    if (editFile) h += '<label class="switch" style="font-size:.84rem"><input type="checkbox" id="og-also" checked> Also keep the new image you chose as this design’s original (' + O.mb(editFile.size) + ')</label>';
    box.innerHTML = h;
  }
  /* the side-by-side check before uploading */
  function choose(file) {
    pick = { file: file, url: URL.createObjectURL(file), w: 0, h: 0, dup: null, ok: false };
    var im = new Image(); im.onload = function () { if (!pick) return; pick.w = im.naturalWidth; pick.h = im.naturalHeight; pick.ok = true; paintSection(); }; im.onerror = function () { if (pick) { pick.ok = false; paintSection(); } };
    im.src = pick.url;
    setTimeout(function () { box.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 50);
    O.duplicateOf(file, cur.code).then(function (c) { if (pick && pick.file === file) { pick.dup = c; paintSection(); } });
    paintSection();
  }
  function paintPick() {
    var p = pick, s = O.status(cur.code), replacing = s.s === "saved" || s.s === "uploading" || s.s === "queued";
    var big = p.file.size > 25 * 1048576 && O.coarse();
    box.className = "og-sec";
    box.innerHTML = '<span class="t">Original file (for printing) · ready to upload</span>' +
      '<div class="og-cmp"><figure><div class="bx"><img src="' + esc(cur.img) + '" alt=""></div><figcaption>Design on the website</figcaption></figure>' +
      '<figure><div class="bx">' + (p.ok ? '<img src="' + p.url + '" alt="">' : "No preview for this file type<br>" + esc((p.file.name.split(".").pop() || "").toUpperCase()) + "</div>") + (p.ok ? "</div>" : "") +
      '<figcaption>' + esc(p.file.name) + " · " + (p.w ? p.w + " × " + p.h + " px · " : "") + O.mb(p.file.size) + '</figcaption></figure></div>' +
      (p.dup ? '<div class="og-dup">This exact file is already the original for ' + esc(p.dup) + '. Use it here too?</div>' : "") +
      (replacing ? '<div class="og-dup" style="background:var(--surface);color:var(--muted)">The current original moves to the “Retired” folder. Nothing is deleted.</div>' : "") +
      '<div class="og-row og-ready"><span class="grow">✓ ' + (replacing ? "Replaces the current original" : "Uploads to Drive") + ' when you tap <b style="display:inline">Save</b>.</span><button class="linkbtn" type="button" data-oa="nopick">Remove</button></div>' +
      (big ? '<label class="switch" style="font-size:.84rem"><input type="checkbox" id="og-wifi"' + (p.wait ? " checked" : "") + '> Wait for Wi-Fi (big file on mobile data)</label>' : "");
    saveLabel();
  }
  box.addEventListener("change", function (e) { if (e.target.id === "og-wifi" && pick) { pick.wait = e.target.checked; saveLabel(); } });
  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-oa]"); if (!b) return;
    var k = b.dataset.oa;
    if (k === "connect") return O.connect().then(paintSection);
    if (k === "open") return O.open(cur.code);
    if (k === "pick") return input.click();
    if (k === "nopick") { if (pick) URL.revokeObjectURL(pick.url); pick = null; saveLabel(); return paintSection(); }
    if (k === "retry") { if (O.needsTap()) O.connect().then(function () { O.retry(cur.code); }); else O.retry(cur.code); return; }
    if (k === "cancel") { O.cancel(cur.code); return paintSection(); }
    if (k === "link") return O.link(cur.code, cur.name).then(function (ok) { if (ok && (design(cur.code) || {}).noOrig) setNoOrig(cur.code, false); paintSection(); A.renderDesigns(); });
    if (k === "noneed" || k === "need") { setNoOrig(cur.code, k === "noneed"); paintSection(); A.renderDesigns(); return; }
  });
  ["dragenter", "dragover"].forEach(function (t) { box.addEventListener(t, function (e) { if (box.hidden || !cur) return; e.preventDefault(); box.classList.add("drag"); }); });
  ["dragleave", "drop"].forEach(function (t) { box.addEventListener(t, function (e) { e.preventDefault(); box.classList.remove("drag"); if (t === "drop" && e.dataTransfer.files[0]) choose(e.dataTransfer.files[0]); }); });

  /* ---------------- hooks called by the admin ---------------- */
  window.WBOrigUI = {
    decorate: decorate,
    section: section,
    /* Edit design → "Change image" picked a new file: offer to keep it as the original too */
    newImage: function (file) { editFile = file || null; paintSection(); },
    /* after Save in Edit design */
    saved: function (code, oldName, newName) {
      if (pick && cur && cur.code === code) {
        var p = pick; pick = null;
        if ((design(code) || {}).noOrig) setNoOrig(code, false);
        O.save(code, newName, p.file, { wait: !!p.wait }).then(function () {
          URL.revokeObjectURL(p.url); A.renderDesigns();
          WB.notify(p.wait ? code + " saved. Original kept on this device; it uploads on Wi-Fi (tap the strip → Upload now)."
            : O.needsTap() ? code + " saved. Reconnect Drive to upload the original." : code + " saved. Original uploading (" + O.mb(p.file.size) + ")…",
            { ms: 7000, action: O.needsTap() ? { label: "Reconnect", fn: function () { O.connect(); } } : { label: "Details", fn: function () { var bb = document.getElementById("og-bar"); if (bb) bb.click(); } } });
        });
        editFile = null; saveLabel(); if (oldName !== newName && O.status(code).s === "saved") O.rename(code, newName);
        return;
      }
      if (editFile && $("#og-also") && $("#og-also").checked) O.save(code, newName, editFile, { note: "new image" });
      else if (oldName !== newName) O.rename(code, newName);
      editFile = null;
    },
    deleted: function (code) { O.retire(code); },
    /* the bulk uploader: one call per saved design */
    uploaded: function (list) {
      if (!list.length) return;
      var total = list.reduce(function (a, x) { return a + x.file.size; }, 0), later = total > 25 * 1048576 && O.coarse();
      list.forEach(function (x) { O.save(x.code, x.name, x.file); });
      if (O.state().need === "folder") WB.notify("The original" + (list.length > 1 ? "s are" : " is") + " kept on this device until you connect the originals folder.", { ms: 8000, action: { label: "Connect", fn: function () { O.connect(); } } });
      else if (O.needsTap()) WB.notify(list.length + " original" + (list.length > 1 ? "s" : "") + " will upload once Drive is reconnected.", { ms: 6000, action: { label: "Reconnect", fn: function () { O.connect(); } } });
      else if (later) WB.notify("Uploading " + list.length + " original" + (list.length > 1 ? "s" : "") + " (" + O.mb(total) + ") in the background.", { ms: 8000, action: { label: "Wait for Wi-Fi", fn: function () { O.pending().forEach(function (j) { if (!j.busy) j.wait = true; }); A.renderDesigns(); } } });
    },
    isMissing: function (code) { return O.known() && !O.has(code) && !skipped(code); }
  };
  O.on(function (fast) { if (fast) { decorate(); var s = cur && O.status(cur.code); if (s && s.s === "uploading" && !pick) { var bar2 = $(".og-prog i", box); if (bar2) bar2.style.width = (s.pct || 0) + "%"; } paintBarLight(); return; } paintBar(); decorate(); if ($("#d-dlg").open && !pick) paintSection(); });
  var lightT = 0; function paintBarLight() { if (Date.now() - lightT > 400) { lightT = Date.now(); paintBar(); } }   /* paintBar also refreshes an open sheet */
  paintBar();
})();
