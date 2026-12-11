export const id = 69;
export const ids = [69];
export const modules = {
  41140: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      ReplayPostHog: () => TH
    });
    var Kx = Hx(5214),
      rx = Hx(41142),
      vx = Hx(41131);
    class Bx {
      constructor(xx) {
        this.replay = xx, this.unsent = []
      }
      add(xx, Ex) {
        this.unsent.push({
          tag: xx,
          payload: Ex
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const ox = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      fx = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      cx = "redacted",
      Tx = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      px = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      hx = /\/play\//i,
      Px = /lobby|party/i;

    function Zx(xx) {
      try {
        return decodeURIComponent(xx)
      } catch {
        return null
      }
    }

    function jx(xx) {
      const Ex = xx.includes("%") ? Zx(xx) : null;
      if (null === Ex || Ex === xx) return xx;
      let Hx = Yx(`?${Ex}`).slice(1);
      return Hx === Ex && (Hx = jx(Ex)), Hx === Ex ? xx : encodeURIComponent(Hx)
    }

    function Yx(xx) {
      return xx.includes("=") || hx.test(xx) ? xx.replace(Tx, ((xx, Ex, Hx, Kx) => {
        var rx;
        const vx = (null !== (rx = Zx(Hx)) && void 0 !== rx ? rx : Hx).toLowerCase();
        if (ox.has(vx)) return `${Ex}${Hx}=${cx}`;
        if (fx.has(vx) && "" !== Kx) return `${Ex}${Hx}=<masked>`;
        const Bx = jx(Kx);
        return Bx === Kx ? xx : `${Ex}${Hx}=${Bx}`
      })).replace(px, `$1${cx}`) : xx
    }
    const Sx = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function dx(xx, Ex) {
      return Sx.has(xx.toLowerCase()) ? Yx(Ex) : Ex
    }

    function Gx(xx) {
      return Px.test(xx) ? cx : Yx(xx)
    }

    function ux(xx) {
      if (xx)
        for (const [Ex, Hx] of Object.entries(xx)) "string" === typeof Hx && (xx[Ex] = Yx(Hx))
    }

    function ax(xx) {
      var Ex;
      Array.isArray(xx.payload) && (xx.payload = (Ex = xx.payload).some((xx => "string" === typeof xx && Px.test(xx))) ? [JSON.stringify(cx)] : Ex.map((xx => "string" === typeof xx ? Yx(xx) : xx))), Array.isArray(xx.trace) && (xx.trace = xx.trace.map((xx => "string" === typeof xx ? Yx(xx) : xx)))
    }

    function Rx(xx) {
      if (null === xx) return null;
      const Ex = xx.properties.$snapshot_data;
      return ux(xx.properties), ux(xx.properties.$set), ux(xx.properties.$set_once), ux(xx.$set), ux(xx.$set_once),
        function(xx) {
          if (Array.isArray(xx))
            for (const Ex of xx) {
              const xx = null === Ex || void 0 === Ex ? void 0 : Ex.data;
              if (!xx || "object" !== typeof xx) continue;
              "string" === typeof xx.href && (xx.href = Yx(xx.href));
              const Hx = xx.payload;
              Hx && "object" === typeof Hx && (Ex.type === Kx.e.Plugin && "string" === typeof xx.plugin && xx.plugin.includes("console") ? ax(Hx) : ux(Hx))
            }
        }(Ex), xx
    }
    const tx = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Ax = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      bx = new Set(["data-pad-key", "data-pad-repeat"]),
      Qx = new Set(["href", "src", "srcset", "xlink:href"]),
      nx = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      wx = "img, picture, video";

    function Dx(xx, Ex, Hx) {
      const Kx = xx.toLowerCase();
      return "style" === Kx ? Ex.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Qx.has(Kx) && "A" !== Hx.tagName ? dx(xx, Ex) : tx.has(Kx) || Ax.has(Kx) || Kx.startsWith("data-pad-") && !bx.has(Kx) ? Ex : Ex.replace(/\S/g, "*")
    }

    function Fx(xx) {
      if (!/^(https?:\/\/|\/)/i.test(xx)) return xx;
      let Ex;
      try {
        Ex = new URL(xx, "https://bloxd.invalid")
      } catch {
        return xx
      }
      const [Hx = "", ...Kx] = Ex.pathname.split("/").slice(1), rx = `/${Hx}${Kx.some((xx=>""!==xx))?"/*":""}`;
      return xx.startsWith("/") ? rx : `${Ex.origin}${rx}`
    }

    function Xx(xx) {
      if (xx)
        for (const [Ex, Hx] of Object.entries(xx)) nx.has(Ex) ? delete xx[Ex] : "string" === typeof Hx && (xx[Ex] = Fx(Hx))
    }

    function qx(xx) {
      ! function(xx) {
        if (Array.isArray(xx))
          for (const Ex of xx) {
            const xx = null === Ex || void 0 === Ex ? void 0 : Ex.data;
            xx && "object" === typeof xx && ("string" === typeof xx.href && (xx.href = Fx(xx.href)), xx.payload && "object" === typeof xx.payload && Xx(xx.payload))
          }
      }(xx.properties.$snapshot_data), Xx(xx.properties), "$screen" === xx.event && String(xx.properties.$screen_name).startsWith("custom: ") && (xx.properties.$screen_name = `custom: ${String(xx.properties.game_analytics_id)}`), Xx(xx.properties.$set), Xx(xx.properties.$set_once), Xx(xx.$set), Xx(xx.$set_once)
    }
    const gx = Kx.j.map((xx => `.${xx}`)).join(", "),
      Vx = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      Ix = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function lx(xx, Ex) {
      return null !== Ex && void 0 !== Ex && Ex.closest(gx) ? xx : xx.replace(/\S/g, "*")
    }

    function yx(xx) {
      const Ex = function(xx) {
        return xx.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Vx, wx].join(", "),
            maskTextSelector: "*",
            maskTextFn: xx.showsChat ? lx : null,
            maskAttributeFn: Dx
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Vx, (Ex = xx.ownOrigins, `img[src^="http"]${Ex.map((xx=>`:not([src^="${xx}/"])`)).join("")}`)].join(", "),
            maskTextSelector: xx.showsChat ? Ix : `${Ix}, ${gx}`,
            maskAttributeFn: dx
          }
        };
        var Ex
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
        enable_recording_console_log: Ex.enable_recording_console_log,
        before_send: Ex => {
          const Hx = Rx(Ex);
          return null === Hx || (xx.anonymised && qx(Hx), "$snapshot" === Hx.event ? function(xx, Ex) {
            const {
              $snapshot_data: Hx,
              $window_id: Kx
            } = xx.properties;
            try {
              Ex({
                windowId: Kx,
                events: Hx
              })
            } catch (rx) {
              console.error("Session replay couldn't take a page recording batch.", rx)
            }
          }(Hx, xx.onDomBatch) : xx.onTimelineEvent(Hx)), null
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
          ...Ex.session_recording
        }
      }
    }

    function Ux() {
      return window.__PosthogExtensions__
    }
    var kx = Hx(738),
      Mx = Hx(799);

    function Jx() {
      var xx;
      const Ex = navigator,
        Hx = new Date;
      return {
        local_hour: Hx.getHours(),
        local_weekday: Hx.getDay(),
        ...Ex.hardwareConcurrency ? {
          cpu_cores: Ex.hardwareConcurrency
        } : {},
        ...Ex.deviceMemory ? {
          device_memory_gb: Ex.deviceMemory
        } : {},
        ...null !== (xx = Ex.connection) && void 0 !== xx && xx.effectiveType ? {
          network_type: Ex.connection.effectiveType
        } : {}
      }
    }

    function ex(xx) {
      var Ex;
      const Hx = xx.tags;
      return {
        panel_entry_reason: null !== (Ex = Hx.recording_reason) && void 0 !== Ex ? Ex : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Hx.sample_rate ? {} : {
          panel_entry_sample_rate: Hx.sample_rate
        }
      }
    }

    function mx(xx, Ex) {
      return {
        recording_id: xx.recordingId,
        recording_scopes: xx.scopes.join(","),
        dom_recorded: Ex
      }
    }

    function Lx(xx, Ex) {
      const Hx = {};
      for (const [Kx, rx] of Object.entries(Ex)) Hx[`${xx}${Kx}`] = rx;
      return Hx
    }
    var Ox = Hx(1171),
      Wx = Hx(6703);
    class ix {
      constructor(xx) {
        this.options = xx, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(xx, Ex) {
        this.evictExpired(xx, Ex);
        let Hx = this.buckets.get(xx);
        var Kx, rx;
        (void 0 === Hx || Ex - Hx.startMs >= this.options.windowMs) && (Hx = {
          startMs: Ex,
          count: 0,
          suppressed: null !== (Kx = null === (rx = Hx) || void 0 === rx ? void 0 : rx.suppressed) && void 0 !== Kx ? Kx : 0
        }, this.buckets.set(xx, Hx));
        if (Hx.count >= this.options.maxPerWindow) return Hx.suppressed++, null;
        Hx.count++;
        const vx = Hx.suppressed;
        return Hx.suppressed = 0, vx
      }
      evictExpired(xx, Ex) {
        if (!(Ex - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Ex;
          for (const [Hx, Kx] of this.buckets) {
            const rx = (Ex - Kx.startMs) / this.options.windowMs;
            Hx !== xx && rx >= (0 === Kx.suppressed ? 1 : 10) && this.buckets.delete(Hx)
          }
        }
      }
    }

    function zx(xx, Ex, Hx) {
      const Kx = new URL(xx);
      return Kx.pathname = `${Kx.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Ex)}`, Kx.searchParams.set("timestamp", String(Math.round(Hx - 5e3))), Kx.toString()
    }
    class Nx {
      constructor(xx) {
        this.options = xx, this.throttle = new ix({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(xx, Ex) {
        const Hx = Date.now(),
          Kx = this.throttle.allow("logged", Hx);
        var rx;
        null !== Kx && this.options.captureError(xx.message || xx.name, {
          error_name: xx.name || null,
          error_fingerprint: null !== (rx = Ex.fingerprint) && void 0 !== rx ? rx : null,
          suppressed_since_last: Kx
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: zx(this.options.dashboardHost, this.options.getSessionId(), Hx)
          } : {}
        }
      }
    }

    function Cx(xx) {
      return xx < 50 ? "<50" : xx < 100 ? "50-100" : xx < 200 ? "100-200" : xx < 400 ? "200-400" : "400+"
    }
    class sx {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(xx, Ex) {
        this.gamesJoined.includes(xx) || this.gamesJoined.push(xx), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Ex,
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
        const Ex = this.pingTags();
        this.pingSumMs += xx, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, xx);
        const Hx = this.pingTags();
        return (null === Ex || void 0 === Ex ? void 0 : Ex.ping_avg_bucket) !== (null === Hx || void 0 === Hx ? void 0 : Hx.ping_avg_bucket) || (null === Ex || void 0 === Ex ? void 0 : Ex.ping_max_bucket) !== (null === Hx || void 0 === Hx ? void 0 : Hx.ping_max_bucket)
      }
      addUnboundKeyPresses(xx) {
        for (const [Hx, Kx] of xx) {
          var Ex;
          this.unboundKeyPresses.set(Hx, (null !== (Ex = this.unboundKeyPresses.get(Hx)) && void 0 !== Ex ? Ex : 0) + Kx)
        }
      }
      setPointerDevice(xx) {
        const Ex = xx !== this.pointerDevice;
        return this.pointerDevice = xx, Ex
      }
      toProperties() {
        var xx;
        let Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (xx = this.gamesJoined[0]) && void 0 !== xx ? xx : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Ex),
            had_error: this.flags.has("had_error"),
            disconnected: this.flags.has("disconnected"),
            purchase_intent: this.flags.has("purchase_intent"),
            ad_shown: this.flags.has("ad_shown"),
            max_hitch_ms: this.maxHitchMs,
            pointer_device: this.pointerDevice,
            ...this.unboundKeyTags()
          },
          ...this.fpsTags,
          ...this.pingTags()
        }
      }
      unboundKeyTags() {
        let xx = 0,
          Ex = "",
          Hx = 0;
        for (const [Kx, rx] of this.unboundKeyPresses) xx += rx, (rx > Hx || rx === Hx && Kx < Ex) && (Ex = Kx, Hx = rx);
        return {
          unbound_key_presses: xx,
          top_unbound_key: Ex
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Cx(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Cx(this.maxPingMs)
        }
      }
      isQuickQuit(xx) {
        var Ex;
        if (null === this.firstGame) return !1;
        const Hx = null !== (Ex = this.firstGame.leftAtMs) && void 0 !== Ex ? Ex : xx;
        return null !== Hx && Hx - this.firstGame.joinedAtMs < Kx.s
      }
    }
    var xE = Hx(444),
      EE = Hx(746),
      HE = Hx(468),
      KE = Hx(1273),
      rE = Hx(742),
      vE = Hx(5250),
      BE = Hx(25),
      oE = Hx(2437),
      fE = Hx(30),
      cE = Hx(1646),
      TE = Hx(1520),
      pE = Hx(1838),
      hE = Hx(2804),
      PE = Hx(1987),
      ZE = Hx(41107),
      jE = Hx(113),
      YE = Hx(41099),
      SE = Hx(1569);
    class dE {
      constructor(xx, Ex, Hx) {
        this.replay = xx, this.quitContext = Ex, this.flows = Hx, this.errorThrottle = new ix({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ix({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (xx => {
            const Ex = xx.error;
            this.captureError("error", xx.message, xx.filename ? `${xx.filename}:${xx.lineno}:${xx.colno}` : null, Ex instanceof Error ? Ex.name : null, (0, YE.e)(xx))
          })), window.addEventListener("unhandledrejection", (xx => {
            const Ex = xx.reason;
            this.captureError("unhandled_rejection", Ex instanceof Error ? Ex.message : String(Ex), null, Ex instanceof Error ? Ex.name : null, (0, YE.e)(xx))
          })), fE.l.subscribe("unrecoverableError", (xx => {
            this.captureError("unrecoverable", xx, null, null, !0)
          })),
          function(xx) {
            var Ex, Hx;
            if ("undefined" === typeof PerformanceObserver || null === (Ex = null === (Hx = PerformanceObserver.supportedEntryTypes) || void 0 === Hx ? void 0 : Hx.includes("long-animation-frame")) || void 0 === Ex || !Ex) return;
            let Kx = null;
            new PerformanceObserver((Ex => {
              for (const vx of Ex.getEntries()) {
                var Hx, rx;
                const Ex = vx,
                  Bx = !(null !== Kx && Ex.startTime - Kx.endMs < 50) || Ex.duration >= 3 * (null !== (Hx = null === (rx = Kx) || void 0 === rx ? void 0 : rx.durationMs) && void 0 !== Hx ? Hx : 0);
                Kx = {
                  endMs: Ex.startTime + Ex.duration,
                  durationMs: Ex.duration
                }, !document.hidden && Ex.duration >= 100 && Bx && xx({
                  frameMs: Ex.duration,
                  mainThreadMs: (0, SE.n)(Ex)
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
        const Ex = (0, TE.W)().gameRender();
        if (null === Ex) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Ex.renderer],
          ["gpu_vendor", (0, jE.getGpuVendor)()]
        ]));
        const Hx = null !== (xx = Ex.contextEvents) && void 0 !== xx ? xx : Ex.canvas;
        Hx.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Hx.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(xx, Ex, Hx, rx, vx) {
        const Bx = Gx(Ex).slice(0, 300);
        vx && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const ox = this.errorThrottle.allow(`${xx}:${Bx}`, Date.now());
        null !== ox && (this.replay.captureClientError(xx, Bx, {
          source: Hx,
          error_name: rx,
          suppressed_since_last: ox
        }), this.replay.addReplayMarker(Kx.p.error, {
          kind: xx,
          message: Bx
        }))
      }
      onFrameHitch(xx) {
        let {
          frameMs: Ex,
          mainThreadMs: Hx
        } = xx;
        const Kx = this.flows.stay;
        if (null === Kx || null === Kx.playableAtMs || performance.now() - Kx.playableAtMs < 2e3) return;
        (0, PE.r)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Ex));
        const rx = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== rx && this.replay.capture("frame_hitch", {
          Rf: Math.round(Ex),
          main_thread_ms: Math.round(Hx),
          game_name_with_variation: Kx.name,
          suppressed_since_last: rx
        })
      }
    }
    var GE = Hx(8889),
      uE = Hx(452);
    class aE {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = xx, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Ex ? 1 / 0 : xx.indexOf(Ex)
      }
      reach(xx) {
        const Ex = this.steps.indexOf(xx);
        if (Ex > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Ex), null;
        const Hx = Ex === this.gateIndex ? Math.max(Ex, this.heldIndex) : Ex;
        return Hx <= this.furthestIndex ? null : (this.furthestIndex = Hx, Hx)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const RE = {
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
    class tE {
      constructor(xx) {
        this.threshold = xx, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(xx) {
        const {
          count: Ex,
          windowMs: Hx
        } = this.threshold;
        if (!this.armed && xx - this.lastAtMs >= Hx && (this.armed = !0), this.lastAtMs = xx, !this.armed) return !1;
        for (this.times.push(xx); this.times.length > 0 && xx - this.times[0] >= Hx;) this.times.shift();
        return !(this.times.length < Ex) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class AE {
      constructor(xx) {
        this.onSignal = xx, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Ex, Hx] of Object.entries(RE)) this.bursts.set(Ex, new tE(Hx))
      }
      note(xx, Ex) {
        if (this.bursts.get(xx).note(Ex)) {
          const {
            count: Ex,
            windowMs: Hx
          } = RE[xx];
          this.signal(xx, Ex, Hx)
        }
      }
      checkIdle(xx) {
        let {
          nowMs: Ex,
          lastInputAtMs: Hx,
          pointerLocked: Kx,
          playable: rx,
          visible: vx
        } = xx;
        Ex - (null !== Hx && void 0 !== Hx ? Hx : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Kx && rx && vx && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ex = xx && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (xx ? 1 : 0),
          frustration_signals: Ex.join(",")
        }
      }
      signal(xx, Ex, Hx) {
        this.signalCount++, this.seen.includes(xx) || this.seen.push(xx), this.onSignal(xx, Ex, Hx)
      }
    }
    const bE = GE.i.indexOf("first_input"),
      QE = GE.i.indexOf("first_move"),
      nE = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class wE {
      constructor(xx, Ex, Hx) {
        this.replay = xx, this.quitContext = Ex, this.deps = Hx, this.ladder = new aE(GE.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ix({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Bx(xx), this.frustration = new AE(((xx, Ex, Hx) => {
          this.onFrustration(xx, Ex, Hx)
        })), Ex.setFlowProperties((xx => this.quitProperties(xx)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var xx;
        this.reachStep("page_loaded"), fE.l.subscribe("sessionReplayStayOpened", (xx => {
          this.resendStay(xx)
        })), fE.l.subscribe("pointerLockUpdate", (xx => {
          this.pointerLockChanged(xx)
        })), fE.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), fE.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), fE.l.subscribe("controlsTutorialShown", (xx => {
          this.controlsTutorialShown(xx)
        })), fE.l.subscribe("showShopTouchTutorial", (xx => {
          !1 !== xx && this.controlsTutorialShown("shop")
        })), fE.l.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
          this.inGameMenuChanged(xx)
        })), fE.l.subscribe("appManagerUpdated|openEverythingMenuName", (xx => {
          this.everythingMenuChanged(xx)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (xx = (0, ZE.e)()) || void 0 === xx || xx.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(xx, Ex, Hx) {
        const Kx = Hx && Ex === this.lastGameName;
        this.lastGameName = Ex, this.stopWatchingMoves();
        const rx = {
          name: Ex,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new aE(GE.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = rx, this.reachStayStep("joined"), xx >= 2 && !Kx && this.reachStep("second_game"), rx
      }
      gamePlayable() {
        const xx = this.currentStay;
        null !== xx && (xx.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const xx = this.currentStay;
        null === xx || null === xx.playableAtMs || xx.ladder.furthestStepIndex >= bE || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      zp() {
        var xx, Ex, Hx;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (xx = this.quitContext.getLastInputAtMs()) && void 0 !== xx ? xx : 0, null !== (Ex = null === (Hx = this.currentStay) || void 0 === Hx ? void 0 : Hx.playableAtMs) && void 0 !== Ex ? Ex : 0),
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
          input: nE[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(xx) {
        null !== xx && this.menuOpened(xx, "inventory" === xx ? "first_inventory_open" : null)
      }
      everythingMenuChanged(xx) {
        const Ex = null === this.everythingMenu;
        this.everythingMenu = xx, null !== xx && (this.menuOpened(xx, xx === uE.l.SETTINGS ? "first_settings_open" : null), xx === uE.l.SETTINGS && Ex && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(xx) {
        xx ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(xx) {
        const Ex = `controls_tutorial_${xx}`;
        this.activations.has(Ex) || (this.activations.add(Ex), this.replay.capture("controls_tutorial_shown", {
          tutorial: xx,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const xx = this.currentStay;
        null !== xx && xx.unboundKeyPresses < GE.l && (xx.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(xx) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Kx.p.step, {
          step: GE.d.indexOf(xx)
        }))
      }
      resendStay(xx) {
        const Ex = this.currentStay;
        var Hx;
        null !== Ex && Ex.name === xx && this.deps.publishStayProgress({
          furthestStep: null !== (Hx = Ex.ladder.furthest) && void 0 !== Hx ? Hx : void 0,
          unboundKeyPresses: Ex.unboundKeyPresses
        })
      }
      reachStayStep(xx) {
        var Ex;
        const Hx = null === (Ex = this.currentStay) || void 0 === Ex ? void 0 : Ex.ladder;
        void 0 !== Hx && null !== Hx.reach(xx) && this.deps.publishStayProgress({
          furthestStep: Hx.furthest
        })
      }
      menuOpened(xx, Ex) {
        this.replay.capture("menu_opened", {
          menu: xx
        }), null !== Ex && this.activate(Ex)
      }
      activate(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(xx) || (this.activations.add(xx), this.replay.capture(xx, {
          ...Ex,
          ...this.timing()
        }))
      }
      timing() {
        var xx, Ex;
        const Hx = this.deps.now(),
          Kx = null !== (xx = null === (Ex = this.currentStay) || void 0 === Ex ? void 0 : Ex.playableAtMs) && void 0 !== xx ? xx : null;
        return {
          ms_since_page_load: Math.round(Hx),
          ms_since_playable: null === Kx ? null : Math.round(Hx - Kx)
        }
      }
      onFrustration(xx, Ex, Hx) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Kx.p.frustration, {
          signal: GE.h.indexOf(xx)
        });
        const rx = this.frustrationThrottle.allow(xx, Date.now());
        null !== rx && this.replay.capture("frustration_signal", {
          signal: xx,
          count: Ex,
          window_ms: Hx,
          suppressed_since_last: rx
        })
      }
      watchMoves() {
        var xx, Ex;
        if (0 === this.moveSubscriptions.length && (null !== (xx = null === (Ex = this.currentStay) || void 0 === Ex ? void 0 : Ex.ladder.furthestStepIndex) && void 0 !== xx ? xx : 1 / 0) < QE) {
          const xx = () => {
            this.moved()
          };
          this.moveSubscriptions = [fE.l.subscribe("usedKeyboard", xx), fE.l.subscribe("stickMoved", xx)]
        }
      }
      stopWatchingMoves() {
        for (const xx of this.moveSubscriptions) fE.l.unsubscribe(xx);
        this.moveSubscriptions = []
      }
    }
    const DE = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      FE = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function XE(xx) {
      var Ex;
      return null !== (Ex = FE.find((Ex => xx.includes(Ex)))) && void 0 !== Ex ? Ex : "none"
    }

    function qE(xx, Ex, Hx) {
      return null !== xx && Ex - xx < Hx
    }
    class gE {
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
        const Ex = function(xx, Ex) {
            var Hx, Kx;
            const rx = [];
            return qE(Ex.lastHitchAtMs, xx.nowMs, 15e3) && rx.push("quit_after_hitch"), qE(Ex.lastDeathAtMs, xx.nowMs, 15e3) && rx.push("quit_after_death"), xx.loading ? rx.push("quit_during_load") : "page" !== xx.quitFrom || xx.inGame && !xx.menuOpen || rx.push("quit_in_menu"), qE(null !== (Hx = Ex.lastInputAtMs) && void 0 !== Hx ? Hx : 0, xx.nowMs, 6e4) || rx.push("quit_idle"), (!0 === Ex.adPlaying || qE(null !== (Kx = Ex.lastAdFinishedAtMs) && void 0 !== Kx ? Kx : null, xx.nowMs, 3e4)) && rx.push("quit_after_ad"), rx
          }(xx, this.history),
          Hx = function(xx, Ex) {
            var Hx;
            return qE(Ex.lastDeathAtMs, xx, 1e4) || qE(null !== (Hx = Ex.lastErrorAtMs) && void 0 !== Hx ? Hx : null, xx, 1e4)
          }(xx.nowMs, this.history),
          Kx = {
            quit_from: xx.quitFrom,
            in_game: xx.inGame,
            quit_reasons: Ex.join(","),
            quit_reason: XE(Ex),
            rage_quit: Hx,
            ...this.flowProperties(Hx)
          };
        var rx;
        Ex.includes("quit_during_load") && (Kx.last_load_step = null !== (rx = this.lastLoadStep) && void 0 !== rx ? rx : "none");
        null !== xx.gameName && (Kx.game_name_with_variation = xx.gameName, Kx.game_name = (0, HE.Vb)(xx.gameName));
        for (const vx of DE) Kx[vx] = Ex.includes(vx);
        return {
          reasons: Ex,
          properties: Kx
        }
      }
    }
    class VE {
      constructor(xx) {
        this.deps = xx, this.quitContext = new gE, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Ex = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Hx = this.switching,
          Kx = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === xx) return;
        if (Hx || (this.loading = !1), Ex) return void this.quitContext.forgetGame();
        const rx = this.quitContext.quit({
          quitFrom: "game",
          gameName: xx,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Kx,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Hx ? this.captureSwitch(rx) : this.startPendingQuit(rx)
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
        const Ex = this.pendingQuit;
        null !== Ex && (clearTimeout(Ex.timer), this.pendingQuit = null, this.deps.onGameQuit(Ex.quit), this.deps.captureOnExit("quit_context", Ex.quit.properties, Ex.atEpochMs));
        const Hx = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Kx = this.quitContext.quit(Hx);
        this.inGame && this.deps.onGameQuit(Kx), this.deps.captureOnExit("quit_context", {
          ...xx,
          ...Kx.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(xx) {
        this.resolvePendingQuitAsSwitch();
        const Ex = {
          quit: xx,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Ex && (this.pendingQuit = null, this.deps.onGameQuit(xx), this.deps.capture("quit_context", xx.properties, Ex.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Ex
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
    var IE = Hx(8905);
    class lE {
      constructor(xx) {
        this.replay = xx, this.pointerLockThrottle = new ix({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(xx) {
        xx.onUnboundKey((xx => {
          this.onUnboundKey(xx)
        })), xx.onPointerLock((xx => {
          const Ex = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Ex && this.replay.capture("pointer_lock_changed", {
            locked: xx,
            in_game: "inGame" === BE.d.get("gameState"),
            menu_open: (0, PE.r)(),
            suppressed_since_last: Ex
          })
        })), fE.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(xx) {
        var Ex, Hx;
        const Kx = (0, cE.c)().gameNameWithVariation;
        Kx !== this.game && (this.flush(!1), this.game = Kx);
        const rx = null !== (Ex = (0, IE.h)(xx)) && void 0 !== Ex ? Ex : xx;
        this.counts.set(rx, (null !== (Hx = this.counts.get(rx)) && void 0 !== Hx ? Hx : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(xx) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Ex = (Hx = this.counts, [...Hx].sort(((xx, Ex) => Ex[1] - xx[1] || (xx[0] < Ex[0] ? -1 : 1))));
        var Hx;
        let Kx = 0;
        for (const [, vx] of Ex) Kx += vx;
        const rx = {
          key_counts: Object.fromEntries(Ex),
          keys: Ex.map((xx => {
            let [Ex] = xx;
            return Ex
          })).join(","),
          top_key: Ex[0][0],
          presses: Kx,
          game_name: null === this.game ? null : (0, HE.Vb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), xx ? this.replay.captureOnExit("unbound_keys", rx) : this.replay.capture("unbound_keys", rx)
      }
    }
    var yE = Hx(727);

    function UE(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = yE.q[xx]) || void 0 === Hx ? void 0 : Hx.toLowerCase()) && void 0 !== Ex ? Ex : String(xx)
    }
    class kE {
      constructor(xx, Ex) {
        this.replay = xx, this.quitContext = Ex, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(xx) {
        if (this.steps.has(xx)) return;
        const Ex = performance.now();
        this.steps.set(xx, Ex);
        const Hx = UE(xx);
        this.quitContext.noteLoadStep(Hx), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Hx,
          step_number: xx,
          ms_since_page_load: Math.round(Ex),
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
          Ex = null;
        for (const [Kx, rx] of [...this.steps].sort(((xx, Ex) => xx[1] - Ex[1]))) null !== Ex && (null === xx || rx - Ex > xx.ms) && (xx = {
          step: Kx,
          ms: rx - Ex
        }), Ex = rx;
        const Hx = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Hx,
          slowest_load_step: null === xx ? null : UE(xx.step),
          slowest_load_step_ms: null === xx ? null : Math.round(xx.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var ME = Hx(771);
    class JE {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(xx) {
        if (this.events++, 0 !== xx.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Ex,
            deltaY: Hx
          } = xx;
          0 === Ex || 0 === Hx || xx.shiftKey || this.diagonals++, 0 !== Hx && this.addPixelStep(Math.abs(Hx))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(xx) {
        this.pixelEvents++, 0 === this.notch && xx >= 10 && (this.notch = xx), (xx >= 2 && xx === this.previousDelta || this.isWholeNotches(xx)) && this.mouseLikeEvents++, this.previousDelta = xx
      }
      isWholeNotches(xx) {
        if (0 === this.notch || xx < 10) return !1;
        const Ex = xx > this.notch ? xx / this.notch : this.notch / xx;
        return Math.abs(Ex - Math.round(Ex)) < .02
      }
      decide() {
        const xx = this.pixelEvents >= 20,
          Ex = this.sawPinchGesture || this.diagonals > 0,
          Hx = this.sawPinchGesture || this.diagonals >= 3 || xx && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Kx = this.lineEvents >= 3 || xx && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Hx && this.lineEvents > 0 || Kx && Ex ? "unknown" : Hx ? "touchpad" : Kx ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class eE {
      constructor(xx) {
        this.replay = xx, this.classifier = new JE, this.listening = new AbortController
      }
      start() {
        const xx = (0, ME.e)();
        if ("touchOnly" === xx) return;
        const Ex = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (xx => {
          this.settle(this.classifier.addWheel(xx))
        }), Ex), "mouseOnly" === xx && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Ex)
      }
      settle(xx) {
        null !== xx && (this.listening.abort(), this.replay.setPointerDevice(xx))
      }
    }
    const mE = ["keydown", "pointerdown", "touchstart"];

    function LE() {
      return performance.getEntriesByType("navigation")[0]
    }
    class OE {
      constructor(xx) {
        this.replay = xx, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(xx) {
            var Ex;
            let Hx = !1;
            const Kx = (Ex, Kx, rx) => {
              Hx || (Hx = !0, xx(Ex, Kx, rx))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Ex = PerformanceObserver.supportedEntryTypes) && void 0 !== Ex && Ex.includes("first-input")) {
              const xx = new PerformanceObserver((Ex => {
                const [Hx] = Ex.getEntries();
                xx.disconnect(), Kx(Hx.name, Hx.startTime, !0)
              }));
              return void xx.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const rx = new AbortController,
              vx = xx => {
                rx.abort(), Kx(xx.type, xx.timeStamp, !1)
              };
            for (const Bx of mE) window.addEventListener(Bx, vx, {
              capture: !0,
              passive: !0,
              signal: rx.signal
            })
          }(((xx, Ex, Hx) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", xx],
              ["ms_since_page_load", Math.round(Ex)],
              ["buffered", Hx]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(xx, Ex) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", xx],
          ["ms_since_playable", Math.round(performance.now() - Ex)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const xx = LE(),
          Ex = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: xx ? Math.round(xx.responseStart) : null,
          first_contentful_paint_ms: Ex ? Math.round(Ex.startTime) : null,
          dom_content_loaded_ms: null !== xx && void 0 !== xx && xx.domContentLoadedEventEnd ? Math.round(xx.domContentLoadedEventEnd) : null,
          transfer_kb: xx ? Math.round(xx.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Hx = () => {
          var xx, Ex;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (xx = null === (Ex = LE()) || void 0 === Ex ? void 0 : Ex.loadEventStart) && void 0 !== xx ? xx : performance.now())
          })
        };
        "complete" === document.readyState ? Hx() : window.addEventListener("load", Hx, {
          once: !0
        })
      }
    }
    class WE {
      constructor(xx, Ex) {
        this.replay = xx, this.quitContext = Ex, this.settings = BE.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        fE.l.subscribe("purchaseStarted", (xx => {
          let {
            product: Ex
          } = xx;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Ex
          })
        })), fE.l.subscribe("purchaseEnded", (xx => {
          let {
            outcome: Ex
          } = xx;
          this.replay.capture("purchase_ended", {
            outcome: Ex
          })
        })), fE.l.subscribe("adRequested", (xx => {
          let {
            adKind: Ex,
            provider: Hx
          } = xx;
          this.adRequest = {
            adKind: Ex,
            provider: Hx,
            atMs: performance.now()
          }
        })), fE.l.subscribe("appManagerUpdated|soundOnFromAd", (xx => {
          xx && null !== this.playingAd ? this.onAdFinished() : xx || null !== this.playingAd || this.onAdStarted()
        })), fE.l.subscribe("appManagerUpdated|clientEscMenuOptions", (xx => {
          BE.d.isApplyingDefaults ? this.settings = xx : this.onSettingsChanged(xx)
        }))
      }
      onAdStarted() {
        var xx, Ex;
        const Hx = performance.now(),
          Kx = null !== this.adRequest && Hx - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.adKind) && void 0 !== xx ? xx : "unknown",
          provider: null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.provider) && void 0 !== Ex ? Ex : null,
          startedAtMs: Hx
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Hx))
      }
      onAdFinished() {
        const xx = performance.now(),
          Ex = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(xx), this.replay.capture("ad_finished", {
          ...this.adProperties(Ex, xx),
          ad_ms: Math.round(xx - Ex.startedAtMs)
        })
      }
      adProperties(xx, Ex) {
        return {
          ad_kind: xx.ad_kind,
          provider: xx.provider,
          minutes_since_page_load: Math.floor(Ex / 6e4),
          in_game: "inGame" === BE.d.get("gameState")
        }
      }
      onSettingsChanged(xx) {
        Object.assign(this.pendingSettings, function(xx, Ex) {
          const Hx = {};
          for (const Kx of Object.keys(Ex)) xx[Kx] !== Ex[Kx] && (Hx[Kx] = Ex[Kx]);
          return Hx
        }(this.settings, xx)), this.settings = xx, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function iE(xx) {
      switch ((0, xE.m)(xx)) {
        case EE.d.DISCORD_GUILD:
          return "discord_guild";
        case EE.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, xE.D)(xx) ? "public" : "private"
      }
    }
    class zE {
      constructor(xx) {
        this.replay = xx, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new OE(xx), this.leaves = new VE({
          capture: (Ex, Hx, Kx) => {
            void 0 === Kx ? xx.capture(Ex, Hx) : xx.captureAt(Ex, Hx, Kx)
          },
          captureOnExit: (Ex, Hx, Kx) => {
            xx.captureOnExit(Ex, Hx, Kx)
          },
          onGameQuit: xx => {
            let {
              reasons: Ex,
              properties: Hx
            } = xx;
            const Kx = Hx.game_name_with_variation;
            fE.l.ap("sessionReplayGameQuit", {
              reasons: Ex,
              gameName: "string" === typeof Kx ? Kx : null
            })
          },
          isMenuOpen: PE.r,
          isJoinAbandoned: hE.g,
          now: () => performance.now()
        }), this.joinLoad = new kE(xx, this.leaves.quitContext), this.flows = function(xx, Ex) {
          return new wE(xx, Ex, {
            now: () => performance.now(),
            isTouchScreen: () => BE.d.get("isTouchScreen"),
            getInputDevice: () => BE.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: xx => {
              fE.l.ap("sessionReplayStayProgress", xx)
            }
          })
        }(xx, this.leaves.quitContext), this.health = new dE(xx, this.leaves.quitContext, this.flows)
      }
      start() {
        const xx = (0, ZE.e)(),
          Ex = new lE(this.replay);
        null !== xx && Ex.start(xx), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Hx = BE.d.get("gameState");
        "inGame" === Hx ? this.joinConnectedGame() : "loadingScreen" !== Hx && "findingLobby" !== Hx || this.leaves.joinStarted(), this.subscribeToGameFlow(), new WE(this.replay, this.leaves.quitContext).start(), new eE(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, TE.O)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.wG()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Ex.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (xx => {
          xx.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const xx = xx => {
          var Ex, Hx;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(xx.timeStamp), this.flows.input();
          const Kx = null !== (Ex = null === (Hx = this.flows.stay) || void 0 === Hx ? void 0 : Hx.playableAtMs) && void 0 !== Ex ? Ex : null;
          this.pageEvents.firstInGameInputSent || null === Kx || this.pageEvents.onFirstInGameInput(xx.type, Kx)
        };
        for (const Ex of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Ex, xx, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        fE.l.subscribe("joinedGame", (xx => {
          let {
            gameNameWithVariation: Ex,
            lobbyName: Hx
          } = xx;
          (0, hE.g)() || this.onJoinedGame(Ex, Hx)
        })), fE.l.subscribe("leaveGame", (() => {
          var xx, Ex;
          const Hx = null !== (xx = null === (Ex = this.flows.stay) || void 0 === Ex ? void 0 : Ex.name) && void 0 !== xx ? xx : null;
          this.onLeftGame(), this.leaves.gameLeft(Hx)
        })), fE.l.subscribe("replayViewer|replayLoaded", (() => {
          const xx = this.flows.stay;
          null !== xx && (this.onLeftGame(), this.leaves.gameReplayOpened(xx.name))
        })), fE.l.subscribe("matchmakeAndPlayStepCompleted", (xx => {
          let {
            step: Ex
          } = xx;
          this.joinLoad.stepCompleted(Ex)
        })), fE.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), fE.l.subscribe("joinFailed", (xx => {
          let {
            step: Ex,
            severity: Hx
          } = xx;
          this.leaves.joinFailed({
            step: Ex,
            severity: Hx,
            game_name_with_variation: (0, cE.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), fE.l.subscribe("kickedForAfk", (() => {
          var xx, Ex;
          this.leaves.kickedForAfk(null !== (xx = null === (Ex = this.flows.stay) || void 0 === Ex ? void 0 : Ex.name) && void 0 !== xx ? xx : null)
        })), fE.l.subscribe("unwantedLeftGame", (xx => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: xx.reason,
            can_reconnect: xx.canReconnect,
            automatically_reconnect: xx.automaticallyReconnect,
            requires_refresh: xx.requiresRefresh
          })
        })), fE.l.subscribe("appManagerUpdated|gameState", (xx => {
          "loadingScreen" === xx ? this.leaves.joinStarted() : "findingLobby" === xx ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: BE.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === xx ? this.onPlayable() : "landingPage" === xx && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), fE.l.subscribe("appManagerUpdated|gameEntrySource", (xx => {
          "autoReconnect" !== xx && "manualReconnect" !== xx || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === xx
          })
        })), fE.l.subscribe("sessionReplayPlayerKill", (xx => {
          let {
            killstreak: Ex
          } = xx;
          this.replay.capture("player_kill", {
            killstreak: Ex
          })
        }))
      }
      onPlayable() {
        (0, hE.g)() || (0, cE.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, cE.e)()) return;
        const {
          gameNameWithVariation: xx,
          lobbyName: Ex
        } = (0, cE.c)();
        null !== xx && null !== Ex ? this.onJoinedGame(xx, Ex) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(xx, Ex) {
        this.replay.takeFullSnapshot();
        const Hx = (0, xE.D)(Ex),
          Kx = BE.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, xx, "autoReconnect" === Kx || "manualReconnect" === Kx), "inGame" === BE.d.get("gameState") && this.flows.gamePlayable();
        const rx = pE.clientSidePartyStateManager.getPartyInformation(),
          vx = {
            game_name: (0, HE.Vb)(xx),
            game_name_with_variation: xx,
            game_number: this.gamesJoined,
            game_analytics_id: (0, KE.h)(xx, Hx),
            is_custom_game: (0, rE.l)(xx),
            lobby_type: iE(Ex),
            in_party: null !== rx,
            party_size: null === rx ? 0 : rx.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(xx, vx), this.replay.capture("game_joined", {
          ...vx,
          entry_source: Kx
        }), this.replay.capture("$screen", {
          $screen_name: vx.is_custom_game ? `custom: ${vx.game_analytics_id}` : vx.game_name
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
        let Ex = !0;
        this.unsubscribeDeaths = oE.gameBridge.subscribe("localPlayerAliveSet", (Hx => {
          const rx = Ex && !Hx;
          if (Ex = Hx, rx) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Ex, Hx, rx] = oE.gameBridge.lookup("localPos", null), vx = {
              x: Math.round(Ex),
              y: Math.round(Hx),
              z: Math.round(rx)
            }, Bx = this.flows.stay, ox = null === Bx ? {} : {
              death_number: ++Bx.deaths,
              seconds_since_join: Math.round((Date.now() - Bx.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...vx,
              game_name_with_variation: xx,
              ...ox
            }), this.replay.addReplayMarker(Kx.p.death, vx)
          }
        }))
      }
      wG() {
        this.health.attachToRender();
        const xx = performance.now(),
          Ex = xx - this.lastTickMs,
          Hx = Ex <= 5e3,
          rx = this.flows.stay;
        if (null !== rx && null !== rx.playableAtMs && !document.hidden && Hx && rx.visiblePlayedMs < 6e4 && (rx.visiblePlayedMs += Ex, rx.visiblePlayedMs >= 6e4)) {
          const Ex = Math.round(xx);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: rx.name,
            ms_since_page_load: Ex,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Ex
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.zp();
        const vx = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(vx && Hx && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Ex : null);
        const Bx = vx ? vE.e.getLastColyseusPingMs() : null;
        var ox;
        (null !== Bx && this.replay.addPingSample(Bx), this.framesThisTick = 0, this.lastTickMs = xx, this.ticks++, this.ticks % 2 === 0) && (vx && (this.inputSinceActiveMarker || !0 === (null === (ox = (0, ZE.e)()) || void 0 === ox ? void 0 : ox.isHeld())) && this.replay.addReplayMarker(Kx.p.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var NE = Hx(41047),
      CE = Hx(1415),
      sE = Hx(1404),
      xH = Hx(41054),
      EH = Hx(41148);

    function HH(xx) {
      return xx.map((xx => {
        let {
          event: Ex
        } = xx;
        return Ex.uuid
      }))
    }

    function KH(xx) {
      return xx.length + 64
    }
    async function rH() {
      return new Response("{}")
    }

    function vH(xx, Ex, Hx, Kx) {
      return xH.i.fetch(xx, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Ex,
        signal: (0, CE.z)(3e4)
      }, Hx, void 0, Kx)
    }
    class BH {
      constructor(xx) {
        var Ex, Hx, Kx, rx;
        let vx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = xx, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Ex = vx.url) && void 0 !== Ex ? Ex : `${sE.clientSideServerUrls.indexUrl}${NE.l}`, this.post = null !== (Hx = vx.post) && void 0 !== Hx ? Hx : vH, this.isHidden = null !== (Kx = vx.isHidden) && void 0 !== Kx ? Kx : () => "hidden" === document.visibilityState, this.journal = null !== (rx = vx.journal) && void 0 !== rx ? rx : null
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
        var Ex;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Hx = function(xx) {
            const Ex = {
              ...xx.properties
            };
            return void 0 !== xx.$set && (Ex.$set = {
              ...xx.properties.$set,
              ...xx.$set
            }), void 0 !== xx.$set_once && (Ex.$set_once = {
              ...xx.$set_once,
              ...xx.properties.$set_once
            }), void 0 !== xx.$unset && (Ex.$unset = xx.$unset), {
              uuid: xx.uuid,
              event: xx.event,
              timestampMs: xx.timestamp.getTime(),
              properties: JSON.stringify(Ex)
            }
          }(xx),
          Kx = (0, xH.l)(JSON.stringify(Hx));
        Hx.properties.length > NE.i || Hx.event.length > NE.g || KH(this.uploadToken) + Kx > NE.c ? console.warn(`Session replay timeline event ${Hx.event.slice(0,NE.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Hx,
          bytes: Kx,
          attempts: 0
        }), null === (Ex = this.journal) || void 0 === Ex || Ex.timelineQueued(Hx), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((xx, Ex) => xx.event.timestampMs - Ex.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const xx = this.takeBatch();
          this.refusedTokens.has(xx.uploadToken) ? this.settle(xx, xx.events) : this.send(xx, this.unloading || this.isHidden())
        }
      }
      settle(xx, Ex) {
        var Hx;
        xx.journalled && Ex.length > 0 && (null === (Hx = this.journal) || void 0 === Hx || Hx.timelineSettled(HH(Ex)))
      }
      rejournal(xx, Ex) {
        if (!xx.journalled) {
          xx.journalled = !0;
          for (const {
              event: xx
            }
            of Ex) {
            var Hx;
            null === (Hx = this.journal) || void 0 === Hx || Hx.timelineQueued(xx)
          }
        }
      }
      trimToCap() {
        var xx;
        let Ex = this.retries.length + this.queue.length - 1e3;
        if (Ex <= 0) return void(this.overflowWarned = !1);
        const Hx = Math.min(Ex, this.retries.length),
          Kx = this.retries.splice(0, Hx);
        Ex -= Hx, Kx.push(...this.queue.splice(0, Ex)), null === (xx = this.journal) || void 0 === xx || xx.timelineSettled(HH(Kx)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const xx = this.queue.shift(),
          Ex = [xx];
        let Hx = KH(xx.uploadToken) + xx.bytes;
        for (; this.queue.length > 0 && Ex.length < NE.f && this.queue[0].uploadToken === xx.uploadToken && Hx + this.queue[0].bytes <= 32768;) {
          const xx = this.queue.shift();
          Ex.push(xx), Hx += xx.bytes
        }
        return {
          uploadToken: xx.uploadToken,
          events: Ex,
          journalled: !0
        }
      }
      async send(xx, Ex) {
        const Hx = await this.sendOnce(xx, Ex ? Ex => {
          Ex ? (this.settle(xx, xx.events), xx.journalled = !1) : this.rejournal(xx, xx.events)
        } : void 0);
        if ("refused" === Hx && this.refusedTokens.add(xx.uploadToken), "retryLater" !== Hx) return void this.settle(xx, xx.events);
        const Kx = [],
          rx = [];
        for (const vx of xx.events)(++vx.attempts < 3 ? Kx : rx).push(vx);
        rx.length > 0 && (this.settle(xx, rx), console.error(`Session replay timeline: dropped ${rx.length} events after 3 attempts.`)), this.rejournal(xx, Kx), this.retries.push(...Kx), this.trimToCap()
      }
      async sendOnce(xx, Ex) {
        const Hx = {
            uploadToken: xx.uploadToken,
            sentAtMs: Date.now(),
            events: xx.events.map((xx => xx.event))
          },
          Kx = JSON.stringify(Hx);
        let rx, vx;
        try {
          rx = await this.post(this.url, Kx, (0, xH.l)(Kx), Ex), vx = await (0, EH.g)(rx)
        } catch (Bx) {
          return console.warn("Session replay timeline upload failed.", Bx), "retryLater"
        }
        return "dropped" === vx.outcome ? console.error(`Session replay timeline upload failed with ${rx.status}; dropped ${xx.events.length} events.`) : "refused" === vx.outcome && console.warn(`Session replay timeline refused: ${vx.reason}; dropping this recording's events.`), vx.outcome
      }
    }
    var oH = Hx(41036),
      fH = Hx(6669),
      cH = Hx(1524);
    class TH {
      constructor(xx) {
        var Ex;
        this.tags = new sx, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Bx(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Hx
        } = xx;
        this.onDomBatch = xx.onDomBatch;
        const ox = null !== xx.onDomBatch;
        ox && this.patchRecorder(), this.timeline = new BH(Hx.uploadToken, xx.dryRun ? {
            post: rH
          } : {
            journal: xx.timelineJournal
          }), this.timeline.start(),
          function(xx) {
            const Ex = {
                supportedCompression: [rx.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Hx = window;
            Hx._POSTHOG_REMOTE_CONFIG = {
              ...Hx._POSTHOG_REMOTE_CONFIG,
              [xx]: {
                config: Ex
              }
            }
          }(xx.posthog.projectApiKey), rx.h.init(xx.posthog.projectApiKey, yx({
            apiHost: xx.posthog.apiHost,
            recordingId: Hx.recordingId,
            recordDom: ox,
            ownOrigins: [window.location.origin, new URL(sE.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Hx.anonymised,
            showsChat: (0, Kx.H)(Hx),
            allowAutomatedBrowsers: (0, fH.c)((0, fH.k)(), !1),
            onTimelineEvent: xx => {
              this.timeline.add(xx), "$pageview" === xx.event && xx.properties.$current_url && this.addReplayMarker("$pageview", {
                href: xx.properties.$current_url
              })
            },
            onDomBatch: xx => {
              this.takeDomBatch(xx)
            }
          })), ox && rx.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Hx.recordingId, rx.h.onSessionId((xx => {
            xx !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${xx} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(xx, Ex) {
            const {
              recording: Hx
            } = xx, Kx = {
              ...Hx.tags,
              site_used: Mx.siteUsed,
              subsite_used: null !== Mx.subsiteUsed && void 0 !== Mx.subsiteUsed ? Mx.subsiteUsed : "",
              is_iframed: Mx.isIframed,
              entry_path: location.pathname,
              ...Jx(),
              ...mx(Hx, Ex),
              client_build: kx.d
            };
            rx.h.register(Kx), null !== xx.videoStatus && rx.h.register({
              replay_video_status: xx.videoStatus
            }), rx.h.setPersonProperties(Kx, {
              ...Lx("initial_", Kx),
              ...ex(Hx)
            })
          }(xx, ox),
          function(xx) {
            if (xx) return;
            const Ex = xx => {
                rx.h.register({
                  replay_visit_key: (0, Wx.c)(xx)
                })
              },
              Hx = (0, Ox.peekVisitSessionId)();
            null !== Hx && Ex(Hx), (0, Ox.onVisitStarted)(Ex)
          }(Hx.anonymised), this.fpsMonitor = new vx.d({
            onEpisodeStarted: xx => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(xx)
              }), fE.l.ap("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: xx => {
              this.capture("low_fps_episode", {
                duration_ms: xx.durationMs,
                min_fps: xx.minFps,
                avg_fps: xx.avgFps
              }), fE.l.ap("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Nx({
            dashboardHost: null !== (Ex = xx.posthog.dashboardHost) && void 0 !== Ex ? Ex : xx.posthog.apiHost,
            recordingId: Hx.recordingId,
            getSessionId: () => rx.h.get_session_id(),
            domRecorded: ox,
            captureError: (xx, Ex) => {
              this.captureClientError("logged", xx, Ex)
            }
          }), (0, cH.annotateLoggedErrors)(((xx, Ex) => this.errorLogLink.annotate(xx, Ex))), new zE(this).start()
      }
      capture(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        rx.h.capture(xx, Ex)
      }
      captureAt(xx, Ex, Hx) {
        rx.h.capture(xx, Ex, {
          timestamp: new Date(Hx)
        })
      }
      captureOnExit(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        rx.h.capture(xx, Ex, {
          timestamp: new Date(Hx)
        })
      }
      captureClientError(xx, Ex, Hx) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: xx,
          message: Gx(Ex).slice(0, 300),
          source: null,
          error_name: null,
          ...Hx
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const xx = performance.now() + 1500,
          Ex = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= xx) && clearInterval(Ex)
          }), 100)
      }
      setVideoStatus(xx, Ex) {
        rx.h.register({
          replay_video_status: xx
        });
        const Hx = "stopped_cellular" === xx ? "cellular" : "stopped_error" === xx ? "error" : null;
        null !== Hx ? (this.capture("replay_video_stopped", {
          reason: Hx,
          detail: null === Ex ? null : Gx(Ex).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Hx
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(xx, Ex) {
        this.heldMarkers.add(Kx.p.videoPaused, {
          paused: xx,
          grabMs: Math.round(10 * Ex) / 10
        })
      }
      stopDomRecording() {
        rx.h.stopSessionRecording(), rx.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), rx.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(xx) {
        null !== this.onDomBatch ? this.onDomBatch(xx) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var xx;
        return !(null === (xx = rx.h.sessionRecording) || void 0 === xx || !xx.started) && (Ux().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const xx = Ux().rrwebPlugins,
            Ex = xx.getRecordConsolePlugin;
          xx.getRecordConsolePlugin = () => Ex({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const xx = Ux().rrweb.record,
          Ex = xx.takeFullSnapshot;
        xx.takeFullSnapshot = xx => {
          Ex(xx), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Kx.p.clock, {
          epochMs: (0, oH.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(xx, Ex) {
        this.clockMarked && xx % Ex !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(xx) {
        var Ex, Hx;
        let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || rx.h.sessionRecordingStarted()) && null !== (Ex = null === (Hx = rx.h.sessionRecording) || void 0 === Hx ? void 0 : Hx.tryAddCustomEvent(xx, Kx)) && void 0 !== Ex && Ex
      }
      gameJoined(xx, Ex) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Ex), rx.h.register(Ex), this.firstGameJoined || (this.firstGameJoined = !0, rx.h.setPersonProperties(void 0, {
          first_game_ever: Ex.game_name,
          first_game_ever_with_variation: Ex.game_name_with_variation,
          first_game_ever_analytics_id: Ex.game_analytics_id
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
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        rx.h.register(xx), Ex && rx.h.setPersonProperties(xx)
      }
      addPingSample(xx) {
        this.tags.addPingSample(xx) && this.updateTags()
      }
      addFpsSample(xx) {
        this.fpsMonitor.addSample(xx, Date.now());
        const Ex = this.fpsMonitor.getTags();
        null !== Ex && (this.tags.setFpsTags(Ex), this.updateTags())
      }
      addUnboundKeyPresses(xx) {
        this.tags.addUnboundKeyPresses(xx), this.updateTags()
      }
      setPointerDevice(xx) {
        this.tags.setPointerDevice(xx) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const xx = this.tags.toProperties(),
          Ex = JSON.stringify(xx);
        Ex !== this.lastTagsJson && (this.lastTagsJson = Ex, rx.h.register(xx), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, rx.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const xx of this.gameContextKeys) rx.h.unregister(xx);
        this.gameContextKeys = []
      }
    }
  },
  41036: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx
    });
    const Kx = 20;
    let rx = Date.now() - performance.now();

    function vx() {
      const xx = performance.now(),
        Ex = Date.now();
      return Math.abs(Ex - (xx + rx)) > Kx && (rx = Ex - xx), xx + rx
    }
  },
  41054: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => Bx,
      l: () => vx
    });
    var Kx = Hx(2065);
    const rx = 32768;

    function vx(xx) {
      return (new TextEncoder).encode(xx).byteLength
    }
    const Bx = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(xx, Ex, Hx, rx, vx) {
        if (this.inFlightBytes + Hx > 49152) return await fetch(xx, Ex);
        this.inFlightBytes += Hx, this.countLabel(rx, 1), null === vx || void 0 === vx || vx(!0);
        const Bx = () => {
          this.inFlightBytes -= Hx, this.countLabel(rx, -1)
        };
        let ox;
        try {
          ox = await fetch(xx, {
            ...Ex,
            keepalive: !0
          })
        } catch (cx) {
          var fx;
          if (Bx(), null !== (fx = Ex.signal) && void 0 !== fx && fx.aborted || (0, Kx.c)()) throw cx;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", cx), null === vx || void 0 === vx || vx(!1), await fetch(xx, Ex)
        }
        return Bx(), ox
      }
      isInFlight(xx) {
        var Ex;
        return (null !== (Ex = this.inFlightLabels.get(xx)) && void 0 !== Ex ? Ex : 0) > 0
      }
      sendBeacon(xx, Ex) {
        const Hx = vx(Ex);
        return !(this.inFlightBytes + Hx > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([Ex], {
          type: "text/plain"
        })), Hx)
      }
      sendUploadBeacon(xx, Ex, Hx) {
        return !(this.inFlightBytes + Hx > 40960) && this.beaconSent(navigator.sendBeacon(xx, Ex), Hx)
      }
      countLabel(xx, Ex) {
        var Hx;
        void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) + Ex)
      }
      beaconSent(xx, Ex) {
        return xx && (this.inFlightBytes += Ex, setTimeout((() => {
          this.inFlightBytes -= Ex
        }), 1e4)), xx
      }
    }
  },
  41148: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      g: () => ox,
      h: () => Bx
    });
    var Kx = Hx(41054),
      rx = Hx(1415);
    const vx = 3e4;

    function Bx(xx, Ex, Hx, rx) {
      const vx = (0, Kx.l)(JSON.stringify({
          uploadToken: xx,
          sentAtMs: rx,
          events: []
        })),
        Bx = [];
      let ox = [],
        fx = vx;
      for (const cx of Ex) {
        const Ex = (0, Kx.l)(JSON.stringify(cx)) + 1;
        ox.length > 0 && (ox.length >= Hx.maxEvents || fx + Ex > Hx.maxBodyBytes) && (Bx.push({
          uploadToken: xx,
          sentAtMs: rx,
          events: ox
        }), ox = [], fx = vx), ox.push(cx), fx += Ex
      }
      return ox.length > 0 && Bx.push({
        uploadToken: xx,
        sentAtMs: rx,
        events: ox
      }), Bx
    }
    async function ox(xx) {
      if (!xx.ok) return {
        outcome: 408 === xx.status || 429 === xx.status || xx.status >= 500 ? "retryLater" : "dropped"
      };
      const Ex = await xx.json();
      return "rejected" in Ex ? {
        outcome: Ex.retryable ? "retryLater" : "refused",
        reason: Ex.reason
      } : {
        outcome: "sent"
      }
    }
    async function fx(xx, Ex, Hx) {
      const Kx = (0, rx.z)(vx);
      try {
        const vx = await fetch(xx, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Ex),
            signal: void 0 === Hx ? Kx : (0, rx.n)([Kx, Hx])
          }),
          {
            outcome: Bx,
            reason: fx
          } = await ox(vx);
        return "refused" === Bx || "dropped" === Bx ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fx&&void 0!==fx?fx:vx.status}`), Bx) : "sent" === Bx ? "uploaded" : "retryLater"
      } catch (Bx) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Bx), "retryLater"
      }
    }
  },
  41047: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      f: () => vx,
      g: () => Bx,
      i: () => ox,
      l: () => Kx
    });
    const Kx = "/index/replay/timeline",
      rx = 102400,
      vx = 100,
      Bx = 64,
      ox = 32768
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);