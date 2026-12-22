try { if (window.top !== window.self) { window.top.location = window.self.location; } } catch (e) {}
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  root.classList.add("js");

  var C = {
    iandro: { nome: "Iandro Watchley Amos", tel: "258864446506" },
    lasley: { nome: "Lasley Antonio Langa", tel: "258845737397" }
  };
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var mouse = { x: 0, y: 0, in: false };

    $$(".w").forEach(function (w, i) { w.style.setProperty("--i", i); });

    var boot = $("#boot");
  function start() {
    d.body.classList.add("go");
    if (boot) { boot.classList.add("off"); setTimeout(function () { boot.remove(); }, 900); }
    rotate();
    countAll();
  }
  if (reduce || !boot) { start(); }
  else {
    var t0 = performance.now(), dur = 950, bar = $("#bootbar"), pct = $("#bootpct");
    (function tick(n) {
      var p = clamp((n - t0) / dur, 0, 1);
      pct.textContent = ("00" + Math.round(p * 100)).slice(-3);
      bar.style.transform = "scaleX(" + p + ")";
      if (p < 1) requestAnimationFrame(tick); else start();
    })(t0);
  }

    var words = ["sites", "aplicações desktop", "plantas baixas", "plantas elétricas"], wi = 0, rotEl = $("#rot");
  function scramble(el, to) {
    var from = el.textContent, len = Math.max(from.length, to.length), f = 0, total = 18, chars = "▮▯01<>/_=+*#";
    (function step() {
      var out = "", prog = (f / total) * len;
      for (var i = 0; i < len; i++) {
        if (i < prog) out += to.charAt(i);
        else if (i < Math.max(from.length, to.length)) out += chars.charAt((Math.random() * chars.length) | 0);
      }
      el.textContent = out;
      if (++f <= total) setTimeout(step, 32); else el.textContent = to;
    })();
  }
  function rotate() {
    if (!rotEl || reduce) return;
    setInterval(function () { wi = (wi + 1) % words.length; scramble(rotEl, words[wi]); }, 2800);
  }

    var counted = false;
  function countAll() {
    if (counted || reduce) return; counted = true;
    $$("[data-count]").forEach(function (el) {
      var to = +el.getAttribute("data-count"), pad = +el.getAttribute("data-pad") || 0, suf = el.getAttribute("data-suf") || "", t = performance.now();
      (function s(n) {
        var p = clamp((n - t - 900) / 1300, 0, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = String(v).padStart(pad, "0") + suf;
        if (p < 1) requestAnimationFrame(s);
      })(t);
    });
  }

    $$(".rv").forEach(function (el) {
    var sibs = $$(".rv", el.parentNode).filter(function (x) { return x.parentNode === el.parentNode; });
    el.style.setProperty("--d", (Math.max(0, sibs.indexOf(el)) * 90) + "ms");
  });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }

    var top = $("#top"), prog = $("#progress"), links = $$("nav a"), secs = links.map(function (a) { return $(a.getAttribute("href")); });
  var steps = $("#steps"), stepLis = $$("li", steps || d), ticking = false;
  function onScroll() {
    var y = window.scrollY, max = root.scrollHeight - innerHeight;
    prog.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    top.classList.toggle("scrolled", y > 24);
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle("act", i === cur); });
    if (steps) {
      var r = steps.getBoundingClientRect(), p = clamp((innerHeight * 0.72 - r.top) / (r.height + innerHeight * 0.1), 0, 1);
      steps.style.setProperty("--p", p.toFixed(3));
      stepLis.forEach(function (li, i) { li.classList.toggle("on", p >= i / stepLis.length + 0.04); });
    }
    ticking = false;
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

    var burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });

    var tk = $("#ticker");
  if (tk) tk.innerHTML += tk.innerHTML;

    var ring = $("#cursor"), spot = $("#spot"), rx = 0, ry = 0;
  if (fine && !reduce) {
    addEventListener("pointermove", function (e) {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.in = true;
      ring.classList.add("on"); spot.classList.add("on");
      spot.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    }, { passive: true });
    d.addEventListener("pointerleave", function () { ring.classList.remove("on"); spot.classList.remove("on"); });
    (function loop() {
      rx += (mouse.x - rx) * 0.2; ry += (mouse.y - ry) * 0.2;
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loop);
    })();
    d.addEventListener("pointerover", function (e) {
      ring.classList.toggle("big", !!e.target.closest("a,button,select,textarea,input,[data-tilt]"));
    });
  }

  $$("[data-tilt]").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
      el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      if (fine && !reduce) {
        el.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg");
        el.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
      }
    });
    el.addEventListener("pointerleave", function () { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
  });

    if (fine && !reduce) {
    $$("[data-mag]").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty("--tx", ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + "px");
        b.style.setProperty("--ty", ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + "px");
      });
      b.addEventListener("pointerleave", function () { b.style.setProperty("--tx", "0px"); b.style.setProperty("--ty", "0px"); });
    });
  }

    var hero = $(".hero"), t3 = $("#tilt3d");
  if (hero && t3 && !reduce) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t3.style.setProperty("--ry", (x * 34).toFixed(2) + "deg");
      t3.style.setProperty("--rx", (-y * 26).toFixed(2) + "deg");
    });
    hero.addEventListener("pointerleave", function () { t3.style.setProperty("--ry", "0deg"); t3.style.setProperty("--rx", "0deg"); });
    if (!fine) {
      var a = 0;
      (function sway() { a += 0.012; t3.style.setProperty("--ry", (Math.sin(a) * 18).toFixed(2) + "deg"); t3.style.setProperty("--rx", (Math.cos(a * 0.8) * 8).toFixed(2) + "deg"); requestAnimationFrame(sway); })();
    }
  }

    var cv = $("#net");
  if (cv && cv.getContext) {
    var ctx = cv.getContext("2d"), W = 0, H = 0, pts = [], vis = true, m = { x: -999, y: -999 };
    var size = function () {
      var r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(clamp(W * H / 13000, 28, 120));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 1.5 + 0.6, y2: Math.random() < 0.12 });
    };
    var draw = function () {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          var dx = p.x - m.x, dy = p.y - m.y, dm = Math.sqrt(dx * dx + dy * dy);
          if (dm < 150 && dm > 0) { p.x += (dx / dm) * 0.9; p.y += (dy / dm) * 0.9; }
        }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ax = p.x - q.x, ay = p.y - q.y, dd = ax * ax + ay * ay;
          if (dd < 15000) {
            ctx.strokeStyle = "rgba(211,218,220," + (0.2 * (1 - dd / 15000)).toFixed(3) + ")";
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        var mx = p.x - m.x, my = p.y - m.y, md = mx * mx + my * my;
        if (md < 32000) {
          ctx.strokeStyle = "rgba(255,46,136," + (0.55 * (1 - md / 32000)).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        }
        ctx.fillStyle = p.y2 ? "#FFD21F" : "rgba(211,218,220,.65)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.y2 ? p.r + 0.9 : p.r, 0, 6.2832); ctx.fill();
      }
    };
    var loop = function () { if (vis) draw(); if (!reduce) requestAnimationFrame(loop); };
    size(); draw();
    if (!reduce) requestAnimationFrame(loop);
    addEventListener("resize", function () { size(); draw(); });
    hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", function () { m.x = m.y = -999; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(hero);
  }

    var term = $("#term");
  if (term) {
    var lns = $$(".ln", term), shown = false;
    var play = function () {
      if (shown) return; shown = true;
      if (reduce) { lns.forEach(function (l) { l.classList.add("show"); }); return; }
      var i = 0;
      (function next() { if (i < lns.length) { lns[i++].classList.add("show"); setTimeout(next, i === 1 ? 700 : 380); } })();
    };
    if ("IntersectionObserver" in window) {
      var to = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { play(); to.disconnect(); } }, { threshold: 0.35 });
      to.observe(term);
    } else play();
  }

    var tabs = $$('[role="tab"]'), views = $$('[role="tabpanel"]');
  function select(i) {
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", j === i ? "true" : "false");
      t.tabIndex = j === i ? 0 : -1;
      views[j].hidden = j !== i;
      views[j].classList.remove("enter");
    });
    void views[i].offsetWidth;
    views[i].classList.add("enter");
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(i); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (n === null) return;
      n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
    });
  });

    var f = $("#form"), aviso = $("#aviso");
  if (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = f.elements.nome.value.trim().slice(0, 60), com = f.elements.com.value,
          serv = f.elements.servico.value.slice(0, 60), msg = f.elements.msg.value.trim().slice(0, 500);
      aviso.textContent = "";
      if (!nome || !msg || !C[com]) { aviso.textContent = "Preenche o teu nome e a mensagem."; return; }
      var texto = "Olá " + C[com].nome.split(" ")[0] + ", sou " + nome + ". Serviço: " + serv + ".\n" + msg;
      var url = "https://wa.me/" + C[com].tel + "?text=" + encodeURIComponent(texto);
      var w = window.open(url, "_blank", "noopener,noreferrer");
      if (!w) {
        var a = d.createElement("a");
        a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Abrir o WhatsApp com a mensagem";
        aviso.appendChild(a);
      }
    });
  }

    $$(".ph img").forEach(function (im) {
    var rm = function () { im.remove(); };
    im.addEventListener("error", rm);
    if (im.complete && im.naturalWidth === 0) rm();
  });

  var ano = $("#ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
