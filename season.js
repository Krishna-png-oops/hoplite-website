/* ==========================================================================
   HOPLITE — Seasonal Theme System (removable module)
   To disable all seasonal styling and effects, set HOPLITE_CONFIG.season.mode
   to "none" in script.js, or remove this file and the labelled CSS block.
   ========================================================================== */
(function initSeasonalSystem() {
  "use strict";

  let rafId = null;
  let resizeHandler = null;
  let visibilityHandler = null;
  let motionQuery = null;
  let motionHandler = null;

  function getKolkataDateString(dateObj) {
    const now = dateObj instanceof Date ? dateObj : new Date();
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(now);
  }

  function inRange(dateStr, range) {
    return Boolean(range && range.from && range.to && dateStr >= range.from && dateStr <= range.to);
  }

  function resolve(config, nowOverride) {
    const today = getKolkataDateString(nowOverride);
    const seasonCfg = (config && config.season) || {};
    const offerCfg = (config && config.offer) || { regularPrice: 799, offerPrice: 599, endsOn: "2026-12-31" };

    let seasonKey = "none";
    const mode = seasonCfg.mode || "auto";
    if (mode === "christmas" || mode === "newyear" || mode === "none") {
      seasonKey = mode;
    } else if (inRange(today, seasonCfg.christmas)) {
      seasonKey = "christmas";
    } else if (inRange(today, seasonCfg.newYear)) {
      seasonKey = "newyear";
    }

    const isOfferActive = Boolean(offerCfg.endsOn && today <= offerCfg.endsOn);
    const activePrice = isOfferActive ? offerCfg.offerPrice : offerCfg.regularPrice;
    const savings = isOfferActive ? Math.max(0, offerCfg.regularPrice - offerCfg.offerPrice) : 0;

    let priceLabel = "";
    if (isOfferActive) {
      if (seasonKey === "christmas") {
        priceLabel = "Christmas price";
      } else if (seasonKey === "newyear") {
        priceLabel = "New Year price";
      } else {
        priceLabel = "Launch price";
      }
    }

    let heroLabel = config && config.hero ? config.hero.kicker : "Drop 01";
    let announcement = "";
    if (seasonKey === "christmas") {
      heroLabel = "THE CHRISTMAS EDIT";
      if (isOfferActive) {
        announcement = `Christmas price ${config.currency} ${activePrice}. Free delivery in ${config.city}. Limited stock.`;
      }
    } else if (seasonKey === "newyear") {
      heroLabel = "NEW YEAR EDIT 2027";
      if (isOfferActive) {
        announcement = `New Year price ${config.currency} ${activePrice}. Limited stock.`;
      }
    } else if (isOfferActive) {
      announcement = `Launch price ${config.currency} ${activePrice}. Free delivery in ${config.city}. Limited stock.`;
    }

    document.documentElement.setAttribute("data-season", seasonKey);

    return {
      today,
      seasonKey,
      isOfferActive,
      activePrice,
      regularPrice: offerCfg.regularPrice,
      offerEndsOn: offerCfg.endsOn,
      savings,
      priceLabel,
      heroLabel,
      announcement
    };
  }

  function isLowPowerDevice() {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    return cores <= 2 || mem <= 2 || saveData;
  }

  function destroySnow() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (resizeHandler) {
      window.removeEventListener("resize", resizeHandler);
      resizeHandler = null;
    }
    if (visibilityHandler) {
      document.removeEventListener("visibilitychange", visibilityHandler);
      visibilityHandler = null;
    }
    if (motionQuery && motionHandler) {
      motionQuery.removeEventListener("change", motionHandler);
      motionHandler = null;
    }
    const existing = document.getElementById("season-snow");
    if (existing) existing.remove();
  }

  function initSnow(seasonKey) {
    destroySnow();
    if (seasonKey !== "christmas") return;

    motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || isLowPowerDevice()) return;

    const canvas = document.createElement("canvas");
    canvas.id = "season-snow";
    canvas.className = "season-snow";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const flakeCount = 42;
    const flakes = [];

    function resetFlake(flake, randomY) {
      flake.x = Math.random() * width;
      flake.y = randomY ? Math.random() * height : -10;
      flake.r = 1.2 + Math.random() * 2.1;
      flake.vy = 0.35 + Math.random() * 0.55;
      flake.vx = -0.2 + Math.random() * 0.4;
      flake.alpha = 0.25 + Math.random() * 0.35;
      flake.gold = Math.random() < 0.28;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!flakes.length) {
        for (let i = 0; i < flakeCount; i += 1) {
          const f = {};
          resetFlake(f, true);
          flakes.push(f);
        }
      }
    }

    resize();
    resizeHandler = resize;
    window.addEventListener("resize", resizeHandler, { passive: true });

    function tick() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.015) * 0.18;
        if (f.y > height + 10) resetFlake(f, false);
        if (f.x > width + 10) f.x = -8;
        if (f.x < -10) f.x = width + 8;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(184, 134, 11, ${f.alpha})`
          : `rgba(255, 255, 255, ${Math.min(0.85, f.alpha + 0.3)})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    visibilityHandler = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", visibilityHandler);

    motionHandler = (event) => {
      if (event.matches) destroySnow();
    };
    motionQuery.addEventListener("change", motionHandler);

    if (!document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  window.HOPLITE_SEASON = {
    resolve,
    initSnow,
    destroySnow,
    getKolkataDateString
  };
})();
