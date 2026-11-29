export const id = 62;
export const ids = [62];
export const modules = {
  41499: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ReplayPostHog: () => XC
    });
    var fX = CX(4632),
      aX = CX(41503),
      nX = CX(41488);
    const AX = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      oX = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      iX = "redacted",
      LX = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      cX = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      dX = /\/play\//i,
      hX = /lobby|party/i;

    function PX(XX) {
      try {
        return decodeURIComponent(XX)
      } catch {
        return null
      }
    }

    function GX(XX) {
      const RX = XX.includes("%") ? PX(XX) : null;
      if (null === RX || RX === XX) return XX;
      let CX = NX(`?${RX}`).slice(1);
      return CX === RX && (CX = GX(RX)), CX === RX ? XX : encodeURIComponent(CX)
    }

    function NX(XX) {
      return XX.includes("=") || dX.test(XX) ? XX.replace(LX, ((XX, RX, CX, fX) => {
        var aX;
        const nX = (null !== (aX = PX(CX)) && void 0 !== aX ? aX : CX).toLowerCase();
        if (AX.has(nX)) return `${RX}${CX}=${iX}`;
        if (oX.has(nX) && "" !== fX) return `${RX}${CX}=<masked>`;
        const LX = GX(fX);
        return LX === fX ? XX : `${RX}${CX}=${LX}`
      })).replace(cX, `$1${iX}`) : XX
    }
    const eX = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function bX(XX, RX) {
      return eX.has(XX.toLowerCase()) ? NX(RX) : RX
    }

    function QX(XX) {
      return hX.test(XX) ? iX : NX(XX)
    }

    function TX(XX) {
      if (XX)
        for (const [RX, CX] of Object.entries(XX)) "string" === typeof CX && (XX[RX] = NX(CX))
    }

    function uX(XX) {
      var RX;
      Array.isArray(XX.payload) && (XX.payload = (RX = XX.payload).some((XX => "string" === typeof XX && hX.test(XX))) ? [JSON.stringify(iX)] : RX.map((XX => "string" === typeof XX ? NX(XX) : XX))), Array.isArray(XX.trace) && (XX.trace = XX.trace.map((XX => "string" === typeof XX ? NX(XX) : XX)))
    }

    function jX(XX) {
      if (null === XX) return null;
      const RX = XX.properties.$snapshot_data;
      return TX(XX.properties), TX(XX.properties.$set), TX(XX.properties.$set_once), TX(XX.$set), TX(XX.$set_once),
        function(XX) {
          if (Array.isArray(XX))
            for (const RX of XX) {
              const XX = null === RX || void 0 === RX ? void 0 : RX.data;
              if (!XX || "object" !== typeof XX) continue;
              "string" === typeof XX.href && (XX.href = NX(XX.href));
              const CX = XX.payload;
              CX && "object" === typeof CX && (RX.type === fX.e.Plugin && "string" === typeof XX.plugin && XX.plugin.includes("console") ? uX(CX) : TX(CX))
            }
        }(RX), XX
    }
    const SX = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      zX = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      WX = new Set(["data-pad-key", "data-pad-repeat"]),
      ZX = new Set(["href", "src", "srcset", "xlink:href"]),
      JX = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      pX = "img, picture, video";

    function BX(XX, RX, CX) {
      const fX = XX.toLowerCase();
      return "style" === fX ? RX.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ZX.has(fX) && "A" !== CX.tagName ? bX(XX, RX) : SX.has(fX) || zX.has(fX) || fX.startsWith("data-pad-") && !WX.has(fX) ? RX : RX.replace(/\S/g, "*")
    }

    function VX(XX) {
      if (!/^(https?:\/\/|\/)/i.test(XX)) return XX;
      let RX;
      try {
        RX = new URL(XX, "https://bloxd.invalid")
      } catch {
        return XX
      }
      const [CX = "", ...fX] = RX.pathname.split("/").slice(1), aX = `/${CX}${fX.some((XX=>""!==XX))?"/*":""}`;
      return XX.startsWith("/") ? aX : `${RX.origin}${aX}`
    }

    function MX(XX) {
      if (XX)
        for (const [RX, CX] of Object.entries(XX)) JX.has(RX) ? delete XX[RX] : "string" === typeof CX && (XX[RX] = VX(CX))
    }

    function UX(XX) {
      ! function(XX) {
        if (Array.isArray(XX))
          for (const RX of XX) {
            const XX = null === RX || void 0 === RX ? void 0 : RX.data;
            XX && "object" === typeof XX && ("string" === typeof XX.href && (XX.href = VX(XX.href)), XX.payload && "object" === typeof XX.payload && MX(XX.payload))
          }
      }(XX.properties.$snapshot_data), MX(XX.properties), "$screen" === XX.event && String(XX.properties.$screen_name).startsWith("custom: ") && (XX.properties.$screen_name = `custom: ${String(XX.properties.game_analytics_id)}`), MX(XX.properties.$set), MX(XX.properties.$set_once), MX(XX.$set), MX(XX.$set_once)
    }
    const FX = fX.j.map((XX => `.${XX}`)).join(", "),
      xX = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      yX = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function kX(XX, RX) {
      return null !== RX && void 0 !== RX && RX.closest(FX) ? XX : XX.replace(/\S/g, "*")
    }

    function mX(XX) {
      const RX = function(XX) {
        return XX.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...xX, pX].join(", "),
            maskTextSelector: "*",
            maskTextFn: XX.showsChat ? kX : null,
            maskAttributeFn: BX
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...xX, (RX = XX.ownOrigins, `img[src^="http"]${RX.map((XX=>`:not([src^="${XX}/"])`)).join("")}`)].join(", "),
            maskTextSelector: XX.showsChat ? yX : `${yX}, ${FX}`,
            maskAttributeFn: bX
          }
        };
        var RX
      }(XX);
      return {
        api_host: XX.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: XX.recordingId,
          isIdentifiedID: !1,
          sessionID: XX.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...oX],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: XX.allowAutomatedBrowsers,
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
        enable_recording_console_log: RX.enable_recording_console_log,
        before_send: RX => {
          const CX = jX(RX);
          return null === CX || (XX.anonymised && UX(CX), "$snapshot" === CX.event ? function(XX, RX) {
            const {
              $snapshot_data: CX,
              $window_id: fX
            } = XX.properties;
            try {
              RX({
                windowId: fX,
                events: CX
              })
            } catch (aX) {
              console.error("Session replay couldn't take a page recording batch.", aX)
            }
          }(CX, XX.onDomBatch) : XX.onTimelineEvent(CX)), null
        },
        disable_session_recording: !XX.recordDom,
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
          ...RX.session_recording
        }
      }
    }

    function vX() {
      return window.__PosthogExtensions__
    }
    var KX = CX(691),
      qX = CX(148);

    function lX() {
      var XX;
      const RX = navigator,
        CX = new Date;
      return {
        local_hour: CX.getHours(),
        local_weekday: CX.getDay(),
        ...RX.hardwareConcurrency ? {
          cpu_cores: RX.hardwareConcurrency
        } : {},
        ...RX.deviceMemory ? {
          device_memory_gb: RX.deviceMemory
        } : {},
        ...null !== (XX = RX.connection) && void 0 !== XX && XX.effectiveType ? {
          network_type: RX.connection.effectiveType
        } : {}
      }
    }

    function YX(XX) {
      var RX;
      const CX = XX.tags;
      return {
        panel_entry_reason: null !== (RX = CX.recording_reason) && void 0 !== RX ? RX : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === CX.sample_rate ? {} : {
          panel_entry_sample_rate: CX.sample_rate
        }
      }
    }

    function DX(XX, RX) {
      return {
        recording_id: XX.recordingId,
        recording_scopes: XX.scopes.join(","),
        dom_recorded: RX
      }
    }

    function IX(XX, RX) {
      const CX = {};
      for (const [fX, aX] of Object.entries(RX)) CX[`${XX}${fX}`] = aX;
      return CX
    }
    class wX {
      constructor(XX) {
        this.options = XX, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(XX, RX) {
        this.evictExpired(XX, RX);
        let CX = this.buckets.get(XX);
        var fX, aX;
        (void 0 === CX || RX - CX.startMs >= this.options.windowMs) && (CX = {
          startMs: RX,
          count: 0,
          suppressed: null !== (fX = null === (aX = CX) || void 0 === aX ? void 0 : aX.suppressed) && void 0 !== fX ? fX : 0
        }, this.buckets.set(XX, CX));
        if (CX.count >= this.options.maxPerWindow) return CX.suppressed++, null;
        CX.count++;
        const nX = CX.suppressed;
        return CX.suppressed = 0, nX
      }
      evictExpired(XX, RX) {
        if (!(RX - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = RX;
          for (const [CX, fX] of this.buckets) {
            const aX = (RX - fX.startMs) / this.options.windowMs;
            CX !== XX && aX >= (0 === fX.suppressed ? 1 : 10) && this.buckets.delete(CX)
          }
        }
      }
    }

    function HX(XX, RX, CX) {
      const fX = new URL(XX);
      return fX.pathname = `${fX.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(RX)}`, fX.searchParams.set("timestamp", String(Math.round(CX - 5e3))), fX.toString()
    }
    class sX {
      constructor(XX) {
        this.options = XX, this.throttle = new wX({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(XX, RX) {
        const CX = Date.now(),
          fX = this.throttle.allow("logged", CX);
        var aX;
        null !== fX && this.options.captureError(XX.message || XX.name, {
          error_name: XX.name || null,
          error_fingerprint: null !== (aX = RX.fingerprint) && void 0 !== aX ? aX : null,
          suppressed_since_last: fX
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: HX(this.options.dashboardHost, this.options.getSessionId(), CX)
          } : {}
        }
      }
    }

    function OX(XX) {
      return XX < 50 ? "<50" : XX < 100 ? "50-100" : XX < 200 ? "100-200" : XX < 400 ? "200-400" : "400+"
    }
    class gX {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(XX, RX) {
        this.gamesJoined.includes(XX) || this.gamesJoined.push(XX), null === this.firstGame && (this.firstGame = {
          joinedAtMs: RX,
          leftAtMs: null
        })
      }
      gameLeft(XX) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = XX)
      }
      setFlag(XX) {
        return !this.flags.has(XX) && (this.flags.add(XX), !0)
      }
      setFpsTags(XX) {
        this.fpsTags = XX
      }
      addHitch(XX) {
        return !(XX <= this.maxHitchMs) && (this.maxHitchMs = XX, !0)
      }
      addPingSample(XX) {
        const RX = this.pingTags();
        this.pingSumMs += XX, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, XX);
        const CX = this.pingTags();
        return (null === RX || void 0 === RX ? void 0 : RX.ping_avg_bucket) !== (null === CX || void 0 === CX ? void 0 : CX.ping_avg_bucket) || (null === RX || void 0 === RX ? void 0 : RX.ping_max_bucket) !== (null === CX || void 0 === CX ? void 0 : CX.ping_max_bucket)
      }
      addUnboundKeyPresses(XX) {
        for (const [CX, fX] of XX) {
          var RX;
          this.unboundKeyPresses.set(CX, (null !== (RX = this.unboundKeyPresses.get(CX)) && void 0 !== RX ? RX : 0) + fX)
        }
      }
      toProperties() {
        var XX;
        let RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (XX = this.gamesJoined[0]) && void 0 !== XX ? XX : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(RX),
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
        let XX = 0,
          RX = "",
          CX = 0;
        for (const [fX, aX] of this.unboundKeyPresses) XX += aX, (aX > CX || aX === CX && fX < RX) && (RX = fX, CX = aX);
        return {
          unbound_key_presses: XX,
          top_unbound_key: RX
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: OX(this.pingSumMs / this.pingSamples),
          ping_max_bucket: OX(this.maxPingMs)
        }
      }
      isQuickQuit(XX) {
        var RX;
        if (null === this.firstGame) return !1;
        const CX = null !== (RX = this.firstGame.leftAtMs) && void 0 !== RX ? RX : XX;
        return null !== CX && CX - this.firstGame.joinedAtMs < fX.o
      }
    }
    var EX = CX(1314),
      tX = CX(1166),
      rX = CX(395),
      XR = CX(1168),
      RR = CX(1157),
      CR = CX(3897),
      fR = CX(23),
      aR = CX(2140),
      nR = CX(27),
      AR = CX(1459),
      oR = CX(1400),
      iR = CX(1658),
      LR = CX(2387),
      cR = CX(1803),
      dR = CX(41482),
      hR = CX(104),
      PR = CX(41475),
      GR = CX(1417);
    class NR {
      constructor(XX, RX, CX) {
        this.replay = XX, this.quitContext = RX, this.flows = CX, this.errorThrottle = new wX({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new wX({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (XX => {
            const RX = XX.error;
            this.captureError("error", XX.message, XX.filename ? `${XX.filename}:${XX.lineno}:${XX.colno}` : null, RX instanceof Error ? RX.name : null, (0, PR.e)(XX))
          })), window.addEventListener("unhandledrejection", (XX => {
            const RX = XX.reason;
            this.captureError("unhandled_rejection", RX instanceof Error ? RX.message : String(RX), null, RX instanceof Error ? RX.name : null, (0, PR.e)(XX))
          })), nR.j.subscribe("unrecoverableError", (XX => {
            this.captureError("unrecoverable", XX, null, null, !0)
          })),
          function(XX) {
            var RX, CX;
            if ("undefined" === typeof PerformanceObserver || null === (RX = null === (CX = PerformanceObserver.supportedEntryTypes) || void 0 === CX ? void 0 : CX.includes("long-animation-frame")) || void 0 === RX || !RX) return;
            let fX = null;
            new PerformanceObserver((RX => {
              for (const nX of RX.getEntries()) {
                var CX, aX;
                const RX = nX,
                  AX = !(null !== fX && RX.startTime - fX.endMs < 50) || RX.duration >= 3 * (null !== (CX = null === (aX = fX) || void 0 === aX ? void 0 : aX.durationMs) && void 0 !== CX ? CX : 0);
                fX = {
                  endMs: RX.startTime + RX.duration,
                  durationMs: RX.duration
                }, !document.hidden && RX.duration >= 100 && AX && XX({
                  frameMs: RX.duration,
                  mainThreadMs: (0, GR.n)(RX)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((XX => {
            this.onFrameHitch(XX)
          }))
      }
      attachToRender() {
        if (this.attachedToRender) return;
        const XX = (0, oR.M)().gameRender();
        null !== XX && (this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", XX.renderer],
          ["gpu_vendor", (0, hR.getGpuVendor)()]
        ])), XX.canvas.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), XX.canvas.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        })))
      }
      captureError(XX, RX, CX, aX, nX) {
        const AX = QX(RX).slice(0, 300);
        nX && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const oX = this.errorThrottle.allow(`${XX}:${AX}`, Date.now());
        null !== oX && (this.replay.captureClientError(XX, AX, {
          source: CX,
          error_name: aX,
          suppressed_since_last: oX
        }), this.replay.addReplayMarker(fX.m.error, {
          kind: XX,
          message: AX
        }))
      }
      onFrameHitch(XX) {
        let {
          frameMs: RX,
          mainThreadMs: CX
        } = XX;
        const fX = this.flows.stay;
        if (null === fX || null === fX.playableAtMs || performance.now() - fX.playableAtMs < 2e3) return;
        (0, cR.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(RX));
        const aX = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== aX && this.replay.capture("frame_hitch", {
          qi: Math.round(RX),
          main_thread_ms: Math.round(CX),
          game_name_with_variation: fX.name,
          suppressed_since_last: aX
        })
      }
    }
    var eR = CX(7448),
      bR = CX(381);
    class QR {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = XX, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === RX ? 1 / 0 : XX.indexOf(RX)
      }
      reach(XX) {
        const RX = this.steps.indexOf(XX);
        if (RX > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, RX), null;
        const CX = RX === this.gateIndex ? Math.max(RX, this.heldIndex) : RX;
        return CX <= this.furthestIndex ? null : (this.furthestIndex = CX, CX)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const TR = {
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
    class uR {
      constructor(XX) {
        this.threshold = XX, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(XX) {
        const {
          count: RX,
          windowMs: CX
        } = this.threshold;
        if (!this.armed && XX - this.lastAtMs >= CX && (this.armed = !0), this.lastAtMs = XX, !this.armed) return !1;
        for (this.times.push(XX); this.times.length > 0 && XX - this.times[0] >= CX;) this.times.shift();
        return !(this.times.length < RX) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class jR {
      constructor(XX) {
        this.onSignal = XX, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [RX, CX] of Object.entries(TR)) this.bursts.set(RX, new uR(CX))
      }
      note(XX, RX) {
        if (this.bursts.get(XX).note(RX)) {
          const {
            count: RX,
            windowMs: CX
          } = TR[XX];
          this.signal(XX, RX, CX)
        }
      }
      checkIdle(XX) {
        let {
          nowMs: RX,
          lastInputAtMs: CX,
          pointerLocked: fX,
          playable: aX,
          visible: nX
        } = XX;
        RX - (null !== CX && void 0 !== CX ? CX : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && fX && aX && nX && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = XX && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (XX ? 1 : 0),
          frustration_signals: RX.join(",")
        }
      }
      signal(XX, RX, CX) {
        this.signalCount++, this.seen.includes(XX) || this.seen.push(XX), this.onSignal(XX, RX, CX)
      }
    }
    const SR = eR.h.indexOf("first_input"),
      zR = eR.h.indexOf("first_move"),
      WR = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class ZR {
      constructor(XX, RX, CX) {
        this.replay = XX, this.quitContext = RX, this.deps = CX, this.ladder = new QR(eR.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new wX({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.unsentStepMarkers = [], this.frustration = new jR(((XX, RX, CX) => {
          this.onFrustration(XX, RX, CX)
        })), RX.setFlowProperties((XX => this.quitProperties(XX)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var XX;
        this.reachStep("page_loaded"), nR.j.subscribe("sessionReplayStayOpened", (XX => {
          this.resendStay(XX)
        })), nR.j.subscribe("pointerLockUpdate", (XX => {
          this.pointerLockChanged(XX)
        })), nR.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), nR.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), nR.j.subscribe("controlsTutorialShown", (XX => {
          this.controlsTutorialShown(XX)
        })), nR.j.subscribe("showShopTouchTutorial", (XX => {
          !1 !== XX && this.controlsTutorialShown("shop")
        })), nR.j.subscribe("appManagerUpdated|openInGameMenuName", (XX => {
          this.inGameMenuChanged(XX)
        })), nR.j.subscribe("appManagerUpdated|openEverythingMenuName", (XX => {
          this.everythingMenuChanged(XX)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (XX = (0, dR.c)()) || void 0 === XX || XX.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(XX, RX, CX) {
        const fX = CX && RX === this.lastGameName;
        this.lastGameName = RX, this.stopWatchingMoves();
        const aX = {
          name: RX,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new QR(eR.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = aX, this.reachStayStep("joined"), XX >= 2 && !fX && this.reachStep("second_game"), aX
      }
      gamePlayable() {
        const XX = this.currentStay;
        null !== XX && (XX.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const XX = this.currentStay;
        null === XX || null === XX.playableAtMs || XX.ladder.furthestStepIndex >= SR || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Id() {
        var XX, RX, CX;
        this.sendStepMarkers(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (XX = this.quitContext.getLastInputAtMs()) && void 0 !== XX ? XX : 0, null !== (RX = null === (CX = this.currentStay) || void 0 === CX ? void 0 : CX.playableAtMs) && void 0 !== RX ? RX : 0),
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
          input: WR[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(XX) {
        null !== XX && this.menuOpened(XX, "inventory" === XX ? "first_inventory_open" : null)
      }
      everythingMenuChanged(XX) {
        const RX = null === this.everythingMenu;
        this.everythingMenu = XX, null !== XX && (this.menuOpened(XX, XX === bR.p.SETTINGS ? "first_settings_open" : null), XX === bR.p.SETTINGS && RX && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(XX) {
        XX ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(XX) {
        const RX = `controls_tutorial_${XX}`;
        this.activations.has(RX) || (this.activations.add(RX), this.replay.capture("controls_tutorial_shown", {
          tutorial: XX,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const XX = this.currentStay;
        null !== XX && XX.unboundKeyPresses < eR.k && (XX.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: XX.unboundKeyPresses
        }))
      }
      noteFrustration(XX) {
        this.frustration.note(XX, this.deps.now())
      }
      quitProperties(XX) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(XX),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var XX;
        return {
          furthest_step: null !== (XX = this.ladder.furthest) && void 0 !== XX ? XX : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(XX) {
        null !== this.ladder.reach(XX) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(eR.c.indexOf(XX)), this.sendStepMarkers())
      }
      sendStepMarkers() {
        for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(fX.m.step, {
            step: this.unsentStepMarkers[0]
          }, !0);) this.unsentStepMarkers.shift()
      }
      resendStay(XX) {
        const RX = this.currentStay;
        var CX;
        null !== RX && RX.name === XX && this.deps.publishStayProgress({
          furthestStep: null !== (CX = RX.ladder.furthest) && void 0 !== CX ? CX : void 0,
          unboundKeyPresses: RX.unboundKeyPresses
        })
      }
      reachStayStep(XX) {
        var RX;
        const CX = null === (RX = this.currentStay) || void 0 === RX ? void 0 : RX.ladder;
        void 0 !== CX && null !== CX.reach(XX) && this.deps.publishStayProgress({
          furthestStep: CX.furthest
        })
      }
      menuOpened(XX, RX) {
        this.replay.capture("menu_opened", {
          menu: XX
        }), null !== RX && this.activate(RX)
      }
      activate(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(XX) || (this.activations.add(XX), this.replay.capture(XX, {
          ...RX,
          ...this.timing()
        }))
      }
      timing() {
        var XX, RX;
        const CX = this.deps.now(),
          fX = null !== (XX = null === (RX = this.currentStay) || void 0 === RX ? void 0 : RX.playableAtMs) && void 0 !== XX ? XX : null;
        return {
          ms_since_page_load: Math.round(CX),
          ms_since_playable: null === fX ? null : Math.round(CX - fX)
        }
      }
      onFrustration(XX, RX, CX) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(fX.m.frustration, {
          signal: eR.d.indexOf(XX)
        });
        const aX = this.frustrationThrottle.allow(XX, Date.now());
        null !== aX && this.replay.capture("frustration_signal", {
          signal: XX,
          count: RX,
          window_ms: CX,
          suppressed_since_last: aX
        })
      }
      watchMoves() {
        var XX, RX;
        if (0 === this.moveSubscriptions.length && (null !== (XX = null === (RX = this.currentStay) || void 0 === RX ? void 0 : RX.ladder.furthestStepIndex) && void 0 !== XX ? XX : 1 / 0) < zR) {
          const XX = () => {
            this.moved()
          };
          this.moveSubscriptions = [nR.j.subscribe("usedKeyboard", XX), nR.j.subscribe("stickMoved", XX)]
        }
      }
      stopWatchingMoves() {
        for (const XX of this.moveSubscriptions) nR.j.unsubscribe(XX);
        this.moveSubscriptions = []
      }
    }
    const JR = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      pR = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function BR(XX) {
      var RX;
      return null !== (RX = pR.find((RX => XX.includes(RX)))) && void 0 !== RX ? RX : "none"
    }

    function VR(XX, RX, CX) {
      return null !== XX && RX - XX < CX
    }
    class MR {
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
      setFlowProperties(XX) {
        this.flowProperties = XX
      }
      noteInput(XX) {
        this.history.lastInputAtMs = XX
      }
      noteHitch(XX) {
        this.history.lastHitchAtMs = XX
      }
      noteDeath(XX) {
        this.history.lastDeathAtMs = XX
      }
      noteError(XX) {
        this.history.lastErrorAtMs = XX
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
      noteAdFinished(XX) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = XX
      }
      noteLoadStep(XX) {
        this.lastLoadStep = XX
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(XX) {
        const RX = function(XX, RX) {
            var CX, fX;
            const aX = [];
            return VR(RX.lastHitchAtMs, XX.nowMs, 15e3) && aX.push("quit_after_hitch"), VR(RX.lastDeathAtMs, XX.nowMs, 15e3) && aX.push("quit_after_death"), XX.loading ? aX.push("quit_during_load") : "page" !== XX.quitFrom || XX.inGame && !XX.menuOpen || aX.push("quit_in_menu"), VR(null !== (CX = RX.lastInputAtMs) && void 0 !== CX ? CX : 0, XX.nowMs, 6e4) || aX.push("quit_idle"), (!0 === RX.adPlaying || VR(null !== (fX = RX.lastAdFinishedAtMs) && void 0 !== fX ? fX : null, XX.nowMs, 3e4)) && aX.push("quit_after_ad"), aX
          }(XX, this.history),
          CX = function(XX, RX) {
            var CX;
            return VR(RX.lastDeathAtMs, XX, 1e4) || VR(null !== (CX = RX.lastErrorAtMs) && void 0 !== CX ? CX : null, XX, 1e4)
          }(XX.nowMs, this.history),
          fX = {
            quit_from: XX.quitFrom,
            in_game: XX.inGame,
            quit_reasons: RX.join(","),
            quit_reason: BR(RX),
            rage_quit: CX,
            ...this.flowProperties(CX)
          };
        var aX;
        RX.includes("quit_during_load") && (fX.last_load_step = null !== (aX = this.lastLoadStep) && void 0 !== aX ? aX : "none");
        null !== XX.gameName && (fX.game_name_with_variation = XX.gameName, fX.game_name = (0, rX.jc)(XX.gameName));
        for (const nX of JR) fX[nX] = RX.includes(nX);
        return {
          reasons: RX,
          properties: fX
        }
      }
    }
    class UR {
      constructor(XX) {
        this.deps = XX, this.quitContext = new MR, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(XX) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", XX)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(XX) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: XX
        })
      }
      gameLeft(XX) {
        const RX = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          CX = this.switching,
          fX = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === XX) return;
        if (CX || (this.loading = !1), RX) return void this.quitContext.forgetGame();
        const aX = this.quitContext.quit({
          quitFrom: "game",
          gameName: XX,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: fX,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), CX ? this.captureSwitch(aX) : this.startPendingQuit(aX)
      }
      gameReplayOpened(XX) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(XX), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: XX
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
      pageHidden(XX) {
        if (this.exited) return;
        this.exited = !0;
        const RX = this.pendingQuit;
        null !== RX && (clearTimeout(RX.timer), this.pendingQuit = null, this.deps.onGameQuit(RX.quit), this.deps.captureOnExit("quit_context", RX.quit.properties, RX.atEpochMs));
        const CX = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          fX = this.quitContext.quit(CX);
        this.inGame && this.deps.onGameQuit(fX), this.deps.captureOnExit("quit_context", {
          ...XX,
          ...fX.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(XX) {
        this.resolvePendingQuitAsSwitch();
        const RX = {
          quit: XX,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === RX && (this.pendingQuit = null, this.deps.onGameQuit(XX), this.deps.capture("quit_context", XX.properties, RX.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = RX
      }
      resolvePendingQuitAsSwitch() {
        const XX = this.pendingQuit;
        null !== XX && (clearTimeout(XX.timer), this.pendingQuit = null, "string" === typeof XX.quit.properties.game_name_with_variation && this.captureSwitch(XX.quit))
      }
      captureSwitch(XX) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: XX.properties.game_name_with_variation,
          from_game_name: XX.properties.game_name,
          after_death: XX.reasons.includes("quit_after_death"),
          after_hitch: XX.reasons.includes("quit_after_hitch")
        })
      }
    }
    var FR = CX(7463);
    class xR {
      constructor(XX) {
        this.replay = XX, this.pointerLockThrottle = new wX({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(XX) {
        XX.onUnboundKey((XX => {
          this.onUnboundKey(XX)
        })), XX.onPointerLock((XX => {
          const RX = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== RX && this.replay.capture("pointer_lock_changed", {
            locked: XX,
            in_game: "inGame" === fR.d.get("gameState"),
            menu_open: (0, cR.p)(),
            suppressed_since_last: RX
          })
        })), nR.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(XX) {
        var RX, CX;
        const fX = (0, AR.b)().gameNameWithVariation;
        fX !== this.game && (this.flush(!1), this.game = fX);
        const aX = null !== (RX = (0, FR.k)(XX)) && void 0 !== RX ? RX : XX;
        this.counts.set(aX, (null !== (CX = this.counts.get(aX)) && void 0 !== CX ? CX : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(XX) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const RX = (CX = this.counts, [...CX].sort(((XX, RX) => RX[1] - XX[1] || (XX[0] < RX[0] ? -1 : 1))));
        var CX;
        let fX = 0;
        for (const [, nX] of RX) fX += nX;
        const aX = {
          key_counts: Object.fromEntries(RX),
          keys: RX.map((XX => {
            let [RX] = XX;
            return RX
          })).join(","),
          top_key: RX[0][0],
          presses: fX,
          game_name: null === this.game ? null : (0, rX.jc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), XX ? this.replay.captureOnExit("unbound_keys", aX) : this.replay.capture("unbound_keys", aX)
      }
    }
    var yR = CX(177);

    function kR(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = yR.l[XX]) || void 0 === CX ? void 0 : CX.toLowerCase()) && void 0 !== RX ? RX : String(XX)
    }
    class mR {
      constructor(XX, RX) {
        this.replay = XX, this.quitContext = RX, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(XX) {
        if (this.steps.has(XX)) return;
        const RX = performance.now();
        this.steps.set(XX, RX);
        const CX = kR(XX);
        this.quitContext.noteLoadStep(CX), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: CX,
          step_number: XX,
          ms_since_page_load: Math.round(RX),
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
        let XX = null,
          RX = null;
        for (const [fX, aX] of [...this.steps].sort(((XX, RX) => XX[1] - RX[1]))) null !== RX && (null === XX || aX - RX > XX.ms) && (XX = {
          step: fX,
          ms: aX - RX
        }), RX = aX;
        const CX = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: CX,
          slowest_load_step: null === XX ? null : kR(XX.step),
          slowest_load_step_ms: null === XX ? null : Math.round(XX.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const vR = ["keydown", "pointerdown", "touchstart"];
    class KR {
      constructor(XX) {
        this.replay = XX, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(XX) {
            var RX;
            let CX = !1;
            const fX = (RX, fX, aX) => {
              CX || (CX = !0, XX(RX, fX, aX))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (RX = PerformanceObserver.supportedEntryTypes) && void 0 !== RX && RX.includes("first-input")) {
              const XX = new PerformanceObserver((RX => {
                const [CX] = RX.getEntries();
                XX.disconnect(), fX(CX.name, CX.startTime, !0)
              }));
              return void XX.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const aX = new AbortController,
              nX = XX => {
                aX.abort(), fX(XX.type, XX.timeStamp, !1)
              };
            for (const AX of vR) window.addEventListener(AX, nX, {
              capture: !0,
              passive: !0,
              signal: aX.signal
            })
          }(((XX, RX, CX) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", XX],
              ["ms_since_page_load", Math.round(RX)],
              ["buffered", CX]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(XX, RX) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", XX],
          ["ms_since_playable", Math.round(performance.now() - RX)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const XX = performance.getEntriesByType("navigation")[0],
          RX = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: XX ? Math.round(XX.responseStart) : null,
          first_contentful_paint_ms: RX ? Math.round(RX.startTime) : null,
          dom_content_loaded_ms: XX ? Math.round(XX.domContentLoadedEventEnd) : null,
          load_ms: XX ? Math.round(XX.loadEventEnd) : null,
          transfer_kb: XX ? Math.round(XX.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        })
      }
    }
    class qR {
      constructor(XX, RX) {
        this.replay = XX, this.quitContext = RX, this.settings = fR.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        nR.j.subscribe("purchaseStarted", (XX => {
          let {
            product: RX
          } = XX;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: RX
          })
        })), nR.j.subscribe("purchaseEnded", (XX => {
          let {
            outcome: RX
          } = XX;
          this.replay.capture("purchase_ended", {
            outcome: RX
          })
        })), nR.j.subscribe("adRequested", (XX => {
          let {
            adKind: RX,
            provider: CX
          } = XX;
          this.adRequest = {
            adKind: RX,
            provider: CX,
            atMs: performance.now()
          }
        })), nR.j.subscribe("appManagerUpdated|soundOnFromAd", (XX => {
          XX && null !== this.playingAd ? this.onAdFinished() : XX || null !== this.playingAd || this.onAdStarted()
        })), nR.j.subscribe("appManagerUpdated|clientEscMenuOptions", (XX => {
          fR.d.isApplyingDefaults ? this.settings = XX : this.onSettingsChanged(XX)
        }))
      }
      onAdStarted() {
        var XX, RX;
        const CX = performance.now(),
          fX = null !== this.adRequest && CX - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (XX = null === fX || void 0 === fX ? void 0 : fX.adKind) && void 0 !== XX ? XX : "unknown",
          provider: null !== (RX = null === fX || void 0 === fX ? void 0 : fX.provider) && void 0 !== RX ? RX : null,
          startedAtMs: CX
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, CX))
      }
      onAdFinished() {
        const XX = performance.now(),
          RX = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(XX), this.replay.capture("ad_finished", {
          ...this.adProperties(RX, XX),
          ad_ms: Math.round(XX - RX.startedAtMs)
        })
      }
      adProperties(XX, RX) {
        return {
          ad_kind: XX.ad_kind,
          provider: XX.provider,
          minutes_since_page_load: Math.floor(RX / 6e4),
          in_game: "inGame" === fR.d.get("gameState")
        }
      }
      onSettingsChanged(XX) {
        Object.assign(this.pendingSettings, function(XX, RX) {
          const CX = {};
          for (const fX of Object.keys(RX)) XX[fX] !== RX[fX] && (CX[fX] = RX[fX]);
          return CX
        }(this.settings, XX)), this.settings = XX, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function lR(XX) {
      switch ((0, EX.s)(XX)) {
        case tX.b.DISCORD_GUILD:
          return "discord_guild";
        case tX.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, EX.E)(XX) ? "public" : "private"
      }
    }
    class YR {
      constructor(XX) {
        this.replay = XX, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new KR(XX), this.leaves = new UR({
          capture: (RX, CX, fX) => {
            void 0 === fX ? XX.capture(RX, CX) : XX.captureAt(RX, CX, fX)
          },
          captureOnExit: (RX, CX, fX) => {
            XX.captureOnExit(RX, CX, fX)
          },
          onGameQuit: XX => {
            let {
              reasons: RX,
              properties: CX
            } = XX;
            const fX = CX.game_name_with_variation;
            nR.j.ed("sessionReplayGameQuit", {
              reasons: RX,
              gameName: "string" === typeof fX ? fX : null
            })
          },
          isMenuOpen: cR.p,
          isJoinAbandoned: LR.g,
          now: () => performance.now()
        }), this.joinLoad = new mR(XX, this.leaves.quitContext), this.flows = function(XX, RX) {
          return new ZR(XX, RX, {
            now: () => performance.now(),
            isTouchScreen: () => fR.d.get("isTouchScreen"),
            getInputDevice: () => fR.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: XX => {
              nR.j.ed("sessionReplayStayProgress", XX)
            }
          })
        }(XX, this.leaves.quitContext), this.health = new NR(XX, this.leaves.quitContext, this.flows)
      }
      start() {
        const XX = (0, dR.c)(),
          RX = new xR(this.replay);
        null !== XX && RX.start(XX), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const CX = fR.d.get("gameState");
        "inGame" === CX ? this.joinConnectedGame() : "loadingScreen" !== CX && "findingLobby" !== CX || this.leaves.joinStarted(), this.subscribeToGameFlow(), new qR(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, oR.B)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.fW()
        }), 1e3), window.addEventListener("pagehide", (() => {
          RX.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (XX => {
          XX.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const XX = XX => {
          var RX, CX;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(XX.timeStamp), this.flows.input();
          const fX = null !== (RX = null === (CX = this.flows.stay) || void 0 === CX ? void 0 : CX.playableAtMs) && void 0 !== RX ? RX : null;
          this.pageEvents.firstInGameInputSent || null === fX || this.pageEvents.onFirstInGameInput(XX.type, fX)
        };
        for (const RX of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(RX, XX, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        nR.j.subscribe("joinedGame", (XX => {
          let {
            gameNameWithVariation: RX,
            lobbyName: CX
          } = XX;
          (0, LR.g)() || this.onJoinedGame(RX, CX)
        })), nR.j.subscribe("leaveGame", (() => {
          var XX, RX;
          const CX = null !== (XX = null === (RX = this.flows.stay) || void 0 === RX ? void 0 : RX.name) && void 0 !== XX ? XX : null;
          this.onLeftGame(), this.leaves.gameLeft(CX)
        })), nR.j.subscribe("replayViewer|replayLoaded", (() => {
          const XX = this.flows.stay;
          null !== XX && (this.onLeftGame(), this.leaves.gameReplayOpened(XX.name))
        })), nR.j.subscribe("matchmakeAndPlayStepCompleted", (XX => {
          let {
            step: RX
          } = XX;
          this.joinLoad.stepCompleted(RX)
        })), nR.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), nR.j.subscribe("joinFailed", (XX => {
          let {
            step: RX,
            severity: CX
          } = XX;
          this.leaves.joinFailed({
            step: RX,
            severity: CX,
            game_name_with_variation: (0, AR.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), nR.j.subscribe("kickedForAfk", (() => {
          var XX, RX;
          this.leaves.kickedForAfk(null !== (XX = null === (RX = this.flows.stay) || void 0 === RX ? void 0 : RX.name) && void 0 !== XX ? XX : null)
        })), nR.j.subscribe("unwantedLeftGame", (XX => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: XX.reason,
            can_reconnect: XX.canReconnect,
            automatically_reconnect: XX.automaticallyReconnect,
            requires_refresh: XX.requiresRefresh
          })
        })), nR.j.subscribe("appManagerUpdated|gameState", (XX => {
          "loadingScreen" === XX ? this.leaves.joinStarted() : "findingLobby" === XX ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: fR.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === XX ? this.onPlayable() : "landingPage" === XX && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), nR.j.subscribe("appManagerUpdated|gameEntrySource", (XX => {
          "autoReconnect" !== XX && "manualReconnect" !== XX || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === XX
          })
        })), nR.j.subscribe("sessionReplayPlayerKill", (XX => {
          let {
            killstreak: RX
          } = XX;
          this.replay.capture("player_kill", {
            killstreak: RX
          })
        }))
      }
      onPlayable() {
        (0, LR.g)() || (0, AR.c)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, AR.c)()) return;
        const {
          gameNameWithVariation: XX,
          lobbyName: RX
        } = (0, AR.b)();
        null !== XX && null !== RX ? this.onJoinedGame(XX, RX) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(XX, RX) {
        this.replay.takeFullSnapshot();
        const CX = (0, EX.E)(RX),
          fX = fR.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, XX, "autoReconnect" === fX || "manualReconnect" === fX), "inGame" === fR.d.get("gameState") && this.flows.gamePlayable();
        const aX = iR.clientSidePartyStateManager.getPartyInformation(),
          nX = {
            game_name: (0, rX.jc)(XX),
            game_name_with_variation: XX,
            game_number: this.gamesJoined,
            game_analytics_id: (0, XR.c)(XX, CX),
            is_custom_game: (0, RR.j)(XX),
            lobby_type: lR(RX),
            in_party: null !== aX,
            party_size: null === aX ? 0 : aX.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(XX, nX), this.replay.capture("game_joined", {
          ...nX,
          entry_source: fX
        }), this.replay.capture("$screen", {
          $screen_name: nX.is_custom_game ? `custom: ${nX.game_analytics_id}` : nX.game_name
        }), this.subscribeToDeaths(XX)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const XX = this.flows.stay;
        null !== XX && (this.replay.capture("game_left", {
          game_name_with_variation: XX.name,
          duration_ms: Date.now() - XX.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(XX) {
        this.unsubscribeDeaths();
        let RX = !0;
        this.unsubscribeDeaths = aR.gameBridge.subscribe("localPlayerAliveSet", (CX => {
          const aX = RX && !CX;
          if (RX = CX, aX) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [RX, CX, aX] = aR.gameBridge.lookup("localPos", null), nX = {
              x: Math.round(RX),
              y: Math.round(CX),
              z: Math.round(aX)
            }, AX = this.flows.stay, oX = null === AX ? {} : {
              death_number: ++AX.deaths,
              seconds_since_join: Math.round((Date.now() - AX.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...nX,
              game_name_with_variation: XX,
              ...oX
            }), this.replay.addReplayMarker(fX.m.death, nX)
          }
        }))
      }
      fW() {
        this.health.attachToRender();
        const XX = performance.now(),
          RX = XX - this.lastTickMs,
          CX = RX <= 5e3,
          aX = this.flows.stay;
        if (null !== aX && null !== aX.playableAtMs && !document.hidden && CX && aX.visiblePlayedMs < 6e4 && (aX.visiblePlayedMs += RX, aX.visiblePlayedMs >= 6e4)) {
          const RX = Math.round(XX);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: aX.name,
            ms_since_page_load: RX,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: RX
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Id();
        const nX = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(nX && CX && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / RX : null);
        const AX = nX ? CR.d.getLastColyseusPingMs() : null;
        null !== AX && this.replay.addPingSample(AX), this.framesThisTick = 0, this.lastTickMs = XX, this.ticks++, this.ticks % 2 === 0 && (nX && this.inputSinceActiveMarker && this.replay.addReplayMarker(fX.m.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue(this.ticks, 30)
      }
    }
    var DR = CX(1298),
      IR = CX(1288),
      wR = CX(41448);

    function HR(XX) {
      return XX.length + 64
    }
    async function sR() {
      return new Response("{}")
    }

    function OR(XX, RX, CX) {
      return wR.d.fetch(XX, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: RX,
        signal: (0, DR.u)(3e4)
      }, CX)
    }
    class gR {
      constructor(XX) {
        var RX, CX, fX;
        let aX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = XX, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (RX = aX.url) && void 0 !== RX ? RX : `${IR.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (CX = aX.post) && void 0 !== CX ? CX : OR, this.isHidden = null !== (fX = aX.isHidden) && void 0 !== fX ? fX : () => "hidden" === document.visibilityState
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
      add(XX) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const RX = function(XX) {
            const RX = {
              ...XX.properties
            };
            return void 0 !== XX.$set && (RX.$set = {
              ...XX.properties.$set,
              ...XX.$set
            }), void 0 !== XX.$set_once && (RX.$set_once = {
              ...XX.$set_once,
              ...XX.properties.$set_once
            }), void 0 !== XX.$unset && (RX.$unset = XX.$unset), {
              uuid: XX.uuid,
              event: XX.event,
              timestampMs: XX.timestamp.getTime(),
              properties: JSON.stringify(RX)
            }
          }(XX),
          CX = (0, wR.g)(JSON.stringify(RX));
        RX.properties.length > 32768 || RX.event.length > 64 || HR(this.uploadToken) + CX > 102400 ? console.warn(`Session replay timeline event ${RX.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: RX,
          bytes: CX,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((XX, RX) => XX.event.timestampMs - RX.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const XX = this.takeBatch();
          this.refusedTokens.has(XX.uploadToken) || this.send(XX)
        }
      }
      trimToCap() {
        let XX = this.retries.length + this.queue.length - 1e3;
        if (XX <= 0) return void(this.overflowWarned = !1);
        const RX = Math.min(XX, this.retries.length);
        this.retries.splice(0, RX), XX -= RX, this.queue.splice(0, XX), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const XX = this.queue.shift(),
          RX = [XX];
        let CX = HR(XX.uploadToken) + XX.bytes;
        for (; this.queue.length > 0 && RX.length < 100 && this.queue[0].uploadToken === XX.uploadToken && CX + this.queue[0].bytes <= 32768;) {
          const XX = this.queue.shift();
          RX.push(XX), CX += XX.bytes
        }
        return {
          uploadToken: XX.uploadToken,
          events: RX
        }
      }
      async send(XX) {
        const RX = await this.sendOnce(XX);
        if ("refused" === RX && this.refusedTokens.add(XX.uploadToken), "retryLater" !== RX) return;
        const CX = XX.events.filter((XX => ++XX.attempts < 3));
        CX.length < XX.events.length && console.error(`Session replay timeline: dropped ${XX.events.length-CX.length} events after 3 attempts.`), this.retries.push(...CX), this.trimToCap()
      }
      async sendOnce(XX) {
        const RX = {
            uploadToken: XX.uploadToken,
            sentAtMs: Date.now(),
            events: XX.events.map((XX => XX.event))
          },
          CX = JSON.stringify(RX);
        let fX, aX = null;
        try {
          fX = await this.post(this.url, CX, (0, wR.g)(CX)), fX.ok && (aX = await fX.json())
        } catch (nX) {
          return console.warn("Session replay timeline upload failed.", nX), "retryLater"
        }
        return null === aX ? 408 === fX.status || 429 === fX.status || fX.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${fX.status}; dropped ${XX.events.length} events.`), "dropped") : "rejected" in aX ? aX.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${aX.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var ER = CX(41463),
      tR = CX(5386),
      rR = CX(1406);
    class XC {
      constructor(XX) {
        var RX;
        this.tags = new gX, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: CX
        } = XX;
        this.onDomBatch = XX.onDomBatch;
        const AX = null !== XX.onDomBatch;
        AX && this.patchRecorder(), this.timeline = new gR(CX.uploadToken, XX.dryRun ? {
            post: sR
          } : {}), this.timeline.start(),
          function(XX) {
            const RX = {
                supportedCompression: [aX.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              CX = window;
            CX._POSTHOG_REMOTE_CONFIG = {
              ...CX._POSTHOG_REMOTE_CONFIG,
              [XX]: {
                config: RX
              }
            }
          }(XX.posthog.projectApiKey), aX.e.init(XX.posthog.projectApiKey, mX({
            apiHost: XX.posthog.apiHost,
            recordingId: CX.recordingId,
            recordDom: AX,
            ownOrigins: [window.location.origin, new URL(IR.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: CX.anonymised,
            showsChat: (0, fX.v)(CX),
            allowAutomatedBrowsers: (0, tR.d)((0, tR.j)(), !1),
            onTimelineEvent: XX => {
              this.timeline.add(XX), "$pageview" === XX.event && XX.properties.$current_url && this.addReplayMarker("$pageview", {
                href: XX.properties.$current_url
              })
            },
            onDomBatch: XX => {
              this.takeDomBatch(XX)
            }
          })), AX && aX.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = CX.recordingId, aX.e.onSessionId((XX => {
            XX !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${XX} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(XX, RX) {
            const {
              recording: CX
            } = XX, fX = {
              ...CX.tags,
              site_used: qX.siteUsed,
              subsite_used: null !== qX.subsiteUsed && void 0 !== qX.subsiteUsed ? qX.subsiteUsed : "",
              is_iframed: qX.isIframed,
              entry_path: location.pathname,
              ...lX(),
              ...DX(CX, RX),
              client_build: KX.c
            };
            aX.e.register(fX), null !== XX.videoStatus && aX.e.register({
              replay_video_status: XX.videoStatus
            }), aX.e.setPersonProperties(fX, {
              ...IX("initial_", fX),
              ...YX(CX)
            })
          }(XX, AX), this.fpsMonitor = new nX.e({
            onEpisodeStarted: XX => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(XX)
              }), nR.j.ed("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: XX => {
              this.capture("low_fps_episode", {
                duration_ms: XX.durationMs,
                min_fps: XX.minFps,
                avg_fps: XX.avgFps
              }), nR.j.ed("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new sX({
            dashboardHost: null !== (RX = XX.posthog.dashboardHost) && void 0 !== RX ? RX : XX.posthog.apiHost,
            recordingId: CX.recordingId,
            getSessionId: () => aX.e.get_session_id(),
            domRecorded: AX,
            captureError: (XX, RX) => {
              this.captureClientError("logged", XX, RX)
            }
          }), (0, rR.annotateLoggedErrors)(((XX, RX) => this.errorLogLink.annotate(XX, RX))), new YR(this).start()
      }
      capture(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        aX.e.capture(XX, RX)
      }
      captureAt(XX, RX, CX) {
        aX.e.capture(XX, RX, {
          timestamp: new Date(CX)
        })
      }
      captureOnExit(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        aX.e.capture(XX, RX, {
          timestamp: new Date(CX)
        })
      }
      captureClientError(XX, RX, CX) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: XX,
          message: QX(RX).slice(0, 300),
          source: null,
          error_name: null,
          ...CX
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const XX = performance.now() + 1500,
          RX = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= XX) && clearInterval(RX)
          }), 100)
      }
      setVideoStatus(XX, RX) {
        aX.e.register({
          replay_video_status: XX
        });
        const CX = "stopped_cellular" === XX ? "cellular" : "stopped_error" === XX ? "error" : null;
        null !== CX && (this.capture("replay_video_stopped", {
          reason: CX,
          detail: null === RX ? null : QX(RX).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: CX
        }))
      }
      stopDomRecording() {
        aX.e.stopSessionRecording(), aX.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), aX.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(XX) {
        null !== this.onDomBatch ? this.onDomBatch(XX) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var XX;
        return !(null === (XX = aX.e.sessionRecording) || void 0 === XX || !XX.started) && (vX().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const XX = vX().rrwebPlugins,
            RX = XX.getRecordConsolePlugin;
          XX.getRecordConsolePlugin = () => RX({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const XX = vX().rrweb.record,
          RX = XX.takeFullSnapshot;
        XX.takeFullSnapshot = XX => {
          RX(XX), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(fX.m.clock, {
          epochMs: (0, ER.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      markClockIfDue(XX, RX) {
        this.clockMarked && XX % RX !== 0 || this.markClock()
      }
      addReplayMarker(XX) {
        var RX, CX;
        let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || aX.e.sessionRecordingStarted()) && null !== (RX = null === (CX = aX.e.sessionRecording) || void 0 === CX ? void 0 : CX.tryAddCustomEvent(XX, fX)) && void 0 !== RX && RX
      }
      gameJoined(XX, RX) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(RX), aX.e.register(RX), this.firstGameJoined || (this.firstGameJoined = !0, aX.e.setPersonProperties(void 0, {
          first_game_ever: RX.game_name,
          first_game_ever_with_variation: RX.game_name_with_variation,
          first_game_ever_analytics_id: RX.game_analytics_id
        })), this.tags.gameJoined(XX, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(XX) {
        this.tags.setFlag(XX) && this.updateTags()
      }
      addHitch(XX) {
        this.tags.addHitch(XX) && this.updateTags()
      }
      setSessionProperties(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        aX.e.register(XX), RX && aX.e.setPersonProperties(XX)
      }
      addPingSample(XX) {
        this.tags.addPingSample(XX) && this.updateTags()
      }
      addFpsSample(XX) {
        this.fpsMonitor.addSample(XX, Date.now());
        const RX = this.fpsMonitor.getTags();
        null !== RX && (this.tags.setFpsTags(RX), this.updateTags())
      }
      addUnboundKeyPresses(XX) {
        this.tags.addUnboundKeyPresses(XX), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const XX = this.tags.toProperties(),
          RX = JSON.stringify(XX);
        RX !== this.lastTagsJson && (this.lastTagsJson = RX, aX.e.register(XX), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, aX.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const XX of this.gameContextKeys) aX.e.unregister(XX);
        this.gameContextKeys = []
      }
    }
  },
  41463: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    const fX = 20;
    let aX = Date.now() - performance.now();

    function nX() {
      const XX = performance.now(),
        RX = Date.now();
      return Math.abs(RX - (XX + aX)) > fX && (aX = RX - XX), XX + aX
    }
  },
  41448: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      d: () => nX,
      g: () => aX
    });
    const fX = 32768;

    function aX(XX) {
      return (new TextEncoder).encode(XX).byteLength
    }
    const nX = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(XX, RX, CX, fX) {
        if (this.inFlightBytes + CX > 49152) return await fetch(XX, RX);
        this.inFlightBytes += CX, this.countLabel(fX, 1);
        const aX = () => {
          this.inFlightBytes -= CX, this.countLabel(fX, -1)
        };
        let nX;
        try {
          nX = await fetch(XX, {
            ...RX,
            keepalive: !0
          })
        } catch (oX) {
          var AX;
          if (aX(), null !== (AX = RX.signal) && void 0 !== AX && AX.aborted) throw oX;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", oX), await fetch(XX, RX)
        }
        return aX(), nX
      }
      isInFlight(XX) {
        var RX;
        return (null !== (RX = this.inFlightLabels.get(XX)) && void 0 !== RX ? RX : 0) > 0
      }
      sendBeacon(XX, RX) {
        const CX = aX(RX);
        return !(this.inFlightBytes + CX > 57344) && this.beaconSent(navigator.sendBeacon(XX, new Blob([RX], {
          type: "text/plain"
        })), CX)
      }
      sendUploadBeacon(XX, RX, CX) {
        return !(this.inFlightBytes + CX > 40960) && this.beaconSent(navigator.sendBeacon(XX, RX), CX)
      }
      countLabel(XX, RX) {
        var CX;
        void 0 !== XX && this.inFlightLabels.set(XX, (null !== (CX = this.inFlightLabels.get(XX)) && void 0 !== CX ? CX : 0) + RX)
      }
      beaconSent(XX, RX) {
        return XX && (this.inFlightBytes += RX, setTimeout((() => {
          this.inFlightBytes -= RX
        }), 1e4)), XX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);