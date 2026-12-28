/* WallBliss image pipeline for catalogue uploads: resize + watermark.
   One template, applied the same way to every design so the catalogue looks consistent.

   RESIZE   Long side 1600 px (never upscaled). Downscaled in halving steps with high-quality
            smoothing so fine detail (faces, text, texture) stays crisp. Saved as JPEG q 0.86,
            typically 250–450 KB.
   WATERMARK (template v1)
            1. Tiled text across the whole image: "WallBliss Studio", diagonal (-28°), white at
               15% with a faint dark edge so it shows on light and dark artwork alike.
               Size scales with the image (3% of the long side), so it looks the same on every design.
            2. Corner badge, bottom-right: WB logo + "WallBliss Studio" + the design code.
               Customers who screenshot a design send the code with it.
   Usage: WBImage.process(fileOrImg, { code: "WB-0137", logo: imgEl, watermark: true }) -> Promise<{dataUrl, w, h, bytes}> */
(function () {
  var LONG = 1600, QUALITY = 0.86, TEXT = "WallBliss Studio";

  function loadImage(src) {
    return new Promise(function (res, rej) {
      if (src instanceof HTMLImageElement && src.complete && src.naturalWidth) return res(src);
      var im = new Image(); im.decoding = "async";
      im.onload = function () { res(im); }; im.onerror = function () { rej(new Error("This file type can't be opened here. Use JPG, PNG or WebP (export print files like TIFF or PDF to JPG first).")); };
      im.src = typeof src === "string" ? src : URL.createObjectURL(src);
    });
  }

  /* high-quality downscale: halve repeatedly, then one final smooth step */
  /* box (optional) = the part of the picture to keep, e.g. after trimming plain borders.
     Big print files (e.g. 12000 × 8000 px JPEGs) are first drawn at most 4096 px long: phones,
     iPhones above all, refuse canvases over ~16 million pixels and would silently give a blank image. */
  function resize(img, long, box) {
    var bx = box ? box.x : 0, by = box ? box.y : 0, w = box ? box.w : (img.naturalWidth || img.width), h = box ? box.h : (img.naturalHeight || img.height);
    var s = Math.min(1, long / Math.max(w, h)), tw = Math.round(w * s), th = Math.round(h * s);
    var first = Math.min(1, 4096 / Math.max(w, h), Math.sqrt(16e6 / (w * h)));
    var src = document.createElement("canvas"); src.width = Math.max(tw, Math.round(w * first)); src.height = Math.max(th, Math.round(h * first));
    var fx = src.getContext("2d"); fx.imageSmoothingEnabled = true; fx.imageSmoothingQuality = "high";
    fx.drawImage(img, bx, by, w, h, 0, 0, src.width, src.height);
    var cw = src.width, ch = src.height;
    while (cw / 2 >= tw * 1.05) {
      var c = document.createElement("canvas"); c.width = Math.round(cw / 2); c.height = Math.round(ch / 2);
      var x = c.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
      x.drawImage(src, 0, 0, c.width, c.height); src = c; cw = c.width; ch = c.height;
    }
    var out = document.createElement("canvas"); out.width = tw; out.height = th;
    var o = out.getContext("2d"); o.imageSmoothingEnabled = true; o.imageSmoothingQuality = "high";
    o.fillStyle = "#fff"; o.fillRect(0, 0, tw, th);                       // flatten transparent PNGs onto white
    o.drawImage(src, 0, 0, tw, th);
    return out;
  }

  function roundRect(x, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }

  function watermark(canvas, opt) {
    opt = opt || {};
    var W = canvas.width, H = canvas.height, x = canvas.getContext("2d"), L = Math.max(W, H);
    var family = "'DM Sans', 'Segoe UI', system-ui, sans-serif";
    /* 1. tiled diagonal text */
    var fs = Math.max(14, Math.round(L * 0.03));
    x.save();
    x.font = "600 " + fs + "px " + family; x.textBaseline = "middle";
    x.translate(W / 2, H / 2); x.rotate(-28 * Math.PI / 180);
    var tw = x.measureText(TEXT).width + fs * 3.2, gap = fs * 4.2, R = Math.hypot(W, H) / 2 + tw;
    x.lineJoin = "round";
    for (var row = 0, yy = -R; yy < R; yy += gap, row++) {
      for (var xx = -R + (row % 2 ? tw / 2 : 0); xx < R; xx += tw) {
        x.lineWidth = Math.max(1, fs * 0.06); x.strokeStyle = "rgba(0,0,0,.07)"; x.strokeText(TEXT, xx, yy);
        x.fillStyle = "rgba(255,255,255,.15)"; x.fillText(TEXT, xx, yy);
      }
    }
    x.restore();
    /* 2. corner badge: logo + name + code */
    var f = Math.max(12, Math.round(L * 0.018)), pad = Math.round(f * 0.8), logo = opt.logo;
    var hasLogo = logo && logo.complete && logo.naturalWidth;
    x.save();
    x.font = "700 " + f + "px " + family;
    var nameW = x.measureText(TEXT).width;
    x.font = "600 " + Math.round(f * 0.82) + "px " + family;
    var codeTxt = opt.code ? "  ·  " + opt.code : "", codeW = codeTxt ? x.measureText(codeTxt).width : 0;
    var lw = hasLogo ? f * 1.9 : 0, lh = hasLogo ? lw * logo.naturalHeight / logo.naturalWidth : 0;
    var bh = Math.round(f * 2.3), bw = Math.round(pad * 2 + (hasLogo ? lw + pad * 0.6 : 0) + nameW + codeW);
    var bx = W - bw - pad * 1.4, by = H - bh - pad * 1.4;
    x.shadowColor = "rgba(30,20,10,.25)"; x.shadowBlur = f * 0.8; x.shadowOffsetY = f * 0.15;
    x.fillStyle = "rgba(255,253,249,.88)"; roundRect(x, bx, by, bw, bh, bh / 2); x.fill();
    x.shadowColor = "transparent";
    var cx = bx + pad;
    if (hasLogo) { x.drawImage(logo, cx, by + (bh - lh) / 2, lw, lh); cx += lw + pad * 0.6; }
    x.textBaseline = "middle"; x.fillStyle = "#241B14"; x.font = "700 " + f + "px " + family; x.fillText(TEXT, cx, by + bh / 2 + 1);
    if (codeTxt) { x.fillStyle = "#0F6B6E"; x.font = "600 " + Math.round(f * 0.82) + "px " + family; x.fillText(codeTxt, cx + nameW, by + bh / 2 + 1); }
    x.restore();
    return canvas;
  }

  function process(src, opt) {
    opt = opt || {};
    return loadImage(src).then(function (img) {
      var c = resize(img, opt.long || LONG);
      if (opt.watermark !== false) watermark(c, opt);
      var dataUrl = c.toDataURL("image/jpeg", opt.quality || QUALITY);
      return { dataUrl: dataUrl, w: c.width, h: c.height, bytes: Math.round((dataUrl.length - 23) * 0.75), srcW: img.naturalWidth, srcH: img.naturalHeight };
    });
  }

  /* A picture that came out empty: browsers draw very large photos (tens of megapixels) as plain black
     when they run out of memory, without any error. */
  function blank(src) {
    var c = document.createElement("canvas"); c.width = c.height = 48;
    var x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(src, 0, 0, 48, 48);
    var d = x.getImageData(0, 0, 48, 48).data, n = 0, sum = 0, sq = 0;
    for (var i = 0; i < d.length; i += 4) { var l = (d[i] + d[i + 1] + d[i + 2]) / 3; sum += l; sq += l * l; n++; }
    var mean = sum / n, sd = Math.sqrt(Math.max(0, sq / n - mean * mean));
    return sd < 2.5 && (mean < 14 || mean > 250);
  }
  /* Very large photos (over 16 megapixels, e.g. 30–40 MB print files): decode them already shrunk to 4096 px
     (createImageBitmap) so the browser doesn't run out of memory, and refuse a picture that still comes out empty.
     Resolves to an <img> like the original, so the rest of the uploader works unchanged. */
  function safe(img, file) {
    var W = img.naturalWidth || img.width, H = img.naturalHeight || img.height;
    if (W * H <= 16e6) return blank(img) ? Promise.reject(new Error("This picture looks blank here. Choose another copy (JPG or PNG).")) : Promise.resolve(img);
    var s = Math.min(1, 4096 / Math.max(W, H)), tw = Math.round(W * s), th = Math.round(H * s);
    var small = window.createImageBitmap && file ? createImageBitmap(file, { resizeWidth: tw, resizeHeight: th, resizeQuality: "high" }) : Promise.reject(new Error("no bitmap"));
    return small.catch(function () { return img; }).then(function (src) {
      var c = document.createElement("canvas"); c.width = tw; c.height = th;
      var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, tw, th);   /* transparent PNGs onto white: JPEG would turn see-through parts black */
      x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, tw, th);
      if (src.close) src.close();
      if (blank(c)) throw tooBig(W, H);
      return new Promise(function (res, rej) {
        c.toBlob(function (b) {
          var im = new Image(); im.onload = function () { im.bigW = W; im.bigH = H; res(im); }; im.onerror = function () { rej(tooBig(W, H)); };
          im.src = URL.createObjectURL(b);
        }, "image/jpeg", 0.95);
      });
    });
  }
  function tooBig(W, H) { return new Error("This picture is too large for this browser to open (" + W + " × " + H + " px). Save a copy at about 4000 px for the website."); }

  window.WBImage = { process: process, resize: resize, watermark: watermark, LONG: LONG, safe: safe, blank: blank };
})();
