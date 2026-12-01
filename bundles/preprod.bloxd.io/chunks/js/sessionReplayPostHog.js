export const id = 65;
export const ids = [65];
export const modules = {
  42344: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ReplayPostHog: () => op
    });
    var HF = pF(4985),
      oF = pF(42349),
      vF = pF(42334);
    class WF {
      constructor(FF) {
        this.replay = FF, this.unsent = []
      }
      add(FF, jF) {
        this.unsent.push({
          tag: FF,
          payload: jF
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const tF = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      KF = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      zF = "redacted",
      CF = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      qF = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      gF = /\/play\//i,
      iF = /lobby|party/i;

    function lF(FF) {
      try {
        return decodeURIComponent(FF)
      } catch {
        return null
      }
    }

    function sF(FF) {
      const jF = FF.includes("%") ? lF(FF) : null;
      if (null === jF || jF === FF) return FF;
      let pF = ZF(`?${jF}`).slice(1);
      return pF === jF && (pF = sF(jF)), pF === jF ? FF : encodeURIComponent(pF)
    }

    function ZF(FF) {
      return FF.includes("=") || gF.test(FF) ? FF.replace(CF, ((FF, jF, pF, HF) => {
        var oF;
        const vF = (null !== (oF = lF(pF)) && void 0 !== oF ? oF : pF).toLowerCase();
        if (tF.has(vF)) return `${jF}${pF}=${zF}`;
        if (KF.has(vF) && "" !== HF) return `${jF}${pF}=<masked>`;
        const WF = sF(HF);
        return WF === HF ? FF : `${jF}${pF}=${WF}`
      })).replace(qF, `$1${zF}`) : FF
    }
    const yF = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function JF(FF, jF) {
      return yF.has(FF.toLowerCase()) ? ZF(jF) : jF
    }

    function RF(FF) {
      return iF.test(FF) ? zF : ZF(FF)
    }

    function DF(FF) {
      if (FF)
        for (const [jF, pF] of Object.entries(FF)) "string" === typeof pF && (FF[jF] = ZF(pF))
    }

    function hF(FF) {
      var jF;
      Array.isArray(FF.payload) && (FF.payload = (jF = FF.payload).some((FF => "string" === typeof FF && iF.test(FF))) ? [JSON.stringify(zF)] : jF.map((FF => "string" === typeof FF ? ZF(FF) : FF))), Array.isArray(FF.trace) && (FF.trace = FF.trace.map((FF => "string" === typeof FF ? ZF(FF) : FF)))
    }

    function bF(FF) {
      if (null === FF) return null;
      const jF = FF.properties.$snapshot_data;
      return DF(FF.properties), DF(FF.properties.$set), DF(FF.properties.$set_once), DF(FF.$set), DF(FF.$set_once),
        function(FF) {
          if (Array.isArray(FF))
            for (const jF of FF) {
              const FF = null === jF || void 0 === jF ? void 0 : jF.data;
              if (!FF || "object" !== typeof FF) continue;
              "string" === typeof FF.href && (FF.href = ZF(FF.href));
              const pF = FF.payload;
              pF && "object" === typeof pF && (jF.type === HF.d.Plugin && "string" === typeof FF.plugin && FF.plugin.includes("console") ? hF(pF) : DF(pF))
            }
        }(jF), FF
    }
    const OF = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      YF = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      XF = new Set(["data-pad-key", "data-pad-repeat"]),
      QF = new Set(["href", "src", "srcset", "xlink:href"]),
      mF = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      IF = "img, picture, video";

    function MF(FF, jF, pF) {
      const HF = FF.toLowerCase();
      return "style" === HF ? jF.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : QF.has(HF) && "A" !== pF.tagName ? JF(FF, jF) : OF.has(HF) || YF.has(HF) || HF.startsWith("data-pad-") && !XF.has(HF) ? jF : jF.replace(/\S/g, "*")
    }

    function TF(FF) {
      if (!/^(https?:\/\/|\/)/i.test(FF)) return FF;
      let jF;
      try {
        jF = new URL(FF, "https://bloxd.invalid")
      } catch {
        return FF
      }
      const [pF = "", ...HF] = jF.pathname.split("/").slice(1), oF = `/${pF}${HF.some((FF=>""!==FF))?"/*":""}`;
      return FF.startsWith("/") ? oF : `${jF.origin}${oF}`
    }

    function LF(FF) {
      if (FF)
        for (const [jF, pF] of Object.entries(FF)) mF.has(jF) ? delete FF[jF] : "string" === typeof pF && (FF[jF] = TF(pF))
    }

    function xF(FF) {
      ! function(FF) {
        if (Array.isArray(FF))
          for (const jF of FF) {
            const FF = null === jF || void 0 === jF ? void 0 : jF.data;
            FF && "object" === typeof FF && ("string" === typeof FF.href && (FF.href = TF(FF.href)), FF.payload && "object" === typeof FF.payload && LF(FF.payload))
          }
      }(FF.properties.$snapshot_data), LF(FF.properties), "$screen" === FF.event && String(FF.properties.$screen_name).startsWith("custom: ") && (FF.properties.$screen_name = `custom: ${String(FF.properties.game_analytics_id)}`), LF(FF.properties.$set), LF(FF.properties.$set_once), LF(FF.$set), LF(FF.$set_once)
    }
    const fF = HF.k.map((FF => `.${FF}`)).join(", "),
      aF = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      VF = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function EF(FF, jF) {
      return null !== jF && void 0 !== jF && jF.closest(fF) ? FF : FF.replace(/\S/g, "*")
    }

    function dF(FF) {
      const jF = function(FF) {
        return FF.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...aF, IF].join(", "),
            maskTextSelector: "*",
            maskTextFn: FF.showsChat ? EF : null,
            maskAttributeFn: MF
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...aF, (jF = FF.ownOrigins, `img[src^="http"]${jF.map((FF=>`:not([src^="${FF}/"])`)).join("")}`)].join(", "),
            maskTextSelector: FF.showsChat ? VF : `${VF}, ${fF}`,
            maskAttributeFn: JF
          }
        };
        var jF
      }(FF);
      return {
        api_host: FF.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: FF.recordingId,
          isIdentifiedID: !1,
          sessionID: FF.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...KF],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: FF.allowAutomatedBrowsers,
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
        enable_recording_console_log: jF.enable_recording_console_log,
        before_send: jF => {
          const pF = bF(jF);
          return null === pF || (FF.anonymised && xF(pF), "$snapshot" === pF.event ? function(FF, jF) {
            const {
              $snapshot_data: pF,
              $window_id: HF
            } = FF.properties;
            try {
              jF({
                windowId: HF,
                events: pF
              })
            } catch (oF) {
              console.error("Session replay couldn't take a page recording batch.", oF)
            }
          }(pF, FF.onDomBatch) : FF.onTimelineEvent(pF)), null
        },
        disable_session_recording: !FF.recordDom,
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
          ...jF.session_recording
        }
      }
    }

    function nF() {
      return window.__PosthogExtensions__
    }
    var BF = pF(657),
      AF = pF(121);

    function UF() {
      var FF;
      const jF = navigator,
        pF = new Date;
      return {
        local_hour: pF.getHours(),
        local_weekday: pF.getDay(),
        ...jF.hardwareConcurrency ? {
          cpu_cores: jF.hardwareConcurrency
        } : {},
        ...jF.deviceMemory ? {
          device_memory_gb: jF.deviceMemory
        } : {},
        ...null !== (FF = jF.connection) && void 0 !== FF && FF.effectiveType ? {
          network_type: jF.connection.effectiveType
        } : {}
      }
    }

    function eF(FF) {
      var jF;
      const pF = FF.tags;
      return {
        panel_entry_reason: null !== (jF = pF.recording_reason) && void 0 !== jF ? jF : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === pF.sample_rate ? {} : {
          panel_entry_sample_rate: pF.sample_rate
        }
      }
    }

    function GF(FF, jF) {
      return {
        recording_id: FF.recordingId,
        recording_scopes: FF.scopes.join(","),
        dom_recorded: jF
      }
    }

    function SF(FF, jF) {
      const pF = {};
      for (const [HF, oF] of Object.entries(jF)) pF[`${FF}${HF}`] = oF;
      return pF
    }
    var wF = pF(708),
      cF = pF(5895);
    class uF {
      constructor(FF) {
        this.options = FF, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(FF, jF) {
        this.evictExpired(FF, jF);
        let pF = this.buckets.get(FF);
        var HF, oF;
        (void 0 === pF || jF - pF.startMs >= this.options.windowMs) && (pF = {
          startMs: jF,
          count: 0,
          suppressed: null !== (HF = null === (oF = pF) || void 0 === oF ? void 0 : oF.suppressed) && void 0 !== HF ? HF : 0
        }, this.buckets.set(FF, pF));
        if (pF.count >= this.options.maxPerWindow) return pF.suppressed++, null;
        pF.count++;
        const vF = pF.suppressed;
        return pF.suppressed = 0, vF
      }
      evictExpired(FF, jF) {
        if (!(jF - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = jF;
          for (const [pF, HF] of this.buckets) {
            const oF = (jF - HF.startMs) / this.options.windowMs;
            pF !== FF && oF >= (0 === HF.suppressed ? 1 : 10) && this.buckets.delete(pF)
          }
        }
      }
    }

    function rF(FF, jF, pF) {
      const HF = new URL(FF);
      return HF.pathname = `${HF.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(jF)}`, HF.searchParams.set("timestamp", String(Math.round(pF - 5e3))), HF.toString()
    }
    class kF {
      constructor(FF) {
        this.options = FF, this.throttle = new uF({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(FF, jF) {
        const pF = Date.now(),
          HF = this.throttle.allow("logged", pF);
        var oF;
        null !== HF && this.options.captureError(FF.message || FF.name, {
          error_name: FF.name || null,
          error_fingerprint: null !== (oF = jF.fingerprint) && void 0 !== oF ? oF : null,
          suppressed_since_last: HF
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: rF(this.options.dashboardHost, this.options.getSessionId(), pF)
          } : {}
        }
      }
    }

    function PF(FF) {
      return FF < 50 ? "<50" : FF < 100 ? "50-100" : FF < 200 ? "100-200" : FF < 400 ? "200-400" : "400+"
    }
    class NF {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(FF, jF) {
        this.gamesJoined.includes(FF) || this.gamesJoined.push(FF), null === this.firstGame && (this.firstGame = {
          joinedAtMs: jF,
          leftAtMs: null
        })
      }
      gameLeft(FF) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = FF)
      }
      setFlag(FF) {
        return !this.flags.has(FF) && (this.flags.add(FF), !0)
      }
      setFpsTags(FF) {
        this.fpsTags = FF
      }
      addHitch(FF) {
        return !(FF <= this.maxHitchMs) && (this.maxHitchMs = FF, !0)
      }
      addPingSample(FF) {
        const jF = this.pingTags();
        this.pingSumMs += FF, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, FF);
        const pF = this.pingTags();
        return (null === jF || void 0 === jF ? void 0 : jF.ping_avg_bucket) !== (null === pF || void 0 === pF ? void 0 : pF.ping_avg_bucket) || (null === jF || void 0 === jF ? void 0 : jF.ping_max_bucket) !== (null === pF || void 0 === pF ? void 0 : pF.ping_max_bucket)
      }
      addUnboundKeyPresses(FF) {
        for (const [pF, HF] of FF) {
          var jF;
          this.unboundKeyPresses.set(pF, (null !== (jF = this.unboundKeyPresses.get(pF)) && void 0 !== jF ? jF : 0) + HF)
        }
      }
      toProperties() {
        var FF;
        let jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (FF = this.gamesJoined[0]) && void 0 !== FF ? FF : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(jF),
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
        let FF = 0,
          jF = "",
          pF = 0;
        for (const [HF, oF] of this.unboundKeyPresses) FF += oF, (oF > pF || oF === pF && HF < jF) && (jF = HF, pF = oF);
        return {
          unbound_key_presses: FF,
          top_unbound_key: jF
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: PF(this.pingSumMs / this.pingSamples),
          ping_max_bucket: PF(this.maxPingMs)
        }
      }
      isQuickQuit(FF) {
        var jF;
        if (null === this.firstGame) return !1;
        const pF = null !== (jF = this.firstGame.leftAtMs) && void 0 !== jF ? jF : FF;
        return null !== pF && pF - this.firstGame.joinedAtMs < HF.t
      }
    }
    var Fj = pF(1348),
      jj = pF(1209),
      pj = pF(362),
      Hj = pF(1218),
      oj = pF(1200),
      vj = pF(4060),
      Wj = pF(20),
      tj = pF(2223),
      Kj = pF(23),
      zj = pF(1518),
      Cj = pF(1446),
      qj = pF(1717),
      gj = pF(2447),
      ij = pF(1866),
      lj = pF(42322),
      sj = pF(84),
      Zj = pF(42316),
      yj = pF(1466);
    class Jj {
      constructor(FF, jF, pF) {
        this.replay = FF, this.quitContext = jF, this.flows = pF, this.errorThrottle = new uF({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new uF({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (FF => {
            const jF = FF.error;
            this.captureError("error", FF.message, FF.filename ? `${FF.filename}:${FF.lineno}:${FF.colno}` : null, jF instanceof Error ? jF.name : null, (0, Zj.e)(FF))
          })), window.addEventListener("unhandledrejection", (FF => {
            const jF = FF.reason;
            this.captureError("unhandled_rejection", jF instanceof Error ? jF.message : String(jF), null, jF instanceof Error ? jF.name : null, (0, Zj.e)(FF))
          })), Kj.l.subscribe("unrecoverableError", (FF => {
            this.captureError("unrecoverable", FF, null, null, !0)
          })),
          function(FF) {
            var jF, pF;
            if ("undefined" === typeof PerformanceObserver || null === (jF = null === (pF = PerformanceObserver.supportedEntryTypes) || void 0 === pF ? void 0 : pF.includes("long-animation-frame")) || void 0 === jF || !jF) return;
            let HF = null;
            new PerformanceObserver((jF => {
              for (const vF of jF.getEntries()) {
                var pF, oF;
                const jF = vF,
                  WF = !(null !== HF && jF.startTime - HF.endMs < 50) || jF.duration >= 3 * (null !== (pF = null === (oF = HF) || void 0 === oF ? void 0 : oF.durationMs) && void 0 !== pF ? pF : 0);
                HF = {
                  endMs: jF.startTime + jF.duration,
                  durationMs: jF.duration
                }, !document.hidden && jF.duration >= 100 && WF && FF({
                  frameMs: jF.duration,
                  mainThreadMs: (0, yj.n)(jF)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((FF => {
            this.onFrameHitch(FF)
          }))
      }
      attachToRender() {
        var FF;
        if (this.attachedToRender) return;
        const jF = (0, Cj.U)().gameRender();
        if (null === jF) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", jF.renderer],
          ["gpu_vendor", (0, sj.getGpuVendor)()]
        ]));
        const pF = null !== (FF = jF.contextEvents) && void 0 !== FF ? FF : jF.canvas;
        pF.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), pF.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(FF, jF, pF, oF, vF) {
        const WF = RF(jF).slice(0, 300);
        vF && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const tF = this.errorThrottle.allow(`${FF}:${WF}`, Date.now());
        null !== tF && (this.replay.captureClientError(FF, WF, {
          source: pF,
          error_name: oF,
          suppressed_since_last: tF
        }), this.replay.addReplayMarker(HF.r.error, {
          kind: FF,
          message: WF
        }))
      }
      onFrameHitch(FF) {
        let {
          frameMs: jF,
          mainThreadMs: pF
        } = FF;
        const HF = this.flows.stay;
        if (null === HF || null === HF.playableAtMs || performance.now() - HF.playableAtMs < 2e3) return;
        (0, ij.i)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(jF));
        const oF = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== oF && this.replay.capture("frame_hitch", {
          tK: Math.round(jF),
          main_thread_ms: Math.round(pF),
          game_name_with_variation: HF.name,
          suppressed_since_last: oF
        })
      }
    }
    var Rj = pF(7817),
      Dj = pF(344);
    class hj {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = FF, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === jF ? 1 / 0 : FF.indexOf(jF)
      }
      reach(FF) {
        const jF = this.steps.indexOf(FF);
        if (jF > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, jF), null;
        const pF = jF === this.gateIndex ? Math.max(jF, this.heldIndex) : jF;
        return pF <= this.furthestIndex ? null : (this.furthestIndex = pF, pF)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const bj = {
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
    class Oj {
      constructor(FF) {
        this.threshold = FF, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(FF) {
        const {
          count: jF,
          windowMs: pF
        } = this.threshold;
        if (!this.armed && FF - this.lastAtMs >= pF && (this.armed = !0), this.lastAtMs = FF, !this.armed) return !1;
        for (this.times.push(FF); this.times.length > 0 && FF - this.times[0] >= pF;) this.times.shift();
        return !(this.times.length < jF) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Yj {
      constructor(FF) {
        this.onSignal = FF, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [jF, pF] of Object.entries(bj)) this.bursts.set(jF, new Oj(pF))
      }
      note(FF, jF) {
        if (this.bursts.get(FF).note(jF)) {
          const {
            count: jF,
            windowMs: pF
          } = bj[FF];
          this.signal(FF, jF, pF)
        }
      }
      checkIdle(FF) {
        let {
          nowMs: jF,
          lastInputAtMs: pF,
          pointerLocked: HF,
          playable: oF,
          visible: vF
        } = FF;
        jF - (null !== pF && void 0 !== pF ? pF : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && HF && oF && vF && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = FF && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (FF ? 1 : 0),
          frustration_signals: jF.join(",")
        }
      }
      signal(FF, jF, pF) {
        this.signalCount++, this.seen.includes(FF) || this.seen.push(FF), this.onSignal(FF, jF, pF)
      }
    }
    const Xj = Rj.i.indexOf("first_input"),
      Qj = Rj.i.indexOf("first_move"),
      mj = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Ij {
      constructor(FF, jF, pF) {
        this.replay = FF, this.quitContext = jF, this.deps = pF, this.ladder = new hj(Rj.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new uF({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new WF(FF), this.frustration = new Yj(((FF, jF, pF) => {
          this.onFrustration(FF, jF, pF)
        })), jF.setFlowProperties((FF => this.quitProperties(FF)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var FF;
        this.reachStep("page_loaded"), Kj.l.subscribe("sessionReplayStayOpened", (FF => {
          this.resendStay(FF)
        })), Kj.l.subscribe("pointerLockUpdate", (FF => {
          this.pointerLockChanged(FF)
        })), Kj.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Kj.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Kj.l.subscribe("controlsTutorialShown", (FF => {
          this.controlsTutorialShown(FF)
        })), Kj.l.subscribe("showShopTouchTutorial", (FF => {
          !1 !== FF && this.controlsTutorialShown("shop")
        })), Kj.l.subscribe("appManagerUpdated|openInGameMenuName", (FF => {
          this.inGameMenuChanged(FF)
        })), Kj.l.subscribe("appManagerUpdated|openEverythingMenuName", (FF => {
          this.everythingMenuChanged(FF)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (FF = (0, lj.b)()) || void 0 === FF || FF.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(FF, jF, pF) {
        const HF = pF && jF === this.lastGameName;
        this.lastGameName = jF, this.stopWatchingMoves();
        const oF = {
          name: jF,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new hj(Rj.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = oF, this.reachStayStep("joined"), FF >= 2 && !HF && this.reachStep("second_game"), oF
      }
      gamePlayable() {
        const FF = this.currentStay;
        null !== FF && (FF.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const FF = this.currentStay;
        null === FF || null === FF.playableAtMs || FF.ladder.furthestStepIndex >= Xj || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Mq() {
        var FF, jF, pF;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (FF = this.quitContext.getLastInputAtMs()) && void 0 !== FF ? FF : 0, null !== (jF = null === (pF = this.currentStay) || void 0 === pF ? void 0 : pF.playableAtMs) && void 0 !== jF ? jF : 0),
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
          input: mj[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(FF) {
        null !== FF && this.menuOpened(FF, "inventory" === FF ? "first_inventory_open" : null)
      }
      everythingMenuChanged(FF) {
        const jF = null === this.everythingMenu;
        this.everythingMenu = FF, null !== FF && (this.menuOpened(FF, FF === Dj.q.SETTINGS ? "first_settings_open" : null), FF === Dj.q.SETTINGS && jF && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(FF) {
        FF ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(FF) {
        const jF = `controls_tutorial_${FF}`;
        this.activations.has(jF) || (this.activations.add(jF), this.replay.capture("controls_tutorial_shown", {
          tutorial: FF,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const FF = this.currentStay;
        null !== FF && FF.unboundKeyPresses < Rj.m && (FF.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: FF.unboundKeyPresses
        }))
      }
      noteFrustration(FF) {
        this.frustration.note(FF, this.deps.now())
      }
      quitProperties(FF) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(FF),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var FF;
        return {
          furthest_step: null !== (FF = this.ladder.furthest) && void 0 !== FF ? FF : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(FF) {
        null !== this.ladder.reach(FF) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(HF.r.step, {
          step: Rj.d.indexOf(FF)
        }))
      }
      resendStay(FF) {
        const jF = this.currentStay;
        var pF;
        null !== jF && jF.name === FF && this.deps.publishStayProgress({
          furthestStep: null !== (pF = jF.ladder.furthest) && void 0 !== pF ? pF : void 0,
          unboundKeyPresses: jF.unboundKeyPresses
        })
      }
      reachStayStep(FF) {
        var jF;
        const pF = null === (jF = this.currentStay) || void 0 === jF ? void 0 : jF.ladder;
        void 0 !== pF && null !== pF.reach(FF) && this.deps.publishStayProgress({
          furthestStep: pF.furthest
        })
      }
      menuOpened(FF, jF) {
        this.replay.capture("menu_opened", {
          menu: FF
        }), null !== jF && this.activate(jF)
      }
      activate(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(FF) || (this.activations.add(FF), this.replay.capture(FF, {
          ...jF,
          ...this.timing()
        }))
      }
      timing() {
        var FF, jF;
        const pF = this.deps.now(),
          HF = null !== (FF = null === (jF = this.currentStay) || void 0 === jF ? void 0 : jF.playableAtMs) && void 0 !== FF ? FF : null;
        return {
          ms_since_page_load: Math.round(pF),
          ms_since_playable: null === HF ? null : Math.round(pF - HF)
        }
      }
      onFrustration(FF, jF, pF) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(HF.r.frustration, {
          signal: Rj.g.indexOf(FF)
        });
        const oF = this.frustrationThrottle.allow(FF, Date.now());
        null !== oF && this.replay.capture("frustration_signal", {
          signal: FF,
          count: jF,
          window_ms: pF,
          suppressed_since_last: oF
        })
      }
      watchMoves() {
        var FF, jF;
        if (0 === this.moveSubscriptions.length && (null !== (FF = null === (jF = this.currentStay) || void 0 === jF ? void 0 : jF.ladder.furthestStepIndex) && void 0 !== FF ? FF : 1 / 0) < Qj) {
          const FF = () => {
            this.moved()
          };
          this.moveSubscriptions = [Kj.l.subscribe("usedKeyboard", FF), Kj.l.subscribe("stickMoved", FF)]
        }
      }
      stopWatchingMoves() {
        for (const FF of this.moveSubscriptions) Kj.l.unsubscribe(FF);
        this.moveSubscriptions = []
      }
    }
    const Mj = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Tj = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Lj(FF) {
      var jF;
      return null !== (jF = Tj.find((jF => FF.includes(jF)))) && void 0 !== jF ? jF : "none"
    }

    function xj(FF, jF, pF) {
      return null !== FF && jF - FF < pF
    }
    class fj {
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
      setFlowProperties(FF) {
        this.flowProperties = FF
      }
      noteInput(FF) {
        this.history.lastInputAtMs = FF
      }
      noteHitch(FF) {
        this.history.lastHitchAtMs = FF
      }
      noteDeath(FF) {
        this.history.lastDeathAtMs = FF
      }
      noteError(FF) {
        this.history.lastErrorAtMs = FF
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
      noteAdFinished(FF) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = FF
      }
      noteLoadStep(FF) {
        this.lastLoadStep = FF
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(FF) {
        const jF = function(FF, jF) {
            var pF, HF;
            const oF = [];
            return xj(jF.lastHitchAtMs, FF.nowMs, 15e3) && oF.push("quit_after_hitch"), xj(jF.lastDeathAtMs, FF.nowMs, 15e3) && oF.push("quit_after_death"), FF.loading ? oF.push("quit_during_load") : "page" !== FF.quitFrom || FF.inGame && !FF.menuOpen || oF.push("quit_in_menu"), xj(null !== (pF = jF.lastInputAtMs) && void 0 !== pF ? pF : 0, FF.nowMs, 6e4) || oF.push("quit_idle"), (!0 === jF.adPlaying || xj(null !== (HF = jF.lastAdFinishedAtMs) && void 0 !== HF ? HF : null, FF.nowMs, 3e4)) && oF.push("quit_after_ad"), oF
          }(FF, this.history),
          pF = function(FF, jF) {
            var pF;
            return xj(jF.lastDeathAtMs, FF, 1e4) || xj(null !== (pF = jF.lastErrorAtMs) && void 0 !== pF ? pF : null, FF, 1e4)
          }(FF.nowMs, this.history),
          HF = {
            quit_from: FF.quitFrom,
            in_game: FF.inGame,
            quit_reasons: jF.join(","),
            quit_reason: Lj(jF),
            rage_quit: pF,
            ...this.flowProperties(pF)
          };
        var oF;
        jF.includes("quit_during_load") && (HF.last_load_step = null !== (oF = this.lastLoadStep) && void 0 !== oF ? oF : "none");
        null !== FF.gameName && (HF.game_name_with_variation = FF.gameName, HF.game_name = (0, pj.Yb)(FF.gameName));
        for (const vF of Mj) HF[vF] = jF.includes(vF);
        return {
          reasons: jF,
          properties: HF
        }
      }
    }
    class aj {
      constructor(FF) {
        this.deps = FF, this.quitContext = new fj, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(FF) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", FF)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(FF) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: FF
        })
      }
      gameLeft(FF) {
        const jF = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          pF = this.switching,
          HF = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === FF) return;
        if (pF || (this.loading = !1), jF) return void this.quitContext.forgetGame();
        const oF = this.quitContext.quit({
          quitFrom: "game",
          gameName: FF,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: HF,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), pF ? this.captureSwitch(oF) : this.startPendingQuit(oF)
      }
      gameReplayOpened(FF) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(FF), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: FF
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
      pageHidden(FF) {
        if (this.exited) return;
        this.exited = !0;
        const jF = this.pendingQuit;
        null !== jF && (clearTimeout(jF.timer), this.pendingQuit = null, this.deps.onGameQuit(jF.quit), this.deps.captureOnExit("quit_context", jF.quit.properties, jF.atEpochMs));
        const pF = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          HF = this.quitContext.quit(pF);
        this.inGame && this.deps.onGameQuit(HF), this.deps.captureOnExit("quit_context", {
          ...FF,
          ...HF.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(FF) {
        this.resolvePendingQuitAsSwitch();
        const jF = {
          quit: FF,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === jF && (this.pendingQuit = null, this.deps.onGameQuit(FF), this.deps.capture("quit_context", FF.properties, jF.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = jF
      }
      resolvePendingQuitAsSwitch() {
        const FF = this.pendingQuit;
        null !== FF && (clearTimeout(FF.timer), this.pendingQuit = null, "string" === typeof FF.quit.properties.game_name_with_variation && this.captureSwitch(FF.quit))
      }
      captureSwitch(FF) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: FF.properties.game_name_with_variation,
          from_game_name: FF.properties.game_name,
          after_death: FF.reasons.includes("quit_after_death"),
          after_hitch: FF.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Vj = pF(7829);
    class Ej {
      constructor(FF) {
        this.replay = FF, this.pointerLockThrottle = new uF({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(FF) {
        FF.onUnboundKey((FF => {
          this.onUnboundKey(FF)
        })), FF.onPointerLock((FF => {
          const jF = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== jF && this.replay.capture("pointer_lock_changed", {
            locked: FF,
            in_game: "inGame" === Wj.e.get("gameState"),
            menu_open: (0, ij.i)(),
            suppressed_since_last: jF
          })
        })), Kj.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(FF) {
        var jF, pF;
        const HF = (0, zj.b)().gameNameWithVariation;
        HF !== this.game && (this.flush(!1), this.game = HF);
        const oF = null !== (jF = (0, Vj.k)(FF)) && void 0 !== jF ? jF : FF;
        this.counts.set(oF, (null !== (pF = this.counts.get(oF)) && void 0 !== pF ? pF : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(FF) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const jF = (pF = this.counts, [...pF].sort(((FF, jF) => jF[1] - FF[1] || (FF[0] < jF[0] ? -1 : 1))));
        var pF;
        let HF = 0;
        for (const [, vF] of jF) HF += vF;
        const oF = {
          key_counts: Object.fromEntries(jF),
          keys: jF.map((FF => {
            let [jF] = FF;
            return jF
          })).join(","),
          top_key: jF[0][0],
          presses: HF,
          game_name: null === this.game ? null : (0, pj.Yb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), FF ? this.replay.captureOnExit("unbound_keys", oF) : this.replay.capture("unbound_keys", oF)
      }
    }
    var dj = pF(147);

    function nj(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = dj.j[FF]) || void 0 === pF ? void 0 : pF.toLowerCase()) && void 0 !== jF ? jF : String(FF)
    }
    class Bj {
      constructor(FF, jF) {
        this.replay = FF, this.quitContext = jF, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(FF) {
        if (this.steps.has(FF)) return;
        const jF = performance.now();
        this.steps.set(FF, jF);
        const pF = nj(FF);
        this.quitContext.noteLoadStep(pF), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: pF,
          step_number: FF,
          ms_since_page_load: Math.round(jF),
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
        let FF = null,
          jF = null;
        for (const [HF, oF] of [...this.steps].sort(((FF, jF) => FF[1] - jF[1]))) null !== jF && (null === FF || oF - jF > FF.ms) && (FF = {
          step: HF,
          ms: oF - jF
        }), jF = oF;
        const pF = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: pF,
          slowest_load_step: null === FF ? null : nj(FF.step),
          slowest_load_step_ms: null === FF ? null : Math.round(FF.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const Aj = ["keydown", "pointerdown", "touchstart"];

    function Uj() {
      return performance.getEntriesByType("navigation")[0]
    }
    class ej {
      constructor(FF) {
        this.replay = FF, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(FF) {
            var jF;
            let pF = !1;
            const HF = (jF, HF, oF) => {
              pF || (pF = !0, FF(jF, HF, oF))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (jF = PerformanceObserver.supportedEntryTypes) && void 0 !== jF && jF.includes("first-input")) {
              const FF = new PerformanceObserver((jF => {
                const [pF] = jF.getEntries();
                FF.disconnect(), HF(pF.name, pF.startTime, !0)
              }));
              return void FF.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const oF = new AbortController,
              vF = FF => {
                oF.abort(), HF(FF.type, FF.timeStamp, !1)
              };
            for (const WF of Aj) window.addEventListener(WF, vF, {
              capture: !0,
              passive: !0,
              signal: oF.signal
            })
          }(((FF, jF, pF) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", FF],
              ["ms_since_page_load", Math.round(jF)],
              ["buffered", pF]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(FF, jF) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", FF],
          ["ms_since_playable", Math.round(performance.now() - jF)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const FF = Uj(),
          jF = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: FF ? Math.round(FF.responseStart) : null,
          first_contentful_paint_ms: jF ? Math.round(jF.startTime) : null,
          dom_content_loaded_ms: null !== FF && void 0 !== FF && FF.domContentLoadedEventEnd ? Math.round(FF.domContentLoadedEventEnd) : null,
          transfer_kb: FF ? Math.round(FF.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const pF = () => {
          var FF, jF;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (FF = null === (jF = Uj()) || void 0 === jF ? void 0 : jF.loadEventStart) && void 0 !== FF ? FF : performance.now())
          })
        };
        "complete" === document.readyState ? pF() : window.addEventListener("load", pF, {
          once: !0
        })
      }
    }
    class Gj {
      constructor(FF, jF) {
        this.replay = FF, this.quitContext = jF, this.settings = Wj.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Kj.l.subscribe("purchaseStarted", (FF => {
          let {
            product: jF
          } = FF;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: jF
          })
        })), Kj.l.subscribe("purchaseEnded", (FF => {
          let {
            outcome: jF
          } = FF;
          this.replay.capture("purchase_ended", {
            outcome: jF
          })
        })), Kj.l.subscribe("adRequested", (FF => {
          let {
            adKind: jF,
            provider: pF
          } = FF;
          this.adRequest = {
            adKind: jF,
            provider: pF,
            atMs: performance.now()
          }
        })), Kj.l.subscribe("appManagerUpdated|soundOnFromAd", (FF => {
          FF && null !== this.playingAd ? this.onAdFinished() : FF || null !== this.playingAd || this.onAdStarted()
        })), Kj.l.subscribe("appManagerUpdated|clientEscMenuOptions", (FF => {
          Wj.e.isApplyingDefaults ? this.settings = FF : this.onSettingsChanged(FF)
        }))
      }
      onAdStarted() {
        var FF, jF;
        const pF = performance.now(),
          HF = null !== this.adRequest && pF - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (FF = null === HF || void 0 === HF ? void 0 : HF.adKind) && void 0 !== FF ? FF : "unknown",
          provider: null !== (jF = null === HF || void 0 === HF ? void 0 : HF.provider) && void 0 !== jF ? jF : null,
          startedAtMs: pF
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, pF))
      }
      onAdFinished() {
        const FF = performance.now(),
          jF = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(FF), this.replay.capture("ad_finished", {
          ...this.adProperties(jF, FF),
          ad_ms: Math.round(FF - jF.startedAtMs)
        })
      }
      adProperties(FF, jF) {
        return {
          ad_kind: FF.ad_kind,
          provider: FF.provider,
          minutes_since_page_load: Math.floor(jF / 6e4),
          in_game: "inGame" === Wj.e.get("gameState")
        }
      }
      onSettingsChanged(FF) {
        Object.assign(this.pendingSettings, function(FF, jF) {
          const pF = {};
          for (const HF of Object.keys(jF)) FF[HF] !== jF[HF] && (pF[HF] = jF[HF]);
          return pF
        }(this.settings, FF)), this.settings = FF, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Sj(FF) {
      switch ((0, Fj.v)(FF)) {
        case jj.e.DISCORD_GUILD:
          return "discord_guild";
        case jj.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Fj.K)(FF) ? "public" : "private"
      }
    }
    class wj {
      constructor(FF) {
        this.replay = FF, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new ej(FF), this.leaves = new aj({
          capture: (jF, pF, HF) => {
            void 0 === HF ? FF.capture(jF, pF) : FF.captureAt(jF, pF, HF)
          },
          captureOnExit: (jF, pF, HF) => {
            FF.captureOnExit(jF, pF, HF)
          },
          onGameQuit: FF => {
            let {
              reasons: jF,
              properties: pF
            } = FF;
            const HF = pF.game_name_with_variation;
            Kj.l.Hq("sessionReplayGameQuit", {
              reasons: jF,
              gameName: "string" === typeof HF ? HF : null
            })
          },
          isMenuOpen: ij.i,
          isJoinAbandoned: gj.e,
          now: () => performance.now()
        }), this.joinLoad = new Bj(FF, this.leaves.quitContext), this.flows = function(FF, jF) {
          return new Ij(FF, jF, {
            now: () => performance.now(),
            isTouchScreen: () => Wj.e.get("isTouchScreen"),
            getInputDevice: () => Wj.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: FF => {
              Kj.l.Hq("sessionReplayStayProgress", FF)
            }
          })
        }(FF, this.leaves.quitContext), this.health = new Jj(FF, this.leaves.quitContext, this.flows)
      }
      start() {
        const FF = (0, lj.b)(),
          jF = new Ej(this.replay);
        null !== FF && jF.start(FF), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const pF = Wj.e.get("gameState");
        "inGame" === pF ? this.joinConnectedGame() : "loadingScreen" !== pF && "findingLobby" !== pF || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Gj(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Cj.K)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.mJ()
        }), 1e3), window.addEventListener("pagehide", (() => {
          jF.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (FF => {
          FF.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const FF = FF => {
          var jF, pF;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(FF.timeStamp), this.flows.input();
          const HF = null !== (jF = null === (pF = this.flows.stay) || void 0 === pF ? void 0 : pF.playableAtMs) && void 0 !== jF ? jF : null;
          this.pageEvents.firstInGameInputSent || null === HF || this.pageEvents.onFirstInGameInput(FF.type, HF)
        };
        for (const jF of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(jF, FF, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Kj.l.subscribe("joinedGame", (FF => {
          let {
            gameNameWithVariation: jF,
            lobbyName: pF
          } = FF;
          (0, gj.e)() || this.onJoinedGame(jF, pF)
        })), Kj.l.subscribe("leaveGame", (() => {
          var FF, jF;
          const pF = null !== (FF = null === (jF = this.flows.stay) || void 0 === jF ? void 0 : jF.name) && void 0 !== FF ? FF : null;
          this.onLeftGame(), this.leaves.gameLeft(pF)
        })), Kj.l.subscribe("replayViewer|replayLoaded", (() => {
          const FF = this.flows.stay;
          null !== FF && (this.onLeftGame(), this.leaves.gameReplayOpened(FF.name))
        })), Kj.l.subscribe("matchmakeAndPlayStepCompleted", (FF => {
          let {
            step: jF
          } = FF;
          this.joinLoad.stepCompleted(jF)
        })), Kj.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Kj.l.subscribe("joinFailed", (FF => {
          let {
            step: jF,
            severity: pF
          } = FF;
          this.leaves.joinFailed({
            step: jF,
            severity: pF,
            game_name_with_variation: (0, zj.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Kj.l.subscribe("kickedForAfk", (() => {
          var FF, jF;
          this.leaves.kickedForAfk(null !== (FF = null === (jF = this.flows.stay) || void 0 === jF ? void 0 : jF.name) && void 0 !== FF ? FF : null)
        })), Kj.l.subscribe("unwantedLeftGame", (FF => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: FF.reason,
            can_reconnect: FF.canReconnect,
            automatically_reconnect: FF.automaticallyReconnect,
            requires_refresh: FF.requiresRefresh
          })
        })), Kj.l.subscribe("appManagerUpdated|gameState", (FF => {
          "loadingScreen" === FF ? this.leaves.joinStarted() : "findingLobby" === FF ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Wj.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === FF ? this.onPlayable() : "landingPage" === FF && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Kj.l.subscribe("appManagerUpdated|gameEntrySource", (FF => {
          "autoReconnect" !== FF && "manualReconnect" !== FF || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === FF
          })
        })), Kj.l.subscribe("sessionReplayPlayerKill", (FF => {
          let {
            killstreak: jF
          } = FF;
          this.replay.capture("player_kill", {
            killstreak: jF
          })
        }))
      }
      onPlayable() {
        (0, gj.e)() || (0, zj.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, zj.d)()) return;
        const {
          gameNameWithVariation: FF,
          lobbyName: jF
        } = (0, zj.b)();
        null !== FF && null !== jF ? this.onJoinedGame(FF, jF) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(FF, jF) {
        this.replay.takeFullSnapshot();
        const pF = (0, Fj.K)(jF),
          HF = Wj.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, FF, "autoReconnect" === HF || "manualReconnect" === HF), "inGame" === Wj.e.get("gameState") && this.flows.gamePlayable();
        const oF = qj.clientSidePartyStateManager.getPartyInformation(),
          vF = {
            game_name: (0, pj.Yb)(FF),
            game_name_with_variation: FF,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Hj.d)(FF, pF),
            is_custom_game: (0, oj.k)(FF),
            lobby_type: Sj(jF),
            in_party: null !== oF,
            party_size: null === oF ? 0 : oF.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(FF, vF), this.replay.capture("game_joined", {
          ...vF,
          entry_source: HF
        }), this.replay.capture("$screen", {
          $screen_name: vF.is_custom_game ? `custom: ${vF.game_analytics_id}` : vF.game_name
        }), this.subscribeToDeaths(FF)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const FF = this.flows.stay;
        null !== FF && (this.replay.capture("game_left", {
          game_name_with_variation: FF.name,
          duration_ms: Date.now() - FF.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(FF) {
        this.unsubscribeDeaths();
        let jF = !0;
        this.unsubscribeDeaths = tj.gameBridge.subscribe("localPlayerAliveSet", (pF => {
          const oF = jF && !pF;
          if (jF = pF, oF) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [jF, pF, oF] = tj.gameBridge.lookup("localPos", null), vF = {
              x: Math.round(jF),
              y: Math.round(pF),
              z: Math.round(oF)
            }, WF = this.flows.stay, tF = null === WF ? {} : {
              death_number: ++WF.deaths,
              seconds_since_join: Math.round((Date.now() - WF.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...vF,
              game_name_with_variation: FF,
              ...tF
            }), this.replay.addReplayMarker(HF.r.death, vF)
          }
        }))
      }
      mJ() {
        this.health.attachToRender();
        const FF = performance.now(),
          jF = FF - this.lastTickMs,
          pF = jF <= 5e3,
          oF = this.flows.stay;
        if (null !== oF && null !== oF.playableAtMs && !document.hidden && pF && oF.visiblePlayedMs < 6e4 && (oF.visiblePlayedMs += jF, oF.visiblePlayedMs >= 6e4)) {
          const jF = Math.round(FF);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: oF.name,
            ms_since_page_load: jF,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: jF
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Mq();
        const vF = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(vF && pF && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / jF : null);
        const WF = vF ? vj.c.getLastColyseusPingMs() : null;
        null !== WF && this.replay.addPingSample(WF), this.framesThisTick = 0, this.lastTickMs = FF, this.ticks++, this.ticks % 2 === 0 && (vF && this.inputSinceActiveMarker && this.replay.addReplayMarker(HF.r.active), this.inputSinceActiveMarker = !1), this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var cj = pF(1335),
      uj = pF(1324),
      rj = pF(42286);

    function kj(FF) {
      return FF.length + 64
    }
    async function Pj() {
      return new Response("{}")
    }

    function Nj(FF, jF, pF) {
      return rj.f.fetch(FF, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: jF,
        signal: (0, cj.y)(3e4)
      }, pF)
    }
    class Fp {
      constructor(FF) {
        var jF, pF, HF;
        let oF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = FF, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (jF = oF.url) && void 0 !== jF ? jF : `${uj.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (pF = oF.post) && void 0 !== pF ? pF : Nj, this.isHidden = null !== (HF = oF.isHidden) && void 0 !== HF ? HF : () => "hidden" === document.visibilityState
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
      add(FF) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const jF = function(FF) {
            const jF = {
              ...FF.properties
            };
            return void 0 !== FF.$set && (jF.$set = {
              ...FF.properties.$set,
              ...FF.$set
            }), void 0 !== FF.$set_once && (jF.$set_once = {
              ...FF.$set_once,
              ...FF.properties.$set_once
            }), void 0 !== FF.$unset && (jF.$unset = FF.$unset), {
              uuid: FF.uuid,
              event: FF.event,
              timestampMs: FF.timestamp.getTime(),
              properties: JSON.stringify(jF)
            }
          }(FF),
          pF = (0, rj.g)(JSON.stringify(jF));
        jF.properties.length > 32768 || jF.event.length > 64 || kj(this.uploadToken) + pF > 102400 ? console.warn(`Session replay timeline event ${jF.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: jF,
          bytes: pF,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((FF, jF) => FF.event.timestampMs - jF.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const FF = this.takeBatch();
          this.refusedTokens.has(FF.uploadToken) || this.send(FF)
        }
      }
      trimToCap() {
        let FF = this.retries.length + this.queue.length - 1e3;
        if (FF <= 0) return void(this.overflowWarned = !1);
        const jF = Math.min(FF, this.retries.length);
        this.retries.splice(0, jF), FF -= jF, this.queue.splice(0, FF), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const FF = this.queue.shift(),
          jF = [FF];
        let pF = kj(FF.uploadToken) + FF.bytes;
        for (; this.queue.length > 0 && jF.length < 100 && this.queue[0].uploadToken === FF.uploadToken && pF + this.queue[0].bytes <= 32768;) {
          const FF = this.queue.shift();
          jF.push(FF), pF += FF.bytes
        }
        return {
          uploadToken: FF.uploadToken,
          events: jF
        }
      }
      async send(FF) {
        const jF = await this.sendOnce(FF);
        if ("refused" === jF && this.refusedTokens.add(FF.uploadToken), "retryLater" !== jF) return;
        const pF = FF.events.filter((FF => ++FF.attempts < 3));
        pF.length < FF.events.length && console.error(`Session replay timeline: dropped ${FF.events.length-pF.length} events after 3 attempts.`), this.retries.push(...pF), this.trimToCap()
      }
      async sendOnce(FF) {
        const jF = {
            uploadToken: FF.uploadToken,
            sentAtMs: Date.now(),
            events: FF.events.map((FF => FF.event))
          },
          pF = JSON.stringify(jF);
        let HF, oF = null;
        try {
          HF = await this.post(this.url, pF, (0, rj.g)(pF)), HF.ok && (oF = await HF.json())
        } catch (vF) {
          return console.warn("Session replay timeline upload failed.", vF), "retryLater"
        }
        return null === oF ? 408 === HF.status || 429 === HF.status || HF.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${HF.status}; dropped ${FF.events.length} events.`), "dropped") : "rejected" in oF ? oF.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${oF.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var jp = pF(42271),
      pp = pF(5868),
      Hp = pF(1451);
    class op {
      constructor(FF) {
        var jF;
        this.tags = new NF, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new WF(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: pF
        } = FF;
        this.onDomBatch = FF.onDomBatch;
        const tF = null !== FF.onDomBatch;
        tF && this.patchRecorder(), this.timeline = new Fp(pF.uploadToken, FF.dryRun ? {
            post: Pj
          } : {}), this.timeline.start(),
          function(FF) {
            const jF = {
                supportedCompression: [oF.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              pF = window;
            pF._POSTHOG_REMOTE_CONFIG = {
              ...pF._POSTHOG_REMOTE_CONFIG,
              [FF]: {
                config: jF
              }
            }
          }(FF.posthog.projectApiKey), oF.i.init(FF.posthog.projectApiKey, dF({
            apiHost: FF.posthog.apiHost,
            recordingId: pF.recordingId,
            recordDom: tF,
            ownOrigins: [window.location.origin, new URL(uj.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: pF.anonymised,
            showsChat: (0, HF.B)(pF),
            allowAutomatedBrowsers: (0, pp.c)((0, pp.e)(), !1),
            onTimelineEvent: FF => {
              this.timeline.add(FF), "$pageview" === FF.event && FF.properties.$current_url && this.addReplayMarker("$pageview", {
                href: FF.properties.$current_url
              })
            },
            onDomBatch: FF => {
              this.takeDomBatch(FF)
            }
          })), tF && oF.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = pF.recordingId, oF.i.onSessionId((FF => {
            FF !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${FF} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(FF, jF) {
            const {
              recording: pF
            } = FF, HF = {
              ...pF.tags,
              site_used: AF.siteUsed,
              subsite_used: null !== AF.subsiteUsed && void 0 !== AF.subsiteUsed ? AF.subsiteUsed : "",
              is_iframed: AF.isIframed,
              entry_path: location.pathname,
              ...UF(),
              ...GF(pF, jF),
              client_build: BF.e
            };
            oF.i.register(HF), null !== FF.videoStatus && oF.i.register({
              replay_video_status: FF.videoStatus
            }), oF.i.setPersonProperties(HF, {
              ...SF("initial_", HF),
              ...eF(pF)
            })
          }(FF, tF),
          function(FF) {
            if (FF) return;
            const jF = FF => {
                oF.i.register({
                  replay_visit_key: (0, cF.g)(FF)
                })
              },
              pF = (0, wF.peekVisitSessionId)();
            null !== pF && jF(pF), (0, wF.onVisitStarted)(jF)
          }(pF.anonymised), this.fpsMonitor = new vF.d({
            onEpisodeStarted: FF => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(FF)
              }), Kj.l.Hq("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: FF => {
              this.capture("low_fps_episode", {
                duration_ms: FF.durationMs,
                min_fps: FF.minFps,
                avg_fps: FF.avgFps
              }), Kj.l.Hq("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new kF({
            dashboardHost: null !== (jF = FF.posthog.dashboardHost) && void 0 !== jF ? jF : FF.posthog.apiHost,
            recordingId: pF.recordingId,
            getSessionId: () => oF.i.get_session_id(),
            domRecorded: tF,
            captureError: (FF, jF) => {
              this.captureClientError("logged", FF, jF)
            }
          }), (0, Hp.annotateLoggedErrors)(((FF, jF) => this.errorLogLink.annotate(FF, jF))), new wj(this).start()
      }
      capture(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        oF.i.capture(FF, jF)
      }
      captureAt(FF, jF, pF) {
        oF.i.capture(FF, jF, {
          timestamp: new Date(pF)
        })
      }
      captureOnExit(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        oF.i.capture(FF, jF, {
          timestamp: new Date(pF)
        })
      }
      captureClientError(FF, jF, pF) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: FF,
          message: RF(jF).slice(0, 300),
          source: null,
          error_name: null,
          ...pF
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const FF = performance.now() + 1500,
          jF = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= FF) && clearInterval(jF)
          }), 100)
      }
      setVideoStatus(FF, jF) {
        oF.i.register({
          replay_video_status: FF
        });
        const pF = "stopped_cellular" === FF ? "cellular" : "stopped_error" === FF ? "error" : null;
        null !== pF && (this.capture("replay_video_stopped", {
          reason: pF,
          detail: null === jF ? null : RF(jF).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: pF
        }))
      }
      setVideoPaused(FF, jF) {
        this.heldMarkers.add(HF.r.videoPaused, {
          paused: FF,
          grabMs: Math.round(10 * jF) / 10
        })
      }
      stopDomRecording() {
        oF.i.stopSessionRecording(), oF.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), oF.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(FF) {
        null !== this.onDomBatch ? this.onDomBatch(FF) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var FF;
        return !(null === (FF = oF.i.sessionRecording) || void 0 === FF || !FF.started) && (nF().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const FF = nF().rrwebPlugins,
            jF = FF.getRecordConsolePlugin;
          FF.getRecordConsolePlugin = () => jF({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const FF = nF().rrweb.record,
          jF = FF.takeFullSnapshot;
        FF.takeFullSnapshot = FF => {
          jF(FF), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(HF.r.clock, {
          epochMs: (0, jp.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(FF, jF) {
        this.clockMarked && FF % jF !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(FF) {
        var jF, pF;
        let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || oF.i.sessionRecordingStarted()) && null !== (jF = null === (pF = oF.i.sessionRecording) || void 0 === pF ? void 0 : pF.tryAddCustomEvent(FF, HF)) && void 0 !== jF && jF
      }
      gameJoined(FF, jF) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(jF), oF.i.register(jF), this.firstGameJoined || (this.firstGameJoined = !0, oF.i.setPersonProperties(void 0, {
          first_game_ever: jF.game_name,
          first_game_ever_with_variation: jF.game_name_with_variation,
          first_game_ever_analytics_id: jF.game_analytics_id
        })), this.tags.gameJoined(FF, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(FF) {
        this.tags.setFlag(FF) && this.updateTags()
      }
      addHitch(FF) {
        this.tags.addHitch(FF) && this.updateTags()
      }
      setSessionProperties(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        oF.i.register(FF), jF && oF.i.setPersonProperties(FF)
      }
      addPingSample(FF) {
        this.tags.addPingSample(FF) && this.updateTags()
      }
      addFpsSample(FF) {
        this.fpsMonitor.addSample(FF, Date.now());
        const jF = this.fpsMonitor.getTags();
        null !== jF && (this.tags.setFpsTags(jF), this.updateTags())
      }
      addUnboundKeyPresses(FF) {
        this.tags.addUnboundKeyPresses(FF), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const FF = this.tags.toProperties(),
          jF = JSON.stringify(FF);
        jF !== this.lastTagsJson && (this.lastTagsJson = jF, oF.i.register(FF), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, oF.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const FF of this.gameContextKeys) oF.i.unregister(FF);
        this.gameContextKeys = []
      }
    }
  },
  42271: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    const HF = 20;
    let oF = Date.now() - performance.now();

    function vF() {
      const FF = performance.now(),
        jF = Date.now();
      return Math.abs(jF - (FF + oF)) > HF && (oF = jF - FF), FF + oF
    }
  },
  42286: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      f: () => vF,
      g: () => oF
    });
    const HF = 32768;

    function oF(FF) {
      return (new TextEncoder).encode(FF).byteLength
    }
    const vF = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(FF, jF, pF, HF) {
        if (this.inFlightBytes + pF > 49152) return await fetch(FF, jF);
        this.inFlightBytes += pF, this.countLabel(HF, 1);
        const oF = () => {
          this.inFlightBytes -= pF, this.countLabel(HF, -1)
        };
        let vF;
        try {
          vF = await fetch(FF, {
            ...jF,
            keepalive: !0
          })
        } catch (tF) {
          var WF;
          if (oF(), null !== (WF = jF.signal) && void 0 !== WF && WF.aborted) throw tF;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", tF), await fetch(FF, jF)
        }
        return oF(), vF
      }
      isInFlight(FF) {
        var jF;
        return (null !== (jF = this.inFlightLabels.get(FF)) && void 0 !== jF ? jF : 0) > 0
      }
      sendBeacon(FF, jF) {
        const pF = oF(jF);
        return !(this.inFlightBytes + pF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([jF], {
          type: "text/plain"
        })), pF)
      }
      sendUploadBeacon(FF, jF, pF) {
        return !(this.inFlightBytes + pF > 40960) && this.beaconSent(navigator.sendBeacon(FF, jF), pF)
      }
      countLabel(FF, jF) {
        var pF;
        void 0 !== FF && this.inFlightLabels.set(FF, (null !== (pF = this.inFlightLabels.get(FF)) && void 0 !== pF ? pF : 0) + jF)
      }
      beaconSent(FF, jF) {
        return FF && (this.inFlightBytes += jF, setTimeout((() => {
          this.inFlightBytes -= jF
        }), 1e4)), FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);