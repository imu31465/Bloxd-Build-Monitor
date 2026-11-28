export const id = 62;
export const ids = [62];
export const modules = {
  41349: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ReplayPostHog: () => jb
    });
    var dt = bt(4644),
      qt = bt(41356),
      Kt = bt(41335);
    const Wt = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Dt = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Qt = "redacted",
      Ct = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Jt = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Vt = /\/play\//i,
      pt = /lobby|party/i;

    function It(tt) {
      try {
        return decodeURIComponent(tt)
      } catch {
        return null
      }
    }

    function Tt(tt) {
      const jt = tt.includes("%") ? It(tt) : null;
      if (null === jt || jt === tt) return tt;
      let bt = nt(`?${jt}`).slice(1);
      return bt === jt && (bt = Tt(jt)), bt === jt ? tt : encodeURIComponent(bt)
    }

    function nt(tt) {
      return tt.includes("=") || Vt.test(tt) ? tt.replace(Ct, ((tt, jt, bt, dt) => {
        var qt;
        const Kt = (null !== (qt = It(bt)) && void 0 !== qt ? qt : bt).toLowerCase();
        if (Wt.has(Kt)) return `${jt}${bt}=${Qt}`;
        if (Dt.has(Kt) && "" !== dt) return `${jt}${bt}=<masked>`;
        const Ct = Tt(dt);
        return Ct === dt ? tt : `${jt}${bt}=${Ct}`
      })).replace(Jt, `$1${Qt}`) : tt
    }
    const ot = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function rt(tt, jt) {
      return ot.has(tt.toLowerCase()) ? nt(jt) : jt
    }

    function it(tt) {
      return pt.test(tt) ? Qt : nt(tt)
    }

    function Rt(tt) {
      if (tt)
        for (const [jt, bt] of Object.entries(tt)) "string" === typeof bt && (tt[jt] = nt(bt))
    }

    function zt(tt) {
      var jt;
      Array.isArray(tt.payload) && (tt.payload = (jt = tt.payload).some((tt => "string" === typeof tt && pt.test(tt))) ? [JSON.stringify(Qt)] : jt.map((tt => "string" === typeof tt ? nt(tt) : tt))), Array.isArray(tt.trace) && (tt.trace = tt.trace.map((tt => "string" === typeof tt ? nt(tt) : tt)))
    }

    function lt(tt) {
      if (null === tt) return null;
      const jt = tt.properties.$snapshot_data;
      return Rt(tt.properties), Rt(tt.properties.$set), Rt(tt.properties.$set_once), Rt(tt.$set), Rt(tt.$set_once),
        function(tt) {
          if (Array.isArray(tt))
            for (const jt of tt) {
              const tt = null === jt || void 0 === jt ? void 0 : jt.data;
              if (!tt || "object" !== typeof tt) continue;
              "string" === typeof tt.href && (tt.href = nt(tt.href));
              const bt = tt.payload;
              bt && "object" === typeof bt && (jt.type === dt.b.Plugin && "string" === typeof tt.plugin && tt.plugin.includes("console") ? zt(bt) : Rt(bt))
            }
        }(jt), tt
    }
    const Bt = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Yt = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Nt = new Set(["data-pad-key", "data-pad-repeat"]),
      vt = new Set(["href", "src", "srcset", "xlink:href"]),
      Ot = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      St = "img, picture, video";

    function Mt(tt, jt, bt) {
      const dt = tt.toLowerCase();
      return "style" === dt ? jt.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : vt.has(dt) && "A" !== bt.tagName ? rt(tt, jt) : Bt.has(dt) || Yt.has(dt) || dt.startsWith("data-pad-") && !Nt.has(dt) ? jt : jt.replace(/\S/g, "*")
    }

    function Ht(tt) {
      if (!/^(https?:\/\/|\/)/i.test(tt)) return tt;
      let jt;
      try {
        jt = new URL(tt, "https://bloxd.invalid")
      } catch {
        return tt
      }
      const [bt = "", ...dt] = jt.pathname.split("/").slice(1), qt = `/${bt}${dt.some((tt=>""!==tt))?"/*":""}`;
      return tt.startsWith("/") ? qt : `${jt.origin}${qt}`
    }

    function ct(tt) {
      if (tt)
        for (const [jt, bt] of Object.entries(tt)) Ot.has(jt) ? delete tt[jt] : "string" === typeof bt && (tt[jt] = Ht(bt))
    }

    function st(tt) {
      ! function(tt) {
        if (Array.isArray(tt))
          for (const jt of tt) {
            const tt = null === jt || void 0 === jt ? void 0 : jt.data;
            tt && "object" === typeof tt && ("string" === typeof tt.href && (tt.href = Ht(tt.href)), tt.payload && "object" === typeof tt.payload && ct(tt.payload))
          }
      }(tt.properties.$snapshot_data), ct(tt.properties), "$screen" === tt.event && String(tt.properties.$screen_name).startsWith("custom: ") && (tt.properties.$screen_name = `custom: ${String(tt.properties.game_analytics_id)}`), ct(tt.properties.$set), ct(tt.properties.$set_once), ct(tt.$set), ct(tt.$set_once)
    }
    const mt = dt.e.map((tt => `.${tt}`)).join(", "),
      et = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Ut = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Gt(tt, jt) {
      return null !== jt && void 0 !== jt && jt.closest(mt) ? tt : tt.replace(/\S/g, "*")
    }

    function xt(tt) {
      const jt = function(tt) {
        return tt.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...et, St].join(", "),
            maskTextSelector: "*",
            maskTextFn: tt.showsChat ? Gt : null,
            maskAttributeFn: Mt
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...et, (jt = tt.ownOrigins, `img[src^="http"]${jt.map((tt=>`:not([src^="${tt}/"])`)).join("")}`)].join(", "),
            maskTextSelector: tt.showsChat ? Ut : `${Ut}, ${mt}`,
            maskAttributeFn: rt
          }
        };
        var jt
      }(tt);
      return {
        api_host: tt.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: tt.recordingId,
          isIdentifiedID: !1,
          sessionID: tt.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Dt],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: tt.allowAutomatedBrowsers,
        capture_pageview: !0,
        capture_pageleave: !0,
        autocapture: !1,
        rageclick: !1,
        capture_dead_clicks: !1,
        capture_heatmaps: !1,
        capture_exceptions: !1,
        capture_performance: !1,
        disable_surveys: !0,
        disable_product_tours: !0,
        disable_conversations: !0,
        disable_web_experiments: !0,
        advanced_disable_feature_flags: !0,
        advanced_disable_flags: !0,
        enable_recording_console_log: jt.enable_recording_console_log,
        before_send: jt => {
          const bt = lt(jt);
          return null === bt || (tt.anonymised && st(bt), "$snapshot" === bt.event ? function(tt, jt) {
            const {
              $snapshot_data: bt,
              $window_id: dt
            } = tt.properties;
            try {
              jt({
                windowId: dt,
                events: bt
              })
            } catch (qt) {
              console.error("Session replay couldn't take a page recording batch.", qt)
            }
          }(bt, tt.onDomBatch) : tt.onTimelineEvent(bt)), null
        },
        disable_session_recording: !tt.recordDom,
        session_recording: {
          captureCanvas: {
            recordCanvas: !1
          },
          inlineStylesheetBudgetRules: 200,
          maskAllInputs: !0,
          recordCrossOriginIframes: !1,
          recordHeaders: !1,
          recordBody: !1,
          sampling: {
            mousemove: 100
          },
          full_snapshot_interval_millis: 9e5,
          session_idle_threshold_ms: 18e5,
          sampleRate: 1,
          ...jt.session_recording
        }
      }
    }

    function ht() {
      return window.__PosthogExtensions__
    }
    var Zt = bt(651),
      Pt = bt(111);

    function ut() {
      var tt;
      const jt = navigator,
        bt = new Date;
      return {
        local_hour: bt.getHours(),
        local_weekday: bt.getDay(),
        ...jt.hardwareConcurrency ? {
          cpu_cores: jt.hardwareConcurrency
        } : {},
        ...jt.deviceMemory ? {
          device_memory_gb: jt.deviceMemory
        } : {},
        ...null !== (tt = jt.connection) && void 0 !== tt && tt.effectiveType ? {
          network_type: jt.connection.effectiveType
        } : {}
      }
    }

    function gt(tt) {
      var jt;
      const bt = tt.tags;
      return {
        panel_entry_reason: null !== (jt = bt.recording_reason) && void 0 !== jt ? jt : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === bt.sample_rate ? {} : {
          panel_entry_sample_rate: bt.sample_rate
        }
      }
    }

    function Xt(tt, jt) {
      return {
        recording_id: tt.recordingId,
        recording_scopes: tt.scopes.join(","),
        dom_recorded: jt
      }
    }

    function Et(tt, jt) {
      const bt = {};
      for (const [dt, qt] of Object.entries(jt)) bt[`${tt}${dt}`] = qt;
      return bt
    }
    class Ft {
      constructor(tt) {
        this.options = tt, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(tt, jt) {
        this.evictExpired(tt, jt);
        let bt = this.buckets.get(tt);
        var dt, qt;
        (void 0 === bt || jt - bt.startMs >= this.options.windowMs) && (bt = {
          startMs: jt,
          count: 0,
          suppressed: null !== (dt = null === (qt = bt) || void 0 === qt ? void 0 : qt.suppressed) && void 0 !== dt ? dt : 0
        }, this.buckets.set(tt, bt));
        if (bt.count >= this.options.maxPerWindow) return bt.suppressed++, null;
        bt.count++;
        const Kt = bt.suppressed;
        return bt.suppressed = 0, Kt
      }
      evictExpired(tt, jt) {
        if (!(jt - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = jt;
          for (const [bt, dt] of this.buckets) {
            const qt = (jt - dt.startMs) / this.options.windowMs;
            bt !== tt && qt >= (0 === dt.suppressed ? 1 : 10) && this.buckets.delete(bt)
          }
        }
      }
    }

    function yt(tt, jt, bt) {
      const dt = new URL(tt);
      return dt.pathname = `${dt.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(jt)}`, dt.searchParams.set("timestamp", String(Math.round(bt - 5e3))), dt.toString()
    }
    class Lt {
      constructor(tt) {
        this.options = tt, this.throttle = new Ft({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(tt, jt) {
        const bt = Date.now(),
          dt = this.throttle.allow("logged", bt);
        var qt;
        null !== dt && this.options.captureError(tt.message || tt.name, {
          error_name: tt.name || null,
          error_fingerprint: null !== (qt = jt.fingerprint) && void 0 !== qt ? qt : null,
          suppressed_since_last: dt
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: yt(this.options.dashboardHost, this.options.getSessionId(), bt)
          } : {}
        }
      }
    }

    function kt(tt) {
      return tt < 50 ? "<50" : tt < 100 ? "50-100" : tt < 200 ? "100-200" : tt < 400 ? "200-400" : "400+"
    }
    class ft {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(tt, jt) {
        this.gamesJoined.includes(tt) || this.gamesJoined.push(tt), null === this.firstGame && (this.firstGame = {
          joinedAtMs: jt,
          leftAtMs: null
        })
      }
      gameLeft(tt) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = tt)
      }
      setFlag(tt) {
        return !this.flags.has(tt) && (this.flags.add(tt), !0)
      }
      setFpsTags(tt) {
        this.fpsTags = tt
      }
      addHitch(tt) {
        return !(tt <= this.maxHitchMs) && (this.maxHitchMs = tt, !0)
      }
      addPingSample(tt) {
        const jt = this.pingTags();
        this.pingSumMs += tt, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, tt);
        const bt = this.pingTags();
        return (null === jt || void 0 === jt ? void 0 : jt.ping_avg_bucket) !== (null === bt || void 0 === bt ? void 0 : bt.ping_avg_bucket) || (null === jt || void 0 === jt ? void 0 : jt.ping_max_bucket) !== (null === bt || void 0 === bt ? void 0 : bt.ping_max_bucket)
      }
      addUnboundKeyPresses(tt) {
        for (const [bt, dt] of tt) {
          var jt;
          this.unboundKeyPresses.set(bt, (null !== (jt = this.unboundKeyPresses.get(bt)) && void 0 !== jt ? jt : 0) + dt)
        }
      }
      toProperties() {
        var tt;
        let jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (tt = this.gamesJoined[0]) && void 0 !== tt ? tt : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(jt),
            had_error: this.flags.has("had_error"),
            disconnected: this.flags.has("disconnected"),
            purchase_intent: this.flags.has("purchase_intent"),
            ad_shown: this.flags.has("ad_shown"),
            max_hitch_ms: this.maxHitchMs,
            ...this.unboundKeyTags()
          },
          ...this.fpsTags,
          ...this.pingTags()
        }
      }
      unboundKeyTags() {
        let tt = 0,
          jt = "",
          bt = 0;
        for (const [dt, qt] of this.unboundKeyPresses) tt += qt, (qt > bt || qt === bt && dt < jt) && (jt = dt, bt = qt);
        return {
          unbound_key_presses: tt,
          top_unbound_key: jt
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: kt(this.pingSumMs / this.pingSamples),
          ping_max_bucket: kt(this.maxPingMs)
        }
      }
      isQuickQuit(tt) {
        var jt;
        if (null === this.firstGame) return !1;
        const bt = null !== (jt = this.firstGame.leftAtMs) && void 0 !== jt ? jt : tt;
        return null !== bt && bt - this.firstGame.joinedAtMs < dt.h
      }
    }
    var wt = bt(1246),
      At = bt(1085),
      tj = bt(348),
      jj = bt(1093),
      bj = bt(1076),
      dj = bt(3896),
      qj = bt(16),
      Kj = bt(2063),
      Wj = bt(19),
      Dj = bt(1403),
      aj = bt(1340),
      Qj = bt(1592),
      Cj = bt(2321),
      Jj = bt(1745),
      Vj = bt(41323),
      pj = bt(75),
      Ij = bt(41314),
      Tj = bt(1366);
    class nj {
      constructor(tt, jt, bt) {
        this.replay = tt, this.quitContext = jt, this.flows = bt, this.errorThrottle = new Ft({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Ft({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (tt => {
            const jt = tt.error;
            this.captureError("error", tt.message, tt.filename ? `${tt.filename}:${tt.lineno}:${tt.colno}` : null, jt instanceof Error ? jt.name : null, (0, Ij.d)(tt))
          })), window.addEventListener("unhandledrejection", (tt => {
            const jt = tt.reason;
            this.captureError("unhandled_rejection", jt instanceof Error ? jt.message : String(jt), null, jt instanceof Error ? jt.name : null, (0, Ij.d)(tt))
          })), Wj.k.subscribe("unrecoverableError", (tt => {
            this.captureError("unrecoverable", tt, null, null, !0)
          })),
          function(tt) {
            var jt, bt;
            if ("undefined" === typeof PerformanceObserver || null === (jt = null === (bt = PerformanceObserver.supportedEntryTypes) || void 0 === bt ? void 0 : bt.includes("long-animation-frame")) || void 0 === jt || !jt) return;
            let dt = null;
            new PerformanceObserver((jt => {
              for (const Kt of jt.getEntries()) {
                var bt, qt;
                const jt = Kt,
                  Wt = !(null !== dt && jt.startTime - dt.endMs < 50) || jt.duration >= 3 * (null !== (bt = null === (qt = dt) || void 0 === qt ? void 0 : qt.durationMs) && void 0 !== bt ? bt : 0);
                dt = {
                  endMs: jt.startTime + jt.duration,
                  durationMs: jt.duration
                }, !document.hidden && jt.duration >= 100 && Wt && tt({
                  frameMs: jt.duration,
                  mainThreadMs: (0, Tj.p)(jt)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((tt => {
            this.onFrameHitch(tt)
          }))
      }
      attachToRender() {
        if (this.attachedToRender) return;
        const tt = (0, aj.J)().gameRender();
        null !== tt && (this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", tt.renderer],
          ["gpu_vendor", (0, pj.getGpuVendor)()]
        ])), tt.canvas.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), tt.canvas.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        })))
      }
      captureError(tt, jt, bt, qt, Kt) {
        const Wt = it(jt).slice(0, 300);
        Kt && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Dt = this.errorThrottle.allow(`${tt}:${Wt}`, Date.now());
        null !== Dt && (this.replay.captureClientError(tt, Wt, {
          source: bt,
          error_name: qt,
          suppressed_since_last: Dt
        }), this.replay.addReplayMarker(dt.g.error, {
          kind: tt,
          message: Wt
        }))
      }
      onFrameHitch(tt) {
        let {
          frameMs: jt,
          mainThreadMs: bt
        } = tt;
        const dt = this.flows.stay;
        if (null === dt || null === dt.playableAtMs || performance.now() - dt.playableAtMs < 2e3) return;
        (0, Jj.u)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(jt));
        const qt = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== qt && this.replay.capture("frame_hitch", {
          za: Math.round(jt),
          main_thread_ms: Math.round(bt),
          game_name_with_variation: dt.name,
          suppressed_since_last: qt
        })
      }
    }
    var oj = bt(7450),
      rj = bt(331);
    class ij {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = tt, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === jt ? 1 / 0 : tt.indexOf(jt)
      }
      reach(tt) {
        const jt = this.steps.indexOf(tt);
        if (jt > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, jt), null;
        const bt = jt === this.gateIndex ? Math.max(jt, this.heldIndex) : jt;
        return bt <= this.furthestIndex ? null : (this.furthestIndex = bt, bt)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Rj = {
      unbound_key_burst: {
        count: 4,
        windowMs: 5e3
      },
      menu_toggling: {
        count: 4,
        windowMs: 1e4
      },
      block_change_refused: {
        count: 3,
        windowMs: 1e4
      },
      pointer_lock_failed: {
        count: 2,
        windowMs: 1e4
      }
    };
    class zj {
      constructor(tt) {
        this.threshold = tt, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(tt) {
        const {
          count: jt,
          windowMs: bt
        } = this.threshold;
        if (!this.armed && tt - this.lastAtMs >= bt && (this.armed = !0), this.lastAtMs = tt, !this.armed) return !1;
        for (this.times.push(tt); this.times.length > 0 && tt - this.times[0] >= bt;) this.times.shift();
        return !(this.times.length < jt) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class lj {
      constructor(tt) {
        this.onSignal = tt, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [jt, bt] of Object.entries(Rj)) this.bursts.set(jt, new zj(bt))
      }
      note(tt, jt) {
        if (this.bursts.get(tt).note(jt)) {
          const {
            count: jt,
            windowMs: bt
          } = Rj[tt];
          this.signal(tt, jt, bt)
        }
      }
      checkIdle(tt) {
        let {
          nowMs: jt,
          lastInputAtMs: bt,
          pointerLocked: dt,
          playable: qt,
          visible: Kt
        } = tt;
        jt - (null !== bt && void 0 !== bt ? bt : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && dt && qt && Kt && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = tt && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (tt ? 1 : 0),
          frustration_signals: jt.join(",")
        }
      }
      signal(tt, jt, bt) {
        this.signalCount++, this.seen.includes(tt) || this.seen.push(tt), this.onSignal(tt, jt, bt)
      }
    }
    const Bj = oj.k.indexOf("first_input"),
      Yj = oj.k.indexOf("first_move"),
      Nj = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class vj {
      constructor(tt, jt, bt) {
        this.replay = tt, this.quitContext = jt, this.deps = bt, this.ladder = new ij(oj.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Ft({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.unsentStepMarkers = [], this.frustration = new lj(((tt, jt, bt) => {
          this.onFrustration(tt, jt, bt)
        })), jt.setFlowProperties((tt => this.quitProperties(tt)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var tt;
        this.reachStep("page_loaded"), Wj.k.subscribe("sessionReplayStayOpened", (tt => {
          this.resendStay(tt)
        })), Wj.k.subscribe("pointerLockUpdate", (tt => {
          this.pointerLockChanged(tt)
        })), Wj.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Wj.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Wj.k.subscribe("controlsTutorialShown", (tt => {
          this.controlsTutorialShown(tt)
        })), Wj.k.subscribe("showShopTouchTutorial", (tt => {
          !1 !== tt && this.controlsTutorialShown("shop")
        })), Wj.k.subscribe("appManagerUpdated|openInGameMenuName", (tt => {
          this.inGameMenuChanged(tt)
        })), Wj.k.subscribe("appManagerUpdated|openEverythingMenuName", (tt => {
          this.everythingMenuChanged(tt)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (tt = (0, Vj.c)()) || void 0 === tt || tt.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(tt, jt, bt) {
        const dt = bt && jt === this.lastGameName;
        this.lastGameName = jt, this.stopWatchingMoves();
        const qt = {
          name: jt,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new ij(oj.k, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = qt, this.reachStayStep("joined"), tt >= 2 && !dt && this.reachStep("second_game"), qt
      }
      gamePlayable() {
        const tt = this.currentStay;
        null !== tt && (tt.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const tt = this.currentStay;
        null === tt || null === tt.playableAtMs || tt.ladder.furthestStepIndex >= Bj || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      BJ() {
        var tt, jt, bt;
        this.sendStepMarkers(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (tt = this.quitContext.getLastInputAtMs()) && void 0 !== tt ? tt : 0, null !== (jt = null === (bt = this.currentStay) || void 0 === bt ? void 0 : bt.playableAtMs) && void 0 !== jt ? jt : 0),
          pointerLocked: this.deps.isPointerLocked() && "gamepad" !== this.deps.getInputDevice(),
          playable: this.isPlayable(),
          visible: this.deps.isPageVisible()
        })
      }
      pointerLocked() {
        this.isPlayable() && (this.everPointerLocked = !0, this.activate("first_pointer_lock"), this.reachStep("pointer_locked"), this.reachStayStep("pointer_locked"))
      }
      pointerLockFailed() {
        this.isPlayable() && this.deps.now() - this.pointerUnlockedAtMs >= 1500 && this.noteFrustration("pointer_lock_failed")
      }
      moved() {
        this.stopWatchingMoves(), this.activate("first_move", {
          input: Nj[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(tt) {
        null !== tt && this.menuOpened(tt, "inventory" === tt ? "first_inventory_open" : null)
      }
      everythingMenuChanged(tt) {
        const jt = null === this.everythingMenu;
        this.everythingMenu = tt, null !== tt && (this.menuOpened(tt, tt === rj.t.SETTINGS ? "first_settings_open" : null), tt === rj.t.SETTINGS && jt && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(tt) {
        tt ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(tt) {
        const jt = `controls_tutorial_${tt}`;
        this.activations.has(jt) || (this.activations.add(jt), this.replay.capture("controls_tutorial_shown", {
          tutorial: tt,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const tt = this.currentStay;
        null !== tt && tt.unboundKeyPresses < oj.o && (tt.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: tt.unboundKeyPresses
        }))
      }
      noteFrustration(tt) {
        this.frustration.note(tt, this.deps.now())
      }
      quitProperties(tt) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(tt),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var tt;
        return {
          furthest_step: null !== (tt = this.ladder.furthest) && void 0 !== tt ? tt : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(tt) {
        null !== this.ladder.reach(tt) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(oj.e.indexOf(tt)), this.sendStepMarkers())
      }
      sendStepMarkers() {
        for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(dt.g.step, {
            step: this.unsentStepMarkers[0]
          }, !0);) this.unsentStepMarkers.shift()
      }
      resendStay(tt) {
        const jt = this.currentStay;
        var bt;
        null !== jt && jt.name === tt && this.deps.publishStayProgress({
          furthestStep: null !== (bt = jt.ladder.furthest) && void 0 !== bt ? bt : void 0,
          unboundKeyPresses: jt.unboundKeyPresses
        })
      }
      reachStayStep(tt) {
        var jt;
        const bt = null === (jt = this.currentStay) || void 0 === jt ? void 0 : jt.ladder;
        void 0 !== bt && null !== bt.reach(tt) && this.deps.publishStayProgress({
          furthestStep: bt.furthest
        })
      }
      menuOpened(tt, jt) {
        this.replay.capture("menu_opened", {
          menu: tt
        }), null !== jt && this.activate(jt)
      }
      activate(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(tt) || (this.activations.add(tt), this.replay.capture(tt, {
          ...jt,
          ...this.timing()
        }))
      }
      timing() {
        var tt, jt;
        const bt = this.deps.now(),
          dt = null !== (tt = null === (jt = this.currentStay) || void 0 === jt ? void 0 : jt.playableAtMs) && void 0 !== tt ? tt : null;
        return {
          ms_since_page_load: Math.round(bt),
          ms_since_playable: null === dt ? null : Math.round(bt - dt)
        }
      }
      onFrustration(tt, jt, bt) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(dt.g.frustration, {
          signal: oj.g.indexOf(tt)
        });
        const qt = this.frustrationThrottle.allow(tt, Date.now());
        null !== qt && this.replay.capture("frustration_signal", {
          signal: tt,
          count: jt,
          window_ms: bt,
          suppressed_since_last: qt
        })
      }
      watchMoves() {
        var tt, jt;
        if (0 === this.moveSubscriptions.length && (null !== (tt = null === (jt = this.currentStay) || void 0 === jt ? void 0 : jt.ladder.furthestStepIndex) && void 0 !== tt ? tt : 1 / 0) < Yj) {
          const tt = () => {
            this.moved()
          };
          this.moveSubscriptions = [Wj.k.subscribe("usedKeyboard", tt), Wj.k.subscribe("stickMoved", tt)]
        }
      }
      stopWatchingMoves() {
        for (const tt of this.moveSubscriptions) Wj.k.unsubscribe(tt);
        this.moveSubscriptions = []
      }
    }
    const Oj = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Sj = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Mj(tt) {
      var jt;
      return null !== (jt = Sj.find((jt => tt.includes(jt)))) && void 0 !== jt ? jt : "none"
    }

    function Hj(tt, jt, bt) {
      return null !== tt && jt - tt < bt
    }
    class cj {
      constructor() {
        this.history = {
          lastHitchAtMs: null,
          lastDeathAtMs: null,
          lastInputAtMs: null,
          lastErrorAtMs: null,
          lastAdFinishedAtMs: null,
          adPlaying: !1
        }, this.lastLoadStep = null, this.flowProperties = () => ({})
      }
      setFlowProperties(tt) {
        this.flowProperties = tt
      }
      noteInput(tt) {
        this.history.lastInputAtMs = tt
      }
      noteHitch(tt) {
        this.history.lastHitchAtMs = tt
      }
      noteDeath(tt) {
        this.history.lastDeathAtMs = tt
      }
      noteError(tt) {
        this.history.lastErrorAtMs = tt
      }
      getLastInputAtMs() {
        return this.history.lastInputAtMs
      }
      forgetGame() {
        this.history.lastDeathAtMs = null, this.history.lastHitchAtMs = null, this.history.lastErrorAtMs = null
      }
      noteAdStarted() {
        this.history.adPlaying = !0
      }
      noteAdFinished(tt) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = tt
      }
      noteLoadStep(tt) {
        this.lastLoadStep = tt
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(tt) {
        const jt = function(tt, jt) {
            var bt, dt;
            const qt = [];
            return Hj(jt.lastHitchAtMs, tt.nowMs, 15e3) && qt.push("quit_after_hitch"), Hj(jt.lastDeathAtMs, tt.nowMs, 15e3) && qt.push("quit_after_death"), tt.loading ? qt.push("quit_during_load") : "page" !== tt.quitFrom || tt.inGame && !tt.menuOpen || qt.push("quit_in_menu"), Hj(null !== (bt = jt.lastInputAtMs) && void 0 !== bt ? bt : 0, tt.nowMs, 6e4) || qt.push("quit_idle"), (!0 === jt.adPlaying || Hj(null !== (dt = jt.lastAdFinishedAtMs) && void 0 !== dt ? dt : null, tt.nowMs, 3e4)) && qt.push("quit_after_ad"), qt
          }(tt, this.history),
          bt = function(tt, jt) {
            var bt;
            return Hj(jt.lastDeathAtMs, tt, 1e4) || Hj(null !== (bt = jt.lastErrorAtMs) && void 0 !== bt ? bt : null, tt, 1e4)
          }(tt.nowMs, this.history),
          dt = {
            quit_from: tt.quitFrom,
            in_game: tt.inGame,
            quit_reasons: jt.join(","),
            quit_reason: Mj(jt),
            rage_quit: bt,
            ...this.flowProperties(bt)
          };
        var qt;
        jt.includes("quit_during_load") && (dt.last_load_step = null !== (qt = this.lastLoadStep) && void 0 !== qt ? qt : "none");
        null !== tt.gameName && (dt.game_name_with_variation = tt.gameName, dt.game_name = (0, tj._b)(tt.gameName));
        for (const Kt of Oj) dt[Kt] = jt.includes(Kt);
        return {
          reasons: jt,
          properties: dt
        }
      }
    }
    class sj {
      constructor(tt) {
        this.deps = tt, this.quitContext = new cj, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
      }
      joinStarted() {
        this.loading = !0, this.nextLeaveIsNotAQuit = !1, this.inGame && (this.switching = !0), this.resolvePendingQuitAsSwitch()
      }
      gameJoined() {
        this.inGame = !0, this.switching = !1
      }
      gamePlayable() {
        this.loading = !1
      }
      joinFailed(tt) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", tt)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(tt) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: tt
        })
      }
      gameLeft(tt) {
        const jt = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          bt = this.switching,
          dt = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === tt) return;
        if (bt || (this.loading = !1), jt) return void this.quitContext.forgetGame();
        const qt = this.quitContext.quit({
          quitFrom: "game",
          gameName: tt,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: dt,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), bt ? this.captureSwitch(qt) : this.startPendingQuit(qt)
      }
      gameReplayOpened(tt) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(tt), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: tt
        })
      }
      playPageLeft() {
        this.loading && !this.inGame && (this.loading = !1, this.startPendingQuit(this.quitContext.quit({
          quitFrom: "game",
          gameName: null,
          nowMs: this.deps.now(),
          inGame: !1,
          loading: !0,
          menuOpen: !1
        })))
      }
      pageHidden(tt) {
        if (this.exited) return;
        this.exited = !0;
        const jt = this.pendingQuit;
        null !== jt && (clearTimeout(jt.timer), this.pendingQuit = null, this.deps.onGameQuit(jt.quit), this.deps.captureOnExit("quit_context", jt.quit.properties, jt.atEpochMs));
        const bt = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          dt = this.quitContext.quit(bt);
        this.inGame && this.deps.onGameQuit(dt), this.deps.captureOnExit("quit_context", {
          ...tt,
          ...dt.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(tt) {
        this.resolvePendingQuitAsSwitch();
        const jt = {
          quit: tt,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === jt && (this.pendingQuit = null, this.deps.onGameQuit(tt), this.deps.capture("quit_context", tt.properties, jt.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = jt
      }
      resolvePendingQuitAsSwitch() {
        const tt = this.pendingQuit;
        null !== tt && (clearTimeout(tt.timer), this.pendingQuit = null, "string" === typeof tt.quit.properties.game_name_with_variation && this.captureSwitch(tt.quit))
      }
      captureSwitch(tt) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: tt.properties.game_name_with_variation,
          from_game_name: tt.properties.game_name,
          after_death: tt.reasons.includes("quit_after_death"),
          after_hitch: tt.reasons.includes("quit_after_hitch")
        })
      }
    }
    var mj = bt(7460);
    class ej {
      constructor(tt) {
        this.replay = tt, this.pointerLockThrottle = new Ft({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(tt) {
        tt.onUnboundKey((tt => {
          this.onUnboundKey(tt)
        })), tt.onPointerLock((tt => {
          const jt = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== jt && this.replay.capture("pointer_lock_changed", {
            locked: tt,
            in_game: "inGame" === qj.e.get("gameState"),
            menu_open: (0, Jj.u)(),
            suppressed_since_last: jt
          })
        })), Wj.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(tt) {
        var jt, bt;
        const dt = (0, Dj.e)().gameNameWithVariation;
        dt !== this.game && (this.flush(!1), this.game = dt);
        const qt = null !== (jt = (0, mj.k)(tt)) && void 0 !== jt ? jt : tt;
        this.counts.set(qt, (null !== (bt = this.counts.get(qt)) && void 0 !== bt ? bt : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(tt) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const jt = (bt = this.counts, [...bt].sort(((tt, jt) => jt[1] - tt[1] || (tt[0] < jt[0] ? -1 : 1))));
        var bt;
        let dt = 0;
        for (const [, Kt] of jt) dt += Kt;
        const qt = {
          key_counts: Object.fromEntries(jt),
          keys: jt.map((tt => {
            let [jt] = tt;
            return jt
          })).join(","),
          top_key: jt[0][0],
          presses: dt,
          game_name: null === this.game ? null : (0, tj._b)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), tt ? this.replay.captureOnExit("unbound_keys", qt) : this.replay.capture("unbound_keys", qt)
      }
    }
    var Uj = bt(142);

    function Gj(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = Uj.k[tt]) || void 0 === bt ? void 0 : bt.toLowerCase()) && void 0 !== jt ? jt : String(tt)
    }
    class xj {
      constructor(tt, jt) {
        this.replay = tt, this.quitContext = jt, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(tt) {
        if (this.steps.has(tt)) return;
        const jt = performance.now();
        this.steps.set(tt, jt);
        const bt = Gj(tt);
        this.quitContext.noteLoadStep(bt), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: bt,
          step_number: tt,
          ms_since_page_load: Math.round(jt),
          ms_since_load_start: null === this.startedAtMs ? null : Date.now() - this.startedAtMs
        })
      }
      ended() {
        this.startedAtMs = null, this.resetSteps()
      }
      forgetStart() {
        this.startedAtMs = null
      }
      playable() {
        let tt = null,
          jt = null;
        for (const [dt, qt] of [...this.steps].sort(((tt, jt) => tt[1] - jt[1]))) null !== jt && (null === tt || qt - jt > tt.ms) && (tt = {
          step: dt,
          ms: qt - jt
        }), jt = qt;
        const bt = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: bt,
          slowest_load_step: null === tt ? null : Gj(tt.step),
          slowest_load_step_ms: null === tt ? null : Math.round(tt.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const hj = ["keydown", "pointerdown", "touchstart"];
    class Zj {
      constructor(tt) {
        this.replay = tt, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(tt) {
            var jt;
            let bt = !1;
            const dt = (jt, dt, qt) => {
              bt || (bt = !0, tt(jt, dt, qt))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (jt = PerformanceObserver.supportedEntryTypes) && void 0 !== jt && jt.includes("first-input")) {
              const tt = new PerformanceObserver((jt => {
                const [bt] = jt.getEntries();
                tt.disconnect(), dt(bt.name, bt.startTime, !0)
              }));
              return void tt.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const qt = new AbortController,
              Kt = tt => {
                qt.abort(), dt(tt.type, tt.timeStamp, !1)
              };
            for (const Wt of hj) window.addEventListener(Wt, Kt, {
              capture: !0,
              passive: !0,
              signal: qt.signal
            })
          }(((tt, jt, bt) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", tt],
              ["ms_since_page_load", Math.round(jt)],
              ["buffered", bt]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(tt, jt) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", tt],
          ["ms_since_playable", Math.round(performance.now() - jt)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const tt = performance.getEntriesByType("navigation")[0],
          jt = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: tt ? Math.round(tt.responseStart) : null,
          first_contentful_paint_ms: jt ? Math.round(jt.startTime) : null,
          dom_content_loaded_ms: tt ? Math.round(tt.domContentLoadedEventEnd) : null,
          load_ms: tt ? Math.round(tt.loadEventEnd) : null,
          transfer_kb: tt ? Math.round(tt.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        })
      }
    }
    class Pj {
      constructor(tt, jt) {
        this.replay = tt, this.quitContext = jt, this.settings = qj.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Wj.k.subscribe("purchaseStarted", (tt => {
          let {
            product: jt
          } = tt;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: jt
          })
        })), Wj.k.subscribe("purchaseEnded", (tt => {
          let {
            outcome: jt
          } = tt;
          this.replay.capture("purchase_ended", {
            outcome: jt
          })
        })), Wj.k.subscribe("adRequested", (tt => {
          let {
            adKind: jt,
            provider: bt
          } = tt;
          this.adRequest = {
            adKind: jt,
            provider: bt,
            atMs: performance.now()
          }
        })), Wj.k.subscribe("appManagerUpdated|soundOnFromAd", (tt => {
          tt && null !== this.playingAd ? this.onAdFinished() : tt || null !== this.playingAd || this.onAdStarted()
        })), Wj.k.subscribe("appManagerUpdated|clientEscMenuOptions", (tt => {
          qj.e.isApplyingDefaults ? this.settings = tt : this.onSettingsChanged(tt)
        }))
      }
      onAdStarted() {
        var tt, jt;
        const bt = performance.now(),
          dt = null !== this.adRequest && bt - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (tt = null === dt || void 0 === dt ? void 0 : dt.adKind) && void 0 !== tt ? tt : "unknown",
          provider: null !== (jt = null === dt || void 0 === dt ? void 0 : dt.provider) && void 0 !== jt ? jt : null,
          startedAtMs: bt
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, bt))
      }
      onAdFinished() {
        const tt = performance.now(),
          jt = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(tt), this.replay.capture("ad_finished", {
          ...this.adProperties(jt, tt),
          ad_ms: Math.round(tt - jt.startedAtMs)
        })
      }
      adProperties(tt, jt) {
        return {
          ad_kind: tt.ad_kind,
          provider: tt.provider,
          minutes_since_page_load: Math.floor(jt / 6e4),
          in_game: "inGame" === qj.e.get("gameState")
        }
      }
      onSettingsChanged(tt) {
        Object.assign(this.pendingSettings, function(tt, jt) {
          const bt = {};
          for (const dt of Object.keys(jt)) tt[dt] !== jt[dt] && (bt[dt] = jt[dt]);
          return bt
        }(this.settings, tt)), this.settings = tt, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function uj(tt) {
      switch ((0, wt.r)(tt)) {
        case At.e.DISCORD_GUILD:
          return "discord_guild";
        case At.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, wt.F)(tt) ? "public" : "private"
      }
    }
    class gj {
      constructor(tt) {
        this.replay = tt, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Zj(tt), this.leaves = new sj({
          capture: (jt, bt, dt) => {
            void 0 === dt ? tt.capture(jt, bt) : tt.captureAt(jt, bt, dt)
          },
          captureOnExit: (jt, bt, dt) => {
            tt.captureOnExit(jt, bt, dt)
          },
          onGameQuit: tt => {
            let {
              reasons: jt,
              properties: bt
            } = tt;
            const dt = bt.game_name_with_variation;
            Wj.k.kC("sessionReplayGameQuit", {
              reasons: jt,
              gameName: "string" === typeof dt ? dt : null
            })
          },
          isMenuOpen: Jj.u,
          isJoinAbandoned: Cj.f,
          now: () => performance.now()
        }), this.joinLoad = new xj(tt, this.leaves.quitContext), this.flows = function(tt, jt) {
          return new vj(tt, jt, {
            now: () => performance.now(),
            isTouchScreen: () => qj.e.get("isTouchScreen"),
            getInputDevice: () => qj.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: tt => {
              Wj.k.kC("sessionReplayStayProgress", tt)
            }
          })
        }(tt, this.leaves.quitContext), this.health = new nj(tt, this.leaves.quitContext, this.flows)
      }
      start() {
        const tt = (0, Vj.c)(),
          jt = new ej(this.replay);
        null !== tt && jt.start(tt), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const bt = qj.e.get("gameState");
        "inGame" === bt ? this.joinConnectedGame() : "loadingScreen" !== bt && "findingLobby" !== bt || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Pj(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, aj.C)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.nB()
        }), 1e3), window.addEventListener("pagehide", (() => {
          jt.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (tt => {
          tt.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const tt = tt => {
          var jt, bt;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(tt.timeStamp), this.flows.input();
          const dt = null !== (jt = null === (bt = this.flows.stay) || void 0 === bt ? void 0 : bt.playableAtMs) && void 0 !== jt ? jt : null;
          this.pageEvents.firstInGameInputSent || null === dt || this.pageEvents.onFirstInGameInput(tt.type, dt)
        };
        for (const jt of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(jt, tt, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Wj.k.subscribe("joinedGame", (tt => {
          let {
            gameNameWithVariation: jt,
            lobbyName: bt
          } = tt;
          (0, Cj.f)() || this.onJoinedGame(jt, bt)
        })), Wj.k.subscribe("leaveGame", (() => {
          var tt, jt;
          const bt = null !== (tt = null === (jt = this.flows.stay) || void 0 === jt ? void 0 : jt.name) && void 0 !== tt ? tt : null;
          this.onLeftGame(), this.leaves.gameLeft(bt)
        })), Wj.k.subscribe("replayViewer|replayLoaded", (() => {
          const tt = this.flows.stay;
          null !== tt && (this.onLeftGame(), this.leaves.gameReplayOpened(tt.name))
        })), Wj.k.subscribe("matchmakeAndPlayStepCompleted", (tt => {
          let {
            step: jt
          } = tt;
          this.joinLoad.stepCompleted(jt)
        })), Wj.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Wj.k.subscribe("joinFailed", (tt => {
          let {
            step: jt,
            severity: bt
          } = tt;
          this.leaves.joinFailed({
            step: jt,
            severity: bt,
            game_name_with_variation: (0, Dj.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Wj.k.subscribe("kickedForAfk", (() => {
          var tt, jt;
          this.leaves.kickedForAfk(null !== (tt = null === (jt = this.flows.stay) || void 0 === jt ? void 0 : jt.name) && void 0 !== tt ? tt : null)
        })), Wj.k.subscribe("unwantedLeftGame", (tt => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: tt.reason,
            can_reconnect: tt.canReconnect,
            automatically_reconnect: tt.automaticallyReconnect,
            requires_refresh: tt.requiresRefresh
          })
        })), Wj.k.subscribe("appManagerUpdated|gameState", (tt => {
          "loadingScreen" === tt ? this.leaves.joinStarted() : "findingLobby" === tt ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: qj.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === tt ? this.onPlayable() : "landingPage" === tt && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Wj.k.subscribe("appManagerUpdated|gameEntrySource", (tt => {
          "autoReconnect" !== tt && "manualReconnect" !== tt || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === tt
          })
        })), Wj.k.subscribe("sessionReplayPlayerKill", (tt => {
          let {
            killstreak: jt
          } = tt;
          this.replay.capture("player_kill", {
            killstreak: jt
          })
        }))
      }
      onPlayable() {
        (0, Cj.f)() || (0, Dj.h)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Dj.h)()) return;
        const {
          gameNameWithVariation: tt,
          lobbyName: jt
        } = (0, Dj.e)();
        null !== tt && null !== jt ? this.onJoinedGame(tt, jt) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(tt, jt) {
        this.replay.takeFullSnapshot();
        const bt = (0, wt.F)(jt),
          dt = qj.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, tt, "autoReconnect" === dt || "manualReconnect" === dt), "inGame" === qj.e.get("gameState") && this.flows.gamePlayable();
        const qt = Qj.clientSidePartyStateManager.getPartyInformation(),
          Kt = {
            game_name: (0, tj._b)(tt),
            game_name_with_variation: tt,
            game_number: this.gamesJoined,
            game_analytics_id: (0, jj.e)(tt, bt),
            is_custom_game: (0, bj.m)(tt),
            lobby_type: uj(jt),
            in_party: null !== qt,
            party_size: null === qt ? 0 : qt.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(tt, Kt), this.replay.capture("game_joined", {
          ...Kt,
          entry_source: dt
        }), this.replay.capture("$screen", {
          $screen_name: Kt.is_custom_game ? `custom: ${Kt.game_analytics_id}` : Kt.game_name
        }), this.subscribeToDeaths(tt)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const tt = this.flows.stay;
        null !== tt && (this.replay.capture("game_left", {
          game_name_with_variation: tt.name,
          duration_ms: Date.now() - tt.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(tt) {
        this.unsubscribeDeaths();
        let jt = !0;
        this.unsubscribeDeaths = Kj.gameBridge.subscribe("localPlayerAliveSet", (bt => {
          const qt = jt && !bt;
          if (jt = bt, qt) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [jt, bt, qt] = Kj.gameBridge.lookup("localPos", null), Kt = {
              x: Math.round(jt),
              y: Math.round(bt),
              z: Math.round(qt)
            }, Wt = this.flows.stay, Dt = null === Wt ? {} : {
              death_number: ++Wt.deaths,
              seconds_since_join: Math.round((Date.now() - Wt.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Kt,
              game_name_with_variation: tt,
              ...Dt
            }), this.replay.addReplayMarker(dt.g.death, Kt)
          }
        }))
      }
      nB() {
        this.health.attachToRender();
        const tt = performance.now(),
          jt = tt - this.lastTickMs,
          bt = jt <= 5e3,
          qt = this.flows.stay;
        if (null !== qt && null !== qt.playableAtMs && !document.hidden && bt && qt.visiblePlayedMs < 6e4 && (qt.visiblePlayedMs += jt, qt.visiblePlayedMs >= 6e4)) {
          const jt = Math.round(tt);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: qt.name,
            ms_since_page_load: jt,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: jt
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.BJ();
        const Kt = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Kt && bt && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / jt : null);
        const Wt = Kt ? dj.e.getLastColyseusPingMs() : null;
        null !== Wt && this.replay.addPingSample(Wt), this.framesThisTick = 0, this.lastTickMs = tt, this.ticks++, this.ticks % 2 === 0 && (Kt && this.inputSinceActiveMarker && this.replay.addReplayMarker(dt.g.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue(this.ticks, 30)
      }
    }
    var Xj = bt(1226),
      Ej = bt(1215),
      Fj = bt(41274);

    function yj(tt) {
      return tt.length + 64
    }
    async function Lj() {
      return new Response("{}")
    }

    function kj(tt, jt, bt) {
      return Fj.e.fetch(tt, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: jt,
        signal: (0, Xj.x)(3e4)
      }, bt)
    }
    class fj {
      constructor(tt) {
        var jt, bt, dt;
        let qt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = tt, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (jt = qt.url) && void 0 !== jt ? jt : `${Ej.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (bt = qt.post) && void 0 !== bt ? bt : kj, this.isHidden = null !== (dt = qt.isHidden) && void 0 !== dt ? dt : () => "hidden" === document.visibilityState
      }
      start() {
        setInterval((() => {
          this.flush()
        }), 1e4), document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        })), window.addEventListener("pagehide", (() => {
          this.unloading = !0, this.flush()
        })), window.addEventListener("pageshow", (() => {
          this.unloading = !1
        }))
      }
      add(tt) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const jt = function(tt) {
            const jt = {
              ...tt.properties
            };
            return void 0 !== tt.$set && (jt.$set = {
              ...tt.properties.$set,
              ...tt.$set
            }), void 0 !== tt.$set_once && (jt.$set_once = {
              ...tt.$set_once,
              ...tt.properties.$set_once
            }), void 0 !== tt.$unset && (jt.$unset = tt.$unset), {
              uuid: tt.uuid,
              event: tt.event,
              timestampMs: tt.timestamp.getTime(),
              properties: JSON.stringify(jt)
            }
          }(tt),
          bt = (0, Fj.g)(JSON.stringify(jt));
        jt.properties.length > 32768 || jt.event.length > 64 || yj(this.uploadToken) + bt > 102400 ? console.warn(`Session replay timeline event ${jt.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: jt,
          bytes: bt,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((tt, jt) => tt.event.timestampMs - jt.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const tt = this.takeBatch();
          this.refusedTokens.has(tt.uploadToken) || this.send(tt)
        }
      }
      trimToCap() {
        let tt = this.retries.length + this.queue.length - 1e3;
        if (tt <= 0) return void(this.overflowWarned = !1);
        const jt = Math.min(tt, this.retries.length);
        this.retries.splice(0, jt), tt -= jt, this.queue.splice(0, tt), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const tt = this.queue.shift(),
          jt = [tt];
        let bt = yj(tt.uploadToken) + tt.bytes;
        for (; this.queue.length > 0 && jt.length < 100 && this.queue[0].uploadToken === tt.uploadToken && bt + this.queue[0].bytes <= 32768;) {
          const tt = this.queue.shift();
          jt.push(tt), bt += tt.bytes
        }
        return {
          uploadToken: tt.uploadToken,
          events: jt
        }
      }
      async send(tt) {
        const jt = await this.sendOnce(tt);
        if ("refused" === jt && this.refusedTokens.add(tt.uploadToken), "retryLater" !== jt) return;
        const bt = tt.events.filter((tt => ++tt.attempts < 3));
        bt.length < tt.events.length && console.error(`Session replay timeline: dropped ${tt.events.length-bt.length} events after 3 attempts.`), this.retries.push(...bt), this.trimToCap()
      }
      async sendOnce(tt) {
        const jt = {
            uploadToken: tt.uploadToken,
            sentAtMs: Date.now(),
            events: tt.events.map((tt => tt.event))
          },
          bt = JSON.stringify(jt);
        let dt, qt = null;
        try {
          dt = await this.post(this.url, bt, (0, Fj.g)(bt)), dt.ok && (qt = await dt.json())
        } catch (Kt) {
          return console.warn("Session replay timeline upload failed.", Kt), "retryLater"
        }
        return null === qt ? 408 === dt.status || 429 === dt.status || dt.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${dt.status}; dropped ${tt.events.length} events.`), "dropped") : "rejected" in qt ? qt.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${qt.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var wj = bt(41291),
      Aj = bt(5426),
      tb = bt(1344);
    class jb {
      constructor(tt) {
        var jt;
        this.tags = new ft, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: bt
        } = tt;
        this.onDomBatch = tt.onDomBatch;
        const Wt = null !== tt.onDomBatch;
        Wt && this.patchRecorder(), this.timeline = new fj(bt.uploadToken, tt.dryRun ? {
            post: Lj
          } : {}), this.timeline.start(),
          function(tt) {
            const jt = {
                supportedCompression: [qt.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              bt = window;
            bt._POSTHOG_REMOTE_CONFIG = {
              ...bt._POSTHOG_REMOTE_CONFIG,
              [tt]: {
                config: jt
              }
            }
          }(tt.posthog.projectApiKey), qt.g.init(tt.posthog.projectApiKey, xt({
            apiHost: tt.posthog.apiHost,
            recordingId: bt.recordingId,
            recordDom: Wt,
            ownOrigins: [window.location.origin, new URL(Ej.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: bt.anonymised,
            showsChat: (0, dt.m)(bt),
            allowAutomatedBrowsers: (0, Aj.d)((0, Aj.h)(), !1),
            onTimelineEvent: tt => {
              this.timeline.add(tt), "$pageview" === tt.event && tt.properties.$current_url && this.addReplayMarker("$pageview", {
                href: tt.properties.$current_url
              })
            },
            onDomBatch: tt => {
              this.takeDomBatch(tt)
            }
          })), Wt && qt.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = bt.recordingId, qt.g.onSessionId((tt => {
            tt !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${tt} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(tt, jt) {
            const {
              recording: bt
            } = tt, dt = {
              ...bt.tags,
              site_used: Pt.siteUsed,
              subsite_used: null !== Pt.subsiteUsed && void 0 !== Pt.subsiteUsed ? Pt.subsiteUsed : "",
              is_iframed: Pt.isIframed,
              entry_path: location.pathname,
              ...ut(),
              ...Xt(bt, jt),
              client_build: Zt.c
            };
            qt.g.register(dt), null !== tt.videoStatus && qt.g.register({
              replay_video_status: tt.videoStatus
            }), qt.g.setPersonProperties(dt, {
              ...Et("initial_", dt),
              ...gt(bt)
            })
          }(tt, Wt), this.fpsMonitor = new Kt.d({
            onEpisodeStarted: tt => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(tt)
              }), Wj.k.kC("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: tt => {
              this.capture("low_fps_episode", {
                duration_ms: tt.durationMs,
                min_fps: tt.minFps,
                avg_fps: tt.avgFps
              }), Wj.k.kC("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Lt({
            dashboardHost: null !== (jt = tt.posthog.dashboardHost) && void 0 !== jt ? jt : tt.posthog.apiHost,
            recordingId: bt.recordingId,
            getSessionId: () => qt.g.get_session_id(),
            domRecorded: Wt,
            captureError: (tt, jt) => {
              this.captureClientError("logged", tt, jt)
            }
          }), (0, tb.annotateLoggedErrors)(((tt, jt) => this.errorLogLink.annotate(tt, jt))), new gj(this).start()
      }
      capture(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        qt.g.capture(tt, jt)
      }
      captureAt(tt, jt, bt) {
        qt.g.capture(tt, jt, {
          timestamp: new Date(bt)
        })
      }
      captureOnExit(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        qt.g.capture(tt, jt, {
          timestamp: new Date(bt)
        })
      }
      captureClientError(tt, jt, bt) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: tt,
          message: it(jt).slice(0, 300),
          source: null,
          error_name: null,
          ...bt
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const tt = performance.now() + 1500,
          jt = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= tt) && clearInterval(jt)
          }), 100)
      }
      setVideoStatus(tt, jt) {
        qt.g.register({
          replay_video_status: tt
        });
        const bt = "stopped_cellular" === tt ? "cellular" : "stopped_error" === tt ? "error" : null;
        null !== bt && (this.capture("replay_video_stopped", {
          reason: bt,
          detail: null === jt ? null : it(jt).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: bt
        }))
      }
      stopDomRecording() {
        qt.g.stopSessionRecording(), qt.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), qt.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(tt) {
        null !== this.onDomBatch ? this.onDomBatch(tt) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var tt;
        return !(null === (tt = qt.g.sessionRecording) || void 0 === tt || !tt.started) && (ht().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const tt = ht().rrwebPlugins,
            jt = tt.getRecordConsolePlugin;
          tt.getRecordConsolePlugin = () => jt({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const tt = ht().rrweb.record,
          jt = tt.takeFullSnapshot;
        tt.takeFullSnapshot = tt => {
          jt(tt), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(dt.g.clock, {
          epochMs: (0, wj.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      markClockIfDue(tt, jt) {
        this.clockMarked && tt % jt !== 0 || this.markClock()
      }
      addReplayMarker(tt) {
        var jt, bt;
        let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || qt.g.sessionRecordingStarted()) && null !== (jt = null === (bt = qt.g.sessionRecording) || void 0 === bt ? void 0 : bt.tryAddCustomEvent(tt, dt)) && void 0 !== jt && jt
      }
      gameJoined(tt, jt) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(jt), qt.g.register(jt), this.firstGameJoined || (this.firstGameJoined = !0, qt.g.setPersonProperties(void 0, {
          first_game_ever: jt.game_name,
          first_game_ever_with_variation: jt.game_name_with_variation,
          first_game_ever_analytics_id: jt.game_analytics_id
        })), this.tags.gameJoined(tt, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(tt) {
        this.tags.setFlag(tt) && this.updateTags()
      }
      addHitch(tt) {
        this.tags.addHitch(tt) && this.updateTags()
      }
      setSessionProperties(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        qt.g.register(tt), jt && qt.g.setPersonProperties(tt)
      }
      addPingSample(tt) {
        this.tags.addPingSample(tt) && this.updateTags()
      }
      addFpsSample(tt) {
        this.fpsMonitor.addSample(tt, Date.now());
        const jt = this.fpsMonitor.getTags();
        null !== jt && (this.tags.setFpsTags(jt), this.updateTags())
      }
      addUnboundKeyPresses(tt) {
        this.tags.addUnboundKeyPresses(tt), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const tt = this.tags.toProperties(),
          jt = JSON.stringify(tt);
        jt !== this.lastTagsJson && (this.lastTagsJson = jt, qt.g.register(tt), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, qt.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const tt of this.gameContextKeys) qt.g.unregister(tt);
        this.gameContextKeys = []
      }
    }
  },
  41291: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    const dt = 20;
    let qt = Date.now() - performance.now();

    function Kt() {
      const tt = performance.now(),
        jt = Date.now();
      return Math.abs(jt - (tt + qt)) > dt && (qt = jt - tt), tt + qt
    }
  },
  41274: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      e: () => Kt,
      g: () => qt
    });
    const dt = 32768;

    function qt(tt) {
      return (new TextEncoder).encode(tt).byteLength
    }
    const Kt = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(tt, jt, bt, dt) {
        if (this.inFlightBytes + bt > 49152) return await fetch(tt, jt);
        this.inFlightBytes += bt, this.countLabel(dt, 1);
        const qt = () => {
          this.inFlightBytes -= bt, this.countLabel(dt, -1)
        };
        let Kt;
        try {
          Kt = await fetch(tt, {
            ...jt,
            keepalive: !0
          })
        } catch (Dt) {
          var Wt;
          if (qt(), null !== (Wt = jt.signal) && void 0 !== Wt && Wt.aborted) throw Dt;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Dt), await fetch(tt, jt)
        }
        return qt(), Kt
      }
      isInFlight(tt) {
        var jt;
        return (null !== (jt = this.inFlightLabels.get(tt)) && void 0 !== jt ? jt : 0) > 0
      }
      sendBeacon(tt, jt) {
        const bt = qt(jt);
        return !(this.inFlightBytes + bt > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([jt], {
          type: "text/plain"
        })), bt)
      }
      sendUploadBeacon(tt, jt, bt) {
        return !(this.inFlightBytes + bt > 40960) && this.beaconSent(navigator.sendBeacon(tt, jt), bt)
      }
      countLabel(tt, jt) {
        var bt;
        void 0 !== tt && this.inFlightLabels.set(tt, (null !== (bt = this.inFlightLabels.get(tt)) && void 0 !== bt ? bt : 0) + jt)
      }
      beaconSent(tt, jt) {
        return tt && (this.inFlightBytes += jt, setTimeout((() => {
          this.inFlightBytes -= jt
        }), 1e4)), tt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);