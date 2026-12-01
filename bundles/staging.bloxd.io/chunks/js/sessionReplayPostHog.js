export const id = 63;
export const ids = [63];
export const modules = {
  42246: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ReplayPostHog: () => xO
    });
    var rx = Ox(4936),
      Kx = Ox(42249),
      hx = Ox(42237);
    const cx = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Jx = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      tx = "redacted",
      Sx = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Dx = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      ox = /\/play\//i,
      ix = /lobby|party/i;

    function Xx(xx) {
      try {
        return decodeURIComponent(xx)
      } catch {
        return null
      }
    }

    function Ix(xx) {
      const Hx = xx.includes("%") ? Xx(xx) : null;
      if (null === Hx || Hx === xx) return xx;
      let Ox = jx(`?${Hx}`).slice(1);
      return Ox === Hx && (Ox = Ix(Hx)), Ox === Hx ? xx : encodeURIComponent(Ox)
    }

    function jx(xx) {
      return xx.includes("=") || ox.test(xx) ? xx.replace(Sx, ((xx, Hx, Ox, rx) => {
        var Kx;
        const hx = (null !== (Kx = Xx(Ox)) && void 0 !== Kx ? Kx : Ox).toLowerCase();
        if (cx.has(hx)) return `${Hx}${Ox}=${tx}`;
        if (Jx.has(hx) && "" !== rx) return `${Hx}${Ox}=<masked>`;
        const Sx = Ix(rx);
        return Sx === rx ? xx : `${Hx}${Ox}=${Sx}`
      })).replace(Dx, `$1${tx}`) : xx
    }
    const Nx = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Ax(xx, Hx) {
      return Nx.has(xx.toLowerCase()) ? jx(Hx) : Hx
    }

    function fx(xx) {
      return ix.test(xx) ? tx : jx(xx)
    }

    function Tx(xx) {
      if (xx)
        for (const [Hx, Ox] of Object.entries(xx)) "string" === typeof Ox && (xx[Hx] = jx(Ox))
    }

    function ax(xx) {
      var Hx;
      Array.isArray(xx.payload) && (xx.payload = (Hx = xx.payload).some((xx => "string" === typeof xx && ix.test(xx))) ? [JSON.stringify(tx)] : Hx.map((xx => "string" === typeof xx ? jx(xx) : xx))), Array.isArray(xx.trace) && (xx.trace = xx.trace.map((xx => "string" === typeof xx ? jx(xx) : xx)))
    }

    function Px(xx) {
      if (null === xx) return null;
      const Hx = xx.properties.$snapshot_data;
      return Tx(xx.properties), Tx(xx.properties.$set), Tx(xx.properties.$set_once), Tx(xx.$set), Tx(xx.$set_once),
        function(xx) {
          if (Array.isArray(xx))
            for (const Hx of xx) {
              const xx = null === Hx || void 0 === Hx ? void 0 : Hx.data;
              if (!xx || "object" !== typeof xx) continue;
              "string" === typeof xx.href && (xx.href = jx(xx.href));
              const Ox = xx.payload;
              Ox && "object" === typeof Ox && (Hx.type === rx.b.Plugin && "string" === typeof xx.plugin && xx.plugin.includes("console") ? ax(Ox) : Tx(Ox))
            }
        }(Hx), xx
    }
    const zx = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Wx = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Yx = new Set(["data-pad-key", "data-pad-repeat"]),
      Fx = new Set(["href", "src", "srcset", "xlink:href"]),
      ux = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      dx = "img, picture, video";

    function Gx(xx, Hx, Ox) {
      const rx = xx.toLowerCase();
      return "style" === rx ? Hx.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Fx.has(rx) && "A" !== Ox.tagName ? Ax(xx, Hx) : zx.has(rx) || Wx.has(rx) || rx.startsWith("data-pad-") && !Yx.has(rx) ? Hx : Hx.replace(/\S/g, "*")
    }

    function bx(xx) {
      if (!/^(https?:\/\/|\/)/i.test(xx)) return xx;
      let Hx;
      try {
        Hx = new URL(xx, "https://bloxd.invalid")
      } catch {
        return xx
      }
      const [Ox = "", ...rx] = Hx.pathname.split("/").slice(1), Kx = `/${Ox}${rx.some((xx=>""!==xx))?"/*":""}`;
      return xx.startsWith("/") ? Kx : `${Hx.origin}${Kx}`
    }

    function Mx(xx) {
      if (xx)
        for (const [Hx, Ox] of Object.entries(xx)) ux.has(Hx) ? delete xx[Hx] : "string" === typeof Ox && (xx[Hx] = bx(Ox))
    }

    function Qx(xx) {
      ! function(xx) {
        if (Array.isArray(xx))
          for (const Hx of xx) {
            const xx = null === Hx || void 0 === Hx ? void 0 : Hx.data;
            xx && "object" === typeof xx && ("string" === typeof xx.href && (xx.href = bx(xx.href)), xx.payload && "object" === typeof xx.payload && Mx(xx.payload))
          }
      }(xx.properties.$snapshot_data), Mx(xx.properties), "$screen" === xx.event && String(xx.properties.$screen_name).startsWith("custom: ") && (xx.properties.$screen_name = `custom: ${String(xx.properties.game_analytics_id)}`), Mx(xx.properties.$set), Mx(xx.properties.$set_once), Mx(xx.$set), Mx(xx.$set_once)
    }
    const mx = rx.j.map((xx => `.${xx}`)).join(", "),
      sx = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      nx = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function lx(xx, Hx) {
      return null !== Hx && void 0 !== Hx && Hx.closest(mx) ? xx : xx.replace(/\S/g, "*")
    }

    function ex(xx) {
      const Hx = function(xx) {
        return xx.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...sx, dx].join(", "),
            maskTextSelector: "*",
            maskTextFn: xx.showsChat ? lx : null,
            maskAttributeFn: Gx
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...sx, (Hx = xx.ownOrigins, `img[src^="http"]${Hx.map((xx=>`:not([src^="${xx}/"])`)).join("")}`)].join(", "),
            maskTextSelector: xx.showsChat ? nx : `${nx}, ${mx}`,
            maskAttributeFn: Ax
          }
        };
        var Hx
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
        custom_personal_data_properties: [...Jx],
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
        enable_recording_console_log: Hx.enable_recording_console_log,
        before_send: Hx => {
          const Ox = Px(Hx);
          return null === Ox || (xx.anonymised && Qx(Ox), "$snapshot" === Ox.event ? function(xx, Hx) {
            const {
              $snapshot_data: Ox,
              $window_id: rx
            } = xx.properties;
            try {
              Hx({
                windowId: rx,
                events: Ox
              })
            } catch (Kx) {
              console.error("Session replay couldn't take a page recording batch.", Kx)
            }
          }(Ox, xx.onDomBatch) : xx.onTimelineEvent(Ox)), null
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
          ...Hx.session_recording
        }
      }
    }

    function px() {
      return window.__PosthogExtensions__
    }
    var Ex = Ox(737),
      Rx = Ox(142);

    function Ux() {
      var xx;
      const Hx = navigator,
        Ox = new Date;
      return {
        local_hour: Ox.getHours(),
        local_weekday: Ox.getDay(),
        ...Hx.hardwareConcurrency ? {
          cpu_cores: Hx.hardwareConcurrency
        } : {},
        ...Hx.deviceMemory ? {
          device_memory_gb: Hx.deviceMemory
        } : {},
        ...null !== (xx = Hx.connection) && void 0 !== xx && xx.effectiveType ? {
          network_type: Hx.connection.effectiveType
        } : {}
      }
    }

    function qx(xx) {
      var Hx;
      const Ox = xx.tags;
      return {
        panel_entry_reason: null !== (Hx = Ox.recording_reason) && void 0 !== Hx ? Hx : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Ox.sample_rate ? {} : {
          panel_entry_sample_rate: Ox.sample_rate
        }
      }
    }

    function Lx(xx, Hx) {
      return {
        recording_id: xx.recordingId,
        recording_scopes: xx.scopes.join(","),
        dom_recorded: Hx
      }
    }

    function Vx(xx, Hx) {
      const Ox = {};
      for (const [rx, Kx] of Object.entries(Hx)) Ox[`${xx}${rx}`] = Kx;
      return Ox
    }
    class wx {
      constructor(xx) {
        this.options = xx, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(xx, Hx) {
        this.evictExpired(xx, Hx);
        let Ox = this.buckets.get(xx);
        var rx, Kx;
        (void 0 === Ox || Hx - Ox.startMs >= this.options.windowMs) && (Ox = {
          startMs: Hx,
          count: 0,
          suppressed: null !== (rx = null === (Kx = Ox) || void 0 === Kx ? void 0 : Kx.suppressed) && void 0 !== rx ? rx : 0
        }, this.buckets.set(xx, Ox));
        if (Ox.count >= this.options.maxPerWindow) return Ox.suppressed++, null;
        Ox.count++;
        const hx = Ox.suppressed;
        return Ox.suppressed = 0, hx
      }
      evictExpired(xx, Hx) {
        if (!(Hx - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Hx;
          for (const [Ox, rx] of this.buckets) {
            const Kx = (Hx - rx.startMs) / this.options.windowMs;
            Ox !== xx && Kx >= (0 === rx.suppressed ? 1 : 10) && this.buckets.delete(Ox)
          }
        }
      }
    }

    function Bx(xx, Hx, Ox) {
      const rx = new URL(xx);
      return rx.pathname = `${rx.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Hx)}`, rx.searchParams.set("timestamp", String(Math.round(Ox - 5e3))), rx.toString()
    }
    class Zx {
      constructor(xx) {
        this.options = xx, this.throttle = new wx({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(xx, Hx) {
        const Ox = Date.now(),
          rx = this.throttle.allow("logged", Ox);
        var Kx;
        null !== rx && this.options.captureError(xx.message || xx.name, {
          error_name: xx.name || null,
          error_fingerprint: null !== (Kx = Hx.fingerprint) && void 0 !== Kx ? Kx : null,
          suppressed_since_last: rx
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Bx(this.options.dashboardHost, this.options.getSessionId(), Ox)
          } : {}
        }
      }
    }

    function gx(xx) {
      return xx < 50 ? "<50" : xx < 100 ? "50-100" : xx < 200 ? "100-200" : xx < 400 ? "200-400" : "400+"
    }
    class Cx {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(xx, Hx) {
        this.gamesJoined.includes(xx) || this.gamesJoined.push(xx), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Hx,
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
        const Hx = this.pingTags();
        this.pingSumMs += xx, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, xx);
        const Ox = this.pingTags();
        return (null === Hx || void 0 === Hx ? void 0 : Hx.ping_avg_bucket) !== (null === Ox || void 0 === Ox ? void 0 : Ox.ping_avg_bucket) || (null === Hx || void 0 === Hx ? void 0 : Hx.ping_max_bucket) !== (null === Ox || void 0 === Ox ? void 0 : Ox.ping_max_bucket)
      }
      addUnboundKeyPresses(xx) {
        for (const [Ox, rx] of xx) {
          var Hx;
          this.unboundKeyPresses.set(Ox, (null !== (Hx = this.unboundKeyPresses.get(Ox)) && void 0 !== Hx ? Hx : 0) + rx)
        }
      }
      toProperties() {
        var xx;
        let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (xx = this.gamesJoined[0]) && void 0 !== xx ? xx : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Hx),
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
          Hx = "",
          Ox = 0;
        for (const [rx, Kx] of this.unboundKeyPresses) xx += Kx, (Kx > Ox || Kx === Ox && rx < Hx) && (Hx = rx, Ox = Kx);
        return {
          unbound_key_presses: xx,
          top_unbound_key: Hx
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: gx(this.pingSumMs / this.pingSamples),
          ping_max_bucket: gx(this.maxPingMs)
        }
      }
      isQuickQuit(xx) {
        var Hx;
        if (null === this.firstGame) return !1;
        const Ox = null !== (Hx = this.firstGame.leftAtMs) && void 0 !== Hx ? Hx : xx;
        return null !== Ox && Ox - this.firstGame.joinedAtMs < rx.m
      }
    }
    var kx = Ox(1399),
      yx = Ox(1240),
      vx = Ox(409),
      xH = Ox(1243),
      HH = Ox(1235),
      OH = Ox(4116),
      rH = Ox(17),
      KH = Ox(2318),
      hH = Ox(21),
      cH = Ox(1602),
      JH = Ox(1510),
      tH = Ox(1827),
      SH = Ox(2580),
      DH = Ox(1975),
      oH = Ox(42230),
      iH = Ox(99),
      XH = Ox(42222),
      IH = Ox(1540);
    class jH {
      constructor(xx, Hx, Ox) {
        this.replay = xx, this.quitContext = Hx, this.flows = Ox, this.errorThrottle = new wx({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new wx({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (xx => {
            const Hx = xx.error;
            this.captureError("error", xx.message, xx.filename ? `${xx.filename}:${xx.lineno}:${xx.colno}` : null, Hx instanceof Error ? Hx.name : null, (0, XH.c)(xx))
          })), window.addEventListener("unhandledrejection", (xx => {
            const Hx = xx.reason;
            this.captureError("unhandled_rejection", Hx instanceof Error ? Hx.message : String(Hx), null, Hx instanceof Error ? Hx.name : null, (0, XH.c)(xx))
          })), hH.j.subscribe("unrecoverableError", (xx => {
            this.captureError("unrecoverable", xx, null, null, !0)
          })),
          function(xx) {
            var Hx, Ox;
            if ("undefined" === typeof PerformanceObserver || null === (Hx = null === (Ox = PerformanceObserver.supportedEntryTypes) || void 0 === Ox ? void 0 : Ox.includes("long-animation-frame")) || void 0 === Hx || !Hx) return;
            let rx = null;
            new PerformanceObserver((Hx => {
              for (const hx of Hx.getEntries()) {
                var Ox, Kx;
                const Hx = hx,
                  cx = !(null !== rx && Hx.startTime - rx.endMs < 50) || Hx.duration >= 3 * (null !== (Ox = null === (Kx = rx) || void 0 === Kx ? void 0 : Kx.durationMs) && void 0 !== Ox ? Ox : 0);
                rx = {
                  endMs: Hx.startTime + Hx.duration,
                  durationMs: Hx.duration
                }, !document.hidden && Hx.duration >= 100 && cx && xx({
                  frameMs: Hx.duration,
                  mainThreadMs: (0, IH.m)(Hx)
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
        const Hx = (0, JH.S)().gameRender();
        if (null === Hx) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Hx.renderer],
          ["gpu_vendor", (0, iH.getGpuVendor)()]
        ]));
        const Ox = null !== (xx = Hx.contextEvents) && void 0 !== xx ? xx : Hx.canvas;
        Ox.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Ox.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(xx, Hx, Ox, Kx, hx) {
        const cx = fx(Hx).slice(0, 300);
        hx && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Jx = this.errorThrottle.allow(`${xx}:${cx}`, Date.now());
        null !== Jx && (this.replay.captureClientError(xx, cx, {
          source: Ox,
          error_name: Kx,
          suppressed_since_last: Jx
        }), this.replay.addReplayMarker(rx.k.error, {
          kind: xx,
          message: cx
        }))
      }
      onFrameHitch(xx) {
        let {
          frameMs: Hx,
          mainThreadMs: Ox
        } = xx;
        const rx = this.flows.stay;
        if (null === rx || null === rx.playableAtMs || performance.now() - rx.playableAtMs < 2e3) return;
        (0, DH.j)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Hx));
        const Kx = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Kx && this.replay.capture("frame_hitch", {
          DS: Math.round(Hx),
          main_thread_ms: Math.round(Ox),
          game_name_with_variation: rx.name,
          suppressed_since_last: Kx
        })
      }
    }
    var NH = Ox(7826),
      AH = Ox(390);
    class fH {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = xx, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Hx ? 1 / 0 : xx.indexOf(Hx)
      }
      reach(xx) {
        const Hx = this.steps.indexOf(xx);
        if (Hx > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Hx), null;
        const Ox = Hx === this.gateIndex ? Math.max(Hx, this.heldIndex) : Hx;
        return Ox <= this.furthestIndex ? null : (this.furthestIndex = Ox, Ox)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const TH = {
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
    class aH {
      constructor(xx) {
        this.threshold = xx, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(xx) {
        const {
          count: Hx,
          windowMs: Ox
        } = this.threshold;
        if (!this.armed && xx - this.lastAtMs >= Ox && (this.armed = !0), this.lastAtMs = xx, !this.armed) return !1;
        for (this.times.push(xx); this.times.length > 0 && xx - this.times[0] >= Ox;) this.times.shift();
        return !(this.times.length < Hx) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class PH {
      constructor(xx) {
        this.onSignal = xx, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Hx, Ox] of Object.entries(TH)) this.bursts.set(Hx, new aH(Ox))
      }
      note(xx, Hx) {
        if (this.bursts.get(xx).note(Hx)) {
          const {
            count: Hx,
            windowMs: Ox
          } = TH[xx];
          this.signal(xx, Hx, Ox)
        }
      }
      checkIdle(xx) {
        let {
          nowMs: Hx,
          lastInputAtMs: Ox,
          pointerLocked: rx,
          playable: Kx,
          visible: hx
        } = xx;
        Hx - (null !== Ox && void 0 !== Ox ? Ox : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && rx && Kx && hx && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = xx && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (xx ? 1 : 0),
          frustration_signals: Hx.join(",")
        }
      }
      signal(xx, Hx, Ox) {
        this.signalCount++, this.seen.includes(xx) || this.seen.push(xx), this.onSignal(xx, Hx, Ox)
      }
    }
    const zH = NH.g.indexOf("first_input"),
      WH = NH.g.indexOf("first_move"),
      YH = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class FH {
      constructor(xx, Hx, Ox) {
        this.replay = xx, this.quitContext = Hx, this.deps = Ox, this.ladder = new fH(NH.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new wx({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.unsentStepMarkers = [], this.frustration = new PH(((xx, Hx, Ox) => {
          this.onFrustration(xx, Hx, Ox)
        })), Hx.setFlowProperties((xx => this.quitProperties(xx)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var xx;
        this.reachStep("page_loaded"), hH.j.subscribe("sessionReplayStayOpened", (xx => {
          this.resendStay(xx)
        })), hH.j.subscribe("pointerLockUpdate", (xx => {
          this.pointerLockChanged(xx)
        })), hH.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), hH.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), hH.j.subscribe("controlsTutorialShown", (xx => {
          this.controlsTutorialShown(xx)
        })), hH.j.subscribe("showShopTouchTutorial", (xx => {
          !1 !== xx && this.controlsTutorialShown("shop")
        })), hH.j.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
          this.inGameMenuChanged(xx)
        })), hH.j.subscribe("appManagerUpdated|openEverythingMenuName", (xx => {
          this.everythingMenuChanged(xx)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (xx = (0, oH.e)()) || void 0 === xx || xx.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(xx, Hx, Ox) {
        const rx = Ox && Hx === this.lastGameName;
        this.lastGameName = Hx, this.stopWatchingMoves();
        const Kx = {
          name: Hx,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new fH(NH.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Kx, this.reachStayStep("joined"), xx >= 2 && !rx && this.reachStep("second_game"), Kx
      }
      gamePlayable() {
        const xx = this.currentStay;
        null !== xx && (xx.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const xx = this.currentStay;
        null === xx || null === xx.playableAtMs || xx.ladder.furthestStepIndex >= zH || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      xi() {
        var xx, Hx, Ox;
        this.sendStepMarkers(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (xx = this.quitContext.getLastInputAtMs()) && void 0 !== xx ? xx : 0, null !== (Hx = null === (Ox = this.currentStay) || void 0 === Ox ? void 0 : Ox.playableAtMs) && void 0 !== Hx ? Hx : 0),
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
          input: YH[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(xx) {
        null !== xx && this.menuOpened(xx, "inventory" === xx ? "first_inventory_open" : null)
      }
      everythingMenuChanged(xx) {
        const Hx = null === this.everythingMenu;
        this.everythingMenu = xx, null !== xx && (this.menuOpened(xx, xx === AH.m.SETTINGS ? "first_settings_open" : null), xx === AH.m.SETTINGS && Hx && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(xx) {
        xx ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(xx) {
        const Hx = `controls_tutorial_${xx}`;
        this.activations.has(Hx) || (this.activations.add(Hx), this.replay.capture("controls_tutorial_shown", {
          tutorial: xx,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const xx = this.currentStay;
        null !== xx && xx.unboundKeyPresses < NH.k && (xx.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(xx) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(NH.c.indexOf(xx)), this.sendStepMarkers())
      }
      sendStepMarkers() {
        for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(rx.k.step, {
            step: this.unsentStepMarkers[0]
          }, !0);) this.unsentStepMarkers.shift()
      }
      resendStay(xx) {
        const Hx = this.currentStay;
        var Ox;
        null !== Hx && Hx.name === xx && this.deps.publishStayProgress({
          furthestStep: null !== (Ox = Hx.ladder.furthest) && void 0 !== Ox ? Ox : void 0,
          unboundKeyPresses: Hx.unboundKeyPresses
        })
      }
      reachStayStep(xx) {
        var Hx;
        const Ox = null === (Hx = this.currentStay) || void 0 === Hx ? void 0 : Hx.ladder;
        void 0 !== Ox && null !== Ox.reach(xx) && this.deps.publishStayProgress({
          furthestStep: Ox.furthest
        })
      }
      menuOpened(xx, Hx) {
        this.replay.capture("menu_opened", {
          menu: xx
        }), null !== Hx && this.activate(Hx)
      }
      activate(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(xx) || (this.activations.add(xx), this.replay.capture(xx, {
          ...Hx,
          ...this.timing()
        }))
      }
      timing() {
        var xx, Hx;
        const Ox = this.deps.now(),
          rx = null !== (xx = null === (Hx = this.currentStay) || void 0 === Hx ? void 0 : Hx.playableAtMs) && void 0 !== xx ? xx : null;
        return {
          ms_since_page_load: Math.round(Ox),
          ms_since_playable: null === rx ? null : Math.round(Ox - rx)
        }
      }
      onFrustration(xx, Hx, Ox) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(rx.k.frustration, {
          signal: NH.d.indexOf(xx)
        });
        const Kx = this.frustrationThrottle.allow(xx, Date.now());
        null !== Kx && this.replay.capture("frustration_signal", {
          signal: xx,
          count: Hx,
          window_ms: Ox,
          suppressed_since_last: Kx
        })
      }
      watchMoves() {
        var xx, Hx;
        if (0 === this.moveSubscriptions.length && (null !== (xx = null === (Hx = this.currentStay) || void 0 === Hx ? void 0 : Hx.ladder.furthestStepIndex) && void 0 !== xx ? xx : 1 / 0) < WH) {
          const xx = () => {
            this.moved()
          };
          this.moveSubscriptions = [hH.j.subscribe("usedKeyboard", xx), hH.j.subscribe("stickMoved", xx)]
        }
      }
      stopWatchingMoves() {
        for (const xx of this.moveSubscriptions) hH.j.unsubscribe(xx);
        this.moveSubscriptions = []
      }
    }
    const uH = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      dH = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function GH(xx) {
      var Hx;
      return null !== (Hx = dH.find((Hx => xx.includes(Hx)))) && void 0 !== Hx ? Hx : "none"
    }

    function bH(xx, Hx, Ox) {
      return null !== xx && Hx - xx < Ox
    }
    class MH {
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
        const Hx = function(xx, Hx) {
            var Ox, rx;
            const Kx = [];
            return bH(Hx.lastHitchAtMs, xx.nowMs, 15e3) && Kx.push("quit_after_hitch"), bH(Hx.lastDeathAtMs, xx.nowMs, 15e3) && Kx.push("quit_after_death"), xx.loading ? Kx.push("quit_during_load") : "page" !== xx.quitFrom || xx.inGame && !xx.menuOpen || Kx.push("quit_in_menu"), bH(null !== (Ox = Hx.lastInputAtMs) && void 0 !== Ox ? Ox : 0, xx.nowMs, 6e4) || Kx.push("quit_idle"), (!0 === Hx.adPlaying || bH(null !== (rx = Hx.lastAdFinishedAtMs) && void 0 !== rx ? rx : null, xx.nowMs, 3e4)) && Kx.push("quit_after_ad"), Kx
          }(xx, this.history),
          Ox = function(xx, Hx) {
            var Ox;
            return bH(Hx.lastDeathAtMs, xx, 1e4) || bH(null !== (Ox = Hx.lastErrorAtMs) && void 0 !== Ox ? Ox : null, xx, 1e4)
          }(xx.nowMs, this.history),
          rx = {
            quit_from: xx.quitFrom,
            in_game: xx.inGame,
            quit_reasons: Hx.join(","),
            quit_reason: GH(Hx),
            rage_quit: Ox,
            ...this.flowProperties(Ox)
          };
        var Kx;
        Hx.includes("quit_during_load") && (rx.last_load_step = null !== (Kx = this.lastLoadStep) && void 0 !== Kx ? Kx : "none");
        null !== xx.gameName && (rx.game_name_with_variation = xx.gameName, rx.game_name = (0, vx.Yb)(xx.gameName));
        for (const hx of uH) rx[hx] = Hx.includes(hx);
        return {
          reasons: Hx,
          properties: rx
        }
      }
    }
    class QH {
      constructor(xx) {
        this.deps = xx, this.quitContext = new MH, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Hx = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Ox = this.switching,
          rx = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === xx) return;
        if (Ox || (this.loading = !1), Hx) return void this.quitContext.forgetGame();
        const Kx = this.quitContext.quit({
          quitFrom: "game",
          gameName: xx,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: rx,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Ox ? this.captureSwitch(Kx) : this.startPendingQuit(Kx)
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
        const Hx = this.pendingQuit;
        null !== Hx && (clearTimeout(Hx.timer), this.pendingQuit = null, this.deps.onGameQuit(Hx.quit), this.deps.captureOnExit("quit_context", Hx.quit.properties, Hx.atEpochMs));
        const Ox = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          rx = this.quitContext.quit(Ox);
        this.inGame && this.deps.onGameQuit(rx), this.deps.captureOnExit("quit_context", {
          ...xx,
          ...rx.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(xx) {
        this.resolvePendingQuitAsSwitch();
        const Hx = {
          quit: xx,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Hx && (this.pendingQuit = null, this.deps.onGameQuit(xx), this.deps.capture("quit_context", xx.properties, Hx.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Hx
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
    var mH = Ox(7833);
    class sH {
      constructor(xx) {
        this.replay = xx, this.pointerLockThrottle = new wx({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(xx) {
        xx.onUnboundKey((xx => {
          this.onUnboundKey(xx)
        })), xx.onPointerLock((xx => {
          const Hx = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Hx && this.replay.capture("pointer_lock_changed", {
            locked: xx,
            in_game: "inGame" === rH.b.get("gameState"),
            menu_open: (0, DH.j)(),
            suppressed_since_last: Hx
          })
        })), hH.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(xx) {
        var Hx, Ox;
        const rx = (0, cH.c)().gameNameWithVariation;
        rx !== this.game && (this.flush(!1), this.game = rx);
        const Kx = null !== (Hx = (0, mH.i)(xx)) && void 0 !== Hx ? Hx : xx;
        this.counts.set(Kx, (null !== (Ox = this.counts.get(Kx)) && void 0 !== Ox ? Ox : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(xx) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Hx = (Ox = this.counts, [...Ox].sort(((xx, Hx) => Hx[1] - xx[1] || (xx[0] < Hx[0] ? -1 : 1))));
        var Ox;
        let rx = 0;
        for (const [, hx] of Hx) rx += hx;
        const Kx = {
          key_counts: Object.fromEntries(Hx),
          keys: Hx.map((xx => {
            let [Hx] = xx;
            return Hx
          })).join(","),
          top_key: Hx[0][0],
          presses: rx,
          game_name: null === this.game ? null : (0, vx.Yb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), xx ? this.replay.captureOnExit("unbound_keys", Kx) : this.replay.capture("unbound_keys", Kx)
      }
    }
    var nH = Ox(170);

    function lH(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = nH.k[xx]) || void 0 === Ox ? void 0 : Ox.toLowerCase()) && void 0 !== Hx ? Hx : String(xx)
    }
    class eH {
      constructor(xx, Hx) {
        this.replay = xx, this.quitContext = Hx, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(xx) {
        if (this.steps.has(xx)) return;
        const Hx = performance.now();
        this.steps.set(xx, Hx);
        const Ox = lH(xx);
        this.quitContext.noteLoadStep(Ox), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Ox,
          step_number: xx,
          ms_since_page_load: Math.round(Hx),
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
          Hx = null;
        for (const [rx, Kx] of [...this.steps].sort(((xx, Hx) => xx[1] - Hx[1]))) null !== Hx && (null === xx || Kx - Hx > xx.ms) && (xx = {
          step: rx,
          ms: Kx - Hx
        }), Hx = Kx;
        const Ox = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Ox,
          slowest_load_step: null === xx ? null : lH(xx.step),
          slowest_load_step_ms: null === xx ? null : Math.round(xx.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const pH = ["keydown", "pointerdown", "touchstart"];
    class EH {
      constructor(xx) {
        this.replay = xx, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(xx) {
            var Hx;
            let Ox = !1;
            const rx = (Hx, rx, Kx) => {
              Ox || (Ox = !0, xx(Hx, rx, Kx))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Hx = PerformanceObserver.supportedEntryTypes) && void 0 !== Hx && Hx.includes("first-input")) {
              const xx = new PerformanceObserver((Hx => {
                const [Ox] = Hx.getEntries();
                xx.disconnect(), rx(Ox.name, Ox.startTime, !0)
              }));
              return void xx.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Kx = new AbortController,
              hx = xx => {
                Kx.abort(), rx(xx.type, xx.timeStamp, !1)
              };
            for (const cx of pH) window.addEventListener(cx, hx, {
              capture: !0,
              passive: !0,
              signal: Kx.signal
            })
          }(((xx, Hx, Ox) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", xx],
              ["ms_since_page_load", Math.round(Hx)],
              ["buffered", Ox]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(xx, Hx) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", xx],
          ["ms_since_playable", Math.round(performance.now() - Hx)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const xx = performance.getEntriesByType("navigation")[0],
          Hx = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: xx ? Math.round(xx.responseStart) : null,
          first_contentful_paint_ms: Hx ? Math.round(Hx.startTime) : null,
          dom_content_loaded_ms: xx ? Math.round(xx.domContentLoadedEventEnd) : null,
          load_ms: xx ? Math.round(xx.loadEventEnd) : null,
          transfer_kb: xx ? Math.round(xx.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        })
      }
    }
    class RH {
      constructor(xx, Hx) {
        this.replay = xx, this.quitContext = Hx, this.settings = rH.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        hH.j.subscribe("purchaseStarted", (xx => {
          let {
            product: Hx
          } = xx;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Hx
          })
        })), hH.j.subscribe("purchaseEnded", (xx => {
          let {
            outcome: Hx
          } = xx;
          this.replay.capture("purchase_ended", {
            outcome: Hx
          })
        })), hH.j.subscribe("adRequested", (xx => {
          let {
            adKind: Hx,
            provider: Ox
          } = xx;
          this.adRequest = {
            adKind: Hx,
            provider: Ox,
            atMs: performance.now()
          }
        })), hH.j.subscribe("appManagerUpdated|soundOnFromAd", (xx => {
          xx && null !== this.playingAd ? this.onAdFinished() : xx || null !== this.playingAd || this.onAdStarted()
        })), hH.j.subscribe("appManagerUpdated|clientEscMenuOptions", (xx => {
          rH.b.isApplyingDefaults ? this.settings = xx : this.onSettingsChanged(xx)
        }))
      }
      onAdStarted() {
        var xx, Hx;
        const Ox = performance.now(),
          rx = null !== this.adRequest && Ox - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (xx = null === rx || void 0 === rx ? void 0 : rx.adKind) && void 0 !== xx ? xx : "unknown",
          provider: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.provider) && void 0 !== Hx ? Hx : null,
          startedAtMs: Ox
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Ox))
      }
      onAdFinished() {
        const xx = performance.now(),
          Hx = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(xx), this.replay.capture("ad_finished", {
          ...this.adProperties(Hx, xx),
          ad_ms: Math.round(xx - Hx.startedAtMs)
        })
      }
      adProperties(xx, Hx) {
        return {
          ad_kind: xx.ad_kind,
          provider: xx.provider,
          minutes_since_page_load: Math.floor(Hx / 6e4),
          in_game: "inGame" === rH.b.get("gameState")
        }
      }
      onSettingsChanged(xx) {
        Object.assign(this.pendingSettings, function(xx, Hx) {
          const Ox = {};
          for (const rx of Object.keys(Hx)) xx[rx] !== Hx[rx] && (Ox[rx] = Hx[rx]);
          return Ox
        }(this.settings, xx)), this.settings = xx, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function UH(xx) {
      switch ((0, kx.v)(xx)) {
        case yx.b.DISCORD_GUILD:
          return "discord_guild";
        case yx.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, kx.I)(xx) ? "public" : "private"
      }
    }
    class qH {
      constructor(xx) {
        this.replay = xx, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new EH(xx), this.leaves = new QH({
          capture: (Hx, Ox, rx) => {
            void 0 === rx ? xx.capture(Hx, Ox) : xx.captureAt(Hx, Ox, rx)
          },
          captureOnExit: (Hx, Ox, rx) => {
            xx.captureOnExit(Hx, Ox, rx)
          },
          onGameQuit: xx => {
            let {
              reasons: Hx,
              properties: Ox
            } = xx;
            const rx = Ox.game_name_with_variation;
            hH.j.ao("sessionReplayGameQuit", {
              reasons: Hx,
              gameName: "string" === typeof rx ? rx : null
            })
          },
          isMenuOpen: DH.j,
          isJoinAbandoned: SH.f,
          now: () => performance.now()
        }), this.joinLoad = new eH(xx, this.leaves.quitContext), this.flows = function(xx, Hx) {
          return new FH(xx, Hx, {
            now: () => performance.now(),
            isTouchScreen: () => rH.b.get("isTouchScreen"),
            getInputDevice: () => rH.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: xx => {
              hH.j.ao("sessionReplayStayProgress", xx)
            }
          })
        }(xx, this.leaves.quitContext), this.health = new jH(xx, this.leaves.quitContext, this.flows)
      }
      start() {
        const xx = (0, oH.e)(),
          Hx = new sH(this.replay);
        null !== xx && Hx.start(xx), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Ox = rH.b.get("gameState");
        "inGame" === Ox ? this.joinConnectedGame() : "loadingScreen" !== Ox && "findingLobby" !== Ox || this.leaves.joinStarted(), this.subscribeToGameFlow(), new RH(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, JH.J)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.iW()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Hx.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (xx => {
          xx.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const xx = xx => {
          var Hx, Ox;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(xx.timeStamp), this.flows.input();
          const rx = null !== (Hx = null === (Ox = this.flows.stay) || void 0 === Ox ? void 0 : Ox.playableAtMs) && void 0 !== Hx ? Hx : null;
          this.pageEvents.firstInGameInputSent || null === rx || this.pageEvents.onFirstInGameInput(xx.type, rx)
        };
        for (const Hx of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Hx, xx, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        hH.j.subscribe("joinedGame", (xx => {
          let {
            gameNameWithVariation: Hx,
            lobbyName: Ox
          } = xx;
          (0, SH.f)() || this.onJoinedGame(Hx, Ox)
        })), hH.j.subscribe("leaveGame", (() => {
          var xx, Hx;
          const Ox = null !== (xx = null === (Hx = this.flows.stay) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== xx ? xx : null;
          this.onLeftGame(), this.leaves.gameLeft(Ox)
        })), hH.j.subscribe("replayViewer|replayLoaded", (() => {
          const xx = this.flows.stay;
          null !== xx && (this.onLeftGame(), this.leaves.gameReplayOpened(xx.name))
        })), hH.j.subscribe("matchmakeAndPlayStepCompleted", (xx => {
          let {
            step: Hx
          } = xx;
          this.joinLoad.stepCompleted(Hx)
        })), hH.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), hH.j.subscribe("joinFailed", (xx => {
          let {
            step: Hx,
            severity: Ox
          } = xx;
          this.leaves.joinFailed({
            step: Hx,
            severity: Ox,
            game_name_with_variation: (0, cH.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), hH.j.subscribe("kickedForAfk", (() => {
          var xx, Hx;
          this.leaves.kickedForAfk(null !== (xx = null === (Hx = this.flows.stay) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== xx ? xx : null)
        })), hH.j.subscribe("unwantedLeftGame", (xx => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: xx.reason,
            can_reconnect: xx.canReconnect,
            automatically_reconnect: xx.automaticallyReconnect,
            requires_refresh: xx.requiresRefresh
          })
        })), hH.j.subscribe("appManagerUpdated|gameState", (xx => {
          "loadingScreen" === xx ? this.leaves.joinStarted() : "findingLobby" === xx ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: rH.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === xx ? this.onPlayable() : "landingPage" === xx && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), hH.j.subscribe("appManagerUpdated|gameEntrySource", (xx => {
          "autoReconnect" !== xx && "manualReconnect" !== xx || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === xx
          })
        })), hH.j.subscribe("sessionReplayPlayerKill", (xx => {
          let {
            killstreak: Hx
          } = xx;
          this.replay.capture("player_kill", {
            killstreak: Hx
          })
        }))
      }
      onPlayable() {
        (0, SH.f)() || (0, cH.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, cH.f)()) return;
        const {
          gameNameWithVariation: xx,
          lobbyName: Hx
        } = (0, cH.c)();
        null !== xx && null !== Hx ? this.onJoinedGame(xx, Hx) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(xx, Hx) {
        this.replay.takeFullSnapshot();
        const Ox = (0, kx.I)(Hx),
          rx = rH.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, xx, "autoReconnect" === rx || "manualReconnect" === rx), "inGame" === rH.b.get("gameState") && this.flows.gamePlayable();
        const Kx = tH.clientSidePartyStateManager.getPartyInformation(),
          hx = {
            game_name: (0, vx.Yb)(xx),
            game_name_with_variation: xx,
            game_number: this.gamesJoined,
            game_analytics_id: (0, xH.g)(xx, Ox),
            is_custom_game: (0, HH.l)(xx),
            lobby_type: UH(Hx),
            in_party: null !== Kx,
            party_size: null === Kx ? 0 : Kx.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(xx, hx), this.replay.capture("game_joined", {
          ...hx,
          entry_source: rx
        }), this.replay.capture("$screen", {
          $screen_name: hx.is_custom_game ? `custom: ${hx.game_analytics_id}` : hx.game_name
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
        let Hx = !0;
        this.unsubscribeDeaths = KH.gameBridge.subscribe("localPlayerAliveSet", (Ox => {
          const Kx = Hx && !Ox;
          if (Hx = Ox, Kx) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Hx, Ox, Kx] = KH.gameBridge.lookup("localPos", null), hx = {
              x: Math.round(Hx),
              y: Math.round(Ox),
              z: Math.round(Kx)
            }, cx = this.flows.stay, Jx = null === cx ? {} : {
              death_number: ++cx.deaths,
              seconds_since_join: Math.round((Date.now() - cx.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...hx,
              game_name_with_variation: xx,
              ...Jx
            }), this.replay.addReplayMarker(rx.k.death, hx)
          }
        }))
      }
      iW() {
        this.health.attachToRender();
        const xx = performance.now(),
          Hx = xx - this.lastTickMs,
          Ox = Hx <= 5e3,
          Kx = this.flows.stay;
        if (null !== Kx && null !== Kx.playableAtMs && !document.hidden && Ox && Kx.visiblePlayedMs < 6e4 && (Kx.visiblePlayedMs += Hx, Kx.visiblePlayedMs >= 6e4)) {
          const Hx = Math.round(xx);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Kx.name,
            ms_since_page_load: Hx,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Hx
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.xi();
        const hx = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(hx && Ox && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Hx : null);
        const cx = hx ? OH.d.getLastColyseusPingMs() : null;
        null !== cx && this.replay.addPingSample(cx), this.framesThisTick = 0, this.lastTickMs = xx, this.ticks++, this.ticks % 2 === 0 && (hx && this.inputSinceActiveMarker && this.replay.addReplayMarker(rx.k.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue(this.ticks, 30)
      }
    }
    var LH = Ox(1379),
      VH = Ox(1373),
      wH = Ox(42188);

    function BH(xx) {
      return xx.length + 64
    }
    async function ZH() {
      return new Response("{}")
    }

    function gH(xx, Hx, Ox) {
      return wH.h.fetch(xx, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Hx,
        signal: (0, LH.s)(3e4)
      }, Ox)
    }
    class CH {
      constructor(xx) {
        var Hx, Ox, rx;
        let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = xx, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Hx = Kx.url) && void 0 !== Hx ? Hx : `${VH.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (Ox = Kx.post) && void 0 !== Ox ? Ox : gH, this.isHidden = null !== (rx = Kx.isHidden) && void 0 !== rx ? rx : () => "hidden" === document.visibilityState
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
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Hx = function(xx) {
            const Hx = {
              ...xx.properties
            };
            return void 0 !== xx.$set && (Hx.$set = {
              ...xx.properties.$set,
              ...xx.$set
            }), void 0 !== xx.$set_once && (Hx.$set_once = {
              ...xx.$set_once,
              ...xx.properties.$set_once
            }), void 0 !== xx.$unset && (Hx.$unset = xx.$unset), {
              uuid: xx.uuid,
              event: xx.event,
              timestampMs: xx.timestamp.getTime(),
              properties: JSON.stringify(Hx)
            }
          }(xx),
          Ox = (0, wH.k)(JSON.stringify(Hx));
        Hx.properties.length > 32768 || Hx.event.length > 64 || BH(this.uploadToken) + Ox > 102400 ? console.warn(`Session replay timeline event ${Hx.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Hx,
          bytes: Ox,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((xx, Hx) => xx.event.timestampMs - Hx.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const xx = this.takeBatch();
          this.refusedTokens.has(xx.uploadToken) || this.send(xx)
        }
      }
      trimToCap() {
        let xx = this.retries.length + this.queue.length - 1e3;
        if (xx <= 0) return void(this.overflowWarned = !1);
        const Hx = Math.min(xx, this.retries.length);
        this.retries.splice(0, Hx), xx -= Hx, this.queue.splice(0, xx), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const xx = this.queue.shift(),
          Hx = [xx];
        let Ox = BH(xx.uploadToken) + xx.bytes;
        for (; this.queue.length > 0 && Hx.length < 100 && this.queue[0].uploadToken === xx.uploadToken && Ox + this.queue[0].bytes <= 32768;) {
          const xx = this.queue.shift();
          Hx.push(xx), Ox += xx.bytes
        }
        return {
          uploadToken: xx.uploadToken,
          events: Hx
        }
      }
      async send(xx) {
        const Hx = await this.sendOnce(xx);
        if ("refused" === Hx && this.refusedTokens.add(xx.uploadToken), "retryLater" !== Hx) return;
        const Ox = xx.events.filter((xx => ++xx.attempts < 3));
        Ox.length < xx.events.length && console.error(`Session replay timeline: dropped ${xx.events.length-Ox.length} events after 3 attempts.`), this.retries.push(...Ox), this.trimToCap()
      }
      async sendOnce(xx) {
        const Hx = {
            uploadToken: xx.uploadToken,
            sentAtMs: Date.now(),
            events: xx.events.map((xx => xx.event))
          },
          Ox = JSON.stringify(Hx);
        let rx, Kx = null;
        try {
          rx = await this.post(this.url, Ox, (0, wH.k)(Ox)), rx.ok && (Kx = await rx.json())
        } catch (hx) {
          return console.warn("Session replay timeline upload failed.", hx), "retryLater"
        }
        return null === Kx ? 408 === rx.status || 429 === rx.status || rx.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${rx.status}; dropped ${xx.events.length} events.`), "dropped") : "rejected" in Kx ? Kx.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${Kx.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var kH = Ox(42198),
      yH = Ox(5785),
      vH = Ox(1518);
    class xO {
      constructor(xx) {
        var Hx;
        this.tags = new Cx, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Ox
        } = xx;
        this.onDomBatch = xx.onDomBatch;
        const cx = null !== xx.onDomBatch;
        cx && this.patchRecorder(), this.timeline = new CH(Ox.uploadToken, xx.dryRun ? {
            post: ZH
          } : {}), this.timeline.start(),
          function(xx) {
            const Hx = {
                supportedCompression: [Kx.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Ox = window;
            Ox._POSTHOG_REMOTE_CONFIG = {
              ...Ox._POSTHOG_REMOTE_CONFIG,
              [xx]: {
                config: Hx
              }
            }
          }(xx.posthog.projectApiKey), Kx.g.init(xx.posthog.projectApiKey, ex({
            apiHost: xx.posthog.apiHost,
            recordingId: Ox.recordingId,
            recordDom: cx,
            ownOrigins: [window.location.origin, new URL(VH.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Ox.anonymised,
            showsChat: (0, rx.w)(Ox),
            allowAutomatedBrowsers: (0, yH.b)((0, yH.f)(), !1),
            onTimelineEvent: xx => {
              this.timeline.add(xx), "$pageview" === xx.event && xx.properties.$current_url && this.addReplayMarker("$pageview", {
                href: xx.properties.$current_url
              })
            },
            onDomBatch: xx => {
              this.takeDomBatch(xx)
            }
          })), cx && Kx.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Ox.recordingId, Kx.g.onSessionId((xx => {
            xx !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${xx} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(xx, Hx) {
            const {
              recording: Ox
            } = xx, rx = {
              ...Ox.tags,
              site_used: Rx.siteUsed,
              subsite_used: null !== Rx.subsiteUsed && void 0 !== Rx.subsiteUsed ? Rx.subsiteUsed : "",
              is_iframed: Rx.isIframed,
              entry_path: location.pathname,
              ...Ux(),
              ...Lx(Ox, Hx),
              client_build: Ex.c
            };
            Kx.g.register(rx), null !== xx.videoStatus && Kx.g.register({
              replay_video_status: xx.videoStatus
            }), Kx.g.setPersonProperties(rx, {
              ...Vx("initial_", rx),
              ...qx(Ox)
            })
          }(xx, cx), this.fpsMonitor = new hx.d({
            onEpisodeStarted: xx => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(xx)
              }), hH.j.ao("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: xx => {
              this.capture("low_fps_episode", {
                duration_ms: xx.durationMs,
                min_fps: xx.minFps,
                avg_fps: xx.avgFps
              }), hH.j.ao("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Zx({
            dashboardHost: null !== (Hx = xx.posthog.dashboardHost) && void 0 !== Hx ? Hx : xx.posthog.apiHost,
            recordingId: Ox.recordingId,
            getSessionId: () => Kx.g.get_session_id(),
            domRecorded: cx,
            captureError: (xx, Hx) => {
              this.captureClientError("logged", xx, Hx)
            }
          }), (0, vH.annotateLoggedErrors)(((xx, Hx) => this.errorLogLink.annotate(xx, Hx))), new qH(this).start()
      }
      capture(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Kx.g.capture(xx, Hx)
      }
      captureAt(xx, Hx, Ox) {
        Kx.g.capture(xx, Hx, {
          timestamp: new Date(Ox)
        })
      }
      captureOnExit(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Kx.g.capture(xx, Hx, {
          timestamp: new Date(Ox)
        })
      }
      captureClientError(xx, Hx, Ox) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: xx,
          message: fx(Hx).slice(0, 300),
          source: null,
          error_name: null,
          ...Ox
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const xx = performance.now() + 1500,
          Hx = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= xx) && clearInterval(Hx)
          }), 100)
      }
      setVideoStatus(xx, Hx) {
        Kx.g.register({
          replay_video_status: xx
        });
        const Ox = "stopped_cellular" === xx ? "cellular" : "stopped_error" === xx ? "error" : null;
        null !== Ox && (this.capture("replay_video_stopped", {
          reason: Ox,
          detail: null === Hx ? null : fx(Hx).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Ox
        }))
      }
      stopDomRecording() {
        Kx.g.stopSessionRecording(), Kx.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Kx.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(xx) {
        null !== this.onDomBatch ? this.onDomBatch(xx) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var xx;
        return !(null === (xx = Kx.g.sessionRecording) || void 0 === xx || !xx.started) && (px().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const xx = px().rrwebPlugins,
            Hx = xx.getRecordConsolePlugin;
          xx.getRecordConsolePlugin = () => Hx({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const xx = px().rrweb.record,
          Hx = xx.takeFullSnapshot;
        xx.takeFullSnapshot = xx => {
          Hx(xx), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(rx.k.clock, {
          epochMs: (0, kH.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      markClockIfDue(xx, Hx) {
        this.clockMarked && xx % Hx !== 0 || this.markClock()
      }
      addReplayMarker(xx) {
        var Hx, Ox;
        let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Kx.g.sessionRecordingStarted()) && null !== (Hx = null === (Ox = Kx.g.sessionRecording) || void 0 === Ox ? void 0 : Ox.tryAddCustomEvent(xx, rx)) && void 0 !== Hx && Hx
      }
      gameJoined(xx, Hx) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Hx), Kx.g.register(Hx), this.firstGameJoined || (this.firstGameJoined = !0, Kx.g.setPersonProperties(void 0, {
          first_game_ever: Hx.game_name,
          first_game_ever_with_variation: Hx.game_name_with_variation,
          first_game_ever_analytics_id: Hx.game_analytics_id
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
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Kx.g.register(xx), Hx && Kx.g.setPersonProperties(xx)
      }
      addPingSample(xx) {
        this.tags.addPingSample(xx) && this.updateTags()
      }
      addFpsSample(xx) {
        this.fpsMonitor.addSample(xx, Date.now());
        const Hx = this.fpsMonitor.getTags();
        null !== Hx && (this.tags.setFpsTags(Hx), this.updateTags())
      }
      addUnboundKeyPresses(xx) {
        this.tags.addUnboundKeyPresses(xx), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const xx = this.tags.toProperties(),
          Hx = JSON.stringify(xx);
        Hx !== this.lastTagsJson && (this.lastTagsJson = Hx, Kx.g.register(xx), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Kx.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const xx of this.gameContextKeys) Kx.g.unregister(xx);
        this.gameContextKeys = []
      }
    }
  },
  42198: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    const rx = 20;
    let Kx = Date.now() - performance.now();

    function hx() {
      const xx = performance.now(),
        Hx = Date.now();
      return Math.abs(Hx - (xx + Kx)) > rx && (Kx = Hx - xx), xx + Kx
    }
  },
  42188: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      h: () => hx,
      k: () => Kx
    });
    const rx = 32768;

    function Kx(xx) {
      return (new TextEncoder).encode(xx).byteLength
    }
    const hx = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(xx, Hx, Ox, rx) {
        if (this.inFlightBytes + Ox > 49152) return await fetch(xx, Hx);
        this.inFlightBytes += Ox, this.countLabel(rx, 1);
        const Kx = () => {
          this.inFlightBytes -= Ox, this.countLabel(rx, -1)
        };
        let hx;
        try {
          hx = await fetch(xx, {
            ...Hx,
            keepalive: !0
          })
        } catch (Jx) {
          var cx;
          if (Kx(), null !== (cx = Hx.signal) && void 0 !== cx && cx.aborted) throw Jx;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Jx), await fetch(xx, Hx)
        }
        return Kx(), hx
      }
      isInFlight(xx) {
        var Hx;
        return (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) > 0
      }
      sendBeacon(xx, Hx) {
        const Ox = Kx(Hx);
        return !(this.inFlightBytes + Ox > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([Hx], {
          type: "text/plain"
        })), Ox)
      }
      sendUploadBeacon(xx, Hx, Ox) {
        return !(this.inFlightBytes + Ox > 40960) && this.beaconSent(navigator.sendBeacon(xx, Hx), Ox)
      }
      countLabel(xx, Hx) {
        var Ox;
        void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Ox = this.inFlightLabels.get(xx)) && void 0 !== Ox ? Ox : 0) + Hx)
      }
      beaconSent(xx, Hx) {
        return xx && (this.inFlightBytes += Hx, setTimeout((() => {
          this.inFlightBytes -= Hx
        }), 1e4)), xx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);