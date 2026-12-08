export const id = 68;
export const ids = [68];
export const modules = {
  44065: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ReplayPostHog: () => IR
    });
    var AP = RP(4920),
      fP = RP(44074),
      sP = RP(44052);
    class SP {
      constructor(PP) {
        this.replay = PP, this.unsent = []
      }
      add(PP, JP) {
        this.unsent.push({
          tag: PP,
          payload: JP
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const GP = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      lP = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      wP = "redacted",
      IP = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      gP = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      jP = /\/play\//i,
      vP = /lobby|party/i;

    function yP(PP) {
      try {
        return decodeURIComponent(PP)
      } catch {
        return null
      }
    }

    function zP(PP) {
      const JP = PP.includes("%") ? yP(PP) : null;
      if (null === JP || JP === PP) return PP;
      let RP = pP(`?${JP}`).slice(1);
      return RP === JP && (RP = zP(JP)), RP === JP ? PP : encodeURIComponent(RP)
    }

    function pP(PP) {
      return PP.includes("=") || jP.test(PP) ? PP.replace(IP, ((PP, JP, RP, AP) => {
        var fP;
        const sP = (null !== (fP = yP(RP)) && void 0 !== fP ? fP : RP).toLowerCase();
        if (GP.has(sP)) return `${JP}${RP}=${wP}`;
        if (lP.has(sP) && "" !== AP) return `${JP}${RP}=<masked>`;
        const SP = zP(AP);
        return SP === AP ? PP : `${JP}${RP}=${SP}`
      })).replace(gP, `$1${wP}`) : PP
    }
    const xP = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function LP(PP, JP) {
      return xP.has(PP.toLowerCase()) ? pP(JP) : JP
    }

    function HP(PP) {
      return vP.test(PP) ? wP : pP(PP)
    }

    function ZP(PP) {
      if (PP)
        for (const [JP, RP] of Object.entries(PP)) "string" === typeof RP && (PP[JP] = pP(RP))
    }

    function nP(PP) {
      var JP;
      Array.isArray(PP.payload) && (PP.payload = (JP = PP.payload).some((PP => "string" === typeof PP && vP.test(PP))) ? [JSON.stringify(wP)] : JP.map((PP => "string" === typeof PP ? pP(PP) : PP))), Array.isArray(PP.trace) && (PP.trace = PP.trace.map((PP => "string" === typeof PP ? pP(PP) : PP)))
    }

    function DP(PP) {
      if (null === PP) return null;
      const JP = PP.properties.$snapshot_data;
      return ZP(PP.properties), ZP(PP.properties.$set), ZP(PP.properties.$set_once), ZP(PP.$set), ZP(PP.$set_once),
        function(PP) {
          if (Array.isArray(PP))
            for (const JP of PP) {
              const PP = null === JP || void 0 === JP ? void 0 : JP.data;
              if (!PP || "object" !== typeof PP) continue;
              "string" === typeof PP.href && (PP.href = pP(PP.href));
              const RP = PP.payload;
              RP && "object" === typeof RP && (JP.type === AP.e.Plugin && "string" === typeof PP.plugin && PP.plugin.includes("console") ? nP(RP) : ZP(RP))
            }
        }(JP), PP
    }
    const TP = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      hP = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      aP = new Set(["data-pad-key", "data-pad-repeat"]),
      YP = new Set(["href", "src", "srcset", "xlink:href"]),
      iP = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      WP = "img, picture, video";

    function mP(PP, JP, RP) {
      const AP = PP.toLowerCase();
      return "style" === AP ? JP.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : YP.has(AP) && "A" !== RP.tagName ? LP(PP, JP) : TP.has(AP) || hP.has(AP) || AP.startsWith("data-pad-") && !aP.has(AP) ? JP : JP.replace(/\S/g, "*")
    }

    function OP(PP) {
      if (!/^(https?:\/\/|\/)/i.test(PP)) return PP;
      let JP;
      try {
        JP = new URL(PP, "https://bloxd.invalid")
      } catch {
        return PP
      }
      const [RP = "", ...AP] = JP.pathname.split("/").slice(1), fP = `/${RP}${AP.some((PP=>""!==PP))?"/*":""}`;
      return PP.startsWith("/") ? fP : `${JP.origin}${fP}`
    }

    function rP(PP) {
      if (PP)
        for (const [JP, RP] of Object.entries(PP)) iP.has(JP) ? delete PP[JP] : "string" === typeof RP && (PP[JP] = OP(RP))
    }

    function XP(PP) {
      ! function(PP) {
        if (Array.isArray(PP))
          for (const JP of PP) {
            const PP = null === JP || void 0 === JP ? void 0 : JP.data;
            PP && "object" === typeof PP && ("string" === typeof PP.href && (PP.href = OP(PP.href)), PP.payload && "object" === typeof PP.payload && rP(PP.payload))
          }
      }(PP.properties.$snapshot_data), rP(PP.properties), "$screen" === PP.event && String(PP.properties.$screen_name).startsWith("custom: ") && (PP.properties.$screen_name = `custom: ${String(PP.properties.game_analytics_id)}`), rP(PP.properties.$set), rP(PP.properties.$set_once), rP(PP.$set), rP(PP.$set_once)
    }
    const oP = AP.k.map((PP => `.${PP}`)).join(", "),
      NP = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      cP = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function FP(PP, JP) {
      return null !== JP && void 0 !== JP && JP.closest(oP) ? PP : PP.replace(/\S/g, "*")
    }

    function kP(PP) {
      const JP = function(PP) {
        return PP.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...NP, WP].join(", "),
            maskTextSelector: "*",
            maskTextFn: PP.showsChat ? FP : null,
            maskAttributeFn: mP
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...NP, (JP = PP.ownOrigins, `img[src^="http"]${JP.map((PP=>`:not([src^="${PP}/"])`)).join("")}`)].join(", "),
            maskTextSelector: PP.showsChat ? cP : `${cP}, ${oP}`,
            maskAttributeFn: LP
          }
        };
        var JP
      }(PP);
      return {
        api_host: PP.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: PP.recordingId,
          isIdentifiedID: !1,
          sessionID: PP.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...lP],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: PP.allowAutomatedBrowsers,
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
        enable_recording_console_log: JP.enable_recording_console_log,
        before_send: JP => {
          const RP = DP(JP);
          return null === RP || (PP.anonymised && XP(RP), "$snapshot" === RP.event ? function(PP, JP) {
            const {
              $snapshot_data: RP,
              $window_id: AP
            } = PP.properties;
            try {
              JP({
                windowId: AP,
                events: RP
              })
            } catch (fP) {
              console.error("Session replay couldn't take a page recording batch.", fP)
            }
          }(RP, PP.onDomBatch) : PP.onTimelineEvent(RP)), null
        },
        disable_session_recording: !PP.recordDom,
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
          ...JP.session_recording
        }
      }
    }

    function qP() {
      return window.__PosthogExtensions__
    }
    var eP = RP(770),
      dP = RP(832);

    function KP() {
      var PP;
      const JP = navigator,
        RP = new Date;
      return {
        local_hour: RP.getHours(),
        local_weekday: RP.getDay(),
        ...JP.hardwareConcurrency ? {
          cpu_cores: JP.hardwareConcurrency
        } : {},
        ...JP.deviceMemory ? {
          device_memory_gb: JP.deviceMemory
        } : {},
        ...null !== (PP = JP.connection) && void 0 !== PP && PP.effectiveType ? {
          network_type: JP.connection.effectiveType
        } : {}
      }
    }

    function BP(PP) {
      var JP;
      const RP = PP.tags;
      return {
        panel_entry_reason: null !== (JP = RP.recording_reason) && void 0 !== JP ? JP : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === RP.sample_rate ? {} : {
          panel_entry_sample_rate: RP.sample_rate
        }
      }
    }

    function QP(PP, JP) {
      return {
        recording_id: PP.recordingId,
        recording_scopes: PP.scopes.join(","),
        dom_recorded: JP
      }
    }

    function CP(PP, JP) {
      const RP = {};
      for (const [AP, fP] of Object.entries(JP)) RP[`${PP}${AP}`] = fP;
      return RP
    }
    var MP = RP(1070),
      UP = RP(6401);
    class tP {
      constructor(PP) {
        this.options = PP, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(PP, JP) {
        this.evictExpired(PP, JP);
        let RP = this.buckets.get(PP);
        var AP, fP;
        (void 0 === RP || JP - RP.startMs >= this.options.windowMs) && (RP = {
          startMs: JP,
          count: 0,
          suppressed: null !== (AP = null === (fP = RP) || void 0 === fP ? void 0 : fP.suppressed) && void 0 !== AP ? AP : 0
        }, this.buckets.set(PP, RP));
        if (RP.count >= this.options.maxPerWindow) return RP.suppressed++, null;
        RP.count++;
        const sP = RP.suppressed;
        return RP.suppressed = 0, sP
      }
      evictExpired(PP, JP) {
        if (!(JP - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = JP;
          for (const [RP, AP] of this.buckets) {
            const fP = (JP - AP.startMs) / this.options.windowMs;
            RP !== PP && fP >= (0 === AP.suppressed ? 1 : 10) && this.buckets.delete(RP)
          }
        }
      }
    }

    function bP(PP, JP, RP) {
      const AP = new URL(PP);
      return AP.pathname = `${AP.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(JP)}`, AP.searchParams.set("timestamp", String(Math.round(RP - 5e3))), AP.toString()
    }
    class VP {
      constructor(PP) {
        this.options = PP, this.throttle = new tP({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(PP, JP) {
        const RP = Date.now(),
          AP = this.throttle.allow("logged", RP);
        var fP;
        null !== AP && this.options.captureError(PP.message || PP.name, {
          error_name: PP.name || null,
          error_fingerprint: null !== (fP = JP.fingerprint) && void 0 !== fP ? fP : null,
          suppressed_since_last: AP
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: bP(this.options.dashboardHost, this.options.getSessionId(), RP)
          } : {}
        }
      }
    }

    function EP(PP) {
      return PP < 50 ? "<50" : PP < 100 ? "50-100" : PP < 200 ? "100-200" : PP < 400 ? "200-400" : "400+"
    }
    class uP {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(PP, JP) {
        this.gamesJoined.includes(PP) || this.gamesJoined.push(PP), null === this.firstGame && (this.firstGame = {
          joinedAtMs: JP,
          leftAtMs: null
        })
      }
      gameLeft(PP) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = PP)
      }
      setFlag(PP) {
        return !this.flags.has(PP) && (this.flags.add(PP), !0)
      }
      setFpsTags(PP) {
        this.fpsTags = PP
      }
      addHitch(PP) {
        return !(PP <= this.maxHitchMs) && (this.maxHitchMs = PP, !0)
      }
      addPingSample(PP) {
        const JP = this.pingTags();
        this.pingSumMs += PP, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, PP);
        const RP = this.pingTags();
        return (null === JP || void 0 === JP ? void 0 : JP.ping_avg_bucket) !== (null === RP || void 0 === RP ? void 0 : RP.ping_avg_bucket) || (null === JP || void 0 === JP ? void 0 : JP.ping_max_bucket) !== (null === RP || void 0 === RP ? void 0 : RP.ping_max_bucket)
      }
      addUnboundKeyPresses(PP) {
        for (const [RP, AP] of PP) {
          var JP;
          this.unboundKeyPresses.set(RP, (null !== (JP = this.unboundKeyPresses.get(RP)) && void 0 !== JP ? JP : 0) + AP)
        }
      }
      setPointerDevice(PP) {
        const JP = PP !== this.pointerDevice;
        return this.pointerDevice = PP, JP
      }
      toProperties() {
        var PP;
        let JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (PP = this.gamesJoined[0]) && void 0 !== PP ? PP : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(JP),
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
        let PP = 0,
          JP = "",
          RP = 0;
        for (const [AP, fP] of this.unboundKeyPresses) PP += fP, (fP > RP || fP === RP && AP < JP) && (JP = AP, RP = fP);
        return {
          unbound_key_presses: PP,
          top_unbound_key: JP
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: EP(this.pingSumMs / this.pingSamples),
          ping_max_bucket: EP(this.maxPingMs)
        }
      }
      isQuickQuit(PP) {
        var JP;
        if (null === this.firstGame) return !1;
        const RP = null !== (JP = this.firstGame.leftAtMs) && void 0 !== JP ? JP : PP;
        return null !== RP && RP - this.firstGame.joinedAtMs < AP.s
      }
    }
    var PJ = RP(433),
      JJ = RP(784),
      RJ = RP(457),
      AJ = RP(1316),
      fJ = RP(779),
      sJ = RP(4952),
      SJ = RP(16),
      GJ = RP(2404),
      lJ = RP(23),
      wJ = RP(1637),
      IJ = RP(1554),
      gJ = RP(1847),
      jJ = RP(2786),
      vJ = RP(1993),
      yJ = RP(44039),
      zJ = RP(115),
      pJ = RP(44033),
      xJ = RP(1571);
    class LJ {
      constructor(PP, JP, RP) {
        this.replay = PP, this.quitContext = JP, this.flows = RP, this.errorThrottle = new tP({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new tP({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (PP => {
            const JP = PP.error;
            this.captureError("error", PP.message, PP.filename ? `${PP.filename}:${PP.lineno}:${PP.colno}` : null, JP instanceof Error ? JP.name : null, (0, pJ.c)(PP))
          })), window.addEventListener("unhandledrejection", (PP => {
            const JP = PP.reason;
            this.captureError("unhandled_rejection", JP instanceof Error ? JP.message : String(JP), null, JP instanceof Error ? JP.name : null, (0, pJ.c)(PP))
          })), lJ.m.subscribe("unrecoverableError", (PP => {
            this.captureError("unrecoverable", PP, null, null, !0)
          })),
          function(PP) {
            var JP, RP;
            if ("undefined" === typeof PerformanceObserver || null === (JP = null === (RP = PerformanceObserver.supportedEntryTypes) || void 0 === RP ? void 0 : RP.includes("long-animation-frame")) || void 0 === JP || !JP) return;
            let AP = null;
            new PerformanceObserver((JP => {
              for (const sP of JP.getEntries()) {
                var RP, fP;
                const JP = sP,
                  SP = !(null !== AP && JP.startTime - AP.endMs < 50) || JP.duration >= 3 * (null !== (RP = null === (fP = AP) || void 0 === fP ? void 0 : fP.durationMs) && void 0 !== RP ? RP : 0);
                AP = {
                  endMs: JP.startTime + JP.duration,
                  durationMs: JP.duration
                }, !document.hidden && JP.duration >= 100 && SP && PP({
                  frameMs: JP.duration,
                  mainThreadMs: (0, xJ.p)(JP)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((PP => {
            this.onFrameHitch(PP)
          }))
      }
      attachToRender() {
        var PP;
        if (this.attachedToRender) return;
        const JP = (0, IJ.U)().gameRender();
        if (null === JP) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", JP.renderer],
          ["gpu_vendor", (0, zJ.getGpuVendor)()]
        ]));
        const RP = null !== (PP = JP.contextEvents) && void 0 !== PP ? PP : JP.canvas;
        RP.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), RP.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(PP, JP, RP, fP, sP) {
        const SP = HP(JP).slice(0, 300);
        sP && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const GP = this.errorThrottle.allow(`${PP}:${SP}`, Date.now());
        null !== GP && (this.replay.captureClientError(PP, SP, {
          source: RP,
          error_name: fP,
          suppressed_since_last: GP
        }), this.replay.addReplayMarker(AP.q.error, {
          kind: PP,
          message: SP
        }))
      }
      onFrameHitch(PP) {
        let {
          frameMs: JP,
          mainThreadMs: RP
        } = PP;
        const AP = this.flows.stay;
        if (null === AP || null === AP.playableAtMs || performance.now() - AP.playableAtMs < 2e3) return;
        (0, vJ.n)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(JP));
        const fP = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== fP && this.replay.capture("frame_hitch", {
          nl: Math.round(JP),
          main_thread_ms: Math.round(RP),
          game_name_with_variation: AP.name,
          suppressed_since_last: fP
        })
      }
    }
    var HJ = RP(8584),
      ZJ = RP(445);
    class nJ {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = PP, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === JP ? 1 / 0 : PP.indexOf(JP)
      }
      reach(PP) {
        const JP = this.steps.indexOf(PP);
        if (JP > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, JP), null;
        const RP = JP === this.gateIndex ? Math.max(JP, this.heldIndex) : JP;
        return RP <= this.furthestIndex ? null : (this.furthestIndex = RP, RP)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const DJ = {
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
    class TJ {
      constructor(PP) {
        this.threshold = PP, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(PP) {
        const {
          count: JP,
          windowMs: RP
        } = this.threshold;
        if (!this.armed && PP - this.lastAtMs >= RP && (this.armed = !0), this.lastAtMs = PP, !this.armed) return !1;
        for (this.times.push(PP); this.times.length > 0 && PP - this.times[0] >= RP;) this.times.shift();
        return !(this.times.length < JP) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class hJ {
      constructor(PP) {
        this.onSignal = PP, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [JP, RP] of Object.entries(DJ)) this.bursts.set(JP, new TJ(RP))
      }
      note(PP, JP) {
        if (this.bursts.get(PP).note(JP)) {
          const {
            count: JP,
            windowMs: RP
          } = DJ[PP];
          this.signal(PP, JP, RP)
        }
      }
      checkIdle(PP) {
        let {
          nowMs: JP,
          lastInputAtMs: RP,
          pointerLocked: AP,
          playable: fP,
          visible: sP
        } = PP;
        JP - (null !== RP && void 0 !== RP ? RP : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && AP && fP && sP && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = PP && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (PP ? 1 : 0),
          frustration_signals: JP.join(",")
        }
      }
      signal(PP, JP, RP) {
        this.signalCount++, this.seen.includes(PP) || this.seen.push(PP), this.onSignal(PP, JP, RP)
      }
    }
    const aJ = HJ.g.indexOf("first_input"),
      YJ = HJ.g.indexOf("first_move"),
      iJ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class WJ {
      constructor(PP, JP, RP) {
        this.replay = PP, this.quitContext = JP, this.deps = RP, this.ladder = new nJ(HJ.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new tP({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new SP(PP), this.frustration = new hJ(((PP, JP, RP) => {
          this.onFrustration(PP, JP, RP)
        })), JP.setFlowProperties((PP => this.quitProperties(PP)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var PP;
        this.reachStep("page_loaded"), lJ.m.subscribe("sessionReplayStayOpened", (PP => {
          this.resendStay(PP)
        })), lJ.m.subscribe("pointerLockUpdate", (PP => {
          this.pointerLockChanged(PP)
        })), lJ.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), lJ.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), lJ.m.subscribe("controlsTutorialShown", (PP => {
          this.controlsTutorialShown(PP)
        })), lJ.m.subscribe("showShopTouchTutorial", (PP => {
          !1 !== PP && this.controlsTutorialShown("shop")
        })), lJ.m.subscribe("appManagerUpdated|openInGameMenuName", (PP => {
          this.inGameMenuChanged(PP)
        })), lJ.m.subscribe("appManagerUpdated|openEverythingMenuName", (PP => {
          this.everythingMenuChanged(PP)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (PP = (0, yJ.e)()) || void 0 === PP || PP.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(PP, JP, RP) {
        const AP = RP && JP === this.lastGameName;
        this.lastGameName = JP, this.stopWatchingMoves();
        const fP = {
          name: JP,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new nJ(HJ.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = fP, this.reachStayStep("joined"), PP >= 2 && !AP && this.reachStep("second_game"), fP
      }
      gamePlayable() {
        const PP = this.currentStay;
        null !== PP && (PP.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const PP = this.currentStay;
        null === PP || null === PP.playableAtMs || PP.ladder.furthestStepIndex >= aJ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      cg() {
        var PP, JP, RP;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (PP = this.quitContext.getLastInputAtMs()) && void 0 !== PP ? PP : 0, null !== (JP = null === (RP = this.currentStay) || void 0 === RP ? void 0 : RP.playableAtMs) && void 0 !== JP ? JP : 0),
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
          input: iJ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(PP) {
        null !== PP && this.menuOpened(PP, "inventory" === PP ? "first_inventory_open" : null)
      }
      everythingMenuChanged(PP) {
        const JP = null === this.everythingMenu;
        this.everythingMenu = PP, null !== PP && (this.menuOpened(PP, PP === ZJ.r.SETTINGS ? "first_settings_open" : null), PP === ZJ.r.SETTINGS && JP && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(PP) {
        PP ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(PP) {
        const JP = `controls_tutorial_${PP}`;
        this.activations.has(JP) || (this.activations.add(JP), this.replay.capture("controls_tutorial_shown", {
          tutorial: PP,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const PP = this.currentStay;
        null !== PP && PP.unboundKeyPresses < HJ.h && (PP.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: PP.unboundKeyPresses
        }))
      }
      noteFrustration(PP) {
        this.frustration.note(PP, this.deps.now())
      }
      quitProperties(PP) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(PP),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var PP;
        return {
          furthest_step: null !== (PP = this.ladder.furthest) && void 0 !== PP ? PP : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(PP) {
        null !== this.ladder.reach(PP) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(AP.q.step, {
          step: HJ.d.indexOf(PP)
        }))
      }
      resendStay(PP) {
        const JP = this.currentStay;
        var RP;
        null !== JP && JP.name === PP && this.deps.publishStayProgress({
          furthestStep: null !== (RP = JP.ladder.furthest) && void 0 !== RP ? RP : void 0,
          unboundKeyPresses: JP.unboundKeyPresses
        })
      }
      reachStayStep(PP) {
        var JP;
        const RP = null === (JP = this.currentStay) || void 0 === JP ? void 0 : JP.ladder;
        void 0 !== RP && null !== RP.reach(PP) && this.deps.publishStayProgress({
          furthestStep: RP.furthest
        })
      }
      menuOpened(PP, JP) {
        this.replay.capture("menu_opened", {
          menu: PP
        }), null !== JP && this.activate(JP)
      }
      activate(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(PP) || (this.activations.add(PP), this.replay.capture(PP, {
          ...JP,
          ...this.timing()
        }))
      }
      timing() {
        var PP, JP;
        const RP = this.deps.now(),
          AP = null !== (PP = null === (JP = this.currentStay) || void 0 === JP ? void 0 : JP.playableAtMs) && void 0 !== PP ? PP : null;
        return {
          ms_since_page_load: Math.round(RP),
          ms_since_playable: null === AP ? null : Math.round(RP - AP)
        }
      }
      onFrustration(PP, JP, RP) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(AP.q.frustration, {
          signal: HJ.f.indexOf(PP)
        });
        const fP = this.frustrationThrottle.allow(PP, Date.now());
        null !== fP && this.replay.capture("frustration_signal", {
          signal: PP,
          count: JP,
          window_ms: RP,
          suppressed_since_last: fP
        })
      }
      watchMoves() {
        var PP, JP;
        if (0 === this.moveSubscriptions.length && (null !== (PP = null === (JP = this.currentStay) || void 0 === JP ? void 0 : JP.ladder.furthestStepIndex) && void 0 !== PP ? PP : 1 / 0) < YJ) {
          const PP = () => {
            this.moved()
          };
          this.moveSubscriptions = [lJ.m.subscribe("usedKeyboard", PP), lJ.m.subscribe("stickMoved", PP)]
        }
      }
      stopWatchingMoves() {
        for (const PP of this.moveSubscriptions) lJ.m.unsubscribe(PP);
        this.moveSubscriptions = []
      }
    }
    const mJ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      OJ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function rJ(PP) {
      var JP;
      return null !== (JP = OJ.find((JP => PP.includes(JP)))) && void 0 !== JP ? JP : "none"
    }

    function XJ(PP, JP, RP) {
      return null !== PP && JP - PP < RP
    }
    class oJ {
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
      setFlowProperties(PP) {
        this.flowProperties = PP
      }
      noteInput(PP) {
        this.history.lastInputAtMs = PP
      }
      noteHitch(PP) {
        this.history.lastHitchAtMs = PP
      }
      noteDeath(PP) {
        this.history.lastDeathAtMs = PP
      }
      noteError(PP) {
        this.history.lastErrorAtMs = PP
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
      noteAdFinished(PP) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = PP
      }
      noteLoadStep(PP) {
        this.lastLoadStep = PP
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(PP) {
        const JP = function(PP, JP) {
            var RP, AP;
            const fP = [];
            return XJ(JP.lastHitchAtMs, PP.nowMs, 15e3) && fP.push("quit_after_hitch"), XJ(JP.lastDeathAtMs, PP.nowMs, 15e3) && fP.push("quit_after_death"), PP.loading ? fP.push("quit_during_load") : "page" !== PP.quitFrom || PP.inGame && !PP.menuOpen || fP.push("quit_in_menu"), XJ(null !== (RP = JP.lastInputAtMs) && void 0 !== RP ? RP : 0, PP.nowMs, 6e4) || fP.push("quit_idle"), (!0 === JP.adPlaying || XJ(null !== (AP = JP.lastAdFinishedAtMs) && void 0 !== AP ? AP : null, PP.nowMs, 3e4)) && fP.push("quit_after_ad"), fP
          }(PP, this.history),
          RP = function(PP, JP) {
            var RP;
            return XJ(JP.lastDeathAtMs, PP, 1e4) || XJ(null !== (RP = JP.lastErrorAtMs) && void 0 !== RP ? RP : null, PP, 1e4)
          }(PP.nowMs, this.history),
          AP = {
            quit_from: PP.quitFrom,
            in_game: PP.inGame,
            quit_reasons: JP.join(","),
            quit_reason: rJ(JP),
            rage_quit: RP,
            ...this.flowProperties(RP)
          };
        var fP;
        JP.includes("quit_during_load") && (AP.last_load_step = null !== (fP = this.lastLoadStep) && void 0 !== fP ? fP : "none");
        null !== PP.gameName && (AP.game_name_with_variation = PP.gameName, AP.game_name = (0, RJ.ec)(PP.gameName));
        for (const sP of mJ) AP[sP] = JP.includes(sP);
        return {
          reasons: JP,
          properties: AP
        }
      }
    }
    class NJ {
      constructor(PP) {
        this.deps = PP, this.quitContext = new oJ, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(PP) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", PP)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(PP) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: PP
        })
      }
      gameLeft(PP) {
        const JP = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          RP = this.switching,
          AP = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === PP) return;
        if (RP || (this.loading = !1), JP) return void this.quitContext.forgetGame();
        const fP = this.quitContext.quit({
          quitFrom: "game",
          gameName: PP,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: AP,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), RP ? this.captureSwitch(fP) : this.startPendingQuit(fP)
      }
      gameReplayOpened(PP) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(PP), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: PP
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
      pageHidden(PP) {
        if (this.exited) return;
        this.exited = !0;
        const JP = this.pendingQuit;
        null !== JP && (clearTimeout(JP.timer), this.pendingQuit = null, this.deps.onGameQuit(JP.quit), this.deps.captureOnExit("quit_context", JP.quit.properties, JP.atEpochMs));
        const RP = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          AP = this.quitContext.quit(RP);
        this.inGame && this.deps.onGameQuit(AP), this.deps.captureOnExit("quit_context", {
          ...PP,
          ...AP.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(PP) {
        this.resolvePendingQuitAsSwitch();
        const JP = {
          quit: PP,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === JP && (this.pendingQuit = null, this.deps.onGameQuit(PP), this.deps.capture("quit_context", PP.properties, JP.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = JP
      }
      resolvePendingQuitAsSwitch() {
        const PP = this.pendingQuit;
        null !== PP && (clearTimeout(PP.timer), this.pendingQuit = null, "string" === typeof PP.quit.properties.game_name_with_variation && this.captureSwitch(PP.quit))
      }
      captureSwitch(PP) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: PP.properties.game_name_with_variation,
          from_game_name: PP.properties.game_name,
          after_death: PP.reasons.includes("quit_after_death"),
          after_hitch: PP.reasons.includes("quit_after_hitch")
        })
      }
    }
    var cJ = RP(8600);
    class FJ {
      constructor(PP) {
        this.replay = PP, this.pointerLockThrottle = new tP({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(PP) {
        PP.onUnboundKey((PP => {
          this.onUnboundKey(PP)
        })), PP.onPointerLock((PP => {
          const JP = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== JP && this.replay.capture("pointer_lock_changed", {
            locked: PP,
            in_game: "inGame" === SJ.e.get("gameState"),
            menu_open: (0, vJ.n)(),
            suppressed_since_last: JP
          })
        })), lJ.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(PP) {
        var JP, RP;
        const AP = (0, wJ.c)().gameNameWithVariation;
        AP !== this.game && (this.flush(!1), this.game = AP);
        const fP = null !== (JP = (0, cJ.g)(PP)) && void 0 !== JP ? JP : PP;
        this.counts.set(fP, (null !== (RP = this.counts.get(fP)) && void 0 !== RP ? RP : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(PP) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const JP = (RP = this.counts, [...RP].sort(((PP, JP) => JP[1] - PP[1] || (PP[0] < JP[0] ? -1 : 1))));
        var RP;
        let AP = 0;
        for (const [, sP] of JP) AP += sP;
        const fP = {
          key_counts: Object.fromEntries(JP),
          keys: JP.map((PP => {
            let [JP] = PP;
            return JP
          })).join(","),
          top_key: JP[0][0],
          presses: AP,
          game_name: null === this.game ? null : (0, RJ.ec)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), PP ? this.replay.captureOnExit("unbound_keys", fP) : this.replay.capture("unbound_keys", fP)
      }
    }
    var kJ = RP(756);

    function qJ(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = kJ.p[PP]) || void 0 === RP ? void 0 : RP.toLowerCase()) && void 0 !== JP ? JP : String(PP)
    }
    class eJ {
      constructor(PP, JP) {
        this.replay = PP, this.quitContext = JP, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(PP) {
        if (this.steps.has(PP)) return;
        const JP = performance.now();
        this.steps.set(PP, JP);
        const RP = qJ(PP);
        this.quitContext.noteLoadStep(RP), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: RP,
          step_number: PP,
          ms_since_page_load: Math.round(JP),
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
        let PP = null,
          JP = null;
        for (const [AP, fP] of [...this.steps].sort(((PP, JP) => PP[1] - JP[1]))) null !== JP && (null === PP || fP - JP > PP.ms) && (PP = {
          step: AP,
          ms: fP - JP
        }), JP = fP;
        const RP = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: RP,
          slowest_load_step: null === PP ? null : qJ(PP.step),
          slowest_load_step_ms: null === PP ? null : Math.round(PP.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var dJ = RP(805);
    class KJ {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(PP) {
        if (this.events++, 0 !== PP.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: JP,
            deltaY: RP
          } = PP;
          0 === JP || 0 === RP || PP.shiftKey || this.diagonals++, 0 !== RP && this.addPixelStep(Math.abs(RP))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(PP) {
        this.pixelEvents++, 0 === this.notch && PP >= 10 && (this.notch = PP), (PP >= 2 && PP === this.previousDelta || this.isWholeNotches(PP)) && this.mouseLikeEvents++, this.previousDelta = PP
      }
      isWholeNotches(PP) {
        if (0 === this.notch || PP < 10) return !1;
        const JP = PP > this.notch ? PP / this.notch : this.notch / PP;
        return Math.abs(JP - Math.round(JP)) < .02
      }
      decide() {
        const PP = this.pixelEvents >= 20,
          JP = this.sawPinchGesture || this.diagonals > 0,
          RP = this.sawPinchGesture || this.diagonals >= 3 || PP && this.mouseLikeEvents <= .3 * this.pixelEvents,
          AP = this.lineEvents >= 3 || PP && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return RP && this.lineEvents > 0 || AP && JP ? "unknown" : RP ? "touchpad" : AP ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class BJ {
      constructor(PP) {
        this.replay = PP, this.classifier = new KJ, this.listening = new AbortController
      }
      start() {
        const PP = (0, dJ.b)();
        if ("touchOnly" === PP) return;
        const JP = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (PP => {
          this.settle(this.classifier.addWheel(PP))
        }), JP), "mouseOnly" === PP && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), JP)
      }
      settle(PP) {
        null !== PP && (this.listening.abort(), this.replay.setPointerDevice(PP))
      }
    }
    const QJ = ["keydown", "pointerdown", "touchstart"];

    function CJ() {
      return performance.getEntriesByType("navigation")[0]
    }
    class MJ {
      constructor(PP) {
        this.replay = PP, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(PP) {
            var JP;
            let RP = !1;
            const AP = (JP, AP, fP) => {
              RP || (RP = !0, PP(JP, AP, fP))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (JP = PerformanceObserver.supportedEntryTypes) && void 0 !== JP && JP.includes("first-input")) {
              const PP = new PerformanceObserver((JP => {
                const [RP] = JP.getEntries();
                PP.disconnect(), AP(RP.name, RP.startTime, !0)
              }));
              return void PP.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const fP = new AbortController,
              sP = PP => {
                fP.abort(), AP(PP.type, PP.timeStamp, !1)
              };
            for (const SP of QJ) window.addEventListener(SP, sP, {
              capture: !0,
              passive: !0,
              signal: fP.signal
            })
          }(((PP, JP, RP) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", PP],
              ["ms_since_page_load", Math.round(JP)],
              ["buffered", RP]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(PP, JP) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", PP],
          ["ms_since_playable", Math.round(performance.now() - JP)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const PP = CJ(),
          JP = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: PP ? Math.round(PP.responseStart) : null,
          first_contentful_paint_ms: JP ? Math.round(JP.startTime) : null,
          dom_content_loaded_ms: null !== PP && void 0 !== PP && PP.domContentLoadedEventEnd ? Math.round(PP.domContentLoadedEventEnd) : null,
          transfer_kb: PP ? Math.round(PP.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const RP = () => {
          var PP, JP;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (PP = null === (JP = CJ()) || void 0 === JP ? void 0 : JP.loadEventStart) && void 0 !== PP ? PP : performance.now())
          })
        };
        "complete" === document.readyState ? RP() : window.addEventListener("load", RP, {
          once: !0
        })
      }
    }
    class UJ {
      constructor(PP, JP) {
        this.replay = PP, this.quitContext = JP, this.settings = SJ.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        lJ.m.subscribe("purchaseStarted", (PP => {
          let {
            product: JP
          } = PP;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: JP
          })
        })), lJ.m.subscribe("purchaseEnded", (PP => {
          let {
            outcome: JP
          } = PP;
          this.replay.capture("purchase_ended", {
            outcome: JP
          })
        })), lJ.m.subscribe("adRequested", (PP => {
          let {
            adKind: JP,
            provider: RP
          } = PP;
          this.adRequest = {
            adKind: JP,
            provider: RP,
            atMs: performance.now()
          }
        })), lJ.m.subscribe("appManagerUpdated|soundOnFromAd", (PP => {
          PP && null !== this.playingAd ? this.onAdFinished() : PP || null !== this.playingAd || this.onAdStarted()
        })), lJ.m.subscribe("appManagerUpdated|clientEscMenuOptions", (PP => {
          SJ.e.isApplyingDefaults ? this.settings = PP : this.onSettingsChanged(PP)
        }))
      }
      onAdStarted() {
        var PP, JP;
        const RP = performance.now(),
          AP = null !== this.adRequest && RP - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (PP = null === AP || void 0 === AP ? void 0 : AP.adKind) && void 0 !== PP ? PP : "unknown",
          provider: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.provider) && void 0 !== JP ? JP : null,
          startedAtMs: RP
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, RP))
      }
      onAdFinished() {
        const PP = performance.now(),
          JP = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(PP), this.replay.capture("ad_finished", {
          ...this.adProperties(JP, PP),
          ad_ms: Math.round(PP - JP.startedAtMs)
        })
      }
      adProperties(PP, JP) {
        return {
          ad_kind: PP.ad_kind,
          provider: PP.provider,
          minutes_since_page_load: Math.floor(JP / 6e4),
          in_game: "inGame" === SJ.e.get("gameState")
        }
      }
      onSettingsChanged(PP) {
        Object.assign(this.pendingSettings, function(PP, JP) {
          const RP = {};
          for (const AP of Object.keys(JP)) PP[AP] !== JP[AP] && (RP[AP] = JP[AP]);
          return RP
        }(this.settings, PP)), this.settings = PP, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function tJ(PP) {
      switch ((0, PJ.B)(PP)) {
        case JJ.b.DISCORD_GUILD:
          return "discord_guild";
        case JJ.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, PJ.O)(PP) ? "public" : "private"
      }
    }
    class bJ {
      constructor(PP) {
        this.replay = PP, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new MJ(PP), this.leaves = new NJ({
          capture: (JP, RP, AP) => {
            void 0 === AP ? PP.capture(JP, RP) : PP.captureAt(JP, RP, AP)
          },
          captureOnExit: (JP, RP, AP) => {
            PP.captureOnExit(JP, RP, AP)
          },
          onGameQuit: PP => {
            let {
              reasons: JP,
              properties: RP
            } = PP;
            const AP = RP.game_name_with_variation;
            lJ.m.lg("sessionReplayGameQuit", {
              reasons: JP,
              gameName: "string" === typeof AP ? AP : null
            })
          },
          isMenuOpen: vJ.n,
          isJoinAbandoned: jJ.f,
          now: () => performance.now()
        }), this.joinLoad = new eJ(PP, this.leaves.quitContext), this.flows = function(PP, JP) {
          return new WJ(PP, JP, {
            now: () => performance.now(),
            isTouchScreen: () => SJ.e.get("isTouchScreen"),
            getInputDevice: () => SJ.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: PP => {
              lJ.m.lg("sessionReplayStayProgress", PP)
            }
          })
        }(PP, this.leaves.quitContext), this.health = new LJ(PP, this.leaves.quitContext, this.flows)
      }
      start() {
        const PP = (0, yJ.e)(),
          JP = new FJ(this.replay);
        null !== PP && JP.start(PP), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const RP = SJ.e.get("gameState");
        "inGame" === RP ? this.joinConnectedGame() : "loadingScreen" !== RP && "findingLobby" !== RP || this.leaves.joinStarted(), this.subscribeToGameFlow(), new UJ(this.replay, this.leaves.quitContext).start(), new BJ(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, IJ.K)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.nH()
        }), 1e3), window.addEventListener("pagehide", (() => {
          JP.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (PP => {
          PP.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const PP = PP => {
          var JP, RP;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(PP.timeStamp), this.flows.input();
          const AP = null !== (JP = null === (RP = this.flows.stay) || void 0 === RP ? void 0 : RP.playableAtMs) && void 0 !== JP ? JP : null;
          this.pageEvents.firstInGameInputSent || null === AP || this.pageEvents.onFirstInGameInput(PP.type, AP)
        };
        for (const JP of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(JP, PP, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        lJ.m.subscribe("joinedGame", (PP => {
          let {
            gameNameWithVariation: JP,
            lobbyName: RP
          } = PP;
          (0, jJ.f)() || this.onJoinedGame(JP, RP)
        })), lJ.m.subscribe("leaveGame", (() => {
          var PP, JP;
          const RP = null !== (PP = null === (JP = this.flows.stay) || void 0 === JP ? void 0 : JP.name) && void 0 !== PP ? PP : null;
          this.onLeftGame(), this.leaves.gameLeft(RP)
        })), lJ.m.subscribe("replayViewer|replayLoaded", (() => {
          const PP = this.flows.stay;
          null !== PP && (this.onLeftGame(), this.leaves.gameReplayOpened(PP.name))
        })), lJ.m.subscribe("matchmakeAndPlayStepCompleted", (PP => {
          let {
            step: JP
          } = PP;
          this.joinLoad.stepCompleted(JP)
        })), lJ.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), lJ.m.subscribe("joinFailed", (PP => {
          let {
            step: JP,
            severity: RP
          } = PP;
          this.leaves.joinFailed({
            step: JP,
            severity: RP,
            game_name_with_variation: (0, wJ.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), lJ.m.subscribe("kickedForAfk", (() => {
          var PP, JP;
          this.leaves.kickedForAfk(null !== (PP = null === (JP = this.flows.stay) || void 0 === JP ? void 0 : JP.name) && void 0 !== PP ? PP : null)
        })), lJ.m.subscribe("unwantedLeftGame", (PP => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: PP.reason,
            can_reconnect: PP.canReconnect,
            automatically_reconnect: PP.automaticallyReconnect,
            requires_refresh: PP.requiresRefresh
          })
        })), lJ.m.subscribe("appManagerUpdated|gameState", (PP => {
          "loadingScreen" === PP ? this.leaves.joinStarted() : "findingLobby" === PP ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: SJ.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === PP ? this.onPlayable() : "landingPage" === PP && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), lJ.m.subscribe("appManagerUpdated|gameEntrySource", (PP => {
          "autoReconnect" !== PP && "manualReconnect" !== PP || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === PP
          })
        })), lJ.m.subscribe("sessionReplayPlayerKill", (PP => {
          let {
            killstreak: JP
          } = PP;
          this.replay.capture("player_kill", {
            killstreak: JP
          })
        }))
      }
      onPlayable() {
        (0, jJ.f)() || (0, wJ.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, wJ.d)()) return;
        const {
          gameNameWithVariation: PP,
          lobbyName: JP
        } = (0, wJ.c)();
        null !== PP && null !== JP ? this.onJoinedGame(PP, JP) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(PP, JP) {
        this.replay.takeFullSnapshot();
        const RP = (0, PJ.O)(JP),
          AP = SJ.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, PP, "autoReconnect" === AP || "manualReconnect" === AP), "inGame" === SJ.e.get("gameState") && this.flows.gamePlayable();
        const fP = gJ.clientSidePartyStateManager.getPartyInformation(),
          sP = {
            game_name: (0, RJ.ec)(PP),
            game_name_with_variation: PP,
            game_number: this.gamesJoined,
            game_analytics_id: (0, AJ.f)(PP, RP),
            is_custom_game: (0, fJ.o)(PP),
            lobby_type: tJ(JP),
            in_party: null !== fP,
            party_size: null === fP ? 0 : fP.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(PP, sP), this.replay.capture("game_joined", {
          ...sP,
          entry_source: AP
        }), this.replay.capture("$screen", {
          $screen_name: sP.is_custom_game ? `custom: ${sP.game_analytics_id}` : sP.game_name
        }), this.subscribeToDeaths(PP)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const PP = this.flows.stay;
        null !== PP && (this.replay.capture("game_left", {
          game_name_with_variation: PP.name,
          duration_ms: Date.now() - PP.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(PP) {
        this.unsubscribeDeaths();
        let JP = !0;
        this.unsubscribeDeaths = GJ.gameBridge.subscribe("localPlayerAliveSet", (RP => {
          const fP = JP && !RP;
          if (JP = RP, fP) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [JP, RP, fP] = GJ.gameBridge.lookup("localPos", null), sP = {
              x: Math.round(JP),
              y: Math.round(RP),
              z: Math.round(fP)
            }, SP = this.flows.stay, GP = null === SP ? {} : {
              death_number: ++SP.deaths,
              seconds_since_join: Math.round((Date.now() - SP.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...sP,
              game_name_with_variation: PP,
              ...GP
            }), this.replay.addReplayMarker(AP.q.death, sP)
          }
        }))
      }
      nH() {
        this.health.attachToRender();
        const PP = performance.now(),
          JP = PP - this.lastTickMs,
          RP = JP <= 5e3,
          fP = this.flows.stay;
        if (null !== fP && null !== fP.playableAtMs && !document.hidden && RP && fP.visiblePlayedMs < 6e4 && (fP.visiblePlayedMs += JP, fP.visiblePlayedMs >= 6e4)) {
          const JP = Math.round(PP);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: fP.name,
            ms_since_page_load: JP,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: JP
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.cg();
        const sP = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(sP && RP && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / JP : null);
        const SP = sP ? sJ.e.getLastColyseusPingMs() : null;
        var GP;
        (null !== SP && this.replay.addPingSample(SP), this.framesThisTick = 0, this.lastTickMs = PP, this.ticks++, this.ticks % 2 === 0) && (sP && (this.inputSinceActiveMarker || !0 === (null === (GP = (0, yJ.e)()) || void 0 === GP ? void 0 : GP.isHeld())) && this.replay.addReplayMarker(AP.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var VJ = RP(43991),
      EJ = RP(1471),
      uJ = RP(1453),
      PR = RP(43997),
      JR = RP(44082);

    function RR(PP) {
      return PP.map((PP => {
        let {
          event: JP
        } = PP;
        return JP.uuid
      }))
    }

    function AR(PP) {
      return PP.length + 64
    }
    async function fR() {
      return new Response("{}")
    }

    function sR(PP, JP, RP, AP) {
      return PR.g.fetch(PP, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: JP,
        signal: (0, EJ.y)(3e4)
      }, RP, void 0, AP)
    }
    class SR {
      constructor(PP) {
        var JP, RP, AP, fP;
        let sP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = PP, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (JP = sP.url) && void 0 !== JP ? JP : `${uJ.clientSideServerUrls.indexUrl}${VJ.o}`, this.post = null !== (RP = sP.post) && void 0 !== RP ? RP : sR, this.isHidden = null !== (AP = sP.isHidden) && void 0 !== AP ? AP : () => "hidden" === document.visibilityState, this.journal = null !== (fP = sP.journal) && void 0 !== fP ? fP : null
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
      add(PP) {
        var JP;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const RP = function(PP) {
            const JP = {
              ...PP.properties
            };
            return void 0 !== PP.$set && (JP.$set = {
              ...PP.properties.$set,
              ...PP.$set
            }), void 0 !== PP.$set_once && (JP.$set_once = {
              ...PP.$set_once,
              ...PP.properties.$set_once
            }), void 0 !== PP.$unset && (JP.$unset = PP.$unset), {
              uuid: PP.uuid,
              event: PP.event,
              timestampMs: PP.timestamp.getTime(),
              properties: JSON.stringify(JP)
            }
          }(PP),
          AP = (0, PR.i)(JSON.stringify(RP));
        RP.properties.length > VJ.m || RP.event.length > VJ.i || AR(this.uploadToken) + AP > VJ.c ? console.warn(`Session replay timeline event ${RP.event.slice(0,VJ.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: RP,
          bytes: AP,
          attempts: 0
        }), null === (JP = this.journal) || void 0 === JP || JP.timelineQueued(RP), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((PP, JP) => PP.event.timestampMs - JP.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const PP = this.takeBatch();
          this.refusedTokens.has(PP.uploadToken) ? this.settle(PP, PP.events) : this.send(PP, this.unloading || this.isHidden())
        }
      }
      settle(PP, JP) {
        var RP;
        PP.journalled && JP.length > 0 && (null === (RP = this.journal) || void 0 === RP || RP.timelineSettled(RR(JP)))
      }
      rejournal(PP, JP) {
        if (!PP.journalled) {
          PP.journalled = !0;
          for (const {
              event: PP
            }
            of JP) {
            var RP;
            null === (RP = this.journal) || void 0 === RP || RP.timelineQueued(PP)
          }
        }
      }
      trimToCap() {
        var PP;
        let JP = this.retries.length + this.queue.length - 1e3;
        if (JP <= 0) return void(this.overflowWarned = !1);
        const RP = Math.min(JP, this.retries.length),
          AP = this.retries.splice(0, RP);
        JP -= RP, AP.push(...this.queue.splice(0, JP)), null === (PP = this.journal) || void 0 === PP || PP.timelineSettled(RR(AP)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const PP = this.queue.shift(),
          JP = [PP];
        let RP = AR(PP.uploadToken) + PP.bytes;
        for (; this.queue.length > 0 && JP.length < VJ.g && this.queue[0].uploadToken === PP.uploadToken && RP + this.queue[0].bytes <= 32768;) {
          const PP = this.queue.shift();
          JP.push(PP), RP += PP.bytes
        }
        return {
          uploadToken: PP.uploadToken,
          events: JP,
          journalled: !0
        }
      }
      async send(PP, JP) {
        const RP = await this.sendOnce(PP, JP ? JP => {
          JP ? (this.settle(PP, PP.events), PP.journalled = !1) : this.rejournal(PP, PP.events)
        } : void 0);
        if ("refused" === RP && this.refusedTokens.add(PP.uploadToken), "retryLater" !== RP) return void this.settle(PP, PP.events);
        const AP = [],
          fP = [];
        for (const sP of PP.events)(++sP.attempts < 3 ? AP : fP).push(sP);
        fP.length > 0 && (this.settle(PP, fP), console.error(`Session replay timeline: dropped ${fP.length} events after 3 attempts.`)), this.rejournal(PP, AP), this.retries.push(...AP), this.trimToCap()
      }
      async sendOnce(PP, JP) {
        const RP = {
            uploadToken: PP.uploadToken,
            sentAtMs: Date.now(),
            events: PP.events.map((PP => PP.event))
          },
          AP = JSON.stringify(RP);
        let fP, sP;
        try {
          fP = await this.post(this.url, AP, (0, PR.i)(AP), JP), sP = await (0, JR.e)(fP)
        } catch (SP) {
          return console.warn("Session replay timeline upload failed.", SP), "retryLater"
        }
        return "dropped" === sP.outcome ? console.error(`Session replay timeline upload failed with ${fP.status}; dropped ${PP.events.length} events.`) : "refused" === sP.outcome && console.warn(`Session replay timeline refused: ${sP.reason}; dropping this recording's events.`), sP.outcome
      }
    }
    var GR = RP(43972),
      lR = RP(6371),
      wR = RP(1556);
    class IR {
      constructor(PP) {
        var JP;
        this.tags = new uP, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new SP(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: RP
        } = PP;
        this.onDomBatch = PP.onDomBatch;
        const GP = null !== PP.onDomBatch;
        GP && this.patchRecorder(), this.timeline = new SR(RP.uploadToken, PP.dryRun ? {
            post: fR
          } : {
            journal: PP.timelineJournal
          }), this.timeline.start(),
          function(PP) {
            const JP = {
                supportedCompression: [fP.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              RP = window;
            RP._POSTHOG_REMOTE_CONFIG = {
              ...RP._POSTHOG_REMOTE_CONFIG,
              [PP]: {
                config: JP
              }
            }
          }(PP.posthog.projectApiKey), fP.h.init(PP.posthog.projectApiKey, kP({
            apiHost: PP.posthog.apiHost,
            recordingId: RP.recordingId,
            recordDom: GP,
            ownOrigins: [window.location.origin, new URL(uJ.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: RP.anonymised,
            showsChat: (0, AP.A)(RP),
            allowAutomatedBrowsers: (0, lR.c)((0, lR.i)(), !1),
            onTimelineEvent: PP => {
              this.timeline.add(PP), "$pageview" === PP.event && PP.properties.$current_url && this.addReplayMarker("$pageview", {
                href: PP.properties.$current_url
              })
            },
            onDomBatch: PP => {
              this.takeDomBatch(PP)
            }
          })), GP && fP.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = RP.recordingId, fP.h.onSessionId((PP => {
            PP !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${PP} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(PP, JP) {
            const {
              recording: RP
            } = PP, AP = {
              ...RP.tags,
              site_used: dP.siteUsed,
              subsite_used: null !== dP.subsiteUsed && void 0 !== dP.subsiteUsed ? dP.subsiteUsed : "",
              is_iframed: dP.isIframed,
              entry_path: location.pathname,
              ...KP(),
              ...QP(RP, JP),
              client_build: eP.c
            };
            fP.h.register(AP), null !== PP.videoStatus && fP.h.register({
              replay_video_status: PP.videoStatus
            }), fP.h.setPersonProperties(AP, {
              ...CP("initial_", AP),
              ...BP(RP)
            })
          }(PP, GP),
          function(PP) {
            if (PP) return;
            const JP = PP => {
                fP.h.register({
                  replay_visit_key: (0, UP.e)(PP)
                })
              },
              RP = (0, MP.peekVisitSessionId)();
            null !== RP && JP(RP), (0, MP.onVisitStarted)(JP)
          }(RP.anonymised), this.fpsMonitor = new sP.e({
            onEpisodeStarted: PP => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(PP)
              }), lJ.m.lg("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: PP => {
              this.capture("low_fps_episode", {
                duration_ms: PP.durationMs,
                min_fps: PP.minFps,
                avg_fps: PP.avgFps
              }), lJ.m.lg("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new VP({
            dashboardHost: null !== (JP = PP.posthog.dashboardHost) && void 0 !== JP ? JP : PP.posthog.apiHost,
            recordingId: RP.recordingId,
            getSessionId: () => fP.h.get_session_id(),
            domRecorded: GP,
            captureError: (PP, JP) => {
              this.captureClientError("logged", PP, JP)
            }
          }), (0, wR.annotateLoggedErrors)(((PP, JP) => this.errorLogLink.annotate(PP, JP))), new bJ(this).start()
      }
      capture(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        fP.h.capture(PP, JP)
      }
      captureAt(PP, JP, RP) {
        fP.h.capture(PP, JP, {
          timestamp: new Date(RP)
        })
      }
      captureOnExit(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        fP.h.capture(PP, JP, {
          timestamp: new Date(RP)
        })
      }
      captureClientError(PP, JP, RP) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: PP,
          message: HP(JP).slice(0, 300),
          source: null,
          error_name: null,
          ...RP
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const PP = performance.now() + 1500,
          JP = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= PP) && clearInterval(JP)
          }), 100)
      }
      setVideoStatus(PP, JP) {
        fP.h.register({
          replay_video_status: PP
        });
        const RP = "stopped_cellular" === PP ? "cellular" : "stopped_error" === PP ? "error" : null;
        null !== RP ? (this.capture("replay_video_stopped", {
          reason: RP,
          detail: null === JP ? null : HP(JP).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: RP
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(PP, JP) {
        this.heldMarkers.add(AP.q.videoPaused, {
          paused: PP,
          grabMs: Math.round(10 * JP) / 10
        })
      }
      stopDomRecording() {
        fP.h.stopSessionRecording(), fP.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), fP.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(PP) {
        null !== this.onDomBatch ? this.onDomBatch(PP) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var PP;
        return !(null === (PP = fP.h.sessionRecording) || void 0 === PP || !PP.started) && (qP().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const PP = qP().rrwebPlugins,
            JP = PP.getRecordConsolePlugin;
          PP.getRecordConsolePlugin = () => JP({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const PP = qP().rrweb.record,
          JP = PP.takeFullSnapshot;
        PP.takeFullSnapshot = PP => {
          JP(PP), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(AP.q.clock, {
          epochMs: (0, GR.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(PP, JP) {
        this.clockMarked && PP % JP !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(PP) {
        var JP, RP;
        let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || fP.h.sessionRecordingStarted()) && null !== (JP = null === (RP = fP.h.sessionRecording) || void 0 === RP ? void 0 : RP.tryAddCustomEvent(PP, AP)) && void 0 !== JP && JP
      }
      gameJoined(PP, JP) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(JP), fP.h.register(JP), this.firstGameJoined || (this.firstGameJoined = !0, fP.h.setPersonProperties(void 0, {
          first_game_ever: JP.game_name,
          first_game_ever_with_variation: JP.game_name_with_variation,
          first_game_ever_analytics_id: JP.game_analytics_id
        })), this.tags.gameJoined(PP, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(PP) {
        this.tags.setFlag(PP) && this.updateTags()
      }
      addHitch(PP) {
        this.tags.addHitch(PP) && this.updateTags()
      }
      setSessionProperties(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        fP.h.register(PP), JP && fP.h.setPersonProperties(PP)
      }
      addPingSample(PP) {
        this.tags.addPingSample(PP) && this.updateTags()
      }
      addFpsSample(PP) {
        this.fpsMonitor.addSample(PP, Date.now());
        const JP = this.fpsMonitor.getTags();
        null !== JP && (this.tags.setFpsTags(JP), this.updateTags())
      }
      addUnboundKeyPresses(PP) {
        this.tags.addUnboundKeyPresses(PP), this.updateTags()
      }
      setPointerDevice(PP) {
        this.tags.setPointerDevice(PP) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const PP = this.tags.toProperties(),
          JP = JSON.stringify(PP);
        JP !== this.lastTagsJson && (this.lastTagsJson = JP, fP.h.register(PP), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, fP.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const PP of this.gameContextKeys) fP.h.unregister(PP);
        this.gameContextKeys = []
      }
    }
  },
  43972: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    const AP = 20;
    let fP = Date.now() - performance.now();

    function sP() {
      const PP = performance.now(),
        JP = Date.now();
      return Math.abs(JP - (PP + fP)) > AP && (fP = JP - PP), PP + fP
    }
  },
  43997: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      g: () => SP,
      i: () => sP
    });
    var AP = RP(2044);
    const fP = 32768;

    function sP(PP) {
      return (new TextEncoder).encode(PP).byteLength
    }
    const SP = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(PP, JP, RP, fP, sP) {
        if (this.inFlightBytes + RP > 49152) return await fetch(PP, JP);
        this.inFlightBytes += RP, this.countLabel(fP, 1), null === sP || void 0 === sP || sP(!0);
        const SP = () => {
          this.inFlightBytes -= RP, this.countLabel(fP, -1)
        };
        let GP;
        try {
          GP = await fetch(PP, {
            ...JP,
            keepalive: !0
          })
        } catch (wP) {
          var lP;
          if (SP(), null !== (lP = JP.signal) && void 0 !== lP && lP.aborted || (0, AP.b)()) throw wP;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", wP), null === sP || void 0 === sP || sP(!1), await fetch(PP, JP)
        }
        return SP(), GP
      }
      isInFlight(PP) {
        var JP;
        return (null !== (JP = this.inFlightLabels.get(PP)) && void 0 !== JP ? JP : 0) > 0
      }
      sendBeacon(PP, JP) {
        const RP = sP(JP);
        return !(this.inFlightBytes + RP > 57344) && this.beaconSent(navigator.sendBeacon(PP, new Blob([JP], {
          type: "text/plain"
        })), RP)
      }
      sendUploadBeacon(PP, JP, RP) {
        return !(this.inFlightBytes + RP > 40960) && this.beaconSent(navigator.sendBeacon(PP, JP), RP)
      }
      countLabel(PP, JP) {
        var RP;
        void 0 !== PP && this.inFlightLabels.set(PP, (null !== (RP = this.inFlightLabels.get(PP)) && void 0 !== RP ? RP : 0) + JP)
      }
      beaconSent(PP, JP) {
        return PP && (this.inFlightBytes += JP, setTimeout((() => {
          this.inFlightBytes -= JP
        }), 1e4)), PP
      }
    }
  },
  44082: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      e: () => GP,
      h: () => SP
    });
    var AP = RP(43997),
      fP = RP(1471);
    const sP = 3e4;

    function SP(PP, JP, RP, fP) {
      const sP = (0, AP.i)(JSON.stringify({
          uploadToken: PP,
          sentAtMs: fP,
          events: []
        })),
        SP = [];
      let GP = [],
        lP = sP;
      for (const wP of JP) {
        const JP = (0, AP.i)(JSON.stringify(wP)) + 1;
        GP.length > 0 && (GP.length >= RP.maxEvents || lP + JP > RP.maxBodyBytes) && (SP.push({
          uploadToken: PP,
          sentAtMs: fP,
          events: GP
        }), GP = [], lP = sP), GP.push(wP), lP += JP
      }
      return GP.length > 0 && SP.push({
        uploadToken: PP,
        sentAtMs: fP,
        events: GP
      }), SP
    }
    async function GP(PP) {
      if (!PP.ok) return {
        outcome: 408 === PP.status || 429 === PP.status || PP.status >= 500 ? "retryLater" : "dropped"
      };
      const JP = await PP.json();
      return "rejected" in JP ? {
        outcome: JP.retryable ? "retryLater" : "refused",
        reason: JP.reason
      } : {
        outcome: "sent"
      }
    }
    async function lP(PP, JP, RP) {
      const AP = (0, fP.y)(sP);
      try {
        const sP = await fetch(PP, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(JP),
            signal: void 0 === RP ? AP : (0, fP.m)([AP, RP])
          }),
          {
            outcome: SP,
            reason: lP
          } = await GP(sP);
        return "refused" === SP || "dropped" === SP ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==lP&&void 0!==lP?lP:sP.status}`), SP) : "sent" === SP ? "uploaded" : "retryLater"
      } catch (SP) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", SP), "retryLater"
      }
    }
  },
  43991: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      g: () => sP,
      i: () => SP,
      m: () => GP,
      o: () => AP
    });
    const AP = "/index/replay/timeline",
      fP = 102400,
      sP = 100,
      SP = 64,
      GP = 32768
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);