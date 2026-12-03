export const id = 68;
export const ids = [68];
export const modules = {
  43329: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ReplayPostHog: () => aF
    });
    var tU = FU(4512),
      aU = FU(43337),
      gU = FU(43320);
    class pU {
      constructor(UU) {
        this.replay = UU, this.unsent = []
      }
      add(UU, uU) {
        this.unsent.push({
          tag: UU,
          payload: uU
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const nU = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      NU = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      dU = "redacted",
      AU = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      oU = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      WU = /\/play\//i,
      KU = /lobby|party/i;

    function xU(UU) {
      try {
        return decodeURIComponent(UU)
      } catch {
        return null
      }
    }

    function LU(UU) {
      const uU = UU.includes("%") ? xU(UU) : null;
      if (null === uU || uU === UU) return UU;
      let FU = eU(`?${uU}`).slice(1);
      return FU === uU && (FU = LU(uU)), FU === uU ? UU : encodeURIComponent(FU)
    }

    function eU(UU) {
      return UU.includes("=") || WU.test(UU) ? UU.replace(AU, ((UU, uU, FU, tU) => {
        var aU;
        const gU = (null !== (aU = xU(FU)) && void 0 !== aU ? aU : FU).toLowerCase();
        if (nU.has(gU)) return `${uU}${FU}=${dU}`;
        if (NU.has(gU) && "" !== tU) return `${uU}${FU}=<masked>`;
        const pU = LU(tU);
        return pU === tU ? UU : `${uU}${FU}=${pU}`
      })).replace(oU, `$1${dU}`) : UU
    }
    const bU = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function qU(UU, uU) {
      return bU.has(UU.toLowerCase()) ? eU(uU) : uU
    }

    function CU(UU) {
      return KU.test(UU) ? dU : eU(UU)
    }

    function vU(UU) {
      if (UU)
        for (const [uU, FU] of Object.entries(UU)) "string" === typeof FU && (UU[uU] = eU(FU))
    }

    function iU(UU) {
      var uU;
      Array.isArray(UU.payload) && (UU.payload = (uU = UU.payload).some((UU => "string" === typeof UU && KU.test(UU))) ? [JSON.stringify(dU)] : uU.map((UU => "string" === typeof UU ? eU(UU) : UU))), Array.isArray(UU.trace) && (UU.trace = UU.trace.map((UU => "string" === typeof UU ? eU(UU) : UU)))
    }

    function sU(UU) {
      if (null === UU) return null;
      const uU = UU.properties.$snapshot_data;
      return vU(UU.properties), vU(UU.properties.$set), vU(UU.properties.$set_once), vU(UU.$set), vU(UU.$set_once),
        function(UU) {
          if (Array.isArray(UU))
            for (const uU of UU) {
              const UU = null === uU || void 0 === uU ? void 0 : uU.data;
              if (!UU || "object" !== typeof UU) continue;
              "string" === typeof UU.href && (UU.href = eU(UU.href));
              const FU = UU.payload;
              FU && "object" === typeof FU && (uU.type === tU.d.Plugin && "string" === typeof UU.plugin && UU.plugin.includes("console") ? iU(FU) : vU(FU))
            }
        }(uU), UU
    }
    const GU = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      PU = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      hU = new Set(["data-pad-key", "data-pad-repeat"]),
      EU = new Set(["href", "src", "srcset", "xlink:href"]),
      yU = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      cU = "img, picture, video";

    function zU(UU, uU, FU) {
      const tU = UU.toLowerCase();
      return "style" === tU ? uU.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : EU.has(tU) && "A" !== FU.tagName ? qU(UU, uU) : GU.has(tU) || PU.has(tU) || tU.startsWith("data-pad-") && !hU.has(tU) ? uU : uU.replace(/\S/g, "*")
    }

    function JU(UU) {
      if (!/^(https?:\/\/|\/)/i.test(UU)) return UU;
      let uU;
      try {
        uU = new URL(UU, "https://bloxd.invalid")
      } catch {
        return UU
      }
      const [FU = "", ...tU] = uU.pathname.split("/").slice(1), aU = `/${FU}${tU.some((UU=>""!==UU))?"/*":""}`;
      return UU.startsWith("/") ? aU : `${uU.origin}${aU}`
    }

    function SU(UU) {
      if (UU)
        for (const [uU, FU] of Object.entries(UU)) yU.has(uU) ? delete UU[uU] : "string" === typeof FU && (UU[uU] = JU(FU))
    }

    function ZU(UU) {
      ! function(UU) {
        if (Array.isArray(UU))
          for (const uU of UU) {
            const UU = null === uU || void 0 === uU ? void 0 : uU.data;
            UU && "object" === typeof UU && ("string" === typeof UU.href && (UU.href = JU(UU.href)), UU.payload && "object" === typeof UU.payload && SU(UU.payload))
          }
      }(UU.properties.$snapshot_data), SU(UU.properties), "$screen" === UU.event && String(UU.properties.$screen_name).startsWith("custom: ") && (UU.properties.$screen_name = `custom: ${String(UU.properties.game_analytics_id)}`), SU(UU.properties.$set), SU(UU.properties.$set_once), SU(UU.$set), SU(UU.$set_once)
    }
    const jU = tU.k.map((UU => `.${UU}`)).join(", "),
      QU = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      rU = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function IU(UU, uU) {
      return null !== uU && void 0 !== uU && uU.closest(jU) ? UU : UU.replace(/\S/g, "*")
    }

    function kU(UU) {
      const uU = function(UU) {
        return UU.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...QU, cU].join(", "),
            maskTextSelector: "*",
            maskTextFn: UU.showsChat ? IU : null,
            maskAttributeFn: zU
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...QU, (uU = UU.ownOrigins, `img[src^="http"]${uU.map((UU=>`:not([src^="${UU}/"])`)).join("")}`)].join(", "),
            maskTextSelector: UU.showsChat ? rU : `${rU}, ${jU}`,
            maskAttributeFn: qU
          }
        };
        var uU
      }(UU);
      return {
        api_host: UU.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: UU.recordingId,
          isIdentifiedID: !1,
          sessionID: UU.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...NU],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: UU.allowAutomatedBrowsers,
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
        enable_recording_console_log: uU.enable_recording_console_log,
        before_send: uU => {
          const FU = sU(uU);
          return null === FU || (UU.anonymised && ZU(FU), "$snapshot" === FU.event ? function(UU, uU) {
            const {
              $snapshot_data: FU,
              $window_id: tU
            } = UU.properties;
            try {
              uU({
                windowId: tU,
                events: FU
              })
            } catch (aU) {
              console.error("Session replay couldn't take a page recording batch.", aU)
            }
          }(FU, UU.onDomBatch) : UU.onTimelineEvent(FU)), null
        },
        disable_session_recording: !UU.recordDom,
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
          ...uU.session_recording
        }
      }
    }

    function BU() {
      return window.__PosthogExtensions__
    }
    var MU = FU(726),
      XU = FU(147);

    function RU() {
      var UU;
      const uU = navigator,
        FU = new Date;
      return {
        local_hour: FU.getHours(),
        local_weekday: FU.getDay(),
        ...uU.hardwareConcurrency ? {
          cpu_cores: uU.hardwareConcurrency
        } : {},
        ...uU.deviceMemory ? {
          device_memory_gb: uU.deviceMemory
        } : {},
        ...null !== (UU = uU.connection) && void 0 !== UU && UU.effectiveType ? {
          network_type: uU.connection.effectiveType
        } : {}
      }
    }

    function fU(UU) {
      var uU;
      const FU = UU.tags;
      return {
        panel_entry_reason: null !== (uU = FU.recording_reason) && void 0 !== uU ? uU : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === FU.sample_rate ? {} : {
          panel_entry_sample_rate: FU.sample_rate
        }
      }
    }

    function lU(UU, uU) {
      return {
        recording_id: UU.recordingId,
        recording_scopes: UU.scopes.join(","),
        dom_recorded: uU
      }
    }

    function OU(UU, uU) {
      const FU = {};
      for (const [tU, aU] of Object.entries(uU)) FU[`${UU}${tU}`] = aU;
      return FU
    }
    var TU = FU(763),
      HU = FU(6250);
    class mU {
      constructor(UU) {
        this.options = UU, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(UU, uU) {
        this.evictExpired(UU, uU);
        let FU = this.buckets.get(UU);
        var tU, aU;
        (void 0 === FU || uU - FU.startMs >= this.options.windowMs) && (FU = {
          startMs: uU,
          count: 0,
          suppressed: null !== (tU = null === (aU = FU) || void 0 === aU ? void 0 : aU.suppressed) && void 0 !== tU ? tU : 0
        }, this.buckets.set(UU, FU));
        if (FU.count >= this.options.maxPerWindow) return FU.suppressed++, null;
        FU.count++;
        const gU = FU.suppressed;
        return FU.suppressed = 0, gU
      }
      evictExpired(UU, uU) {
        if (!(uU - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = uU;
          for (const [FU, tU] of this.buckets) {
            const aU = (uU - tU.startMs) / this.options.windowMs;
            FU !== UU && aU >= (0 === tU.suppressed ? 1 : 10) && this.buckets.delete(FU)
          }
        }
      }
    }

    function wU(UU, uU, FU) {
      const tU = new URL(UU);
      return tU.pathname = `${tU.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(uU)}`, tU.searchParams.set("timestamp", String(Math.round(FU - 5e3))), tU.toString()
    }
    class YU {
      constructor(UU) {
        this.options = UU, this.throttle = new mU({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(UU, uU) {
        const FU = Date.now(),
          tU = this.throttle.allow("logged", FU);
        var aU;
        null !== tU && this.options.captureError(UU.message || UU.name, {
          error_name: UU.name || null,
          error_fingerprint: null !== (aU = uU.fingerprint) && void 0 !== aU ? aU : null,
          suppressed_since_last: tU
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: wU(this.options.dashboardHost, this.options.getSessionId(), FU)
          } : {}
        }
      }
    }

    function VU(UU) {
      return UU < 50 ? "<50" : UU < 100 ? "50-100" : UU < 200 ? "100-200" : UU < 400 ? "200-400" : "400+"
    }
    class DU {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(UU, uU) {
        this.gamesJoined.includes(UU) || this.gamesJoined.push(UU), null === this.firstGame && (this.firstGame = {
          joinedAtMs: uU,
          leftAtMs: null
        })
      }
      gameLeft(UU) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = UU)
      }
      setFlag(UU) {
        return !this.flags.has(UU) && (this.flags.add(UU), !0)
      }
      setFpsTags(UU) {
        this.fpsTags = UU
      }
      addHitch(UU) {
        return !(UU <= this.maxHitchMs) && (this.maxHitchMs = UU, !0)
      }
      addPingSample(UU) {
        const uU = this.pingTags();
        this.pingSumMs += UU, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, UU);
        const FU = this.pingTags();
        return (null === uU || void 0 === uU ? void 0 : uU.ping_avg_bucket) !== (null === FU || void 0 === FU ? void 0 : FU.ping_avg_bucket) || (null === uU || void 0 === uU ? void 0 : uU.ping_max_bucket) !== (null === FU || void 0 === FU ? void 0 : FU.ping_max_bucket)
      }
      addUnboundKeyPresses(UU) {
        for (const [FU, tU] of UU) {
          var uU;
          this.unboundKeyPresses.set(FU, (null !== (uU = this.unboundKeyPresses.get(FU)) && void 0 !== uU ? uU : 0) + tU)
        }
      }
      toProperties() {
        var UU;
        let uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (UU = this.gamesJoined[0]) && void 0 !== UU ? UU : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(uU),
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
        let UU = 0,
          uU = "",
          FU = 0;
        for (const [tU, aU] of this.unboundKeyPresses) UU += aU, (aU > FU || aU === FU && tU < uU) && (uU = tU, FU = aU);
        return {
          unbound_key_presses: UU,
          top_unbound_key: uU
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: VU(this.pingSumMs / this.pingSamples),
          ping_max_bucket: VU(this.maxPingMs)
        }
      }
      isQuickQuit(UU) {
        var uU;
        if (null === this.firstGame) return !1;
        const FU = null !== (uU = this.firstGame.leftAtMs) && void 0 !== uU ? uU : UU;
        return null !== FU && FU - this.firstGame.joinedAtMs < tU.n
      }
    }
    var Uu = FU(1471),
      uu = FU(1307),
      Fu = FU(384),
      tu = FU(1314),
      au = FU(1299),
      gu = FU(4542),
      pu = FU(22),
      nu = FU(2400),
      Nu = FU(25),
      du = FU(1646),
      Au = FU(1576),
      ou = FU(1853),
      Wu = FU(2774),
      Ku = FU(1999),
      xu = FU(43312),
      Lu = FU(101),
      eu = FU(43309),
      bu = FU(1595);
    class qu {
      constructor(UU, uU, FU) {
        this.replay = UU, this.quitContext = uU, this.flows = FU, this.errorThrottle = new mU({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new mU({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (UU => {
            const uU = UU.error;
            this.captureError("error", UU.message, UU.filename ? `${UU.filename}:${UU.lineno}:${UU.colno}` : null, uU instanceof Error ? uU.name : null, (0, eu.e)(UU))
          })), window.addEventListener("unhandledrejection", (UU => {
            const uU = UU.reason;
            this.captureError("unhandled_rejection", uU instanceof Error ? uU.message : String(uU), null, uU instanceof Error ? uU.name : null, (0, eu.e)(UU))
          })), Nu.h.subscribe("unrecoverableError", (UU => {
            this.captureError("unrecoverable", UU, null, null, !0)
          })),
          function(UU) {
            var uU, FU;
            if ("undefined" === typeof PerformanceObserver || null === (uU = null === (FU = PerformanceObserver.supportedEntryTypes) || void 0 === FU ? void 0 : FU.includes("long-animation-frame")) || void 0 === uU || !uU) return;
            let tU = null;
            new PerformanceObserver((uU => {
              for (const gU of uU.getEntries()) {
                var FU, aU;
                const uU = gU,
                  pU = !(null !== tU && uU.startTime - tU.endMs < 50) || uU.duration >= 3 * (null !== (FU = null === (aU = tU) || void 0 === aU ? void 0 : aU.durationMs) && void 0 !== FU ? FU : 0);
                tU = {
                  endMs: uU.startTime + uU.duration,
                  durationMs: uU.duration
                }, !document.hidden && uU.duration >= 100 && pU && UU({
                  frameMs: uU.duration,
                  mainThreadMs: (0, bu.q)(uU)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((UU => {
            this.onFrameHitch(UU)
          }))
      }
      attachToRender() {
        var UU;
        if (this.attachedToRender) return;
        const uU = (0, Au.O)().gameRender();
        if (null === uU) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", uU.renderer],
          ["gpu_vendor", (0, Lu.getGpuVendor)()]
        ]));
        const FU = null !== (UU = uU.contextEvents) && void 0 !== UU ? UU : uU.canvas;
        FU.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), FU.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(UU, uU, FU, aU, gU) {
        const pU = CU(uU).slice(0, 300);
        gU && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const nU = this.errorThrottle.allow(`${UU}:${pU}`, Date.now());
        null !== nU && (this.replay.captureClientError(UU, pU, {
          source: FU,
          error_name: aU,
          suppressed_since_last: nU
        }), this.replay.addReplayMarker(tU.m.error, {
          kind: UU,
          message: pU
        }))
      }
      onFrameHitch(UU) {
        let {
          frameMs: uU,
          mainThreadMs: FU
        } = UU;
        const tU = this.flows.stay;
        if (null === tU || null === tU.playableAtMs || performance.now() - tU.playableAtMs < 2e3) return;
        (0, Ku.n)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(uU));
        const aU = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== aU && this.replay.capture("frame_hitch", {
          Yp: Math.round(uU),
          main_thread_ms: Math.round(FU),
          game_name_with_variation: tU.name,
          suppressed_since_last: aU
        })
      }
    }
    var Cu = FU(8186),
      vu = FU(371);
    class iu {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = UU, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === uU ? 1 / 0 : UU.indexOf(uU)
      }
      reach(UU) {
        const uU = this.steps.indexOf(UU);
        if (uU > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, uU), null;
        const FU = uU === this.gateIndex ? Math.max(uU, this.heldIndex) : uU;
        return FU <= this.furthestIndex ? null : (this.furthestIndex = FU, FU)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const su = {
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
    class Gu {
      constructor(UU) {
        this.threshold = UU, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(UU) {
        const {
          count: uU,
          windowMs: FU
        } = this.threshold;
        if (!this.armed && UU - this.lastAtMs >= FU && (this.armed = !0), this.lastAtMs = UU, !this.armed) return !1;
        for (this.times.push(UU); this.times.length > 0 && UU - this.times[0] >= FU;) this.times.shift();
        return !(this.times.length < uU) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Pu {
      constructor(UU) {
        this.onSignal = UU, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [uU, FU] of Object.entries(su)) this.bursts.set(uU, new Gu(FU))
      }
      note(UU, uU) {
        if (this.bursts.get(UU).note(uU)) {
          const {
            count: uU,
            windowMs: FU
          } = su[UU];
          this.signal(UU, uU, FU)
        }
      }
      checkIdle(UU) {
        let {
          nowMs: uU,
          lastInputAtMs: FU,
          pointerLocked: tU,
          playable: aU,
          visible: gU
        } = UU;
        uU - (null !== FU && void 0 !== FU ? FU : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && tU && aU && gU && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = UU && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (UU ? 1 : 0),
          frustration_signals: uU.join(",")
        }
      }
      signal(UU, uU, FU) {
        this.signalCount++, this.seen.includes(UU) || this.seen.push(UU), this.onSignal(UU, uU, FU)
      }
    }
    const hu = Cu.h.indexOf("first_input"),
      Eu = Cu.h.indexOf("first_move"),
      yu = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class cu {
      constructor(UU, uU, FU) {
        this.replay = UU, this.quitContext = uU, this.deps = FU, this.ladder = new iu(Cu.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new mU({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new pU(UU), this.frustration = new Pu(((UU, uU, FU) => {
          this.onFrustration(UU, uU, FU)
        })), uU.setFlowProperties((UU => this.quitProperties(UU)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var UU;
        this.reachStep("page_loaded"), Nu.h.subscribe("sessionReplayStayOpened", (UU => {
          this.resendStay(UU)
        })), Nu.h.subscribe("pointerLockUpdate", (UU => {
          this.pointerLockChanged(UU)
        })), Nu.h.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Nu.h.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Nu.h.subscribe("controlsTutorialShown", (UU => {
          this.controlsTutorialShown(UU)
        })), Nu.h.subscribe("showShopTouchTutorial", (UU => {
          !1 !== UU && this.controlsTutorialShown("shop")
        })), Nu.h.subscribe("appManagerUpdated|openInGameMenuName", (UU => {
          this.inGameMenuChanged(UU)
        })), Nu.h.subscribe("appManagerUpdated|openEverythingMenuName", (UU => {
          this.everythingMenuChanged(UU)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (UU = (0, xu.e)()) || void 0 === UU || UU.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(UU, uU, FU) {
        const tU = FU && uU === this.lastGameName;
        this.lastGameName = uU, this.stopWatchingMoves();
        const aU = {
          name: uU,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new iu(Cu.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = aU, this.reachStayStep("joined"), UU >= 2 && !tU && this.reachStep("second_game"), aU
      }
      gamePlayable() {
        const UU = this.currentStay;
        null !== UU && (UU.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const UU = this.currentStay;
        null === UU || null === UU.playableAtMs || UU.ladder.furthestStepIndex >= hu || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Bo() {
        var UU, uU, FU;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (UU = this.quitContext.getLastInputAtMs()) && void 0 !== UU ? UU : 0, null !== (uU = null === (FU = this.currentStay) || void 0 === FU ? void 0 : FU.playableAtMs) && void 0 !== uU ? uU : 0),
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
          input: yu[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(UU) {
        null !== UU && this.menuOpened(UU, "inventory" === UU ? "first_inventory_open" : null)
      }
      everythingMenuChanged(UU) {
        const uU = null === this.everythingMenu;
        this.everythingMenu = UU, null !== UU && (this.menuOpened(UU, UU === vu.q.SETTINGS ? "first_settings_open" : null), UU === vu.q.SETTINGS && uU && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(UU) {
        UU ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(UU) {
        const uU = `controls_tutorial_${UU}`;
        this.activations.has(uU) || (this.activations.add(uU), this.replay.capture("controls_tutorial_shown", {
          tutorial: UU,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const UU = this.currentStay;
        null !== UU && UU.unboundKeyPresses < Cu.i && (UU.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: UU.unboundKeyPresses
        }))
      }
      noteFrustration(UU) {
        this.frustration.note(UU, this.deps.now())
      }
      quitProperties(UU) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(UU),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var UU;
        return {
          furthest_step: null !== (UU = this.ladder.furthest) && void 0 !== UU ? UU : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(UU) {
        null !== this.ladder.reach(UU) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(tU.m.step, {
          step: Cu.e.indexOf(UU)
        }))
      }
      resendStay(UU) {
        const uU = this.currentStay;
        var FU;
        null !== uU && uU.name === UU && this.deps.publishStayProgress({
          furthestStep: null !== (FU = uU.ladder.furthest) && void 0 !== FU ? FU : void 0,
          unboundKeyPresses: uU.unboundKeyPresses
        })
      }
      reachStayStep(UU) {
        var uU;
        const FU = null === (uU = this.currentStay) || void 0 === uU ? void 0 : uU.ladder;
        void 0 !== FU && null !== FU.reach(UU) && this.deps.publishStayProgress({
          furthestStep: FU.furthest
        })
      }
      menuOpened(UU, uU) {
        this.replay.capture("menu_opened", {
          menu: UU
        }), null !== uU && this.activate(uU)
      }
      activate(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(UU) || (this.activations.add(UU), this.replay.capture(UU, {
          ...uU,
          ...this.timing()
        }))
      }
      timing() {
        var UU, uU;
        const FU = this.deps.now(),
          tU = null !== (UU = null === (uU = this.currentStay) || void 0 === uU ? void 0 : uU.playableAtMs) && void 0 !== UU ? UU : null;
        return {
          ms_since_page_load: Math.round(FU),
          ms_since_playable: null === tU ? null : Math.round(FU - tU)
        }
      }
      onFrustration(UU, uU, FU) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(tU.m.frustration, {
          signal: Cu.f.indexOf(UU)
        });
        const aU = this.frustrationThrottle.allow(UU, Date.now());
        null !== aU && this.replay.capture("frustration_signal", {
          signal: UU,
          count: uU,
          window_ms: FU,
          suppressed_since_last: aU
        })
      }
      watchMoves() {
        var UU, uU;
        if (0 === this.moveSubscriptions.length && (null !== (UU = null === (uU = this.currentStay) || void 0 === uU ? void 0 : uU.ladder.furthestStepIndex) && void 0 !== UU ? UU : 1 / 0) < Eu) {
          const UU = () => {
            this.moved()
          };
          this.moveSubscriptions = [Nu.h.subscribe("usedKeyboard", UU), Nu.h.subscribe("stickMoved", UU)]
        }
      }
      stopWatchingMoves() {
        for (const UU of this.moveSubscriptions) Nu.h.unsubscribe(UU);
        this.moveSubscriptions = []
      }
    }
    const zu = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Ju = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Su(UU) {
      var uU;
      return null !== (uU = Ju.find((uU => UU.includes(uU)))) && void 0 !== uU ? uU : "none"
    }

    function Zu(UU, uU, FU) {
      return null !== UU && uU - UU < FU
    }
    class ju {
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
      setFlowProperties(UU) {
        this.flowProperties = UU
      }
      noteInput(UU) {
        this.history.lastInputAtMs = UU
      }
      noteHitch(UU) {
        this.history.lastHitchAtMs = UU
      }
      noteDeath(UU) {
        this.history.lastDeathAtMs = UU
      }
      noteError(UU) {
        this.history.lastErrorAtMs = UU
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
      noteAdFinished(UU) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = UU
      }
      noteLoadStep(UU) {
        this.lastLoadStep = UU
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(UU) {
        const uU = function(UU, uU) {
            var FU, tU;
            const aU = [];
            return Zu(uU.lastHitchAtMs, UU.nowMs, 15e3) && aU.push("quit_after_hitch"), Zu(uU.lastDeathAtMs, UU.nowMs, 15e3) && aU.push("quit_after_death"), UU.loading ? aU.push("quit_during_load") : "page" !== UU.quitFrom || UU.inGame && !UU.menuOpen || aU.push("quit_in_menu"), Zu(null !== (FU = uU.lastInputAtMs) && void 0 !== FU ? FU : 0, UU.nowMs, 6e4) || aU.push("quit_idle"), (!0 === uU.adPlaying || Zu(null !== (tU = uU.lastAdFinishedAtMs) && void 0 !== tU ? tU : null, UU.nowMs, 3e4)) && aU.push("quit_after_ad"), aU
          }(UU, this.history),
          FU = function(UU, uU) {
            var FU;
            return Zu(uU.lastDeathAtMs, UU, 1e4) || Zu(null !== (FU = uU.lastErrorAtMs) && void 0 !== FU ? FU : null, UU, 1e4)
          }(UU.nowMs, this.history),
          tU = {
            quit_from: UU.quitFrom,
            in_game: UU.inGame,
            quit_reasons: uU.join(","),
            quit_reason: Su(uU),
            rage_quit: FU,
            ...this.flowProperties(FU)
          };
        var aU;
        uU.includes("quit_during_load") && (tU.last_load_step = null !== (aU = this.lastLoadStep) && void 0 !== aU ? aU : "none");
        null !== UU.gameName && (tU.game_name_with_variation = UU.gameName, tU.game_name = (0, Fu.Yb)(UU.gameName));
        for (const gU of zu) tU[gU] = uU.includes(gU);
        return {
          reasons: uU,
          properties: tU
        }
      }
    }
    class Qu {
      constructor(UU) {
        this.deps = UU, this.quitContext = new ju, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(UU) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", UU)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(UU) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: UU
        })
      }
      gameLeft(UU) {
        const uU = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          FU = this.switching,
          tU = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === UU) return;
        if (FU || (this.loading = !1), uU) return void this.quitContext.forgetGame();
        const aU = this.quitContext.quit({
          quitFrom: "game",
          gameName: UU,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: tU,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), FU ? this.captureSwitch(aU) : this.startPendingQuit(aU)
      }
      gameReplayOpened(UU) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(UU), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: UU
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
      pageHidden(UU) {
        if (this.exited) return;
        this.exited = !0;
        const uU = this.pendingQuit;
        null !== uU && (clearTimeout(uU.timer), this.pendingQuit = null, this.deps.onGameQuit(uU.quit), this.deps.captureOnExit("quit_context", uU.quit.properties, uU.atEpochMs));
        const FU = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          tU = this.quitContext.quit(FU);
        this.inGame && this.deps.onGameQuit(tU), this.deps.captureOnExit("quit_context", {
          ...UU,
          ...tU.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(UU) {
        this.resolvePendingQuitAsSwitch();
        const uU = {
          quit: UU,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === uU && (this.pendingQuit = null, this.deps.onGameQuit(UU), this.deps.capture("quit_context", UU.properties, uU.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = uU
      }
      resolvePendingQuitAsSwitch() {
        const UU = this.pendingQuit;
        null !== UU && (clearTimeout(UU.timer), this.pendingQuit = null, "string" === typeof UU.quit.properties.game_name_with_variation && this.captureSwitch(UU.quit))
      }
      captureSwitch(UU) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: UU.properties.game_name_with_variation,
          from_game_name: UU.properties.game_name,
          after_death: UU.reasons.includes("quit_after_death"),
          after_hitch: UU.reasons.includes("quit_after_hitch")
        })
      }
    }
    var ru = FU(8195);
    class Iu {
      constructor(UU) {
        this.replay = UU, this.pointerLockThrottle = new mU({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(UU) {
        UU.onUnboundKey((UU => {
          this.onUnboundKey(UU)
        })), UU.onPointerLock((UU => {
          const uU = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== uU && this.replay.capture("pointer_lock_changed", {
            locked: UU,
            in_game: "inGame" === pu.d.get("gameState"),
            menu_open: (0, Ku.n)(),
            suppressed_since_last: uU
          })
        })), Nu.h.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(UU) {
        var uU, FU;
        const tU = (0, du.c)().gameNameWithVariation;
        tU !== this.game && (this.flush(!1), this.game = tU);
        const aU = null !== (uU = (0, ru.j)(UU)) && void 0 !== uU ? uU : UU;
        this.counts.set(aU, (null !== (FU = this.counts.get(aU)) && void 0 !== FU ? FU : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(UU) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const uU = (FU = this.counts, [...FU].sort(((UU, uU) => uU[1] - UU[1] || (UU[0] < uU[0] ? -1 : 1))));
        var FU;
        let tU = 0;
        for (const [, gU] of uU) tU += gU;
        const aU = {
          key_counts: Object.fromEntries(uU),
          keys: uU.map((UU => {
            let [uU] = UU;
            return uU
          })).join(","),
          top_key: uU[0][0],
          presses: tU,
          game_name: null === this.game ? null : (0, Fu.Yb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), UU ? this.replay.captureOnExit("unbound_keys", aU) : this.replay.capture("unbound_keys", aU)
      }
    }
    var ku = FU(177);

    function Bu(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = ku.i[UU]) || void 0 === FU ? void 0 : FU.toLowerCase()) && void 0 !== uU ? uU : String(UU)
    }
    class Mu {
      constructor(UU, uU) {
        this.replay = UU, this.quitContext = uU, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(UU) {
        if (this.steps.has(UU)) return;
        const uU = performance.now();
        this.steps.set(UU, uU);
        const FU = Bu(UU);
        this.quitContext.noteLoadStep(FU), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: FU,
          step_number: UU,
          ms_since_page_load: Math.round(uU),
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
        let UU = null,
          uU = null;
        for (const [tU, aU] of [...this.steps].sort(((UU, uU) => UU[1] - uU[1]))) null !== uU && (null === UU || aU - uU > UU.ms) && (UU = {
          step: tU,
          ms: aU - uU
        }), uU = aU;
        const FU = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: FU,
          slowest_load_step: null === UU ? null : Bu(UU.step),
          slowest_load_step_ms: null === UU ? null : Math.round(UU.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const Xu = ["keydown", "pointerdown", "touchstart"];

    function Ru() {
      return performance.getEntriesByType("navigation")[0]
    }
    class fu {
      constructor(UU) {
        this.replay = UU, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(UU) {
            var uU;
            let FU = !1;
            const tU = (uU, tU, aU) => {
              FU || (FU = !0, UU(uU, tU, aU))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (uU = PerformanceObserver.supportedEntryTypes) && void 0 !== uU && uU.includes("first-input")) {
              const UU = new PerformanceObserver((uU => {
                const [FU] = uU.getEntries();
                UU.disconnect(), tU(FU.name, FU.startTime, !0)
              }));
              return void UU.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const aU = new AbortController,
              gU = UU => {
                aU.abort(), tU(UU.type, UU.timeStamp, !1)
              };
            for (const pU of Xu) window.addEventListener(pU, gU, {
              capture: !0,
              passive: !0,
              signal: aU.signal
            })
          }(((UU, uU, FU) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", UU],
              ["ms_since_page_load", Math.round(uU)],
              ["buffered", FU]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(UU, uU) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", UU],
          ["ms_since_playable", Math.round(performance.now() - uU)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const UU = Ru(),
          uU = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: UU ? Math.round(UU.responseStart) : null,
          first_contentful_paint_ms: uU ? Math.round(uU.startTime) : null,
          dom_content_loaded_ms: null !== UU && void 0 !== UU && UU.domContentLoadedEventEnd ? Math.round(UU.domContentLoadedEventEnd) : null,
          transfer_kb: UU ? Math.round(UU.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const FU = () => {
          var UU, uU;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (UU = null === (uU = Ru()) || void 0 === uU ? void 0 : uU.loadEventStart) && void 0 !== UU ? UU : performance.now())
          })
        };
        "complete" === document.readyState ? FU() : window.addEventListener("load", FU, {
          once: !0
        })
      }
    }
    class lu {
      constructor(UU, uU) {
        this.replay = UU, this.quitContext = uU, this.settings = pu.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Nu.h.subscribe("purchaseStarted", (UU => {
          let {
            product: uU
          } = UU;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: uU
          })
        })), Nu.h.subscribe("purchaseEnded", (UU => {
          let {
            outcome: uU
          } = UU;
          this.replay.capture("purchase_ended", {
            outcome: uU
          })
        })), Nu.h.subscribe("adRequested", (UU => {
          let {
            adKind: uU,
            provider: FU
          } = UU;
          this.adRequest = {
            adKind: uU,
            provider: FU,
            atMs: performance.now()
          }
        })), Nu.h.subscribe("appManagerUpdated|soundOnFromAd", (UU => {
          UU && null !== this.playingAd ? this.onAdFinished() : UU || null !== this.playingAd || this.onAdStarted()
        })), Nu.h.subscribe("appManagerUpdated|clientEscMenuOptions", (UU => {
          pu.d.isApplyingDefaults ? this.settings = UU : this.onSettingsChanged(UU)
        }))
      }
      onAdStarted() {
        var UU, uU;
        const FU = performance.now(),
          tU = null !== this.adRequest && FU - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (UU = null === tU || void 0 === tU ? void 0 : tU.adKind) && void 0 !== UU ? UU : "unknown",
          provider: null !== (uU = null === tU || void 0 === tU ? void 0 : tU.provider) && void 0 !== uU ? uU : null,
          startedAtMs: FU
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, FU))
      }
      onAdFinished() {
        const UU = performance.now(),
          uU = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(UU), this.replay.capture("ad_finished", {
          ...this.adProperties(uU, UU),
          ad_ms: Math.round(UU - uU.startedAtMs)
        })
      }
      adProperties(UU, uU) {
        return {
          ad_kind: UU.ad_kind,
          provider: UU.provider,
          minutes_since_page_load: Math.floor(uU / 6e4),
          in_game: "inGame" === pu.d.get("gameState")
        }
      }
      onSettingsChanged(UU) {
        Object.assign(this.pendingSettings, function(UU, uU) {
          const FU = {};
          for (const tU of Object.keys(uU)) UU[tU] !== uU[tU] && (FU[tU] = uU[tU]);
          return FU
        }(this.settings, UU)), this.settings = UU, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Ou(UU) {
      switch ((0, Uu.r)(UU)) {
        case uu.b.DISCORD_GUILD:
          return "discord_guild";
        case uu.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Uu.I)(UU) ? "public" : "private"
      }
    }
    class Tu {
      constructor(UU) {
        this.replay = UU, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new fu(UU), this.leaves = new Qu({
          capture: (uU, FU, tU) => {
            void 0 === tU ? UU.capture(uU, FU) : UU.captureAt(uU, FU, tU)
          },
          captureOnExit: (uU, FU, tU) => {
            UU.captureOnExit(uU, FU, tU)
          },
          onGameQuit: UU => {
            let {
              reasons: uU,
              properties: FU
            } = UU;
            const tU = FU.game_name_with_variation;
            Nu.h.ao("sessionReplayGameQuit", {
              reasons: uU,
              gameName: "string" === typeof tU ? tU : null
            })
          },
          isMenuOpen: Ku.n,
          isJoinAbandoned: Wu.e,
          now: () => performance.now()
        }), this.joinLoad = new Mu(UU, this.leaves.quitContext), this.flows = function(UU, uU) {
          return new cu(UU, uU, {
            now: () => performance.now(),
            isTouchScreen: () => pu.d.get("isTouchScreen"),
            getInputDevice: () => pu.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: UU => {
              Nu.h.ao("sessionReplayStayProgress", UU)
            }
          })
        }(UU, this.leaves.quitContext), this.health = new qu(UU, this.leaves.quitContext, this.flows)
      }
      start() {
        const UU = (0, xu.e)(),
          uU = new Iu(this.replay);
        null !== UU && uU.start(UU), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const FU = pu.d.get("gameState");
        "inGame" === FU ? this.joinConnectedGame() : "loadingScreen" !== FU && "findingLobby" !== FU || this.leaves.joinStarted(), this.subscribeToGameFlow(), new lu(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Au.F)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.rC()
        }), 1e3), window.addEventListener("pagehide", (() => {
          uU.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (UU => {
          UU.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const UU = UU => {
          var uU, FU;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(UU.timeStamp), this.flows.input();
          const tU = null !== (uU = null === (FU = this.flows.stay) || void 0 === FU ? void 0 : FU.playableAtMs) && void 0 !== uU ? uU : null;
          this.pageEvents.firstInGameInputSent || null === tU || this.pageEvents.onFirstInGameInput(UU.type, tU)
        };
        for (const uU of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(uU, UU, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Nu.h.subscribe("joinedGame", (UU => {
          let {
            gameNameWithVariation: uU,
            lobbyName: FU
          } = UU;
          (0, Wu.e)() || this.onJoinedGame(uU, FU)
        })), Nu.h.subscribe("leaveGame", (() => {
          var UU, uU;
          const FU = null !== (UU = null === (uU = this.flows.stay) || void 0 === uU ? void 0 : uU.name) && void 0 !== UU ? UU : null;
          this.onLeftGame(), this.leaves.gameLeft(FU)
        })), Nu.h.subscribe("replayViewer|replayLoaded", (() => {
          const UU = this.flows.stay;
          null !== UU && (this.onLeftGame(), this.leaves.gameReplayOpened(UU.name))
        })), Nu.h.subscribe("matchmakeAndPlayStepCompleted", (UU => {
          let {
            step: uU
          } = UU;
          this.joinLoad.stepCompleted(uU)
        })), Nu.h.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Nu.h.subscribe("joinFailed", (UU => {
          let {
            step: uU,
            severity: FU
          } = UU;
          this.leaves.joinFailed({
            step: uU,
            severity: FU,
            game_name_with_variation: (0, du.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Nu.h.subscribe("kickedForAfk", (() => {
          var UU, uU;
          this.leaves.kickedForAfk(null !== (UU = null === (uU = this.flows.stay) || void 0 === uU ? void 0 : uU.name) && void 0 !== UU ? UU : null)
        })), Nu.h.subscribe("unwantedLeftGame", (UU => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: UU.reason,
            can_reconnect: UU.canReconnect,
            automatically_reconnect: UU.automaticallyReconnect,
            requires_refresh: UU.requiresRefresh
          })
        })), Nu.h.subscribe("appManagerUpdated|gameState", (UU => {
          "loadingScreen" === UU ? this.leaves.joinStarted() : "findingLobby" === UU ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: pu.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === UU ? this.onPlayable() : "landingPage" === UU && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Nu.h.subscribe("appManagerUpdated|gameEntrySource", (UU => {
          "autoReconnect" !== UU && "manualReconnect" !== UU || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === UU
          })
        })), Nu.h.subscribe("sessionReplayPlayerKill", (UU => {
          let {
            killstreak: uU
          } = UU;
          this.replay.capture("player_kill", {
            killstreak: uU
          })
        }))
      }
      onPlayable() {
        (0, Wu.e)() || (0, du.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, du.g)()) return;
        const {
          gameNameWithVariation: UU,
          lobbyName: uU
        } = (0, du.c)();
        null !== UU && null !== uU ? this.onJoinedGame(UU, uU) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(UU, uU) {
        this.replay.takeFullSnapshot();
        const FU = (0, Uu.I)(uU),
          tU = pu.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, UU, "autoReconnect" === tU || "manualReconnect" === tU), "inGame" === pu.d.get("gameState") && this.flows.gamePlayable();
        const aU = ou.clientSidePartyStateManager.getPartyInformation(),
          gU = {
            game_name: (0, Fu.Yb)(UU),
            game_name_with_variation: UU,
            game_number: this.gamesJoined,
            game_analytics_id: (0, tu.f)(UU, FU),
            is_custom_game: (0, au.g)(UU),
            lobby_type: Ou(uU),
            in_party: null !== aU,
            party_size: null === aU ? 0 : aU.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(UU, gU), this.replay.capture("game_joined", {
          ...gU,
          entry_source: tU
        }), this.replay.capture("$screen", {
          $screen_name: gU.is_custom_game ? `custom: ${gU.game_analytics_id}` : gU.game_name
        }), this.subscribeToDeaths(UU)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const UU = this.flows.stay;
        null !== UU && (this.replay.capture("game_left", {
          game_name_with_variation: UU.name,
          duration_ms: Date.now() - UU.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(UU) {
        this.unsubscribeDeaths();
        let uU = !0;
        this.unsubscribeDeaths = nu.gameBridge.subscribe("localPlayerAliveSet", (FU => {
          const aU = uU && !FU;
          if (uU = FU, aU) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [uU, FU, aU] = nu.gameBridge.lookup("localPos", null), gU = {
              x: Math.round(uU),
              y: Math.round(FU),
              z: Math.round(aU)
            }, pU = this.flows.stay, nU = null === pU ? {} : {
              death_number: ++pU.deaths,
              seconds_since_join: Math.round((Date.now() - pU.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...gU,
              game_name_with_variation: UU,
              ...nU
            }), this.replay.addReplayMarker(tU.m.death, gU)
          }
        }))
      }
      rC() {
        this.health.attachToRender();
        const UU = performance.now(),
          uU = UU - this.lastTickMs,
          FU = uU <= 5e3,
          aU = this.flows.stay;
        if (null !== aU && null !== aU.playableAtMs && !document.hidden && FU && aU.visiblePlayedMs < 6e4 && (aU.visiblePlayedMs += uU, aU.visiblePlayedMs >= 6e4)) {
          const uU = Math.round(UU);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: aU.name,
            ms_since_page_load: uU,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: uU
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Bo();
        const gU = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(gU && FU && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / uU : null);
        const pU = gU ? gu.b.getLastColyseusPingMs() : null;
        null !== pU && this.replay.addPingSample(pU), this.framesThisTick = 0, this.lastTickMs = UU, this.ticks++, this.ticks % 2 === 0 && (gU && this.inputSinceActiveMarker && this.replay.addReplayMarker(tU.m.active), this.inputSinceActiveMarker = !1), this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Hu = FU(1448),
      mu = FU(1437),
      wu = FU(43277);

    function Yu(UU) {
      return UU.length + 64
    }
    async function Vu() {
      return new Response("{}")
    }

    function Du(UU, uU, FU) {
      return wu.d.fetch(UU, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: uU,
        signal: (0, Hu.t)(3e4)
      }, FU)
    }
    class UF {
      constructor(UU) {
        var uU, FU, tU;
        let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = UU, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (uU = aU.url) && void 0 !== uU ? uU : `${mu.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (FU = aU.post) && void 0 !== FU ? FU : Du, this.isHidden = null !== (tU = aU.isHidden) && void 0 !== tU ? tU : () => "hidden" === document.visibilityState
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
      add(UU) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const uU = function(UU) {
            const uU = {
              ...UU.properties
            };
            return void 0 !== UU.$set && (uU.$set = {
              ...UU.properties.$set,
              ...UU.$set
            }), void 0 !== UU.$set_once && (uU.$set_once = {
              ...UU.$set_once,
              ...UU.properties.$set_once
            }), void 0 !== UU.$unset && (uU.$unset = UU.$unset), {
              uuid: UU.uuid,
              event: UU.event,
              timestampMs: UU.timestamp.getTime(),
              properties: JSON.stringify(uU)
            }
          }(UU),
          FU = (0, wu.f)(JSON.stringify(uU));
        uU.properties.length > 32768 || uU.event.length > 64 || Yu(this.uploadToken) + FU > 102400 ? console.warn(`Session replay timeline event ${uU.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: uU,
          bytes: FU,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((UU, uU) => UU.event.timestampMs - uU.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const UU = this.takeBatch();
          this.refusedTokens.has(UU.uploadToken) || this.send(UU)
        }
      }
      trimToCap() {
        let UU = this.retries.length + this.queue.length - 1e3;
        if (UU <= 0) return void(this.overflowWarned = !1);
        const uU = Math.min(UU, this.retries.length);
        this.retries.splice(0, uU), UU -= uU, this.queue.splice(0, UU), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const UU = this.queue.shift(),
          uU = [UU];
        let FU = Yu(UU.uploadToken) + UU.bytes;
        for (; this.queue.length > 0 && uU.length < 100 && this.queue[0].uploadToken === UU.uploadToken && FU + this.queue[0].bytes <= 32768;) {
          const UU = this.queue.shift();
          uU.push(UU), FU += UU.bytes
        }
        return {
          uploadToken: UU.uploadToken,
          events: uU
        }
      }
      async send(UU) {
        const uU = await this.sendOnce(UU);
        if ("refused" === uU && this.refusedTokens.add(UU.uploadToken), "retryLater" !== uU) return;
        const FU = UU.events.filter((UU => ++UU.attempts < 3));
        FU.length < UU.events.length && console.error(`Session replay timeline: dropped ${UU.events.length-FU.length} events after 3 attempts.`), this.retries.push(...FU), this.trimToCap()
      }
      async sendOnce(UU) {
        const uU = {
            uploadToken: UU.uploadToken,
            sentAtMs: Date.now(),
            events: UU.events.map((UU => UU.event))
          },
          FU = JSON.stringify(uU);
        let tU, aU = null;
        try {
          tU = await this.post(this.url, FU, (0, wu.f)(FU)), tU.ok && (aU = await tU.json())
        } catch (gU) {
          return console.warn("Session replay timeline upload failed.", gU), "retryLater"
        }
        return null === aU ? 408 === tU.status || 429 === tU.status || tU.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${tU.status}; dropped ${UU.events.length} events.`), "dropped") : "rejected" in aU ? aU.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${aU.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var uF = FU(43258),
      FF = FU(6227),
      tF = FU(1583);
    class aF {
      constructor(UU) {
        var uU;
        this.tags = new DU, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new pU(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: FU
        } = UU;
        this.onDomBatch = UU.onDomBatch;
        const nU = null !== UU.onDomBatch;
        nU && this.patchRecorder(), this.timeline = new UF(FU.uploadToken, UU.dryRun ? {
            post: Vu
          } : {}), this.timeline.start(),
          function(UU) {
            const uU = {
                supportedCompression: [aU.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              FU = window;
            FU._POSTHOG_REMOTE_CONFIG = {
              ...FU._POSTHOG_REMOTE_CONFIG,
              [UU]: {
                config: uU
              }
            }
          }(UU.posthog.projectApiKey), aU.d.init(UU.posthog.projectApiKey, kU({
            apiHost: UU.posthog.apiHost,
            recordingId: FU.recordingId,
            recordDom: nU,
            ownOrigins: [window.location.origin, new URL(mu.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: FU.anonymised,
            showsChat: (0, tU.t)(FU),
            allowAutomatedBrowsers: (0, FF.b)((0, FF.i)(), !1),
            onTimelineEvent: UU => {
              this.timeline.add(UU), "$pageview" === UU.event && UU.properties.$current_url && this.addReplayMarker("$pageview", {
                href: UU.properties.$current_url
              })
            },
            onDomBatch: UU => {
              this.takeDomBatch(UU)
            }
          })), nU && aU.d.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = FU.recordingId, aU.d.onSessionId((UU => {
            UU !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${UU} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(UU, uU) {
            const {
              recording: FU
            } = UU, tU = {
              ...FU.tags,
              site_used: XU.siteUsed,
              subsite_used: null !== XU.subsiteUsed && void 0 !== XU.subsiteUsed ? XU.subsiteUsed : "",
              is_iframed: XU.isIframed,
              entry_path: location.pathname,
              ...RU(),
              ...lU(FU, uU),
              client_build: MU.c
            };
            aU.d.register(tU), null !== UU.videoStatus && aU.d.register({
              replay_video_status: UU.videoStatus
            }), aU.d.setPersonProperties(tU, {
              ...OU("initial_", tU),
              ...fU(FU)
            })
          }(UU, nU),
          function(UU) {
            if (UU) return;
            const uU = UU => {
                aU.d.register({
                  replay_visit_key: (0, HU.e)(UU)
                })
              },
              FU = (0, TU.peekVisitSessionId)();
            null !== FU && uU(FU), (0, TU.onVisitStarted)(uU)
          }(FU.anonymised), this.fpsMonitor = new gU.d({
            onEpisodeStarted: UU => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(UU)
              }), Nu.h.ao("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: UU => {
              this.capture("low_fps_episode", {
                duration_ms: UU.durationMs,
                min_fps: UU.minFps,
                avg_fps: UU.avgFps
              }), Nu.h.ao("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new YU({
            dashboardHost: null !== (uU = UU.posthog.dashboardHost) && void 0 !== uU ? uU : UU.posthog.apiHost,
            recordingId: FU.recordingId,
            getSessionId: () => aU.d.get_session_id(),
            domRecorded: nU,
            captureError: (UU, uU) => {
              this.captureClientError("logged", UU, uU)
            }
          }), (0, tF.annotateLoggedErrors)(((UU, uU) => this.errorLogLink.annotate(UU, uU))), new Tu(this).start()
      }
      capture(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        aU.d.capture(UU, uU)
      }
      captureAt(UU, uU, FU) {
        aU.d.capture(UU, uU, {
          timestamp: new Date(FU)
        })
      }
      captureOnExit(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        aU.d.capture(UU, uU, {
          timestamp: new Date(FU)
        })
      }
      captureClientError(UU, uU, FU) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: UU,
          message: CU(uU).slice(0, 300),
          source: null,
          error_name: null,
          ...FU
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const UU = performance.now() + 1500,
          uU = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= UU) && clearInterval(uU)
          }), 100)
      }
      setVideoStatus(UU, uU) {
        aU.d.register({
          replay_video_status: UU
        });
        const FU = "stopped_cellular" === UU ? "cellular" : "stopped_error" === UU ? "error" : null;
        null !== FU && (this.capture("replay_video_stopped", {
          reason: FU,
          detail: null === uU ? null : CU(uU).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: FU
        }))
      }
      setVideoPaused(UU, uU) {
        this.heldMarkers.add(tU.m.videoPaused, {
          paused: UU,
          grabMs: Math.round(10 * uU) / 10
        })
      }
      stopDomRecording() {
        aU.d.stopSessionRecording(), aU.d.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), aU.d.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(UU) {
        null !== this.onDomBatch ? this.onDomBatch(UU) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var UU;
        return !(null === (UU = aU.d.sessionRecording) || void 0 === UU || !UU.started) && (BU().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const UU = BU().rrwebPlugins,
            uU = UU.getRecordConsolePlugin;
          UU.getRecordConsolePlugin = () => uU({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const UU = BU().rrweb.record,
          uU = UU.takeFullSnapshot;
        UU.takeFullSnapshot = UU => {
          uU(UU), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(tU.m.clock, {
          epochMs: (0, uF.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(UU, uU) {
        this.clockMarked && UU % uU !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(UU) {
        var uU, FU;
        let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || aU.d.sessionRecordingStarted()) && null !== (uU = null === (FU = aU.d.sessionRecording) || void 0 === FU ? void 0 : FU.tryAddCustomEvent(UU, tU)) && void 0 !== uU && uU
      }
      gameJoined(UU, uU) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(uU), aU.d.register(uU), this.firstGameJoined || (this.firstGameJoined = !0, aU.d.setPersonProperties(void 0, {
          first_game_ever: uU.game_name,
          first_game_ever_with_variation: uU.game_name_with_variation,
          first_game_ever_analytics_id: uU.game_analytics_id
        })), this.tags.gameJoined(UU, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(UU) {
        this.tags.setFlag(UU) && this.updateTags()
      }
      addHitch(UU) {
        this.tags.addHitch(UU) && this.updateTags()
      }
      setSessionProperties(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        aU.d.register(UU), uU && aU.d.setPersonProperties(UU)
      }
      addPingSample(UU) {
        this.tags.addPingSample(UU) && this.updateTags()
      }
      addFpsSample(UU) {
        this.fpsMonitor.addSample(UU, Date.now());
        const uU = this.fpsMonitor.getTags();
        null !== uU && (this.tags.setFpsTags(uU), this.updateTags())
      }
      addUnboundKeyPresses(UU) {
        this.tags.addUnboundKeyPresses(UU), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const UU = this.tags.toProperties(),
          uU = JSON.stringify(UU);
        uU !== this.lastTagsJson && (this.lastTagsJson = uU, aU.d.register(UU), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, aU.d.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const UU of this.gameContextKeys) aU.d.unregister(UU);
        this.gameContextKeys = []
      }
    }
  },
  43258: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    const tU = 20;
    let aU = Date.now() - performance.now();

    function gU() {
      const UU = performance.now(),
        uU = Date.now();
      return Math.abs(uU - (UU + aU)) > tU && (aU = uU - UU), UU + aU
    }
  },
  43277: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      d: () => pU,
      f: () => gU
    });
    var tU = FU(2044);
    const aU = 32768;

    function gU(UU) {
      return (new TextEncoder).encode(UU).byteLength
    }
    const pU = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(UU, uU, FU, aU) {
        if (this.inFlightBytes + FU > 49152) return await fetch(UU, uU);
        this.inFlightBytes += FU, this.countLabel(aU, 1);
        const gU = () => {
          this.inFlightBytes -= FU, this.countLabel(aU, -1)
        };
        let pU;
        try {
          pU = await fetch(UU, {
            ...uU,
            keepalive: !0
          })
        } catch (NU) {
          var nU;
          if (gU(), null !== (nU = uU.signal) && void 0 !== nU && nU.aborted || (0, tU.c)()) throw NU;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", NU), await fetch(UU, uU)
        }
        return gU(), pU
      }
      isInFlight(UU) {
        var uU;
        return (null !== (uU = this.inFlightLabels.get(UU)) && void 0 !== uU ? uU : 0) > 0
      }
      sendBeacon(UU, uU) {
        const FU = gU(uU);
        return !(this.inFlightBytes + FU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([uU], {
          type: "text/plain"
        })), FU)
      }
      sendUploadBeacon(UU, uU, FU) {
        return !(this.inFlightBytes + FU > 40960) && this.beaconSent(navigator.sendBeacon(UU, uU), FU)
      }
      countLabel(UU, uU) {
        var FU;
        void 0 !== UU && this.inFlightLabels.set(UU, (null !== (FU = this.inFlightLabels.get(UU)) && void 0 !== FU ? FU : 0) + uU)
      }
      beaconSent(UU, uU) {
        return UU && (this.inFlightBytes += uU, setTimeout((() => {
          this.inFlightBytes -= uU
        }), 1e4)), UU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);