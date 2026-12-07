export const id = 68;
export const ids = [68];
export const modules = {
  43687: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ReplayPostHog: () => fg
    });
    var Zx = gx(4824),
      Px = gx(43693),
      Ux = gx(43680);
    class bx {
      constructor(xx) {
        this.replay = xx, this.unsent = []
      }
      add(xx, px) {
        this.unsent.push({
          tag: xx,
          payload: px
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Fx = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      fx = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      zx = "redacted",
      kx = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      sx = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      ax = /\/play\//i,
      wx = /lobby|party/i;

    function Nx(xx) {
      try {
        return decodeURIComponent(xx)
      } catch {
        return null
      }
    }

    function lx(xx) {
      const px = xx.includes("%") ? Nx(xx) : null;
      if (null === px || px === xx) return xx;
      let gx = Ix(`?${px}`).slice(1);
      return gx === px && (gx = lx(px)), gx === px ? xx : encodeURIComponent(gx)
    }

    function Ix(xx) {
      return xx.includes("=") || ax.test(xx) ? xx.replace(kx, ((xx, px, gx, Zx) => {
        var Px;
        const Ux = (null !== (Px = Nx(gx)) && void 0 !== Px ? Px : gx).toLowerCase();
        if (Fx.has(Ux)) return `${px}${gx}=${zx}`;
        if (fx.has(Ux) && "" !== Zx) return `${px}${gx}=<masked>`;
        const bx = lx(Zx);
        return bx === Zx ? xx : `${px}${gx}=${bx}`
      })).replace(sx, `$1${zx}`) : xx
    }
    const cx = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function vx(xx, px) {
      return cx.has(xx.toLowerCase()) ? Ix(px) : px
    }

    function dx(xx) {
      return wx.test(xx) ? zx : Ix(xx)
    }

    function Yx(xx) {
      if (xx)
        for (const [px, gx] of Object.entries(xx)) "string" === typeof gx && (xx[px] = Ix(gx))
    }

    function qx(xx) {
      var px;
      Array.isArray(xx.payload) && (xx.payload = (px = xx.payload).some((xx => "string" === typeof xx && wx.test(xx))) ? [JSON.stringify(zx)] : px.map((xx => "string" === typeof xx ? Ix(xx) : xx))), Array.isArray(xx.trace) && (xx.trace = xx.trace.map((xx => "string" === typeof xx ? Ix(xx) : xx)))
    }

    function hx(xx) {
      if (null === xx) return null;
      const px = xx.properties.$snapshot_data;
      return Yx(xx.properties), Yx(xx.properties.$set), Yx(xx.properties.$set_once), Yx(xx.$set), Yx(xx.$set_once),
        function(xx) {
          if (Array.isArray(xx))
            for (const px of xx) {
              const xx = null === px || void 0 === px ? void 0 : px.data;
              if (!xx || "object" !== typeof xx) continue;
              "string" === typeof xx.href && (xx.href = Ix(xx.href));
              const gx = xx.payload;
              gx && "object" === typeof gx && (px.type === Zx.d.Plugin && "string" === typeof xx.plugin && xx.plugin.includes("console") ? qx(gx) : Yx(gx))
            }
        }(px), xx
    }
    const nx = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      ox = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Lx = new Set(["data-pad-key", "data-pad-repeat"]),
      Tx = new Set(["href", "src", "srcset", "xlink:href"]),
      Cx = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Hx = "img, picture, video";

    function Bx(xx, px, gx) {
      const Zx = xx.toLowerCase();
      return "style" === Zx ? px.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Tx.has(Zx) && "A" !== gx.tagName ? vx(xx, px) : nx.has(Zx) || ox.has(Zx) || Zx.startsWith("data-pad-") && !Lx.has(Zx) ? px : px.replace(/\S/g, "*")
    }

    function ex(xx) {
      if (!/^(https?:\/\/|\/)/i.test(xx)) return xx;
      let px;
      try {
        px = new URL(xx, "https://bloxd.invalid")
      } catch {
        return xx
      }
      const [gx = "", ...Zx] = px.pathname.split("/").slice(1), Px = `/${gx}${Zx.some((xx=>""!==xx))?"/*":""}`;
      return xx.startsWith("/") ? Px : `${px.origin}${Px}`
    }

    function Xx(xx) {
      if (xx)
        for (const [px, gx] of Object.entries(xx)) Cx.has(px) ? delete xx[px] : "string" === typeof gx && (xx[px] = ex(gx))
    }

    function yx(xx) {
      ! function(xx) {
        if (Array.isArray(xx))
          for (const px of xx) {
            const xx = null === px || void 0 === px ? void 0 : px.data;
            xx && "object" === typeof xx && ("string" === typeof xx.href && (xx.href = ex(xx.href)), xx.payload && "object" === typeof xx.payload && Xx(xx.payload))
          }
      }(xx.properties.$snapshot_data), Xx(xx.properties), "$screen" === xx.event && String(xx.properties.$screen_name).startsWith("custom: ") && (xx.properties.$screen_name = `custom: ${String(xx.properties.game_analytics_id)}`), Xx(xx.properties.$set), Xx(xx.properties.$set_once), Xx(xx.$set), Xx(xx.$set_once)
    }
    const Dx = Zx.i.map((xx => `.${xx}`)).join(", "),
      Jx = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Qx = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Kx(xx, px) {
      return null !== px && void 0 !== px && px.closest(Dx) ? xx : xx.replace(/\S/g, "*")
    }

    function Wx(xx) {
      const px = function(xx) {
        return xx.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Jx, Hx].join(", "),
            maskTextSelector: "*",
            maskTextFn: xx.showsChat ? Kx : null,
            maskAttributeFn: Bx
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Jx, (px = xx.ownOrigins, `img[src^="http"]${px.map((xx=>`:not([src^="${xx}/"])`)).join("")}`)].join(", "),
            maskTextSelector: xx.showsChat ? Qx : `${Qx}, ${Dx}`,
            maskAttributeFn: vx
          }
        };
        var px
      }(xx);
      return {
        api_host: xx.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: xx.recordingId,
          isIdentifiedID: !1,
          sessionID: xx.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...fx],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: xx.allowAutomatedBrowsers,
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
        enable_recording_console_log: px.enable_recording_console_log,
        before_send: px => {
          const gx = hx(px);
          return null === gx || (xx.anonymised && yx(gx), "$snapshot" === gx.event ? function(xx, px) {
            const {
              $snapshot_data: gx,
              $window_id: Zx
            } = xx.properties;
            try {
              px({
                windowId: Zx,
                events: gx
              })
            } catch (Px) {
              console.error("Session replay couldn't take a page recording batch.", Px)
            }
          }(gx, xx.onDomBatch) : xx.onTimelineEvent(gx)), null
        },
        disable_session_recording: !xx.recordDom,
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
          ...px.session_recording
        }
      }
    }

    function tx() {
      return window.__PosthogExtensions__
    }
    var Ox = gx(766),
      Vx = gx(825);

    function Mx() {
      var xx;
      const px = navigator,
        gx = new Date;
      return {
        local_hour: gx.getHours(),
        local_weekday: gx.getDay(),
        ...px.hardwareConcurrency ? {
          cpu_cores: px.hardwareConcurrency
        } : {},
        ...px.deviceMemory ? {
          device_memory_gb: px.deviceMemory
        } : {},
        ...null !== (xx = px.connection) && void 0 !== xx && xx.effectiveType ? {
          network_type: px.connection.effectiveType
        } : {}
      }
    }

    function Gx(xx) {
      var px;
      const gx = xx.tags;
      return {
        panel_entry_reason: null !== (px = gx.recording_reason) && void 0 !== px ? px : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === gx.sample_rate ? {} : {
          panel_entry_sample_rate: gx.sample_rate
        }
      }
    }

    function Sx(xx, px) {
      return {
        recording_id: xx.recordingId,
        recording_scopes: xx.scopes.join(","),
        dom_recorded: px
      }
    }

    function ux(xx, px) {
      const gx = {};
      for (const [Zx, Px] of Object.entries(px)) gx[`${xx}${Zx}`] = Px;
      return gx
    }
    var ix = gx(1061),
      rx = gx(6344);
    class mx {
      constructor(xx) {
        this.options = xx, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(xx, px) {
        this.evictExpired(xx, px);
        let gx = this.buckets.get(xx);
        var Zx, Px;
        (void 0 === gx || px - gx.startMs >= this.options.windowMs) && (gx = {
          startMs: px,
          count: 0,
          suppressed: null !== (Zx = null === (Px = gx) || void 0 === Px ? void 0 : Px.suppressed) && void 0 !== Zx ? Zx : 0
        }, this.buckets.set(xx, gx));
        if (gx.count >= this.options.maxPerWindow) return gx.suppressed++, null;
        gx.count++;
        const Ux = gx.suppressed;
        return gx.suppressed = 0, Ux
      }
      evictExpired(xx, px) {
        if (!(px - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = px;
          for (const [gx, Zx] of this.buckets) {
            const Px = (px - Zx.startMs) / this.options.windowMs;
            gx !== xx && Px >= (0 === Zx.suppressed ? 1 : 10) && this.buckets.delete(gx)
          }
        }
      }
    }

    function Ex(xx, px, gx) {
      const Zx = new URL(xx);
      return Zx.pathname = `${Zx.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(px)}`, Zx.searchParams.set("timestamp", String(Math.round(gx - 5e3))), Zx.toString()
    }
    class jx {
      constructor(xx) {
        this.options = xx, this.throttle = new mx({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(xx, px) {
        const gx = Date.now(),
          Zx = this.throttle.allow("logged", gx);
        var Px;
        null !== Zx && this.options.captureError(xx.message || xx.name, {
          error_name: xx.name || null,
          error_fingerprint: null !== (Px = px.fingerprint) && void 0 !== Px ? Px : null,
          suppressed_since_last: Zx
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Ex(this.options.dashboardHost, this.options.getSessionId(), gx)
          } : {}
        }
      }
    }

    function Rx(xx) {
      return xx < 50 ? "<50" : xx < 100 ? "50-100" : xx < 200 ? "100-200" : xx < 400 ? "200-400" : "400+"
    }
    class Ax {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(xx, px) {
        this.gamesJoined.includes(xx) || this.gamesJoined.push(xx), null === this.firstGame && (this.firstGame = {
          joinedAtMs: px,
          leftAtMs: null
        })
      }
      gameLeft(xx) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = xx)
      }
      setFlag(xx) {
        return !this.flags.has(xx) && (this.flags.add(xx), !0)
      }
      setFpsTags(xx) {
        this.fpsTags = xx
      }
      addHitch(xx) {
        return !(xx <= this.maxHitchMs) && (this.maxHitchMs = xx, !0)
      }
      addPingSample(xx) {
        const px = this.pingTags();
        this.pingSumMs += xx, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, xx);
        const gx = this.pingTags();
        return (null === px || void 0 === px ? void 0 : px.ping_avg_bucket) !== (null === gx || void 0 === gx ? void 0 : gx.ping_avg_bucket) || (null === px || void 0 === px ? void 0 : px.ping_max_bucket) !== (null === gx || void 0 === gx ? void 0 : gx.ping_max_bucket)
      }
      addUnboundKeyPresses(xx) {
        for (const [gx, Zx] of xx) {
          var px;
          this.unboundKeyPresses.set(gx, (null !== (px = this.unboundKeyPresses.get(gx)) && void 0 !== px ? px : 0) + Zx)
        }
      }
      toProperties() {
        var xx;
        let px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (xx = this.gamesJoined[0]) && void 0 !== xx ? xx : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(px),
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
        let xx = 0,
          px = "",
          gx = 0;
        for (const [Zx, Px] of this.unboundKeyPresses) xx += Px, (Px > gx || Px === gx && Zx < px) && (px = Zx, gx = Px);
        return {
          unbound_key_presses: xx,
          top_unbound_key: px
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Rx(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Rx(this.maxPingMs)
        }
      }
      isQuickQuit(xx) {
        var px;
        if (null === this.firstGame) return !1;
        const gx = null !== (px = this.firstGame.leftAtMs) && void 0 !== px ? px : xx;
        return null !== gx && gx - this.firstGame.joinedAtMs < Zx.w
      }
    }
    var xp = gx(462),
      pp = gx(779),
      gp = gx(488),
      Zp = gx(1333),
      Pp = gx(775),
      Up = gx(4845),
      bp = gx(24),
      Fp = gx(2406),
      fp = gx(32),
      zp = gx(1626),
      kp = gx(1547),
      sp = gx(1837),
      ap = gx(2760),
      wp = gx(1980),
      Np = gx(43666),
      lp = gx(110),
      Ip = gx(43661),
      cp = gx(1571);
    class vp {
      constructor(xx, px, gx) {
        this.replay = xx, this.quitContext = px, this.flows = gx, this.errorThrottle = new mx({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new mx({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (xx => {
            const px = xx.error;
            this.captureError("error", xx.message, xx.filename ? `${xx.filename}:${xx.lineno}:${xx.colno}` : null, px instanceof Error ? px.name : null, (0, Ip.d)(xx))
          })), window.addEventListener("unhandledrejection", (xx => {
            const px = xx.reason;
            this.captureError("unhandled_rejection", px instanceof Error ? px.message : String(px), null, px instanceof Error ? px.name : null, (0, Ip.d)(xx))
          })), fp.m.subscribe("unrecoverableError", (xx => {
            this.captureError("unrecoverable", xx, null, null, !0)
          })),
          function(xx) {
            var px, gx;
            if ("undefined" === typeof PerformanceObserver || null === (px = null === (gx = PerformanceObserver.supportedEntryTypes) || void 0 === gx ? void 0 : gx.includes("long-animation-frame")) || void 0 === px || !px) return;
            let Zx = null;
            new PerformanceObserver((px => {
              for (const Ux of px.getEntries()) {
                var gx, Px;
                const px = Ux,
                  bx = !(null !== Zx && px.startTime - Zx.endMs < 50) || px.duration >= 3 * (null !== (gx = null === (Px = Zx) || void 0 === Px ? void 0 : Px.durationMs) && void 0 !== gx ? gx : 0);
                Zx = {
                  endMs: px.startTime + px.duration,
                  durationMs: px.duration
                }, !document.hidden && px.duration >= 100 && bx && xx({
                  frameMs: px.duration,
                  mainThreadMs: (0, cp.n)(px)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((xx => {
            this.onFrameHitch(xx)
          }))
      }
      attachToRender() {
        var xx;
        if (this.attachedToRender) return;
        const px = (0, kp.Q)().gameRender();
        if (null === px) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", px.renderer],
          ["gpu_vendor", (0, lp.getGpuVendor)()]
        ]));
        const gx = null !== (xx = px.contextEvents) && void 0 !== xx ? xx : px.canvas;
        gx.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), gx.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(xx, px, gx, Px, Ux) {
        const bx = dx(px).slice(0, 300);
        Ux && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Fx = this.errorThrottle.allow(`${xx}:${bx}`, Date.now());
        null !== Fx && (this.replay.captureClientError(xx, bx, {
          source: gx,
          error_name: Px,
          suppressed_since_last: Fx
        }), this.replay.addReplayMarker(Zx.s.error, {
          kind: xx,
          message: bx
        }))
      }
      onFrameHitch(xx) {
        let {
          frameMs: px,
          mainThreadMs: gx
        } = xx;
        const Zx = this.flows.stay;
        if (null === Zx || null === Zx.playableAtMs || performance.now() - Zx.playableAtMs < 2e3) return;
        (0, wp.r)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(px));
        const Px = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Px && this.replay.capture("frame_hitch", {
          tF: Math.round(px),
          main_thread_ms: Math.round(gx),
          game_name_with_variation: Zx.name,
          suppressed_since_last: Px
        })
      }
    }
    var dp = gx(8587),
      Yp = gx(475);
    class qp {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = xx, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === px ? 1 / 0 : xx.indexOf(px)
      }
      reach(xx) {
        const px = this.steps.indexOf(xx);
        if (px > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, px), null;
        const gx = px === this.gateIndex ? Math.max(px, this.heldIndex) : px;
        return gx <= this.furthestIndex ? null : (this.furthestIndex = gx, gx)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const hp = {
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
    class np {
      constructor(xx) {
        this.threshold = xx, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(xx) {
        const {
          count: px,
          windowMs: gx
        } = this.threshold;
        if (!this.armed && xx - this.lastAtMs >= gx && (this.armed = !0), this.lastAtMs = xx, !this.armed) return !1;
        for (this.times.push(xx); this.times.length > 0 && xx - this.times[0] >= gx;) this.times.shift();
        return !(this.times.length < px) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class op {
      constructor(xx) {
        this.onSignal = xx, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [px, gx] of Object.entries(hp)) this.bursts.set(px, new np(gx))
      }
      note(xx, px) {
        if (this.bursts.get(xx).note(px)) {
          const {
            count: px,
            windowMs: gx
          } = hp[xx];
          this.signal(xx, px, gx)
        }
      }
      checkIdle(xx) {
        let {
          nowMs: px,
          lastInputAtMs: gx,
          pointerLocked: Zx,
          playable: Px,
          visible: Ux
        } = xx;
        px - (null !== gx && void 0 !== gx ? gx : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Zx && Px && Ux && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = xx && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (xx ? 1 : 0),
          frustration_signals: px.join(",")
        }
      }
      signal(xx, px, gx) {
        this.signalCount++, this.seen.includes(xx) || this.seen.push(xx), this.onSignal(xx, px, gx)
      }
    }
    const Lp = dp.k.indexOf("first_input"),
      Tp = dp.k.indexOf("first_move"),
      Cp = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Hp {
      constructor(xx, px, gx) {
        this.replay = xx, this.quitContext = px, this.deps = gx, this.ladder = new qp(dp.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new mx({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new bx(xx), this.frustration = new op(((xx, px, gx) => {
          this.onFrustration(xx, px, gx)
        })), px.setFlowProperties((xx => this.quitProperties(xx)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var xx;
        this.reachStep("page_loaded"), fp.m.subscribe("sessionReplayStayOpened", (xx => {
          this.resendStay(xx)
        })), fp.m.subscribe("pointerLockUpdate", (xx => {
          this.pointerLockChanged(xx)
        })), fp.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), fp.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), fp.m.subscribe("controlsTutorialShown", (xx => {
          this.controlsTutorialShown(xx)
        })), fp.m.subscribe("showShopTouchTutorial", (xx => {
          !1 !== xx && this.controlsTutorialShown("shop")
        })), fp.m.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
          this.inGameMenuChanged(xx)
        })), fp.m.subscribe("appManagerUpdated|openEverythingMenuName", (xx => {
          this.everythingMenuChanged(xx)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (xx = (0, Np.c)()) || void 0 === xx || xx.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(xx, px, gx) {
        const Zx = gx && px === this.lastGameName;
        this.lastGameName = px, this.stopWatchingMoves();
        const Px = {
          name: px,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new qp(dp.k, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Px, this.reachStayStep("joined"), xx >= 2 && !Zx && this.reachStep("second_game"), Px
      }
      gamePlayable() {
        const xx = this.currentStay;
        null !== xx && (xx.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const xx = this.currentStay;
        null === xx || null === xx.playableAtMs || xx.ladder.furthestStepIndex >= Lp || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Hs() {
        var xx, px, gx;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (xx = this.quitContext.getLastInputAtMs()) && void 0 !== xx ? xx : 0, null !== (px = null === (gx = this.currentStay) || void 0 === gx ? void 0 : gx.playableAtMs) && void 0 !== px ? px : 0),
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
          input: Cp[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(xx) {
        null !== xx && this.menuOpened(xx, "inventory" === xx ? "first_inventory_open" : null)
      }
      everythingMenuChanged(xx) {
        const px = null === this.everythingMenu;
        this.everythingMenu = xx, null !== xx && (this.menuOpened(xx, xx === Yp.k.SETTINGS ? "first_settings_open" : null), xx === Yp.k.SETTINGS && px && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(xx) {
        xx ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(xx) {
        const px = `controls_tutorial_${xx}`;
        this.activations.has(px) || (this.activations.add(px), this.replay.capture("controls_tutorial_shown", {
          tutorial: xx,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const xx = this.currentStay;
        null !== xx && xx.unboundKeyPresses < dp.m && (xx.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: xx.unboundKeyPresses
        }))
      }
      noteFrustration(xx) {
        this.frustration.note(xx, this.deps.now())
      }
      quitProperties(xx) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(xx),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var xx;
        return {
          furthest_step: null !== (xx = this.ladder.furthest) && void 0 !== xx ? xx : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(xx) {
        null !== this.ladder.reach(xx) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Zx.s.step, {
          step: dp.e.indexOf(xx)
        }))
      }
      resendStay(xx) {
        const px = this.currentStay;
        var gx;
        null !== px && px.name === xx && this.deps.publishStayProgress({
          furthestStep: null !== (gx = px.ladder.furthest) && void 0 !== gx ? gx : void 0,
          unboundKeyPresses: px.unboundKeyPresses
        })
      }
      reachStayStep(xx) {
        var px;
        const gx = null === (px = this.currentStay) || void 0 === px ? void 0 : px.ladder;
        void 0 !== gx && null !== gx.reach(xx) && this.deps.publishStayProgress({
          furthestStep: gx.furthest
        })
      }
      menuOpened(xx, px) {
        this.replay.capture("menu_opened", {
          menu: xx
        }), null !== px && this.activate(px)
      }
      activate(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(xx) || (this.activations.add(xx), this.replay.capture(xx, {
          ...px,
          ...this.timing()
        }))
      }
      timing() {
        var xx, px;
        const gx = this.deps.now(),
          Zx = null !== (xx = null === (px = this.currentStay) || void 0 === px ? void 0 : px.playableAtMs) && void 0 !== xx ? xx : null;
        return {
          ms_since_page_load: Math.round(gx),
          ms_since_playable: null === Zx ? null : Math.round(gx - Zx)
        }
      }
      onFrustration(xx, px, gx) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Zx.s.frustration, {
          signal: dp.i.indexOf(xx)
        });
        const Px = this.frustrationThrottle.allow(xx, Date.now());
        null !== Px && this.replay.capture("frustration_signal", {
          signal: xx,
          count: px,
          window_ms: gx,
          suppressed_since_last: Px
        })
      }
      watchMoves() {
        var xx, px;
        if (0 === this.moveSubscriptions.length && (null !== (xx = null === (px = this.currentStay) || void 0 === px ? void 0 : px.ladder.furthestStepIndex) && void 0 !== xx ? xx : 1 / 0) < Tp) {
          const xx = () => {
            this.moved()
          };
          this.moveSubscriptions = [fp.m.subscribe("usedKeyboard", xx), fp.m.subscribe("stickMoved", xx)]
        }
      }
      stopWatchingMoves() {
        for (const xx of this.moveSubscriptions) fp.m.unsubscribe(xx);
        this.moveSubscriptions = []
      }
    }
    const Bp = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      ep = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Xp(xx) {
      var px;
      return null !== (px = ep.find((px => xx.includes(px)))) && void 0 !== px ? px : "none"
    }

    function yp(xx, px, gx) {
      return null !== xx && px - xx < gx
    }
    class Dp {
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
      setFlowProperties(xx) {
        this.flowProperties = xx
      }
      noteInput(xx) {
        this.history.lastInputAtMs = xx
      }
      noteHitch(xx) {
        this.history.lastHitchAtMs = xx
      }
      noteDeath(xx) {
        this.history.lastDeathAtMs = xx
      }
      noteError(xx) {
        this.history.lastErrorAtMs = xx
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
      noteAdFinished(xx) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = xx
      }
      noteLoadStep(xx) {
        this.lastLoadStep = xx
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(xx) {
        const px = function(xx, px) {
            var gx, Zx;
            const Px = [];
            return yp(px.lastHitchAtMs, xx.nowMs, 15e3) && Px.push("quit_after_hitch"), yp(px.lastDeathAtMs, xx.nowMs, 15e3) && Px.push("quit_after_death"), xx.loading ? Px.push("quit_during_load") : "page" !== xx.quitFrom || xx.inGame && !xx.menuOpen || Px.push("quit_in_menu"), yp(null !== (gx = px.lastInputAtMs) && void 0 !== gx ? gx : 0, xx.nowMs, 6e4) || Px.push("quit_idle"), (!0 === px.adPlaying || yp(null !== (Zx = px.lastAdFinishedAtMs) && void 0 !== Zx ? Zx : null, xx.nowMs, 3e4)) && Px.push("quit_after_ad"), Px
          }(xx, this.history),
          gx = function(xx, px) {
            var gx;
            return yp(px.lastDeathAtMs, xx, 1e4) || yp(null !== (gx = px.lastErrorAtMs) && void 0 !== gx ? gx : null, xx, 1e4)
          }(xx.nowMs, this.history),
          Zx = {
            quit_from: xx.quitFrom,
            in_game: xx.inGame,
            quit_reasons: px.join(","),
            quit_reason: Xp(px),
            rage_quit: gx,
            ...this.flowProperties(gx)
          };
        var Px;
        px.includes("quit_during_load") && (Zx.last_load_step = null !== (Px = this.lastLoadStep) && void 0 !== Px ? Px : "none");
        null !== xx.gameName && (Zx.game_name_with_variation = xx.gameName, Zx.game_name = (0, gp.ac)(xx.gameName));
        for (const Ux of Bp) Zx[Ux] = px.includes(Ux);
        return {
          reasons: px,
          properties: Zx
        }
      }
    }
    class Jp {
      constructor(xx) {
        this.deps = xx, this.quitContext = new Dp, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(xx) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", xx)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(xx) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: xx
        })
      }
      gameLeft(xx) {
        const px = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          gx = this.switching,
          Zx = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === xx) return;
        if (gx || (this.loading = !1), px) return void this.quitContext.forgetGame();
        const Px = this.quitContext.quit({
          quitFrom: "game",
          gameName: xx,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Zx,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), gx ? this.captureSwitch(Px) : this.startPendingQuit(Px)
      }
      gameReplayOpened(xx) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(xx), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: xx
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
      pageHidden(xx) {
        if (this.exited) return;
        this.exited = !0;
        const px = this.pendingQuit;
        null !== px && (clearTimeout(px.timer), this.pendingQuit = null, this.deps.onGameQuit(px.quit), this.deps.captureOnExit("quit_context", px.quit.properties, px.atEpochMs));
        const gx = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Zx = this.quitContext.quit(gx);
        this.inGame && this.deps.onGameQuit(Zx), this.deps.captureOnExit("quit_context", {
          ...xx,
          ...Zx.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(xx) {
        this.resolvePendingQuitAsSwitch();
        const px = {
          quit: xx,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === px && (this.pendingQuit = null, this.deps.onGameQuit(xx), this.deps.capture("quit_context", xx.properties, px.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = px
      }
      resolvePendingQuitAsSwitch() {
        const xx = this.pendingQuit;
        null !== xx && (clearTimeout(xx.timer), this.pendingQuit = null, "string" === typeof xx.quit.properties.game_name_with_variation && this.captureSwitch(xx.quit))
      }
      captureSwitch(xx) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: xx.properties.game_name_with_variation,
          from_game_name: xx.properties.game_name,
          after_death: xx.reasons.includes("quit_after_death"),
          after_hitch: xx.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Qp = gx(8598);
    class Kp {
      constructor(xx) {
        this.replay = xx, this.pointerLockThrottle = new mx({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(xx) {
        xx.onUnboundKey((xx => {
          this.onUnboundKey(xx)
        })), xx.onPointerLock((xx => {
          const px = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== px && this.replay.capture("pointer_lock_changed", {
            locked: xx,
            in_game: "inGame" === bp.e.get("gameState"),
            menu_open: (0, wp.r)(),
            suppressed_since_last: px
          })
        })), fp.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(xx) {
        var px, gx;
        const Zx = (0, zp.c)().gameNameWithVariation;
        Zx !== this.game && (this.flush(!1), this.game = Zx);
        const Px = null !== (px = (0, Qp.j)(xx)) && void 0 !== px ? px : xx;
        this.counts.set(Px, (null !== (gx = this.counts.get(Px)) && void 0 !== gx ? gx : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(xx) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const px = (gx = this.counts, [...gx].sort(((xx, px) => px[1] - xx[1] || (xx[0] < px[0] ? -1 : 1))));
        var gx;
        let Zx = 0;
        for (const [, Ux] of px) Zx += Ux;
        const Px = {
          key_counts: Object.fromEntries(px),
          keys: px.map((xx => {
            let [px] = xx;
            return px
          })).join(","),
          top_key: px[0][0],
          presses: Zx,
          game_name: null === this.game ? null : (0, gp.ac)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), xx ? this.replay.captureOnExit("unbound_keys", Px) : this.replay.capture("unbound_keys", Px)
      }
    }
    var Wp = gx(739);

    function tp(xx) {
      var px, gx;
      return null !== (px = null === (gx = Wp.i[xx]) || void 0 === gx ? void 0 : gx.toLowerCase()) && void 0 !== px ? px : String(xx)
    }
    class Op {
      constructor(xx, px) {
        this.replay = xx, this.quitContext = px, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(xx) {
        if (this.steps.has(xx)) return;
        const px = performance.now();
        this.steps.set(xx, px);
        const gx = tp(xx);
        this.quitContext.noteLoadStep(gx), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: gx,
          step_number: xx,
          ms_since_page_load: Math.round(px),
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
        let xx = null,
          px = null;
        for (const [Zx, Px] of [...this.steps].sort(((xx, px) => xx[1] - px[1]))) null !== px && (null === xx || Px - px > xx.ms) && (xx = {
          step: Zx,
          ms: Px - px
        }), px = Px;
        const gx = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: gx,
          slowest_load_step: null === xx ? null : tp(xx.step),
          slowest_load_step_ms: null === xx ? null : Math.round(xx.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const Vp = ["keydown", "pointerdown", "touchstart"];

    function Mp() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Gp {
      constructor(xx) {
        this.replay = xx, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(xx) {
            var px;
            let gx = !1;
            const Zx = (px, Zx, Px) => {
              gx || (gx = !0, xx(px, Zx, Px))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (px = PerformanceObserver.supportedEntryTypes) && void 0 !== px && px.includes("first-input")) {
              const xx = new PerformanceObserver((px => {
                const [gx] = px.getEntries();
                xx.disconnect(), Zx(gx.name, gx.startTime, !0)
              }));
              return void xx.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Px = new AbortController,
              Ux = xx => {
                Px.abort(), Zx(xx.type, xx.timeStamp, !1)
              };
            for (const bx of Vp) window.addEventListener(bx, Ux, {
              capture: !0,
              passive: !0,
              signal: Px.signal
            })
          }(((xx, px, gx) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", xx],
              ["ms_since_page_load", Math.round(px)],
              ["buffered", gx]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(xx, px) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", xx],
          ["ms_since_playable", Math.round(performance.now() - px)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const xx = Mp(),
          px = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: xx ? Math.round(xx.responseStart) : null,
          first_contentful_paint_ms: px ? Math.round(px.startTime) : null,
          dom_content_loaded_ms: null !== xx && void 0 !== xx && xx.domContentLoadedEventEnd ? Math.round(xx.domContentLoadedEventEnd) : null,
          transfer_kb: xx ? Math.round(xx.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const gx = () => {
          var xx, px;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (xx = null === (px = Mp()) || void 0 === px ? void 0 : px.loadEventStart) && void 0 !== xx ? xx : performance.now())
          })
        };
        "complete" === document.readyState ? gx() : window.addEventListener("load", gx, {
          once: !0
        })
      }
    }
    class Sp {
      constructor(xx, px) {
        this.replay = xx, this.quitContext = px, this.settings = bp.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        fp.m.subscribe("purchaseStarted", (xx => {
          let {
            product: px
          } = xx;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: px
          })
        })), fp.m.subscribe("purchaseEnded", (xx => {
          let {
            outcome: px
          } = xx;
          this.replay.capture("purchase_ended", {
            outcome: px
          })
        })), fp.m.subscribe("adRequested", (xx => {
          let {
            adKind: px,
            provider: gx
          } = xx;
          this.adRequest = {
            adKind: px,
            provider: gx,
            atMs: performance.now()
          }
        })), fp.m.subscribe("appManagerUpdated|soundOnFromAd", (xx => {
          xx && null !== this.playingAd ? this.onAdFinished() : xx || null !== this.playingAd || this.onAdStarted()
        })), fp.m.subscribe("appManagerUpdated|clientEscMenuOptions", (xx => {
          bp.e.isApplyingDefaults ? this.settings = xx : this.onSettingsChanged(xx)
        }))
      }
      onAdStarted() {
        var xx, px;
        const gx = performance.now(),
          Zx = null !== this.adRequest && gx - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx.adKind) && void 0 !== xx ? xx : "unknown",
          provider: null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.provider) && void 0 !== px ? px : null,
          startedAtMs: gx
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, gx))
      }
      onAdFinished() {
        const xx = performance.now(),
          px = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(xx), this.replay.capture("ad_finished", {
          ...this.adProperties(px, xx),
          ad_ms: Math.round(xx - px.startedAtMs)
        })
      }
      adProperties(xx, px) {
        return {
          ad_kind: xx.ad_kind,
          provider: xx.provider,
          minutes_since_page_load: Math.floor(px / 6e4),
          in_game: "inGame" === bp.e.get("gameState")
        }
      }
      onSettingsChanged(xx) {
        Object.assign(this.pendingSettings, function(xx, px) {
          const gx = {};
          for (const Zx of Object.keys(px)) xx[Zx] !== px[Zx] && (gx[Zx] = px[Zx]);
          return gx
        }(this.settings, xx)), this.settings = xx, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function ip(xx) {
      switch ((0, xp.u)(xx)) {
        case pp.c.DISCORD_GUILD:
          return "discord_guild";
        case pp.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, xp.L)(xx) ? "public" : "private"
      }
    }
    class rp {
      constructor(xx) {
        this.replay = xx, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Gp(xx), this.leaves = new Jp({
          capture: (px, gx, Zx) => {
            void 0 === Zx ? xx.capture(px, gx) : xx.captureAt(px, gx, Zx)
          },
          captureOnExit: (px, gx, Zx) => {
            xx.captureOnExit(px, gx, Zx)
          },
          onGameQuit: xx => {
            let {
              reasons: px,
              properties: gx
            } = xx;
            const Zx = gx.game_name_with_variation;
            fp.m.Ak("sessionReplayGameQuit", {
              reasons: px,
              gameName: "string" === typeof Zx ? Zx : null
            })
          },
          isMenuOpen: wp.r,
          isJoinAbandoned: ap.g,
          now: () => performance.now()
        }), this.joinLoad = new Op(xx, this.leaves.quitContext), this.flows = function(xx, px) {
          return new Hp(xx, px, {
            now: () => performance.now(),
            isTouchScreen: () => bp.e.get("isTouchScreen"),
            getInputDevice: () => bp.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: xx => {
              fp.m.Ak("sessionReplayStayProgress", xx)
            }
          })
        }(xx, this.leaves.quitContext), this.health = new vp(xx, this.leaves.quitContext, this.flows)
      }
      start() {
        const xx = (0, Np.c)(),
          px = new Kp(this.replay);
        null !== xx && px.start(xx), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const gx = bp.e.get("gameState");
        "inGame" === gx ? this.joinConnectedGame() : "loadingScreen" !== gx && "findingLobby" !== gx || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Sp(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, kp.H)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.Iq()
        }), 1e3), window.addEventListener("pagehide", (() => {
          px.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (xx => {
          xx.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const xx = xx => {
          var px, gx;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(xx.timeStamp), this.flows.input();
          const Zx = null !== (px = null === (gx = this.flows.stay) || void 0 === gx ? void 0 : gx.playableAtMs) && void 0 !== px ? px : null;
          this.pageEvents.firstInGameInputSent || null === Zx || this.pageEvents.onFirstInGameInput(xx.type, Zx)
        };
        for (const px of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(px, xx, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        fp.m.subscribe("joinedGame", (xx => {
          let {
            gameNameWithVariation: px,
            lobbyName: gx
          } = xx;
          (0, ap.g)() || this.onJoinedGame(px, gx)
        })), fp.m.subscribe("leaveGame", (() => {
          var xx, px;
          const gx = null !== (xx = null === (px = this.flows.stay) || void 0 === px ? void 0 : px.name) && void 0 !== xx ? xx : null;
          this.onLeftGame(), this.leaves.gameLeft(gx)
        })), fp.m.subscribe("replayViewer|replayLoaded", (() => {
          const xx = this.flows.stay;
          null !== xx && (this.onLeftGame(), this.leaves.gameReplayOpened(xx.name))
        })), fp.m.subscribe("matchmakeAndPlayStepCompleted", (xx => {
          let {
            step: px
          } = xx;
          this.joinLoad.stepCompleted(px)
        })), fp.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), fp.m.subscribe("joinFailed", (xx => {
          let {
            step: px,
            severity: gx
          } = xx;
          this.leaves.joinFailed({
            step: px,
            severity: gx,
            game_name_with_variation: (0, zp.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), fp.m.subscribe("kickedForAfk", (() => {
          var xx, px;
          this.leaves.kickedForAfk(null !== (xx = null === (px = this.flows.stay) || void 0 === px ? void 0 : px.name) && void 0 !== xx ? xx : null)
        })), fp.m.subscribe("unwantedLeftGame", (xx => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: xx.reason,
            can_reconnect: xx.canReconnect,
            automatically_reconnect: xx.automaticallyReconnect,
            requires_refresh: xx.requiresRefresh
          })
        })), fp.m.subscribe("appManagerUpdated|gameState", (xx => {
          "loadingScreen" === xx ? this.leaves.joinStarted() : "findingLobby" === xx ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: bp.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === xx ? this.onPlayable() : "landingPage" === xx && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), fp.m.subscribe("appManagerUpdated|gameEntrySource", (xx => {
          "autoReconnect" !== xx && "manualReconnect" !== xx || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === xx
          })
        })), fp.m.subscribe("sessionReplayPlayerKill", (xx => {
          let {
            killstreak: px
          } = xx;
          this.replay.capture("player_kill", {
            killstreak: px
          })
        }))
      }
      onPlayable() {
        (0, ap.g)() || (0, zp.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, zp.d)()) return;
        const {
          gameNameWithVariation: xx,
          lobbyName: px
        } = (0, zp.c)();
        null !== xx && null !== px ? this.onJoinedGame(xx, px) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(xx, px) {
        this.replay.takeFullSnapshot();
        const gx = (0, xp.L)(px),
          Zx = bp.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, xx, "autoReconnect" === Zx || "manualReconnect" === Zx), "inGame" === bp.e.get("gameState") && this.flows.gamePlayable();
        const Px = sp.clientSidePartyStateManager.getPartyInformation(),
          Ux = {
            game_name: (0, gp.ac)(xx),
            game_name_with_variation: xx,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Zp.d)(xx, gx),
            is_custom_game: (0, Pp.l)(xx),
            lobby_type: ip(px),
            in_party: null !== Px,
            party_size: null === Px ? 0 : Px.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(xx, Ux), this.replay.capture("game_joined", {
          ...Ux,
          entry_source: Zx
        }), this.replay.capture("$screen", {
          $screen_name: Ux.is_custom_game ? `custom: ${Ux.game_analytics_id}` : Ux.game_name
        }), this.subscribeToDeaths(xx)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const xx = this.flows.stay;
        null !== xx && (this.replay.capture("game_left", {
          game_name_with_variation: xx.name,
          duration_ms: Date.now() - xx.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(xx) {
        this.unsubscribeDeaths();
        let px = !0;
        this.unsubscribeDeaths = Fp.gameBridge.subscribe("localPlayerAliveSet", (gx => {
          const Px = px && !gx;
          if (px = gx, Px) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [px, gx, Px] = Fp.gameBridge.lookup("localPos", null), Ux = {
              x: Math.round(px),
              y: Math.round(gx),
              z: Math.round(Px)
            }, bx = this.flows.stay, Fx = null === bx ? {} : {
              death_number: ++bx.deaths,
              seconds_since_join: Math.round((Date.now() - bx.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Ux,
              game_name_with_variation: xx,
              ...Fx
            }), this.replay.addReplayMarker(Zx.s.death, Ux)
          }
        }))
      }
      Iq() {
        this.health.attachToRender();
        const xx = performance.now(),
          px = xx - this.lastTickMs,
          gx = px <= 5e3,
          Px = this.flows.stay;
        if (null !== Px && null !== Px.playableAtMs && !document.hidden && gx && Px.visiblePlayedMs < 6e4 && (Px.visiblePlayedMs += px, Px.visiblePlayedMs >= 6e4)) {
          const px = Math.round(xx);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Px.name,
            ms_since_page_load: px,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: px
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Hs();
        const Ux = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Ux && gx && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / px : null);
        const bx = Ux ? Up.c.getLastColyseusPingMs() : null;
        var Fx;
        (null !== bx && this.replay.addPingSample(bx), this.framesThisTick = 0, this.lastTickMs = xx, this.ticks++, this.ticks % 2 === 0) && (Ux && (this.inputSinceActiveMarker || !0 === (null === (Fx = (0, Np.c)()) || void 0 === Fx ? void 0 : Fx.isHeld())) && this.replay.addReplayMarker(Zx.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var mp = gx(43624),
      Ep = gx(1455),
      jp = gx(1444),
      Rp = gx(43627),
      Ap = gx(43696);

    function xg(xx) {
      return xx.map((xx => {
        let {
          event: px
        } = xx;
        return px.uuid
      }))
    }

    function pg(xx) {
      return xx.length + 64
    }
    async function gg() {
      return new Response("{}")
    }

    function Zg(xx, px, gx, Zx) {
      return Rp.d.fetch(xx, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: px,
        signal: (0, Ep.r)(3e4)
      }, gx, void 0, Zx)
    }
    class Pg {
      constructor(xx) {
        var px, gx, Zx, Px;
        let Ux = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = xx, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (px = Ux.url) && void 0 !== px ? px : `${jp.clientSideServerUrls.indexUrl}${mp.j}`, this.post = null !== (gx = Ux.post) && void 0 !== gx ? gx : Zg, this.isHidden = null !== (Zx = Ux.isHidden) && void 0 !== Zx ? Zx : () => "hidden" === document.visibilityState, this.journal = null !== (Px = Ux.journal) && void 0 !== Px ? Px : null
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
      add(xx) {
        var px;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const gx = function(xx) {
            const px = {
              ...xx.properties
            };
            return void 0 !== xx.$set && (px.$set = {
              ...xx.properties.$set,
              ...xx.$set
            }), void 0 !== xx.$set_once && (px.$set_once = {
              ...xx.$set_once,
              ...xx.properties.$set_once
            }), void 0 !== xx.$unset && (px.$unset = xx.$unset), {
              uuid: xx.uuid,
              event: xx.event,
              timestampMs: xx.timestamp.getTime(),
              properties: JSON.stringify(px)
            }
          }(xx),
          Zx = (0, Rp.f)(JSON.stringify(gx));
        gx.properties.length > mp.i || gx.event.length > mp.h || pg(this.uploadToken) + Zx > mp.b ? console.warn(`Session replay timeline event ${gx.event.slice(0,mp.h)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: gx,
          bytes: Zx,
          attempts: 0
        }), null === (px = this.journal) || void 0 === px || px.timelineQueued(gx), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((xx, px) => xx.event.timestampMs - px.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const xx = this.takeBatch();
          this.refusedTokens.has(xx.uploadToken) ? this.settle(xx, xx.events) : this.send(xx, this.unloading || this.isHidden())
        }
      }
      settle(xx, px) {
        var gx;
        xx.journalled && px.length > 0 && (null === (gx = this.journal) || void 0 === gx || gx.timelineSettled(xg(px)))
      }
      rejournal(xx, px) {
        if (!xx.journalled) {
          xx.journalled = !0;
          for (const {
              event: xx
            }
            of px) {
            var gx;
            null === (gx = this.journal) || void 0 === gx || gx.timelineQueued(xx)
          }
        }
      }
      trimToCap() {
        var xx;
        let px = this.retries.length + this.queue.length - 1e3;
        if (px <= 0) return void(this.overflowWarned = !1);
        const gx = Math.min(px, this.retries.length),
          Zx = this.retries.splice(0, gx);
        px -= gx, Zx.push(...this.queue.splice(0, px)), null === (xx = this.journal) || void 0 === xx || xx.timelineSettled(xg(Zx)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const xx = this.queue.shift(),
          px = [xx];
        let gx = pg(xx.uploadToken) + xx.bytes;
        for (; this.queue.length > 0 && px.length < mp.e && this.queue[0].uploadToken === xx.uploadToken && gx + this.queue[0].bytes <= 32768;) {
          const xx = this.queue.shift();
          px.push(xx), gx += xx.bytes
        }
        return {
          uploadToken: xx.uploadToken,
          events: px,
          journalled: !0
        }
      }
      async send(xx, px) {
        const gx = await this.sendOnce(xx, px ? px => {
          px ? (this.settle(xx, xx.events), xx.journalled = !1) : this.rejournal(xx, xx.events)
        } : void 0);
        if ("refused" === gx && this.refusedTokens.add(xx.uploadToken), "retryLater" !== gx) return void this.settle(xx, xx.events);
        const Zx = [],
          Px = [];
        for (const Ux of xx.events)(++Ux.attempts < 3 ? Zx : Px).push(Ux);
        Px.length > 0 && (this.settle(xx, Px), console.error(`Session replay timeline: dropped ${Px.length} events after 3 attempts.`)), this.rejournal(xx, Zx), this.retries.push(...Zx), this.trimToCap()
      }
      async sendOnce(xx, px) {
        const gx = {
            uploadToken: xx.uploadToken,
            sentAtMs: Date.now(),
            events: xx.events.map((xx => xx.event))
          },
          Zx = JSON.stringify(gx);
        let Px, Ux;
        try {
          Px = await this.post(this.url, Zx, (0, Rp.f)(Zx), px), Ux = await (0, Ap.e)(Px)
        } catch (bx) {
          return console.warn("Session replay timeline upload failed.", bx), "retryLater"
        }
        return "dropped" === Ux.outcome ? console.error(`Session replay timeline upload failed with ${Px.status}; dropped ${xx.events.length} events.`) : "refused" === Ux.outcome && console.warn(`Session replay timeline refused: ${Ux.reason}; dropping this recording's events.`), Ux.outcome
      }
    }
    var Ug = gx(43614),
      bg = gx(6320),
      Fg = gx(1551);
    class fg {
      constructor(xx) {
        var px;
        this.tags = new Ax, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new bx(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: gx
        } = xx;
        this.onDomBatch = xx.onDomBatch;
        const Fx = null !== xx.onDomBatch;
        Fx && this.patchRecorder(), this.timeline = new Pg(gx.uploadToken, xx.dryRun ? {
            post: gg
          } : {
            journal: xx.timelineJournal
          }), this.timeline.start(),
          function(xx) {
            const px = {
                supportedCompression: [Px.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              gx = window;
            gx._POSTHOG_REMOTE_CONFIG = {
              ...gx._POSTHOG_REMOTE_CONFIG,
              [xx]: {
                config: px
              }
            }
          }(xx.posthog.projectApiKey), Px.g.init(xx.posthog.projectApiKey, Wx({
            apiHost: xx.posthog.apiHost,
            recordingId: gx.recordingId,
            recordDom: Fx,
            ownOrigins: [window.location.origin, new URL(jp.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: gx.anonymised,
            showsChat: (0, Zx.I)(gx),
            allowAutomatedBrowsers: (0, bg.d)((0, bg.h)(), !1),
            onTimelineEvent: xx => {
              this.timeline.add(xx), "$pageview" === xx.event && xx.properties.$current_url && this.addReplayMarker("$pageview", {
                href: xx.properties.$current_url
              })
            },
            onDomBatch: xx => {
              this.takeDomBatch(xx)
            }
          })), Fx && Px.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = gx.recordingId, Px.g.onSessionId((xx => {
            xx !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${xx} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(xx, px) {
            const {
              recording: gx
            } = xx, Zx = {
              ...gx.tags,
              site_used: Vx.siteUsed,
              subsite_used: null !== Vx.subsiteUsed && void 0 !== Vx.subsiteUsed ? Vx.subsiteUsed : "",
              is_iframed: Vx.isIframed,
              entry_path: location.pathname,
              ...Mx(),
              ...Sx(gx, px),
              client_build: Ox.e
            };
            Px.g.register(Zx), null !== xx.videoStatus && Px.g.register({
              replay_video_status: xx.videoStatus
            }), Px.g.setPersonProperties(Zx, {
              ...ux("initial_", Zx),
              ...Gx(gx)
            })
          }(xx, Fx),
          function(xx) {
            if (xx) return;
            const px = xx => {
                Px.g.register({
                  replay_visit_key: (0, rx.d)(xx)
                })
              },
              gx = (0, ix.peekVisitSessionId)();
            null !== gx && px(gx), (0, ix.onVisitStarted)(px)
          }(gx.anonymised), this.fpsMonitor = new Ux.c({
            onEpisodeStarted: xx => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(xx)
              }), fp.m.Ak("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: xx => {
              this.capture("low_fps_episode", {
                duration_ms: xx.durationMs,
                min_fps: xx.minFps,
                avg_fps: xx.avgFps
              }), fp.m.Ak("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new jx({
            dashboardHost: null !== (px = xx.posthog.dashboardHost) && void 0 !== px ? px : xx.posthog.apiHost,
            recordingId: gx.recordingId,
            getSessionId: () => Px.g.get_session_id(),
            domRecorded: Fx,
            captureError: (xx, px) => {
              this.captureClientError("logged", xx, px)
            }
          }), (0, Fg.annotateLoggedErrors)(((xx, px) => this.errorLogLink.annotate(xx, px))), new rp(this).start()
      }
      capture(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Px.g.capture(xx, px)
      }
      captureAt(xx, px, gx) {
        Px.g.capture(xx, px, {
          timestamp: new Date(gx)
        })
      }
      captureOnExit(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Px.g.capture(xx, px, {
          timestamp: new Date(gx)
        })
      }
      captureClientError(xx, px, gx) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: xx,
          message: dx(px).slice(0, 300),
          source: null,
          error_name: null,
          ...gx
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const xx = performance.now() + 1500,
          px = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= xx) && clearInterval(px)
          }), 100)
      }
      setVideoStatus(xx, px) {
        Px.g.register({
          replay_video_status: xx
        });
        const gx = "stopped_cellular" === xx ? "cellular" : "stopped_error" === xx ? "error" : null;
        null !== gx && (this.capture("replay_video_stopped", {
          reason: gx,
          detail: null === px ? null : dx(px).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: gx
        }))
      }
      setVideoPaused(xx, px) {
        this.heldMarkers.add(Zx.s.videoPaused, {
          paused: xx,
          grabMs: Math.round(10 * px) / 10
        })
      }
      stopDomRecording() {
        Px.g.stopSessionRecording(), Px.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Px.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(xx) {
        null !== this.onDomBatch ? this.onDomBatch(xx) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var xx;
        return !(null === (xx = Px.g.sessionRecording) || void 0 === xx || !xx.started) && (tx().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const xx = tx().rrwebPlugins,
            px = xx.getRecordConsolePlugin;
          xx.getRecordConsolePlugin = () => px({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const xx = tx().rrweb.record,
          px = xx.takeFullSnapshot;
        xx.takeFullSnapshot = xx => {
          px(xx), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Zx.s.clock, {
          epochMs: (0, Ug.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(xx, px) {
        this.clockMarked && xx % px !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(xx) {
        var px, gx;
        let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Px.g.sessionRecordingStarted()) && null !== (px = null === (gx = Px.g.sessionRecording) || void 0 === gx ? void 0 : gx.tryAddCustomEvent(xx, Zx)) && void 0 !== px && px
      }
      gameJoined(xx, px) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(px), Px.g.register(px), this.firstGameJoined || (this.firstGameJoined = !0, Px.g.setPersonProperties(void 0, {
          first_game_ever: px.game_name,
          first_game_ever_with_variation: px.game_name_with_variation,
          first_game_ever_analytics_id: px.game_analytics_id
        })), this.tags.gameJoined(xx, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(xx) {
        this.tags.setFlag(xx) && this.updateTags()
      }
      addHitch(xx) {
        this.tags.addHitch(xx) && this.updateTags()
      }
      setSessionProperties(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Px.g.register(xx), px && Px.g.setPersonProperties(xx)
      }
      addPingSample(xx) {
        this.tags.addPingSample(xx) && this.updateTags()
      }
      addFpsSample(xx) {
        this.fpsMonitor.addSample(xx, Date.now());
        const px = this.fpsMonitor.getTags();
        null !== px && (this.tags.setFpsTags(px), this.updateTags())
      }
      addUnboundKeyPresses(xx) {
        this.tags.addUnboundKeyPresses(xx), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const xx = this.tags.toProperties(),
          px = JSON.stringify(xx);
        px !== this.lastTagsJson && (this.lastTagsJson = px, Px.g.register(xx), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Px.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const xx of this.gameContextKeys) Px.g.unregister(xx);
        this.gameContextKeys = []
      }
    }
  },
  43614: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    const Zx = 20;
    let Px = Date.now() - performance.now();

    function Ux() {
      const xx = performance.now(),
        px = Date.now();
      return Math.abs(px - (xx + Px)) > Zx && (Px = px - xx), xx + Px
    }
  },
  43627: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      d: () => bx,
      f: () => Ux
    });
    var Zx = gx(2039);
    const Px = 32768;

    function Ux(xx) {
      return (new TextEncoder).encode(xx).byteLength
    }
    const bx = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(xx, px, gx, Px, Ux) {
        if (this.inFlightBytes + gx > 49152) return await fetch(xx, px);
        this.inFlightBytes += gx, this.countLabel(Px, 1), null === Ux || void 0 === Ux || Ux(!0);
        const bx = () => {
          this.inFlightBytes -= gx, this.countLabel(Px, -1)
        };
        let Fx;
        try {
          Fx = await fetch(xx, {
            ...px,
            keepalive: !0
          })
        } catch (zx) {
          var fx;
          if (bx(), null !== (fx = px.signal) && void 0 !== fx && fx.aborted || (0, Zx.c)()) throw zx;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", zx), null === Ux || void 0 === Ux || Ux(!1), await fetch(xx, px)
        }
        return bx(), Fx
      }
      isInFlight(xx) {
        var px;
        return (null !== (px = this.inFlightLabels.get(xx)) && void 0 !== px ? px : 0) > 0
      }
      sendBeacon(xx, px) {
        const gx = Ux(px);
        return !(this.inFlightBytes + gx > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([px], {
          type: "text/plain"
        })), gx)
      }
      sendUploadBeacon(xx, px, gx) {
        return !(this.inFlightBytes + gx > 40960) && this.beaconSent(navigator.sendBeacon(xx, px), gx)
      }
      countLabel(xx, px) {
        var gx;
        void 0 !== xx && this.inFlightLabels.set(xx, (null !== (gx = this.inFlightLabels.get(xx)) && void 0 !== gx ? gx : 0) + px)
      }
      beaconSent(xx, px) {
        return xx && (this.inFlightBytes += px, setTimeout((() => {
          this.inFlightBytes -= px
        }), 1e4)), xx
      }
    }
  },
  43696: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      e: () => Fx,
      g: () => bx
    });
    var Zx = gx(43627),
      Px = gx(1455);
    const Ux = 3e4;

    function bx(xx, px, gx, Px) {
      const Ux = (0, Zx.f)(JSON.stringify({
          uploadToken: xx,
          sentAtMs: Px,
          events: []
        })),
        bx = [];
      let Fx = [],
        fx = Ux;
      for (const zx of px) {
        const px = (0, Zx.f)(JSON.stringify(zx)) + 1;
        Fx.length > 0 && (Fx.length >= gx.maxEvents || fx + px > gx.maxBodyBytes) && (bx.push({
          uploadToken: xx,
          sentAtMs: Px,
          events: Fx
        }), Fx = [], fx = Ux), Fx.push(zx), fx += px
      }
      return Fx.length > 0 && bx.push({
        uploadToken: xx,
        sentAtMs: Px,
        events: Fx
      }), bx
    }
    async function Fx(xx) {
      if (!xx.ok) return {
        outcome: 408 === xx.status || 429 === xx.status || xx.status >= 500 ? "retryLater" : "dropped"
      };
      const px = await xx.json();
      return "rejected" in px ? {
        outcome: px.retryable ? "retryLater" : "refused",
        reason: px.reason
      } : {
        outcome: "sent"
      }
    }
    async function fx(xx, px, gx) {
      const Zx = (0, Px.r)(Ux);
      try {
        const Ux = await fetch(xx, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(px),
            signal: void 0 === gx ? Zx : (0, Px.j)([Zx, gx])
          }),
          {
            outcome: bx,
            reason: fx
          } = await Fx(Ux);
        return "refused" === bx || "dropped" === bx ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fx&&void 0!==fx?fx:Ux.status}`), bx) : "sent" === bx ? "uploaded" : "retryLater"
      } catch (bx) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", bx), "retryLater"
      }
    }
  },
  43624: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      e: () => Ux,
      h: () => bx,
      i: () => Fx,
      j: () => Zx
    });
    const Zx = "/index/replay/timeline",
      Px = 102400,
      Ux = 100,
      bx = 64,
      Fx = 32768
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);