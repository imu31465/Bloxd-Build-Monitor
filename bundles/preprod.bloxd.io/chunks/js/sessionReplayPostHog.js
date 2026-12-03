export const id = 68;
export const ids = [68];
export const modules = {
  43168: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ReplayPostHog: () => Qs
    });
    var WI = sI(4459),
      QI = sI(43176),
      TI = sI(43161);
    class eI {
      constructor(II) {
        this.replay = II, this.unsent = []
      }
      add(II, RI) {
        this.unsent.push({
          tag: II,
          payload: RI
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const gI = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      MI = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      OI = "redacted",
      lI = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      AI = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      cI = /\/play\//i,
      zI = /lobby|party/i;

    function JI(II) {
      try {
        return decodeURIComponent(II)
      } catch {
        return null
      }
    }

    function qI(II) {
      const RI = II.includes("%") ? JI(II) : null;
      if (null === RI || RI === II) return II;
      let sI = XI(`?${RI}`).slice(1);
      return sI === RI && (sI = qI(RI)), sI === RI ? II : encodeURIComponent(sI)
    }

    function XI(II) {
      return II.includes("=") || cI.test(II) ? II.replace(lI, ((II, RI, sI, WI) => {
        var QI;
        const TI = (null !== (QI = JI(sI)) && void 0 !== QI ? QI : sI).toLowerCase();
        if (gI.has(TI)) return `${RI}${sI}=${OI}`;
        if (MI.has(TI) && "" !== WI) return `${RI}${sI}=<masked>`;
        const eI = qI(WI);
        return eI === WI ? II : `${RI}${sI}=${eI}`
      })).replace(AI, `$1${OI}`) : II
    }
    const wI = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function EI(II, RI) {
      return wI.has(II.toLowerCase()) ? XI(RI) : RI
    }

    function kI(II) {
      return zI.test(II) ? OI : XI(II)
    }

    function bI(II) {
      if (II)
        for (const [RI, sI] of Object.entries(II)) "string" === typeof sI && (II[RI] = XI(sI))
    }

    function xI(II) {
      var RI;
      Array.isArray(II.payload) && (II.payload = (RI = II.payload).some((II => "string" === typeof II && zI.test(II))) ? [JSON.stringify(OI)] : RI.map((II => "string" === typeof II ? XI(II) : II))), Array.isArray(II.trace) && (II.trace = II.trace.map((II => "string" === typeof II ? XI(II) : II)))
    }

    function SI(II) {
      if (null === II) return null;
      const RI = II.properties.$snapshot_data;
      return bI(II.properties), bI(II.properties.$set), bI(II.properties.$set_once), bI(II.$set), bI(II.$set_once),
        function(II) {
          if (Array.isArray(II))
            for (const RI of II) {
              const II = null === RI || void 0 === RI ? void 0 : RI.data;
              if (!II || "object" !== typeof II) continue;
              "string" === typeof II.href && (II.href = XI(II.href));
              const sI = II.payload;
              sI && "object" === typeof sI && (RI.type === WI.e.Plugin && "string" === typeof II.plugin && II.plugin.includes("console") ? xI(sI) : bI(sI))
            }
        }(RI), II
    }
    const HI = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      pI = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      vI = new Set(["data-pad-key", "data-pad-repeat"]),
      KI = new Set(["href", "src", "srcset", "xlink:href"]),
      rI = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      dI = "img, picture, video";

    function jI(II, RI, sI) {
      const WI = II.toLowerCase();
      return "style" === WI ? RI.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : KI.has(WI) && "A" !== sI.tagName ? EI(II, RI) : HI.has(WI) || pI.has(WI) || WI.startsWith("data-pad-") && !vI.has(WI) ? RI : RI.replace(/\S/g, "*")
    }

    function nI(II) {
      if (!/^(https?:\/\/|\/)/i.test(II)) return II;
      let RI;
      try {
        RI = new URL(II, "https://bloxd.invalid")
      } catch {
        return II
      }
      const [sI = "", ...WI] = RI.pathname.split("/").slice(1), QI = `/${sI}${WI.some((II=>""!==II))?"/*":""}`;
      return II.startsWith("/") ? QI : `${RI.origin}${QI}`
    }

    function ZI(II) {
      if (II)
        for (const [RI, sI] of Object.entries(II)) rI.has(RI) ? delete II[RI] : "string" === typeof sI && (II[RI] = nI(sI))
    }

    function LI(II) {
      ! function(II) {
        if (Array.isArray(II))
          for (const RI of II) {
            const II = null === RI || void 0 === RI ? void 0 : RI.data;
            II && "object" === typeof II && ("string" === typeof II.href && (II.href = nI(II.href)), II.payload && "object" === typeof II.payload && ZI(II.payload))
          }
      }(II.properties.$snapshot_data), ZI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), ZI(II.properties.$set), ZI(II.properties.$set_once), ZI(II.$set), ZI(II.$set_once)
    }
    const CI = WI.l.map((II => `.${II}`)).join(", "),
      FI = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      iI = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function mI(II, RI) {
      return null !== RI && void 0 !== RI && RI.closest(CI) ? II : II.replace(/\S/g, "*")
    }

    function VI(II) {
      const RI = function(II) {
        return II.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...FI, dI].join(", "),
            maskTextSelector: "*",
            maskTextFn: II.showsChat ? mI : null,
            maskAttributeFn: jI
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...FI, (RI = II.ownOrigins, `img[src^="http"]${RI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
            maskTextSelector: II.showsChat ? iI : `${iI}, ${CI}`,
            maskAttributeFn: EI
          }
        };
        var RI
      }(II);
      return {
        api_host: II.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: II.recordingId,
          isIdentifiedID: !1,
          sessionID: II.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...MI],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: II.allowAutomatedBrowsers,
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
        enable_recording_console_log: RI.enable_recording_console_log,
        before_send: RI => {
          const sI = SI(RI);
          return null === sI || (II.anonymised && LI(sI), "$snapshot" === sI.event ? function(II, RI) {
            const {
              $snapshot_data: sI,
              $window_id: WI
            } = II.properties;
            try {
              RI({
                windowId: WI,
                events: sI
              })
            } catch (QI) {
              console.error("Session replay couldn't take a page recording batch.", QI)
            }
          }(sI, II.onDomBatch) : II.onTimelineEvent(sI)), null
        },
        disable_session_recording: !II.recordDom,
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
          ...RI.session_recording
        }
      }
    }

    function DI() {
      return window.__PosthogExtensions__
    }
    var BI = sI(747),
      tI = sI(157);

    function fI() {
      var II;
      const RI = navigator,
        sI = new Date;
      return {
        local_hour: sI.getHours(),
        local_weekday: sI.getDay(),
        ...RI.hardwareConcurrency ? {
          cpu_cores: RI.hardwareConcurrency
        } : {},
        ...RI.deviceMemory ? {
          device_memory_gb: RI.deviceMemory
        } : {},
        ...null !== (II = RI.connection) && void 0 !== II && II.effectiveType ? {
          network_type: RI.connection.effectiveType
        } : {}
      }
    }

    function YI(II) {
      var RI;
      const sI = II.tags;
      return {
        panel_entry_reason: null !== (RI = sI.recording_reason) && void 0 !== RI ? RI : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === sI.sample_rate ? {} : {
          panel_entry_sample_rate: sI.sample_rate
        }
      }
    }

    function UI(II, RI) {
      return {
        recording_id: II.recordingId,
        recording_scopes: II.scopes.join(","),
        dom_recorded: RI
      }
    }

    function GI(II, RI) {
      const sI = {};
      for (const [WI, QI] of Object.entries(RI)) sI[`${II}${WI}`] = QI;
      return sI
    }
    var uI = sI(795),
      NI = sI(6242);
    class aI {
      constructor(II) {
        this.options = II, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(II, RI) {
        this.evictExpired(II, RI);
        let sI = this.buckets.get(II);
        var WI, QI;
        (void 0 === sI || RI - sI.startMs >= this.options.windowMs) && (sI = {
          startMs: RI,
          count: 0,
          suppressed: null !== (WI = null === (QI = sI) || void 0 === QI ? void 0 : QI.suppressed) && void 0 !== WI ? WI : 0
        }, this.buckets.set(II, sI));
        if (sI.count >= this.options.maxPerWindow) return sI.suppressed++, null;
        sI.count++;
        const TI = sI.suppressed;
        return sI.suppressed = 0, TI
      }
      evictExpired(II, RI) {
        if (!(RI - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = RI;
          for (const [sI, WI] of this.buckets) {
            const QI = (RI - WI.startMs) / this.options.windowMs;
            sI !== II && QI >= (0 === WI.suppressed ? 1 : 10) && this.buckets.delete(sI)
          }
        }
      }
    }

    function oI(II, RI, sI) {
      const WI = new URL(II);
      return WI.pathname = `${WI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(RI)}`, WI.searchParams.set("timestamp", String(Math.round(sI - 5e3))), WI.toString()
    }
    class PI {
      constructor(II) {
        this.options = II, this.throttle = new aI({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(II, RI) {
        const sI = Date.now(),
          WI = this.throttle.allow("logged", sI);
        var QI;
        null !== WI && this.options.captureError(II.message || II.name, {
          error_name: II.name || null,
          error_fingerprint: null !== (QI = RI.fingerprint) && void 0 !== QI ? QI : null,
          suppressed_since_last: WI
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: oI(this.options.dashboardHost, this.options.getSessionId(), sI)
          } : {}
        }
      }
    }

    function yI(II) {
      return II < 50 ? "<50" : II < 100 ? "50-100" : II < 200 ? "100-200" : II < 400 ? "200-400" : "400+"
    }
    class hI {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(II, RI) {
        this.gamesJoined.includes(II) || this.gamesJoined.push(II), null === this.firstGame && (this.firstGame = {
          joinedAtMs: RI,
          leftAtMs: null
        })
      }
      gameLeft(II) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = II)
      }
      setFlag(II) {
        return !this.flags.has(II) && (this.flags.add(II), !0)
      }
      setFpsTags(II) {
        this.fpsTags = II
      }
      addHitch(II) {
        return !(II <= this.maxHitchMs) && (this.maxHitchMs = II, !0)
      }
      addPingSample(II) {
        const RI = this.pingTags();
        this.pingSumMs += II, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, II);
        const sI = this.pingTags();
        return (null === RI || void 0 === RI ? void 0 : RI.ping_avg_bucket) !== (null === sI || void 0 === sI ? void 0 : sI.ping_avg_bucket) || (null === RI || void 0 === RI ? void 0 : RI.ping_max_bucket) !== (null === sI || void 0 === sI ? void 0 : sI.ping_max_bucket)
      }
      addUnboundKeyPresses(II) {
        for (const [sI, WI] of II) {
          var RI;
          this.unboundKeyPresses.set(sI, (null !== (RI = this.unboundKeyPresses.get(sI)) && void 0 !== RI ? RI : 0) + WI)
        }
      }
      toProperties() {
        var II;
        let RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(RI),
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
        let II = 0,
          RI = "",
          sI = 0;
        for (const [WI, QI] of this.unboundKeyPresses) II += QI, (QI > sI || QI === sI && WI < RI) && (RI = WI, sI = QI);
        return {
          unbound_key_presses: II,
          top_unbound_key: RI
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: yI(this.pingSumMs / this.pingSamples),
          ping_max_bucket: yI(this.maxPingMs)
        }
      }
      isQuickQuit(II) {
        var RI;
        if (null === this.firstGame) return !1;
        const sI = null !== (RI = this.firstGame.leftAtMs) && void 0 !== RI ? RI : II;
        return null !== sI && sI - this.firstGame.joinedAtMs < WI.u
      }
    }
    var IR = sI(1498),
      RR = sI(1333),
      sR = sI(421),
      WR = sI(1339),
      QR = sI(1326),
      TR = sI(4480),
      eR = sI(30),
      gR = sI(2452),
      MR = sI(35),
      OR = sI(1686),
      lR = sI(1605),
      AR = sI(1904),
      cR = sI(2790),
      zR = sI(2068),
      JR = sI(43153),
      qR = sI(117),
      XR = sI(43146),
      wR = sI(1627);
    class ER {
      constructor(II, RI, sI) {
        this.replay = II, this.quitContext = RI, this.flows = sI, this.errorThrottle = new aI({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new aI({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (II => {
            const RI = II.error;
            this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, RI instanceof Error ? RI.name : null, (0, XR.c)(II))
          })), window.addEventListener("unhandledrejection", (II => {
            const RI = II.reason;
            this.captureError("unhandled_rejection", RI instanceof Error ? RI.message : String(RI), null, RI instanceof Error ? RI.name : null, (0, XR.c)(II))
          })), MR.m.subscribe("unrecoverableError", (II => {
            this.captureError("unrecoverable", II, null, null, !0)
          })),
          function(II) {
            var RI, sI;
            if ("undefined" === typeof PerformanceObserver || null === (RI = null === (sI = PerformanceObserver.supportedEntryTypes) || void 0 === sI ? void 0 : sI.includes("long-animation-frame")) || void 0 === RI || !RI) return;
            let WI = null;
            new PerformanceObserver((RI => {
              for (const TI of RI.getEntries()) {
                var sI, QI;
                const RI = TI,
                  eI = !(null !== WI && RI.startTime - WI.endMs < 50) || RI.duration >= 3 * (null !== (sI = null === (QI = WI) || void 0 === QI ? void 0 : QI.durationMs) && void 0 !== sI ? sI : 0);
                WI = {
                  endMs: RI.startTime + RI.duration,
                  durationMs: RI.duration
                }, !document.hidden && RI.duration >= 100 && eI && II({
                  frameMs: RI.duration,
                  mainThreadMs: (0, wR.o)(RI)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((II => {
            this.onFrameHitch(II)
          }))
      }
      attachToRender() {
        var II;
        if (this.attachedToRender) return;
        const RI = (0, lR.ab)().gameRender();
        if (null === RI) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", RI.renderer],
          ["gpu_vendor", (0, qR.getGpuVendor)()]
        ]));
        const sI = null !== (II = RI.contextEvents) && void 0 !== II ? II : RI.canvas;
        sI.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), sI.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(II, RI, sI, QI, TI) {
        const eI = kI(RI).slice(0, 300);
        TI && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const gI = this.errorThrottle.allow(`${II}:${eI}`, Date.now());
        null !== gI && (this.replay.captureClientError(II, eI, {
          source: sI,
          error_name: QI,
          suppressed_since_last: gI
        }), this.replay.addReplayMarker(WI.q.error, {
          kind: II,
          message: eI
        }))
      }
      onFrameHitch(II) {
        let {
          frameMs: RI,
          mainThreadMs: sI
        } = II;
        const WI = this.flows.stay;
        if (null === WI || null === WI.playableAtMs || performance.now() - WI.playableAtMs < 2e3) return;
        (0, zR.k)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(RI));
        const QI = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== QI && this.replay.capture("frame_hitch", {
          lg: Math.round(RI),
          main_thread_ms: Math.round(sI),
          game_name_with_variation: WI.name,
          suppressed_since_last: QI
        })
      }
    }
    var kR = sI(8260),
      bR = sI(406);
    class xR {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = II, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === RI ? 1 / 0 : II.indexOf(RI)
      }
      reach(II) {
        const RI = this.steps.indexOf(II);
        if (RI > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, RI), null;
        const sI = RI === this.gateIndex ? Math.max(RI, this.heldIndex) : RI;
        return sI <= this.furthestIndex ? null : (this.furthestIndex = sI, sI)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const SR = {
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
    class HR {
      constructor(II) {
        this.threshold = II, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(II) {
        const {
          count: RI,
          windowMs: sI
        } = this.threshold;
        if (!this.armed && II - this.lastAtMs >= sI && (this.armed = !0), this.lastAtMs = II, !this.armed) return !1;
        for (this.times.push(II); this.times.length > 0 && II - this.times[0] >= sI;) this.times.shift();
        return !(this.times.length < RI) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class pR {
      constructor(II) {
        this.onSignal = II, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [RI, sI] of Object.entries(SR)) this.bursts.set(RI, new HR(sI))
      }
      note(II, RI) {
        if (this.bursts.get(II).note(RI)) {
          const {
            count: RI,
            windowMs: sI
          } = SR[II];
          this.signal(II, RI, sI)
        }
      }
      checkIdle(II) {
        let {
          nowMs: RI,
          lastInputAtMs: sI,
          pointerLocked: WI,
          playable: QI,
          visible: TI
        } = II;
        RI - (null !== sI && void 0 !== sI ? sI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && WI && QI && TI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = II && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (II ? 1 : 0),
          frustration_signals: RI.join(",")
        }
      }
      signal(II, RI, sI) {
        this.signalCount++, this.seen.includes(II) || this.seen.push(II), this.onSignal(II, RI, sI)
      }
    }
    const vR = kR.h.indexOf("first_input"),
      KR = kR.h.indexOf("first_move"),
      rR = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class dR {
      constructor(II, RI, sI) {
        this.replay = II, this.quitContext = RI, this.deps = sI, this.ladder = new xR(kR.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new aI({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new eI(II), this.frustration = new pR(((II, RI, sI) => {
          this.onFrustration(II, RI, sI)
        })), RI.setFlowProperties((II => this.quitProperties(II)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var II;
        this.reachStep("page_loaded"), MR.m.subscribe("sessionReplayStayOpened", (II => {
          this.resendStay(II)
        })), MR.m.subscribe("pointerLockUpdate", (II => {
          this.pointerLockChanged(II)
        })), MR.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), MR.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), MR.m.subscribe("controlsTutorialShown", (II => {
          this.controlsTutorialShown(II)
        })), MR.m.subscribe("showShopTouchTutorial", (II => {
          !1 !== II && this.controlsTutorialShown("shop")
        })), MR.m.subscribe("appManagerUpdated|openInGameMenuName", (II => {
          this.inGameMenuChanged(II)
        })), MR.m.subscribe("appManagerUpdated|openEverythingMenuName", (II => {
          this.everythingMenuChanged(II)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (II = (0, JR.d)()) || void 0 === II || II.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(II, RI, sI) {
        const WI = sI && RI === this.lastGameName;
        this.lastGameName = RI, this.stopWatchingMoves();
        const QI = {
          name: RI,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new xR(kR.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = QI, this.reachStayStep("joined"), II >= 2 && !WI && this.reachStep("second_game"), QI
      }
      gamePlayable() {
        const II = this.currentStay;
        null !== II && (II.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const II = this.currentStay;
        null === II || null === II.playableAtMs || II.ladder.furthestStepIndex >= vR || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      nA() {
        var II, RI, sI;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (RI = null === (sI = this.currentStay) || void 0 === sI ? void 0 : sI.playableAtMs) && void 0 !== RI ? RI : 0),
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
          input: rR[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(II) {
        null !== II && this.menuOpened(II, "inventory" === II ? "first_inventory_open" : null)
      }
      everythingMenuChanged(II) {
        const RI = null === this.everythingMenu;
        this.everythingMenu = II, null !== II && (this.menuOpened(II, II === bR.p.SETTINGS ? "first_settings_open" : null), II === bR.p.SETTINGS && RI && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(II) {
        II ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(II) {
        const RI = `controls_tutorial_${II}`;
        this.activations.has(RI) || (this.activations.add(RI), this.replay.capture("controls_tutorial_shown", {
          tutorial: II,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const II = this.currentStay;
        null !== II && II.unboundKeyPresses < kR.i && (II.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: II.unboundKeyPresses
        }))
      }
      noteFrustration(II) {
        this.frustration.note(II, this.deps.now())
      }
      quitProperties(II) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(II),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var II;
        return {
          furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(II) {
        null !== this.ladder.reach(II) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(WI.q.step, {
          step: kR.b.indexOf(II)
        }))
      }
      resendStay(II) {
        const RI = this.currentStay;
        var sI;
        null !== RI && RI.name === II && this.deps.publishStayProgress({
          furthestStep: null !== (sI = RI.ladder.furthest) && void 0 !== sI ? sI : void 0,
          unboundKeyPresses: RI.unboundKeyPresses
        })
      }
      reachStayStep(II) {
        var RI;
        const sI = null === (RI = this.currentStay) || void 0 === RI ? void 0 : RI.ladder;
        void 0 !== sI && null !== sI.reach(II) && this.deps.publishStayProgress({
          furthestStep: sI.furthest
        })
      }
      menuOpened(II, RI) {
        this.replay.capture("menu_opened", {
          menu: II
        }), null !== RI && this.activate(RI)
      }
      activate(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(II) || (this.activations.add(II), this.replay.capture(II, {
          ...RI,
          ...this.timing()
        }))
      }
      timing() {
        var II, RI;
        const sI = this.deps.now(),
          WI = null !== (II = null === (RI = this.currentStay) || void 0 === RI ? void 0 : RI.playableAtMs) && void 0 !== II ? II : null;
        return {
          ms_since_page_load: Math.round(sI),
          ms_since_playable: null === WI ? null : Math.round(sI - WI)
        }
      }
      onFrustration(II, RI, sI) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(WI.q.frustration, {
          signal: kR.d.indexOf(II)
        });
        const QI = this.frustrationThrottle.allow(II, Date.now());
        null !== QI && this.replay.capture("frustration_signal", {
          signal: II,
          count: RI,
          window_ms: sI,
          suppressed_since_last: QI
        })
      }
      watchMoves() {
        var II, RI;
        if (0 === this.moveSubscriptions.length && (null !== (II = null === (RI = this.currentStay) || void 0 === RI ? void 0 : RI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < KR) {
          const II = () => {
            this.moved()
          };
          this.moveSubscriptions = [MR.m.subscribe("usedKeyboard", II), MR.m.subscribe("stickMoved", II)]
        }
      }
      stopWatchingMoves() {
        for (const II of this.moveSubscriptions) MR.m.unsubscribe(II);
        this.moveSubscriptions = []
      }
    }
    const jR = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      nR = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function ZR(II) {
      var RI;
      return null !== (RI = nR.find((RI => II.includes(RI)))) && void 0 !== RI ? RI : "none"
    }

    function LR(II, RI, sI) {
      return null !== II && RI - II < sI
    }
    class CR {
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
      setFlowProperties(II) {
        this.flowProperties = II
      }
      noteInput(II) {
        this.history.lastInputAtMs = II
      }
      noteHitch(II) {
        this.history.lastHitchAtMs = II
      }
      noteDeath(II) {
        this.history.lastDeathAtMs = II
      }
      noteError(II) {
        this.history.lastErrorAtMs = II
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
      noteAdFinished(II) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = II
      }
      noteLoadStep(II) {
        this.lastLoadStep = II
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(II) {
        const RI = function(II, RI) {
            var sI, WI;
            const QI = [];
            return LR(RI.lastHitchAtMs, II.nowMs, 15e3) && QI.push("quit_after_hitch"), LR(RI.lastDeathAtMs, II.nowMs, 15e3) && QI.push("quit_after_death"), II.loading ? QI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || QI.push("quit_in_menu"), LR(null !== (sI = RI.lastInputAtMs) && void 0 !== sI ? sI : 0, II.nowMs, 6e4) || QI.push("quit_idle"), (!0 === RI.adPlaying || LR(null !== (WI = RI.lastAdFinishedAtMs) && void 0 !== WI ? WI : null, II.nowMs, 3e4)) && QI.push("quit_after_ad"), QI
          }(II, this.history),
          sI = function(II, RI) {
            var sI;
            return LR(RI.lastDeathAtMs, II, 1e4) || LR(null !== (sI = RI.lastErrorAtMs) && void 0 !== sI ? sI : null, II, 1e4)
          }(II.nowMs, this.history),
          WI = {
            quit_from: II.quitFrom,
            in_game: II.inGame,
            quit_reasons: RI.join(","),
            quit_reason: ZR(RI),
            rage_quit: sI,
            ...this.flowProperties(sI)
          };
        var QI;
        RI.includes("quit_during_load") && (WI.last_load_step = null !== (QI = this.lastLoadStep) && void 0 !== QI ? QI : "none");
        null !== II.gameName && (WI.game_name_with_variation = II.gameName, WI.game_name = (0, sR.gc)(II.gameName));
        for (const TI of jR) WI[TI] = RI.includes(TI);
        return {
          reasons: RI,
          properties: WI
        }
      }
    }
    class FR {
      constructor(II) {
        this.deps = II, this.quitContext = new CR, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(II) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", II)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(II) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: II
        })
      }
      gameLeft(II) {
        const RI = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          sI = this.switching,
          WI = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === II) return;
        if (sI || (this.loading = !1), RI) return void this.quitContext.forgetGame();
        const QI = this.quitContext.quit({
          quitFrom: "game",
          gameName: II,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: WI,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), sI ? this.captureSwitch(QI) : this.startPendingQuit(QI)
      }
      gameReplayOpened(II) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(II), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: II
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
      pageHidden(II) {
        if (this.exited) return;
        this.exited = !0;
        const RI = this.pendingQuit;
        null !== RI && (clearTimeout(RI.timer), this.pendingQuit = null, this.deps.onGameQuit(RI.quit), this.deps.captureOnExit("quit_context", RI.quit.properties, RI.atEpochMs));
        const sI = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          WI = this.quitContext.quit(sI);
        this.inGame && this.deps.onGameQuit(WI), this.deps.captureOnExit("quit_context", {
          ...II,
          ...WI.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(II) {
        this.resolvePendingQuitAsSwitch();
        const RI = {
          quit: II,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === RI && (this.pendingQuit = null, this.deps.onGameQuit(II), this.deps.capture("quit_context", II.properties, RI.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = RI
      }
      resolvePendingQuitAsSwitch() {
        const II = this.pendingQuit;
        null !== II && (clearTimeout(II.timer), this.pendingQuit = null, "string" === typeof II.quit.properties.game_name_with_variation && this.captureSwitch(II.quit))
      }
      captureSwitch(II) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: II.properties.game_name_with_variation,
          from_game_name: II.properties.game_name,
          after_death: II.reasons.includes("quit_after_death"),
          after_hitch: II.reasons.includes("quit_after_hitch")
        })
      }
    }
    var iR = sI(8278);
    class mR {
      constructor(II) {
        this.replay = II, this.pointerLockThrottle = new aI({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(II) {
        II.onUnboundKey((II => {
          this.onUnboundKey(II)
        })), II.onPointerLock((II => {
          const RI = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== RI && this.replay.capture("pointer_lock_changed", {
            locked: II,
            in_game: "inGame" === eR.b.get("gameState"),
            menu_open: (0, zR.k)(),
            suppressed_since_last: RI
          })
        })), MR.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(II) {
        var RI, sI;
        const WI = (0, OR.b)().gameNameWithVariation;
        WI !== this.game && (this.flush(!1), this.game = WI);
        const QI = null !== (RI = (0, iR.j)(II)) && void 0 !== RI ? RI : II;
        this.counts.set(QI, (null !== (sI = this.counts.get(QI)) && void 0 !== sI ? sI : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(II) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const RI = (sI = this.counts, [...sI].sort(((II, RI) => RI[1] - II[1] || (II[0] < RI[0] ? -1 : 1))));
        var sI;
        let WI = 0;
        for (const [, TI] of RI) WI += TI;
        const QI = {
          key_counts: Object.fromEntries(RI),
          keys: RI.map((II => {
            let [RI] = II;
            return RI
          })).join(","),
          top_key: RI[0][0],
          presses: WI,
          game_name: null === this.game ? null : (0, sR.gc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), II ? this.replay.captureOnExit("unbound_keys", QI) : this.replay.capture("unbound_keys", QI)
      }
    }
    var VR = sI(197);

    function DR(II) {
      var RI, sI;
      return null !== (RI = null === (sI = VR.k[II]) || void 0 === sI ? void 0 : sI.toLowerCase()) && void 0 !== RI ? RI : String(II)
    }
    class BR {
      constructor(II, RI) {
        this.replay = II, this.quitContext = RI, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(II) {
        if (this.steps.has(II)) return;
        const RI = performance.now();
        this.steps.set(II, RI);
        const sI = DR(II);
        this.quitContext.noteLoadStep(sI), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: sI,
          step_number: II,
          ms_since_page_load: Math.round(RI),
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
        let II = null,
          RI = null;
        for (const [WI, QI] of [...this.steps].sort(((II, RI) => II[1] - RI[1]))) null !== RI && (null === II || QI - RI > II.ms) && (II = {
          step: WI,
          ms: QI - RI
        }), RI = QI;
        const sI = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: sI,
          slowest_load_step: null === II ? null : DR(II.step),
          slowest_load_step_ms: null === II ? null : Math.round(II.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const tR = ["keydown", "pointerdown", "touchstart"];

    function fR() {
      return performance.getEntriesByType("navigation")[0]
    }
    class YR {
      constructor(II) {
        this.replay = II, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(II) {
            var RI;
            let sI = !1;
            const WI = (RI, WI, QI) => {
              sI || (sI = !0, II(RI, WI, QI))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (RI = PerformanceObserver.supportedEntryTypes) && void 0 !== RI && RI.includes("first-input")) {
              const II = new PerformanceObserver((RI => {
                const [sI] = RI.getEntries();
                II.disconnect(), WI(sI.name, sI.startTime, !0)
              }));
              return void II.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const QI = new AbortController,
              TI = II => {
                QI.abort(), WI(II.type, II.timeStamp, !1)
              };
            for (const eI of tR) window.addEventListener(eI, TI, {
              capture: !0,
              passive: !0,
              signal: QI.signal
            })
          }(((II, RI, sI) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", II],
              ["ms_since_page_load", Math.round(RI)],
              ["buffered", sI]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(II, RI) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", II],
          ["ms_since_playable", Math.round(performance.now() - RI)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const II = fR(),
          RI = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: II ? Math.round(II.responseStart) : null,
          first_contentful_paint_ms: RI ? Math.round(RI.startTime) : null,
          dom_content_loaded_ms: null !== II && void 0 !== II && II.domContentLoadedEventEnd ? Math.round(II.domContentLoadedEventEnd) : null,
          transfer_kb: II ? Math.round(II.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const sI = () => {
          var II, RI;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (II = null === (RI = fR()) || void 0 === RI ? void 0 : RI.loadEventStart) && void 0 !== II ? II : performance.now())
          })
        };
        "complete" === document.readyState ? sI() : window.addEventListener("load", sI, {
          once: !0
        })
      }
    }
    class UR {
      constructor(II, RI) {
        this.replay = II, this.quitContext = RI, this.settings = eR.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        MR.m.subscribe("purchaseStarted", (II => {
          let {
            product: RI
          } = II;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: RI
          })
        })), MR.m.subscribe("purchaseEnded", (II => {
          let {
            outcome: RI
          } = II;
          this.replay.capture("purchase_ended", {
            outcome: RI
          })
        })), MR.m.subscribe("adRequested", (II => {
          let {
            adKind: RI,
            provider: sI
          } = II;
          this.adRequest = {
            adKind: RI,
            provider: sI,
            atMs: performance.now()
          }
        })), MR.m.subscribe("appManagerUpdated|soundOnFromAd", (II => {
          II && null !== this.playingAd ? this.onAdFinished() : II || null !== this.playingAd || this.onAdStarted()
        })), MR.m.subscribe("appManagerUpdated|clientEscMenuOptions", (II => {
          eR.b.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
        }))
      }
      onAdStarted() {
        var II, RI;
        const sI = performance.now(),
          WI = null !== this.adRequest && sI - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (II = null === WI || void 0 === WI ? void 0 : WI.adKind) && void 0 !== II ? II : "unknown",
          provider: null !== (RI = null === WI || void 0 === WI ? void 0 : WI.provider) && void 0 !== RI ? RI : null,
          startedAtMs: sI
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, sI))
      }
      onAdFinished() {
        const II = performance.now(),
          RI = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(II), this.replay.capture("ad_finished", {
          ...this.adProperties(RI, II),
          ad_ms: Math.round(II - RI.startedAtMs)
        })
      }
      adProperties(II, RI) {
        return {
          ad_kind: II.ad_kind,
          provider: II.provider,
          minutes_since_page_load: Math.floor(RI / 6e4),
          in_game: "inGame" === eR.b.get("gameState")
        }
      }
      onSettingsChanged(II) {
        Object.assign(this.pendingSettings, function(II, RI) {
          const sI = {};
          for (const WI of Object.keys(RI)) II[WI] !== RI[WI] && (sI[WI] = RI[WI]);
          return sI
        }(this.settings, II)), this.settings = II, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function GR(II) {
      switch ((0, IR.s)(II)) {
        case RR.b.DISCORD_GUILD:
          return "discord_guild";
        case RR.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, IR.L)(II) ? "public" : "private"
      }
    }
    class uR {
      constructor(II) {
        this.replay = II, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new YR(II), this.leaves = new FR({
          capture: (RI, sI, WI) => {
            void 0 === WI ? II.capture(RI, sI) : II.captureAt(RI, sI, WI)
          },
          captureOnExit: (RI, sI, WI) => {
            II.captureOnExit(RI, sI, WI)
          },
          onGameQuit: II => {
            let {
              reasons: RI,
              properties: sI
            } = II;
            const WI = sI.game_name_with_variation;
            MR.m.QA("sessionReplayGameQuit", {
              reasons: RI,
              gameName: "string" === typeof WI ? WI : null
            })
          },
          isMenuOpen: zR.k,
          isJoinAbandoned: cR.e,
          now: () => performance.now()
        }), this.joinLoad = new BR(II, this.leaves.quitContext), this.flows = function(II, RI) {
          return new dR(II, RI, {
            now: () => performance.now(),
            isTouchScreen: () => eR.b.get("isTouchScreen"),
            getInputDevice: () => eR.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: II => {
              MR.m.QA("sessionReplayStayProgress", II)
            }
          })
        }(II, this.leaves.quitContext), this.health = new ER(II, this.leaves.quitContext, this.flows)
      }
      start() {
        const II = (0, JR.d)(),
          RI = new mR(this.replay);
        null !== II && RI.start(II), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const sI = eR.b.get("gameState");
        "inGame" === sI ? this.joinConnectedGame() : "loadingScreen" !== sI && "findingLobby" !== sI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new UR(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, lR.S)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.zk()
        }), 1e3), window.addEventListener("pagehide", (() => {
          RI.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (II => {
          II.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const II = II => {
          var RI, sI;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(II.timeStamp), this.flows.input();
          const WI = null !== (RI = null === (sI = this.flows.stay) || void 0 === sI ? void 0 : sI.playableAtMs) && void 0 !== RI ? RI : null;
          this.pageEvents.firstInGameInputSent || null === WI || this.pageEvents.onFirstInGameInput(II.type, WI)
        };
        for (const RI of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(RI, II, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        MR.m.subscribe("joinedGame", (II => {
          let {
            gameNameWithVariation: RI,
            lobbyName: sI
          } = II;
          (0, cR.e)() || this.onJoinedGame(RI, sI)
        })), MR.m.subscribe("leaveGame", (() => {
          var II, RI;
          const sI = null !== (II = null === (RI = this.flows.stay) || void 0 === RI ? void 0 : RI.name) && void 0 !== II ? II : null;
          this.onLeftGame(), this.leaves.gameLeft(sI)
        })), MR.m.subscribe("replayViewer|replayLoaded", (() => {
          const II = this.flows.stay;
          null !== II && (this.onLeftGame(), this.leaves.gameReplayOpened(II.name))
        })), MR.m.subscribe("matchmakeAndPlayStepCompleted", (II => {
          let {
            step: RI
          } = II;
          this.joinLoad.stepCompleted(RI)
        })), MR.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), MR.m.subscribe("joinFailed", (II => {
          let {
            step: RI,
            severity: sI
          } = II;
          this.leaves.joinFailed({
            step: RI,
            severity: sI,
            game_name_with_variation: (0, OR.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), MR.m.subscribe("kickedForAfk", (() => {
          var II, RI;
          this.leaves.kickedForAfk(null !== (II = null === (RI = this.flows.stay) || void 0 === RI ? void 0 : RI.name) && void 0 !== II ? II : null)
        })), MR.m.subscribe("unwantedLeftGame", (II => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: II.reason,
            can_reconnect: II.canReconnect,
            automatically_reconnect: II.automaticallyReconnect,
            requires_refresh: II.requiresRefresh
          })
        })), MR.m.subscribe("appManagerUpdated|gameState", (II => {
          "loadingScreen" === II ? this.leaves.joinStarted() : "findingLobby" === II ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: eR.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === II ? this.onPlayable() : "landingPage" === II && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), MR.m.subscribe("appManagerUpdated|gameEntrySource", (II => {
          "autoReconnect" !== II && "manualReconnect" !== II || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === II
          })
        })), MR.m.subscribe("sessionReplayPlayerKill", (II => {
          let {
            killstreak: RI
          } = II;
          this.replay.capture("player_kill", {
            killstreak: RI
          })
        }))
      }
      onPlayable() {
        (0, cR.e)() || (0, OR.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, OR.e)()) return;
        const {
          gameNameWithVariation: II,
          lobbyName: RI
        } = (0, OR.b)();
        null !== II && null !== RI ? this.onJoinedGame(II, RI) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(II, RI) {
        this.replay.takeFullSnapshot();
        const sI = (0, IR.L)(RI),
          WI = eR.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, II, "autoReconnect" === WI || "manualReconnect" === WI), "inGame" === eR.b.get("gameState") && this.flows.gamePlayable();
        const QI = AR.clientSidePartyStateManager.getPartyInformation(),
          TI = {
            game_name: (0, sR.gc)(II),
            game_name_with_variation: II,
            game_number: this.gamesJoined,
            game_analytics_id: (0, WR.f)(II, sI),
            is_custom_game: (0, QR.k)(II),
            lobby_type: GR(RI),
            in_party: null !== QI,
            party_size: null === QI ? 0 : QI.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(II, TI), this.replay.capture("game_joined", {
          ...TI,
          entry_source: WI
        }), this.replay.capture("$screen", {
          $screen_name: TI.is_custom_game ? `custom: ${TI.game_analytics_id}` : TI.game_name
        }), this.subscribeToDeaths(II)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const II = this.flows.stay;
        null !== II && (this.replay.capture("game_left", {
          game_name_with_variation: II.name,
          duration_ms: Date.now() - II.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(II) {
        this.unsubscribeDeaths();
        let RI = !0;
        this.unsubscribeDeaths = gR.gameBridge.subscribe("localPlayerAliveSet", (sI => {
          const QI = RI && !sI;
          if (RI = sI, QI) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [RI, sI, QI] = gR.gameBridge.lookup("localPos", null), TI = {
              x: Math.round(RI),
              y: Math.round(sI),
              z: Math.round(QI)
            }, eI = this.flows.stay, gI = null === eI ? {} : {
              death_number: ++eI.deaths,
              seconds_since_join: Math.round((Date.now() - eI.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...TI,
              game_name_with_variation: II,
              ...gI
            }), this.replay.addReplayMarker(WI.q.death, TI)
          }
        }))
      }
      zk() {
        this.health.attachToRender();
        const II = performance.now(),
          RI = II - this.lastTickMs,
          sI = RI <= 5e3,
          QI = this.flows.stay;
        if (null !== QI && null !== QI.playableAtMs && !document.hidden && sI && QI.visiblePlayedMs < 6e4 && (QI.visiblePlayedMs += RI, QI.visiblePlayedMs >= 6e4)) {
          const RI = Math.round(II);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: QI.name,
            ms_since_page_load: RI,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: RI
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.nA();
        const TI = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(TI && sI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / RI : null);
        const eI = TI ? TR.c.getLastColyseusPingMs() : null;
        null !== eI && this.replay.addPingSample(eI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0 && (TI && this.inputSinceActiveMarker && this.replay.addReplayMarker(WI.q.active), this.inputSinceActiveMarker = !1), this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var NR = sI(1485),
      aR = sI(1475),
      oR = sI(43121);

    function PR(II) {
      return II.length + 64
    }
    async function yR() {
      return new Response("{}")
    }

    function hR(II, RI, sI) {
      return oR.d.fetch(II, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: RI,
        signal: (0, NR.C)(3e4)
      }, sI)
    }
    class Is {
      constructor(II) {
        var RI, sI, WI;
        let QI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (RI = QI.url) && void 0 !== RI ? RI : `${aR.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (sI = QI.post) && void 0 !== sI ? sI : hR, this.isHidden = null !== (WI = QI.isHidden) && void 0 !== WI ? WI : () => "hidden" === document.visibilityState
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
      add(II) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const RI = function(II) {
            const RI = {
              ...II.properties
            };
            return void 0 !== II.$set && (RI.$set = {
              ...II.properties.$set,
              ...II.$set
            }), void 0 !== II.$set_once && (RI.$set_once = {
              ...II.$set_once,
              ...II.properties.$set_once
            }), void 0 !== II.$unset && (RI.$unset = II.$unset), {
              uuid: II.uuid,
              event: II.event,
              timestampMs: II.timestamp.getTime(),
              properties: JSON.stringify(RI)
            }
          }(II),
          sI = (0, oR.h)(JSON.stringify(RI));
        RI.properties.length > 32768 || RI.event.length > 64 || PR(this.uploadToken) + sI > 102400 ? console.warn(`Session replay timeline event ${RI.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: RI,
          bytes: sI,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((II, RI) => II.event.timestampMs - RI.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const II = this.takeBatch();
          this.refusedTokens.has(II.uploadToken) || this.send(II)
        }
      }
      trimToCap() {
        let II = this.retries.length + this.queue.length - 1e3;
        if (II <= 0) return void(this.overflowWarned = !1);
        const RI = Math.min(II, this.retries.length);
        this.retries.splice(0, RI), II -= RI, this.queue.splice(0, II), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const II = this.queue.shift(),
          RI = [II];
        let sI = PR(II.uploadToken) + II.bytes;
        for (; this.queue.length > 0 && RI.length < 100 && this.queue[0].uploadToken === II.uploadToken && sI + this.queue[0].bytes <= 32768;) {
          const II = this.queue.shift();
          RI.push(II), sI += II.bytes
        }
        return {
          uploadToken: II.uploadToken,
          events: RI
        }
      }
      async send(II) {
        const RI = await this.sendOnce(II);
        if ("refused" === RI && this.refusedTokens.add(II.uploadToken), "retryLater" !== RI) return;
        const sI = II.events.filter((II => ++II.attempts < 3));
        sI.length < II.events.length && console.error(`Session replay timeline: dropped ${II.events.length-sI.length} events after 3 attempts.`), this.retries.push(...sI), this.trimToCap()
      }
      async sendOnce(II) {
        const RI = {
            uploadToken: II.uploadToken,
            sentAtMs: Date.now(),
            events: II.events.map((II => II.event))
          },
          sI = JSON.stringify(RI);
        let WI, QI = null;
        try {
          WI = await this.post(this.url, sI, (0, oR.h)(sI)), WI.ok && (QI = await WI.json())
        } catch (TI) {
          return console.warn("Session replay timeline upload failed.", TI), "retryLater"
        }
        return null === QI ? 408 === WI.status || 429 === WI.status || WI.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${WI.status}; dropped ${II.events.length} events.`), "dropped") : "rejected" in QI ? QI.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${QI.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var Rs = sI(43102),
      ss = sI(6215),
      Ws = sI(1611);
    class Qs {
      constructor(II) {
        var RI;
        this.tags = new hI, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new eI(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: sI
        } = II;
        this.onDomBatch = II.onDomBatch;
        const gI = null !== II.onDomBatch;
        gI && this.patchRecorder(), this.timeline = new Is(sI.uploadToken, II.dryRun ? {
            post: yR
          } : {}), this.timeline.start(),
          function(II) {
            const RI = {
                supportedCompression: [QI.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              sI = window;
            sI._POSTHOG_REMOTE_CONFIG = {
              ...sI._POSTHOG_REMOTE_CONFIG,
              [II]: {
                config: RI
              }
            }
          }(II.posthog.projectApiKey), QI.g.init(II.posthog.projectApiKey, VI({
            apiHost: II.posthog.apiHost,
            recordingId: sI.recordingId,
            recordDom: gI,
            ownOrigins: [window.location.origin, new URL(aR.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: sI.anonymised,
            showsChat: (0, WI.F)(sI),
            allowAutomatedBrowsers: (0, ss.b)((0, ss.g)(), !1),
            onTimelineEvent: II => {
              this.timeline.add(II), "$pageview" === II.event && II.properties.$current_url && this.addReplayMarker("$pageview", {
                href: II.properties.$current_url
              })
            },
            onDomBatch: II => {
              this.takeDomBatch(II)
            }
          })), gI && QI.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = sI.recordingId, QI.g.onSessionId((II => {
            II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(II, RI) {
            const {
              recording: sI
            } = II, WI = {
              ...sI.tags,
              site_used: tI.siteUsed,
              subsite_used: null !== tI.subsiteUsed && void 0 !== tI.subsiteUsed ? tI.subsiteUsed : "",
              is_iframed: tI.isIframed,
              entry_path: location.pathname,
              ...fI(),
              ...UI(sI, RI),
              client_build: BI.e
            };
            QI.g.register(WI), null !== II.videoStatus && QI.g.register({
              replay_video_status: II.videoStatus
            }), QI.g.setPersonProperties(WI, {
              ...GI("initial_", WI),
              ...YI(sI)
            })
          }(II, gI),
          function(II) {
            if (II) return;
            const RI = II => {
                QI.g.register({
                  replay_visit_key: (0, NI.f)(II)
                })
              },
              sI = (0, uI.peekVisitSessionId)();
            null !== sI && RI(sI), (0, uI.onVisitStarted)(RI)
          }(sI.anonymised), this.fpsMonitor = new TI.c({
            onEpisodeStarted: II => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(II)
              }), MR.m.QA("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: II => {
              this.capture("low_fps_episode", {
                duration_ms: II.durationMs,
                min_fps: II.minFps,
                avg_fps: II.avgFps
              }), MR.m.QA("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new PI({
            dashboardHost: null !== (RI = II.posthog.dashboardHost) && void 0 !== RI ? RI : II.posthog.apiHost,
            recordingId: sI.recordingId,
            getSessionId: () => QI.g.get_session_id(),
            domRecorded: gI,
            captureError: (II, RI) => {
              this.captureClientError("logged", II, RI)
            }
          }), (0, Ws.annotateLoggedErrors)(((II, RI) => this.errorLogLink.annotate(II, RI))), new uR(this).start()
      }
      capture(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        QI.g.capture(II, RI)
      }
      captureAt(II, RI, sI) {
        QI.g.capture(II, RI, {
          timestamp: new Date(sI)
        })
      }
      captureOnExit(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        QI.g.capture(II, RI, {
          timestamp: new Date(sI)
        })
      }
      captureClientError(II, RI, sI) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: II,
          message: kI(RI).slice(0, 300),
          source: null,
          error_name: null,
          ...sI
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const II = performance.now() + 1500,
          RI = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= II) && clearInterval(RI)
          }), 100)
      }
      setVideoStatus(II, RI) {
        QI.g.register({
          replay_video_status: II
        });
        const sI = "stopped_cellular" === II ? "cellular" : "stopped_error" === II ? "error" : null;
        null !== sI && (this.capture("replay_video_stopped", {
          reason: sI,
          detail: null === RI ? null : kI(RI).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: sI
        }))
      }
      setVideoPaused(II, RI) {
        this.heldMarkers.add(WI.q.videoPaused, {
          paused: II,
          grabMs: Math.round(10 * RI) / 10
        })
      }
      stopDomRecording() {
        QI.g.stopSessionRecording(), QI.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), QI.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(II) {
        null !== this.onDomBatch ? this.onDomBatch(II) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var II;
        return !(null === (II = QI.g.sessionRecording) || void 0 === II || !II.started) && (DI().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const II = DI().rrwebPlugins,
            RI = II.getRecordConsolePlugin;
          II.getRecordConsolePlugin = () => RI({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const II = DI().rrweb.record,
          RI = II.takeFullSnapshot;
        II.takeFullSnapshot = II => {
          RI(II), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(WI.q.clock, {
          epochMs: (0, Rs.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(II, RI) {
        this.clockMarked && II % RI !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(II) {
        var RI, sI;
        let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || QI.g.sessionRecordingStarted()) && null !== (RI = null === (sI = QI.g.sessionRecording) || void 0 === sI ? void 0 : sI.tryAddCustomEvent(II, WI)) && void 0 !== RI && RI
      }
      gameJoined(II, RI) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(RI), QI.g.register(RI), this.firstGameJoined || (this.firstGameJoined = !0, QI.g.setPersonProperties(void 0, {
          first_game_ever: RI.game_name,
          first_game_ever_with_variation: RI.game_name_with_variation,
          first_game_ever_analytics_id: RI.game_analytics_id
        })), this.tags.gameJoined(II, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(II) {
        this.tags.setFlag(II) && this.updateTags()
      }
      addHitch(II) {
        this.tags.addHitch(II) && this.updateTags()
      }
      setSessionProperties(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        QI.g.register(II), RI && QI.g.setPersonProperties(II)
      }
      addPingSample(II) {
        this.tags.addPingSample(II) && this.updateTags()
      }
      addFpsSample(II) {
        this.fpsMonitor.addSample(II, Date.now());
        const RI = this.fpsMonitor.getTags();
        null !== RI && (this.tags.setFpsTags(RI), this.updateTags())
      }
      addUnboundKeyPresses(II) {
        this.tags.addUnboundKeyPresses(II), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const II = this.tags.toProperties(),
          RI = JSON.stringify(II);
        RI !== this.lastTagsJson && (this.lastTagsJson = RI, QI.g.register(II), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, QI.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const II of this.gameContextKeys) QI.g.unregister(II);
        this.gameContextKeys = []
      }
    }
  },
  43102: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    const WI = 20;
    let QI = Date.now() - performance.now();

    function TI() {
      const II = performance.now(),
        RI = Date.now();
      return Math.abs(RI - (II + QI)) > WI && (QI = RI - II), II + QI
    }
  },
  43121: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      d: () => eI,
      h: () => TI
    });
    var WI = sI(2096);
    const QI = 32768;

    function TI(II) {
      return (new TextEncoder).encode(II).byteLength
    }
    const eI = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(II, RI, sI, QI) {
        if (this.inFlightBytes + sI > 49152) return await fetch(II, RI);
        this.inFlightBytes += sI, this.countLabel(QI, 1);
        const TI = () => {
          this.inFlightBytes -= sI, this.countLabel(QI, -1)
        };
        let eI;
        try {
          eI = await fetch(II, {
            ...RI,
            keepalive: !0
          })
        } catch (MI) {
          var gI;
          if (TI(), null !== (gI = RI.signal) && void 0 !== gI && gI.aborted || (0, WI.b)()) throw MI;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", MI), await fetch(II, RI)
        }
        return TI(), eI
      }
      isInFlight(II) {
        var RI;
        return (null !== (RI = this.inFlightLabels.get(II)) && void 0 !== RI ? RI : 0) > 0
      }
      sendBeacon(II, RI) {
        const sI = TI(RI);
        return !(this.inFlightBytes + sI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([RI], {
          type: "text/plain"
        })), sI)
      }
      sendUploadBeacon(II, RI, sI) {
        return !(this.inFlightBytes + sI > 40960) && this.beaconSent(navigator.sendBeacon(II, RI), sI)
      }
      countLabel(II, RI) {
        var sI;
        void 0 !== II && this.inFlightLabels.set(II, (null !== (sI = this.inFlightLabels.get(II)) && void 0 !== sI ? sI : 0) + RI)
      }
      beaconSent(II, RI) {
        return II && (this.inFlightBytes += RI, setTimeout((() => {
          this.inFlightBytes -= RI
        }), 1e4)), II
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);