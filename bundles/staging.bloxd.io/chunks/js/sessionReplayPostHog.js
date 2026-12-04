export const id = 68;
export const ids = [68];
export const modules = {
  42992: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ReplayPostHog: () => sI
    });
    var KF = IF(4374),
      sF = IF(43001),
      AF = IF(42981);
    class uF {
      constructor(FF) {
        this.replay = FF, this.unsent = []
      }
      add(FF, cF) {
        this.unsent.push({
          tag: FF,
          payload: cF
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const iF = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      bF = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      oF = "redacted",
      rF = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      GF = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      kF = /\/play\//i,
      QF = /lobby|party/i;

    function YF(FF) {
      try {
        return decodeURIComponent(FF)
      } catch {
        return null
      }
    }

    function zF(FF) {
      const cF = FF.includes("%") ? YF(FF) : null;
      if (null === cF || cF === FF) return FF;
      let IF = BF(`?${cF}`).slice(1);
      return IF === cF && (IF = zF(cF)), IF === cF ? FF : encodeURIComponent(IF)
    }

    function BF(FF) {
      return FF.includes("=") || kF.test(FF) ? FF.replace(rF, ((FF, cF, IF, KF) => {
        var sF;
        const AF = (null !== (sF = YF(IF)) && void 0 !== sF ? sF : IF).toLowerCase();
        if (iF.has(AF)) return `${cF}${IF}=${oF}`;
        if (bF.has(AF) && "" !== KF) return `${cF}${IF}=<masked>`;
        const uF = zF(KF);
        return uF === KF ? FF : `${cF}${IF}=${uF}`
      })).replace(GF, `$1${oF}`) : FF
    }
    const JF = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function SF(FF, cF) {
      return JF.has(FF.toLowerCase()) ? BF(cF) : cF
    }

    function VF(FF) {
      return QF.test(FF) ? oF : BF(FF)
    }

    function tF(FF) {
      if (FF)
        for (const [cF, IF] of Object.entries(FF)) "string" === typeof IF && (FF[cF] = BF(IF))
    }

    function RF(FF) {
      var cF;
      Array.isArray(FF.payload) && (FF.payload = (cF = FF.payload).some((FF => "string" === typeof FF && QF.test(FF))) ? [JSON.stringify(oF)] : cF.map((FF => "string" === typeof FF ? BF(FF) : FF))), Array.isArray(FF.trace) && (FF.trace = FF.trace.map((FF => "string" === typeof FF ? BF(FF) : FF)))
    }

    function pF(FF) {
      if (null === FF) return null;
      const cF = FF.properties.$snapshot_data;
      return tF(FF.properties), tF(FF.properties.$set), tF(FF.properties.$set_once), tF(FF.$set), tF(FF.$set_once),
        function(FF) {
          if (Array.isArray(FF))
            for (const cF of FF) {
              const FF = null === cF || void 0 === cF ? void 0 : cF.data;
              if (!FF || "object" !== typeof FF) continue;
              "string" === typeof FF.href && (FF.href = BF(FF.href));
              const IF = FF.payload;
              IF && "object" === typeof IF && (cF.type === KF.e.Plugin && "string" === typeof FF.plugin && FF.plugin.includes("console") ? RF(IF) : tF(IF))
            }
        }(cF), FF
    }
    const fF = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      MF = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      eF = new Set(["data-pad-key", "data-pad-repeat"]),
      DF = new Set(["href", "src", "srcset", "xlink:href"]),
      LF = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      CF = "img, picture, video";

    function xF(FF, cF, IF) {
      const KF = FF.toLowerCase();
      return "style" === KF ? cF.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : DF.has(KF) && "A" !== IF.tagName ? SF(FF, cF) : fF.has(KF) || MF.has(KF) || KF.startsWith("data-pad-") && !eF.has(KF) ? cF : cF.replace(/\S/g, "*")
    }

    function aF(FF) {
      if (!/^(https?:\/\/|\/)/i.test(FF)) return FF;
      let cF;
      try {
        cF = new URL(FF, "https://bloxd.invalid")
      } catch {
        return FF
      }
      const [IF = "", ...KF] = cF.pathname.split("/").slice(1), sF = `/${IF}${KF.some((FF=>""!==FF))?"/*":""}`;
      return FF.startsWith("/") ? sF : `${cF.origin}${sF}`
    }

    function qF(FF) {
      if (FF)
        for (const [cF, IF] of Object.entries(FF)) LF.has(cF) ? delete FF[cF] : "string" === typeof IF && (FF[cF] = aF(IF))
    }

    function PF(FF) {
      ! function(FF) {
        if (Array.isArray(FF))
          for (const cF of FF) {
            const FF = null === cF || void 0 === cF ? void 0 : cF.data;
            FF && "object" === typeof FF && ("string" === typeof FF.href && (FF.href = aF(FF.href)), FF.payload && "object" === typeof FF.payload && qF(FF.payload))
          }
      }(FF.properties.$snapshot_data), qF(FF.properties), "$screen" === FF.event && String(FF.properties.$screen_name).startsWith("custom: ") && (FF.properties.$screen_name = `custom: ${String(FF.properties.game_analytics_id)}`), qF(FF.properties.$set), qF(FF.properties.$set_once), qF(FF.$set), qF(FF.$set_once)
    }
    const TF = KF.k.map((FF => `.${FF}`)).join(", "),
      dF = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      XF = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function yF(FF, cF) {
      return null !== cF && void 0 !== cF && cF.closest(TF) ? FF : FF.replace(/\S/g, "*")
    }

    function lF(FF) {
      const cF = function(FF) {
        return FF.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...dF, CF].join(", "),
            maskTextSelector: "*",
            maskTextFn: FF.showsChat ? yF : null,
            maskAttributeFn: xF
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...dF, (cF = FF.ownOrigins, `img[src^="http"]${cF.map((FF=>`:not([src^="${FF}/"])`)).join("")}`)].join(", "),
            maskTextSelector: FF.showsChat ? XF : `${XF}, ${TF}`,
            maskAttributeFn: SF
          }
        };
        var cF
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
        custom_personal_data_properties: [...bF],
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
        enable_recording_console_log: cF.enable_recording_console_log,
        before_send: cF => {
          const IF = pF(cF);
          return null === IF || (FF.anonymised && PF(IF), "$snapshot" === IF.event ? function(FF, cF) {
            const {
              $snapshot_data: IF,
              $window_id: KF
            } = FF.properties;
            try {
              cF({
                windowId: KF,
                events: IF
              })
            } catch (sF) {
              console.error("Session replay couldn't take a page recording batch.", sF)
            }
          }(IF, FF.onDomBatch) : FF.onTimelineEvent(IF)), null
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
          ...cF.session_recording
        }
      }
    }

    function HF() {
      return window.__PosthogExtensions__
    }
    var OF = IF(750),
      UF = IF(810);

    function hF() {
      var FF;
      const cF = navigator,
        IF = new Date;
      return {
        local_hour: IF.getHours(),
        local_weekday: IF.getDay(),
        ...cF.hardwareConcurrency ? {
          cpu_cores: cF.hardwareConcurrency
        } : {},
        ...cF.deviceMemory ? {
          device_memory_gb: cF.deviceMemory
        } : {},
        ...null !== (FF = cF.connection) && void 0 !== FF && FF.effectiveType ? {
          network_type: cF.connection.effectiveType
        } : {}
      }
    }

    function mF(FF) {
      var cF;
      const IF = FF.tags;
      return {
        panel_entry_reason: null !== (cF = IF.recording_reason) && void 0 !== cF ? cF : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === IF.sample_rate ? {} : {
          panel_entry_sample_rate: IF.sample_rate
        }
      }
    }

    function nF(FF, cF) {
      return {
        recording_id: FF.recordingId,
        recording_scopes: FF.scopes.join(","),
        dom_recorded: cF
      }
    }

    function ZF(FF, cF) {
      const IF = {};
      for (const [KF, sF] of Object.entries(cF)) IF[`${FF}${KF}`] = sF;
      return IF
    }
    var jF = IF(1048),
      NF = IF(6086);
    class wF {
      constructor(FF) {
        this.options = FF, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(FF, cF) {
        this.evictExpired(FF, cF);
        let IF = this.buckets.get(FF);
        var KF, sF;
        (void 0 === IF || cF - IF.startMs >= this.options.windowMs) && (IF = {
          startMs: cF,
          count: 0,
          suppressed: null !== (KF = null === (sF = IF) || void 0 === sF ? void 0 : sF.suppressed) && void 0 !== KF ? KF : 0
        }, this.buckets.set(FF, IF));
        if (IF.count >= this.options.maxPerWindow) return IF.suppressed++, null;
        IF.count++;
        const AF = IF.suppressed;
        return IF.suppressed = 0, AF
      }
      evictExpired(FF, cF) {
        if (!(cF - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = cF;
          for (const [IF, KF] of this.buckets) {
            const sF = (cF - KF.startMs) / this.options.windowMs;
            IF !== FF && sF >= (0 === KF.suppressed ? 1 : 10) && this.buckets.delete(IF)
          }
        }
      }
    }

    function EF(FF, cF, IF) {
      const KF = new URL(FF);
      return KF.pathname = `${KF.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(cF)}`, KF.searchParams.set("timestamp", String(Math.round(IF - 5e3))), KF.toString()
    }
    class gF {
      constructor(FF) {
        this.options = FF, this.throttle = new wF({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(FF, cF) {
        const IF = Date.now(),
          KF = this.throttle.allow("logged", IF);
        var sF;
        null !== KF && this.options.captureError(FF.message || FF.name, {
          error_name: FF.name || null,
          error_fingerprint: null !== (sF = cF.fingerprint) && void 0 !== sF ? sF : null,
          suppressed_since_last: KF
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: EF(this.options.dashboardHost, this.options.getSessionId(), IF)
          } : {}
        }
      }
    }

    function WF(FF) {
      return FF < 50 ? "<50" : FF < 100 ? "50-100" : FF < 200 ? "100-200" : FF < 400 ? "200-400" : "400+"
    }
    class vF {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(FF, cF) {
        this.gamesJoined.includes(FF) || this.gamesJoined.push(FF), null === this.firstGame && (this.firstGame = {
          joinedAtMs: cF,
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
        const cF = this.pingTags();
        this.pingSumMs += FF, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, FF);
        const IF = this.pingTags();
        return (null === cF || void 0 === cF ? void 0 : cF.ping_avg_bucket) !== (null === IF || void 0 === IF ? void 0 : IF.ping_avg_bucket) || (null === cF || void 0 === cF ? void 0 : cF.ping_max_bucket) !== (null === IF || void 0 === IF ? void 0 : IF.ping_max_bucket)
      }
      addUnboundKeyPresses(FF) {
        for (const [IF, KF] of FF) {
          var cF;
          this.unboundKeyPresses.set(IF, (null !== (cF = this.unboundKeyPresses.get(IF)) && void 0 !== cF ? cF : 0) + KF)
        }
      }
      toProperties() {
        var FF;
        let cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (FF = this.gamesJoined[0]) && void 0 !== FF ? FF : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(cF),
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
          cF = "",
          IF = 0;
        for (const [KF, sF] of this.unboundKeyPresses) FF += sF, (sF > IF || sF === IF && KF < cF) && (cF = KF, IF = sF);
        return {
          unbound_key_presses: FF,
          top_unbound_key: cF
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: WF(this.pingSumMs / this.pingSamples),
          ping_max_bucket: WF(this.maxPingMs)
        }
      }
      isQuickQuit(FF) {
        var cF;
        if (null === this.firstGame) return !1;
        const IF = null !== (cF = this.firstGame.leftAtMs) && void 0 !== cF ? cF : FF;
        return null !== IF && IF - this.firstGame.joinedAtMs < KF.r
      }
    }
    var Fc = IF(432),
      cc = IF(766),
      Ic = IF(450),
      Kc = IF(1277),
      sc = IF(759),
      Ac = IF(4401),
      uc = IF(26),
      ic = IF(2300),
      bc = IF(34),
      oc = IF(1582),
      rc = IF(1509),
      Gc = IF(1760),
      kc = IF(2648),
      Qc = IF(1905),
      Yc = IF(42965),
      zc = IF(120),
      Bc = IF(42959),
      Jc = IF(1530);
    class Sc {
      constructor(FF, cF, IF) {
        this.replay = FF, this.quitContext = cF, this.flows = IF, this.errorThrottle = new wF({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new wF({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (FF => {
            const cF = FF.error;
            this.captureError("error", FF.message, FF.filename ? `${FF.filename}:${FF.lineno}:${FF.colno}` : null, cF instanceof Error ? cF.name : null, (0, Bc.d)(FF))
          })), window.addEventListener("unhandledrejection", (FF => {
            const cF = FF.reason;
            this.captureError("unhandled_rejection", cF instanceof Error ? cF.message : String(cF), null, cF instanceof Error ? cF.name : null, (0, Bc.d)(FF))
          })), bc.k.subscribe("unrecoverableError", (FF => {
            this.captureError("unrecoverable", FF, null, null, !0)
          })),
          function(FF) {
            var cF, IF;
            if ("undefined" === typeof PerformanceObserver || null === (cF = null === (IF = PerformanceObserver.supportedEntryTypes) || void 0 === IF ? void 0 : IF.includes("long-animation-frame")) || void 0 === cF || !cF) return;
            let KF = null;
            new PerformanceObserver((cF => {
              for (const AF of cF.getEntries()) {
                var IF, sF;
                const cF = AF,
                  uF = !(null !== KF && cF.startTime - KF.endMs < 50) || cF.duration >= 3 * (null !== (IF = null === (sF = KF) || void 0 === sF ? void 0 : sF.durationMs) && void 0 !== IF ? IF : 0);
                KF = {
                  endMs: cF.startTime + cF.duration,
                  durationMs: cF.duration
                }, !document.hidden && cF.duration >= 100 && uF && FF({
                  frameMs: cF.duration,
                  mainThreadMs: (0, Jc.o)(cF)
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
        const cF = (0, rc.U)().gameRender();
        if (null === cF) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", cF.renderer],
          ["gpu_vendor", (0, zc.getGpuVendor)()]
        ]));
        const IF = null !== (FF = cF.contextEvents) && void 0 !== FF ? FF : cF.canvas;
        IF.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), IF.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(FF, cF, IF, sF, AF) {
        const uF = VF(cF).slice(0, 300);
        AF && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const iF = this.errorThrottle.allow(`${FF}:${uF}`, Date.now());
        null !== iF && (this.replay.captureClientError(FF, uF, {
          source: IF,
          error_name: sF,
          suppressed_since_last: iF
        }), this.replay.addReplayMarker(KF.q.error, {
          kind: FF,
          message: uF
        }))
      }
      onFrameHitch(FF) {
        let {
          frameMs: cF,
          mainThreadMs: IF
        } = FF;
        const KF = this.flows.stay;
        if (null === KF || null === KF.playableAtMs || performance.now() - KF.playableAtMs < 2e3) return;
        (0, Qc.n)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(cF));
        const sF = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== sF && this.replay.capture("frame_hitch", {
          Eb: Math.round(cF),
          main_thread_ms: Math.round(IF),
          game_name_with_variation: KF.name,
          suppressed_since_last: sF
        })
      }
    }
    var Vc = IF(8326),
      tc = IF(440);
    class Rc {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = FF, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === cF ? 1 / 0 : FF.indexOf(cF)
      }
      reach(FF) {
        const cF = this.steps.indexOf(FF);
        if (cF > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, cF), null;
        const IF = cF === this.gateIndex ? Math.max(cF, this.heldIndex) : cF;
        return IF <= this.furthestIndex ? null : (this.furthestIndex = IF, IF)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const pc = {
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
    class fc {
      constructor(FF) {
        this.threshold = FF, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(FF) {
        const {
          count: cF,
          windowMs: IF
        } = this.threshold;
        if (!this.armed && FF - this.lastAtMs >= IF && (this.armed = !0), this.lastAtMs = FF, !this.armed) return !1;
        for (this.times.push(FF); this.times.length > 0 && FF - this.times[0] >= IF;) this.times.shift();
        return !(this.times.length < cF) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Mc {
      constructor(FF) {
        this.onSignal = FF, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [cF, IF] of Object.entries(pc)) this.bursts.set(cF, new fc(IF))
      }
      note(FF, cF) {
        if (this.bursts.get(FF).note(cF)) {
          const {
            count: cF,
            windowMs: IF
          } = pc[FF];
          this.signal(FF, cF, IF)
        }
      }
      checkIdle(FF) {
        let {
          nowMs: cF,
          lastInputAtMs: IF,
          pointerLocked: KF,
          playable: sF,
          visible: AF
        } = FF;
        cF - (null !== IF && void 0 !== IF ? IF : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && KF && sF && AF && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = FF && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (FF ? 1 : 0),
          frustration_signals: cF.join(",")
        }
      }
      signal(FF, cF, IF) {
        this.signalCount++, this.seen.includes(FF) || this.seen.push(FF), this.onSignal(FF, cF, IF)
      }
    }
    const ec = Vc.g.indexOf("first_input"),
      Dc = Vc.g.indexOf("first_move"),
      Lc = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Cc {
      constructor(FF, cF, IF) {
        this.replay = FF, this.quitContext = cF, this.deps = IF, this.ladder = new Rc(Vc.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new wF({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new uF(FF), this.frustration = new Mc(((FF, cF, IF) => {
          this.onFrustration(FF, cF, IF)
        })), cF.setFlowProperties((FF => this.quitProperties(FF)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var FF;
        this.reachStep("page_loaded"), bc.k.subscribe("sessionReplayStayOpened", (FF => {
          this.resendStay(FF)
        })), bc.k.subscribe("pointerLockUpdate", (FF => {
          this.pointerLockChanged(FF)
        })), bc.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), bc.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), bc.k.subscribe("controlsTutorialShown", (FF => {
          this.controlsTutorialShown(FF)
        })), bc.k.subscribe("showShopTouchTutorial", (FF => {
          !1 !== FF && this.controlsTutorialShown("shop")
        })), bc.k.subscribe("appManagerUpdated|openInGameMenuName", (FF => {
          this.inGameMenuChanged(FF)
        })), bc.k.subscribe("appManagerUpdated|openEverythingMenuName", (FF => {
          this.everythingMenuChanged(FF)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (FF = (0, Yc.e)()) || void 0 === FF || FF.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(FF, cF, IF) {
        const KF = IF && cF === this.lastGameName;
        this.lastGameName = cF, this.stopWatchingMoves();
        const sF = {
          name: cF,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Rc(Vc.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = sF, this.reachStayStep("joined"), FF >= 2 && !KF && this.reachStep("second_game"), sF
      }
      gamePlayable() {
        const FF = this.currentStay;
        null !== FF && (FF.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const FF = this.currentStay;
        null === FF || null === FF.playableAtMs || FF.ladder.furthestStepIndex >= ec || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      mG() {
        var FF, cF, IF;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (FF = this.quitContext.getLastInputAtMs()) && void 0 !== FF ? FF : 0, null !== (cF = null === (IF = this.currentStay) || void 0 === IF ? void 0 : IF.playableAtMs) && void 0 !== cF ? cF : 0),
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
          input: Lc[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(FF) {
        null !== FF && this.menuOpened(FF, "inventory" === FF ? "first_inventory_open" : null)
      }
      everythingMenuChanged(FF) {
        const cF = null === this.everythingMenu;
        this.everythingMenu = FF, null !== FF && (this.menuOpened(FF, FF === tc.q.SETTINGS ? "first_settings_open" : null), FF === tc.q.SETTINGS && cF && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(FF) {
        FF ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(FF) {
        const cF = `controls_tutorial_${FF}`;
        this.activations.has(cF) || (this.activations.add(cF), this.replay.capture("controls_tutorial_shown", {
          tutorial: FF,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const FF = this.currentStay;
        null !== FF && FF.unboundKeyPresses < Vc.k && (FF.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(FF) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(KF.q.step, {
          step: Vc.b.indexOf(FF)
        }))
      }
      resendStay(FF) {
        const cF = this.currentStay;
        var IF;
        null !== cF && cF.name === FF && this.deps.publishStayProgress({
          furthestStep: null !== (IF = cF.ladder.furthest) && void 0 !== IF ? IF : void 0,
          unboundKeyPresses: cF.unboundKeyPresses
        })
      }
      reachStayStep(FF) {
        var cF;
        const IF = null === (cF = this.currentStay) || void 0 === cF ? void 0 : cF.ladder;
        void 0 !== IF && null !== IF.reach(FF) && this.deps.publishStayProgress({
          furthestStep: IF.furthest
        })
      }
      menuOpened(FF, cF) {
        this.replay.capture("menu_opened", {
          menu: FF
        }), null !== cF && this.activate(cF)
      }
      activate(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(FF) || (this.activations.add(FF), this.replay.capture(FF, {
          ...cF,
          ...this.timing()
        }))
      }
      timing() {
        var FF, cF;
        const IF = this.deps.now(),
          KF = null !== (FF = null === (cF = this.currentStay) || void 0 === cF ? void 0 : cF.playableAtMs) && void 0 !== FF ? FF : null;
        return {
          ms_since_page_load: Math.round(IF),
          ms_since_playable: null === KF ? null : Math.round(IF - KF)
        }
      }
      onFrustration(FF, cF, IF) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(KF.q.frustration, {
          signal: Vc.c.indexOf(FF)
        });
        const sF = this.frustrationThrottle.allow(FF, Date.now());
        null !== sF && this.replay.capture("frustration_signal", {
          signal: FF,
          count: cF,
          window_ms: IF,
          suppressed_since_last: sF
        })
      }
      watchMoves() {
        var FF, cF;
        if (0 === this.moveSubscriptions.length && (null !== (FF = null === (cF = this.currentStay) || void 0 === cF ? void 0 : cF.ladder.furthestStepIndex) && void 0 !== FF ? FF : 1 / 0) < Dc) {
          const FF = () => {
            this.moved()
          };
          this.moveSubscriptions = [bc.k.subscribe("usedKeyboard", FF), bc.k.subscribe("stickMoved", FF)]
        }
      }
      stopWatchingMoves() {
        for (const FF of this.moveSubscriptions) bc.k.unsubscribe(FF);
        this.moveSubscriptions = []
      }
    }
    const xc = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      ac = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function qc(FF) {
      var cF;
      return null !== (cF = ac.find((cF => FF.includes(cF)))) && void 0 !== cF ? cF : "none"
    }

    function Pc(FF, cF, IF) {
      return null !== FF && cF - FF < IF
    }
    class Tc {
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
        const cF = function(FF, cF) {
            var IF, KF;
            const sF = [];
            return Pc(cF.lastHitchAtMs, FF.nowMs, 15e3) && sF.push("quit_after_hitch"), Pc(cF.lastDeathAtMs, FF.nowMs, 15e3) && sF.push("quit_after_death"), FF.loading ? sF.push("quit_during_load") : "page" !== FF.quitFrom || FF.inGame && !FF.menuOpen || sF.push("quit_in_menu"), Pc(null !== (IF = cF.lastInputAtMs) && void 0 !== IF ? IF : 0, FF.nowMs, 6e4) || sF.push("quit_idle"), (!0 === cF.adPlaying || Pc(null !== (KF = cF.lastAdFinishedAtMs) && void 0 !== KF ? KF : null, FF.nowMs, 3e4)) && sF.push("quit_after_ad"), sF
          }(FF, this.history),
          IF = function(FF, cF) {
            var IF;
            return Pc(cF.lastDeathAtMs, FF, 1e4) || Pc(null !== (IF = cF.lastErrorAtMs) && void 0 !== IF ? IF : null, FF, 1e4)
          }(FF.nowMs, this.history),
          KF = {
            quit_from: FF.quitFrom,
            in_game: FF.inGame,
            quit_reasons: cF.join(","),
            quit_reason: qc(cF),
            rage_quit: IF,
            ...this.flowProperties(IF)
          };
        var sF;
        cF.includes("quit_during_load") && (KF.last_load_step = null !== (sF = this.lastLoadStep) && void 0 !== sF ? sF : "none");
        null !== FF.gameName && (KF.game_name_with_variation = FF.gameName, KF.game_name = (0, Ic.hc)(FF.gameName));
        for (const AF of xc) KF[AF] = cF.includes(AF);
        return {
          reasons: cF,
          properties: KF
        }
      }
    }
    class dc {
      constructor(FF) {
        this.deps = FF, this.quitContext = new Tc, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const cF = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          IF = this.switching,
          KF = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === FF) return;
        if (IF || (this.loading = !1), cF) return void this.quitContext.forgetGame();
        const sF = this.quitContext.quit({
          quitFrom: "game",
          gameName: FF,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: KF,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), IF ? this.captureSwitch(sF) : this.startPendingQuit(sF)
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
        const cF = this.pendingQuit;
        null !== cF && (clearTimeout(cF.timer), this.pendingQuit = null, this.deps.onGameQuit(cF.quit), this.deps.captureOnExit("quit_context", cF.quit.properties, cF.atEpochMs));
        const IF = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          KF = this.quitContext.quit(IF);
        this.inGame && this.deps.onGameQuit(KF), this.deps.captureOnExit("quit_context", {
          ...FF,
          ...KF.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(FF) {
        this.resolvePendingQuitAsSwitch();
        const cF = {
          quit: FF,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === cF && (this.pendingQuit = null, this.deps.onGameQuit(FF), this.deps.capture("quit_context", FF.properties, cF.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = cF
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
    var Xc = IF(8335);
    class yc {
      constructor(FF) {
        this.replay = FF, this.pointerLockThrottle = new wF({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(FF) {
        FF.onUnboundKey((FF => {
          this.onUnboundKey(FF)
        })), FF.onPointerLock((FF => {
          const cF = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== cF && this.replay.capture("pointer_lock_changed", {
            locked: FF,
            in_game: "inGame" === uc.c.get("gameState"),
            menu_open: (0, Qc.n)(),
            suppressed_since_last: cF
          })
        })), bc.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(FF) {
        var cF, IF;
        const KF = (0, oc.e)().gameNameWithVariation;
        KF !== this.game && (this.flush(!1), this.game = KF);
        const sF = null !== (cF = (0, Xc.l)(FF)) && void 0 !== cF ? cF : FF;
        this.counts.set(sF, (null !== (IF = this.counts.get(sF)) && void 0 !== IF ? IF : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(FF) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const cF = (IF = this.counts, [...IF].sort(((FF, cF) => cF[1] - FF[1] || (FF[0] < cF[0] ? -1 : 1))));
        var IF;
        let KF = 0;
        for (const [, AF] of cF) KF += AF;
        const sF = {
          key_counts: Object.fromEntries(cF),
          keys: cF.map((FF => {
            let [cF] = FF;
            return cF
          })).join(","),
          top_key: cF[0][0],
          presses: KF,
          game_name: null === this.game ? null : (0, Ic.hc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), FF ? this.replay.captureOnExit("unbound_keys", sF) : this.replay.capture("unbound_keys", sF)
      }
    }
    var lc = IF(727);

    function Hc(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = lc.j[FF]) || void 0 === IF ? void 0 : IF.toLowerCase()) && void 0 !== cF ? cF : String(FF)
    }
    class Oc {
      constructor(FF, cF) {
        this.replay = FF, this.quitContext = cF, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(FF) {
        if (this.steps.has(FF)) return;
        const cF = performance.now();
        this.steps.set(FF, cF);
        const IF = Hc(FF);
        this.quitContext.noteLoadStep(IF), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: IF,
          step_number: FF,
          ms_since_page_load: Math.round(cF),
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
          cF = null;
        for (const [KF, sF] of [...this.steps].sort(((FF, cF) => FF[1] - cF[1]))) null !== cF && (null === FF || sF - cF > FF.ms) && (FF = {
          step: KF,
          ms: sF - cF
        }), cF = sF;
        const IF = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: IF,
          slowest_load_step: null === FF ? null : Hc(FF.step),
          slowest_load_step_ms: null === FF ? null : Math.round(FF.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const Uc = ["keydown", "pointerdown", "touchstart"];

    function hc() {
      return performance.getEntriesByType("navigation")[0]
    }
    class mc {
      constructor(FF) {
        this.replay = FF, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(FF) {
            var cF;
            let IF = !1;
            const KF = (cF, KF, sF) => {
              IF || (IF = !0, FF(cF, KF, sF))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (cF = PerformanceObserver.supportedEntryTypes) && void 0 !== cF && cF.includes("first-input")) {
              const FF = new PerformanceObserver((cF => {
                const [IF] = cF.getEntries();
                FF.disconnect(), KF(IF.name, IF.startTime, !0)
              }));
              return void FF.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const sF = new AbortController,
              AF = FF => {
                sF.abort(), KF(FF.type, FF.timeStamp, !1)
              };
            for (const uF of Uc) window.addEventListener(uF, AF, {
              capture: !0,
              passive: !0,
              signal: sF.signal
            })
          }(((FF, cF, IF) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", FF],
              ["ms_since_page_load", Math.round(cF)],
              ["buffered", IF]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(FF, cF) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", FF],
          ["ms_since_playable", Math.round(performance.now() - cF)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const FF = hc(),
          cF = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: FF ? Math.round(FF.responseStart) : null,
          first_contentful_paint_ms: cF ? Math.round(cF.startTime) : null,
          dom_content_loaded_ms: null !== FF && void 0 !== FF && FF.domContentLoadedEventEnd ? Math.round(FF.domContentLoadedEventEnd) : null,
          transfer_kb: FF ? Math.round(FF.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const IF = () => {
          var FF, cF;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (FF = null === (cF = hc()) || void 0 === cF ? void 0 : cF.loadEventStart) && void 0 !== FF ? FF : performance.now())
          })
        };
        "complete" === document.readyState ? IF() : window.addEventListener("load", IF, {
          once: !0
        })
      }
    }
    class nc {
      constructor(FF, cF) {
        this.replay = FF, this.quitContext = cF, this.settings = uc.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        bc.k.subscribe("purchaseStarted", (FF => {
          let {
            product: cF
          } = FF;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: cF
          })
        })), bc.k.subscribe("purchaseEnded", (FF => {
          let {
            outcome: cF
          } = FF;
          this.replay.capture("purchase_ended", {
            outcome: cF
          })
        })), bc.k.subscribe("adRequested", (FF => {
          let {
            adKind: cF,
            provider: IF
          } = FF;
          this.adRequest = {
            adKind: cF,
            provider: IF,
            atMs: performance.now()
          }
        })), bc.k.subscribe("appManagerUpdated|soundOnFromAd", (FF => {
          FF && null !== this.playingAd ? this.onAdFinished() : FF || null !== this.playingAd || this.onAdStarted()
        })), bc.k.subscribe("appManagerUpdated|clientEscMenuOptions", (FF => {
          uc.c.isApplyingDefaults ? this.settings = FF : this.onSettingsChanged(FF)
        }))
      }
      onAdStarted() {
        var FF, cF;
        const IF = performance.now(),
          KF = null !== this.adRequest && IF - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (FF = null === KF || void 0 === KF ? void 0 : KF.adKind) && void 0 !== FF ? FF : "unknown",
          provider: null !== (cF = null === KF || void 0 === KF ? void 0 : KF.provider) && void 0 !== cF ? cF : null,
          startedAtMs: IF
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, IF))
      }
      onAdFinished() {
        const FF = performance.now(),
          cF = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(FF), this.replay.capture("ad_finished", {
          ...this.adProperties(cF, FF),
          ad_ms: Math.round(FF - cF.startedAtMs)
        })
      }
      adProperties(FF, cF) {
        return {
          ad_kind: FF.ad_kind,
          provider: FF.provider,
          minutes_since_page_load: Math.floor(cF / 6e4),
          in_game: "inGame" === uc.c.get("gameState")
        }
      }
      onSettingsChanged(FF) {
        Object.assign(this.pendingSettings, function(FF, cF) {
          const IF = {};
          for (const KF of Object.keys(cF)) FF[KF] !== cF[KF] && (IF[KF] = cF[KF]);
          return IF
        }(this.settings, FF)), this.settings = FF, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Zc(FF) {
      switch ((0, Fc.v)(FF)) {
        case cc.b.DISCORD_GUILD:
          return "discord_guild";
        case cc.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Fc.J)(FF) ? "public" : "private"
      }
    }
    class jc {
      constructor(FF) {
        this.replay = FF, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new mc(FF), this.leaves = new dc({
          capture: (cF, IF, KF) => {
            void 0 === KF ? FF.capture(cF, IF) : FF.captureAt(cF, IF, KF)
          },
          captureOnExit: (cF, IF, KF) => {
            FF.captureOnExit(cF, IF, KF)
          },
          onGameQuit: FF => {
            let {
              reasons: cF,
              properties: IF
            } = FF;
            const KF = IF.game_name_with_variation;
            bc.k.YG("sessionReplayGameQuit", {
              reasons: cF,
              gameName: "string" === typeof KF ? KF : null
            })
          },
          isMenuOpen: Qc.n,
          isJoinAbandoned: kc.c,
          now: () => performance.now()
        }), this.joinLoad = new Oc(FF, this.leaves.quitContext), this.flows = function(FF, cF) {
          return new Cc(FF, cF, {
            now: () => performance.now(),
            isTouchScreen: () => uc.c.get("isTouchScreen"),
            getInputDevice: () => uc.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: FF => {
              bc.k.YG("sessionReplayStayProgress", FF)
            }
          })
        }(FF, this.leaves.quitContext), this.health = new Sc(FF, this.leaves.quitContext, this.flows)
      }
      start() {
        const FF = (0, Yc.e)(),
          cF = new yc(this.replay);
        null !== FF && cF.start(FF), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const IF = uc.c.get("gameState");
        "inGame" === IF ? this.joinConnectedGame() : "loadingScreen" !== IF && "findingLobby" !== IF || this.leaves.joinStarted(), this.subscribeToGameFlow(), new nc(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, rc.L)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.YV()
        }), 1e3), window.addEventListener("pagehide", (() => {
          cF.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (FF => {
          FF.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const FF = FF => {
          var cF, IF;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(FF.timeStamp), this.flows.input();
          const KF = null !== (cF = null === (IF = this.flows.stay) || void 0 === IF ? void 0 : IF.playableAtMs) && void 0 !== cF ? cF : null;
          this.pageEvents.firstInGameInputSent || null === KF || this.pageEvents.onFirstInGameInput(FF.type, KF)
        };
        for (const cF of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(cF, FF, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        bc.k.subscribe("joinedGame", (FF => {
          let {
            gameNameWithVariation: cF,
            lobbyName: IF
          } = FF;
          (0, kc.c)() || this.onJoinedGame(cF, IF)
        })), bc.k.subscribe("leaveGame", (() => {
          var FF, cF;
          const IF = null !== (FF = null === (cF = this.flows.stay) || void 0 === cF ? void 0 : cF.name) && void 0 !== FF ? FF : null;
          this.onLeftGame(), this.leaves.gameLeft(IF)
        })), bc.k.subscribe("replayViewer|replayLoaded", (() => {
          const FF = this.flows.stay;
          null !== FF && (this.onLeftGame(), this.leaves.gameReplayOpened(FF.name))
        })), bc.k.subscribe("matchmakeAndPlayStepCompleted", (FF => {
          let {
            step: cF
          } = FF;
          this.joinLoad.stepCompleted(cF)
        })), bc.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), bc.k.subscribe("joinFailed", (FF => {
          let {
            step: cF,
            severity: IF
          } = FF;
          this.leaves.joinFailed({
            step: cF,
            severity: IF,
            game_name_with_variation: (0, oc.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), bc.k.subscribe("kickedForAfk", (() => {
          var FF, cF;
          this.leaves.kickedForAfk(null !== (FF = null === (cF = this.flows.stay) || void 0 === cF ? void 0 : cF.name) && void 0 !== FF ? FF : null)
        })), bc.k.subscribe("unwantedLeftGame", (FF => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: FF.reason,
            can_reconnect: FF.canReconnect,
            automatically_reconnect: FF.automaticallyReconnect,
            requires_refresh: FF.requiresRefresh
          })
        })), bc.k.subscribe("appManagerUpdated|gameState", (FF => {
          "loadingScreen" === FF ? this.leaves.joinStarted() : "findingLobby" === FF ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: uc.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === FF ? this.onPlayable() : "landingPage" === FF && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), bc.k.subscribe("appManagerUpdated|gameEntrySource", (FF => {
          "autoReconnect" !== FF && "manualReconnect" !== FF || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === FF
          })
        })), bc.k.subscribe("sessionReplayPlayerKill", (FF => {
          let {
            killstreak: cF
          } = FF;
          this.replay.capture("player_kill", {
            killstreak: cF
          })
        }))
      }
      onPlayable() {
        (0, kc.c)() || (0, oc.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, oc.f)()) return;
        const {
          gameNameWithVariation: FF,
          lobbyName: cF
        } = (0, oc.e)();
        null !== FF && null !== cF ? this.onJoinedGame(FF, cF) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(FF, cF) {
        this.replay.takeFullSnapshot();
        const IF = (0, Fc.J)(cF),
          KF = uc.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, FF, "autoReconnect" === KF || "manualReconnect" === KF), "inGame" === uc.c.get("gameState") && this.flows.gamePlayable();
        const sF = Gc.clientSidePartyStateManager.getPartyInformation(),
          AF = {
            game_name: (0, Ic.hc)(FF),
            game_name_with_variation: FF,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Kc.i)(FF, IF),
            is_custom_game: (0, sc.l)(FF),
            lobby_type: Zc(cF),
            in_party: null !== sF,
            party_size: null === sF ? 0 : sF.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(FF, AF), this.replay.capture("game_joined", {
          ...AF,
          entry_source: KF
        }), this.replay.capture("$screen", {
          $screen_name: AF.is_custom_game ? `custom: ${AF.game_analytics_id}` : AF.game_name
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
        let cF = !0;
        this.unsubscribeDeaths = ic.gameBridge.subscribe("localPlayerAliveSet", (IF => {
          const sF = cF && !IF;
          if (cF = IF, sF) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [cF, IF, sF] = ic.gameBridge.lookup("localPos", null), AF = {
              x: Math.round(cF),
              y: Math.round(IF),
              z: Math.round(sF)
            }, uF = this.flows.stay, iF = null === uF ? {} : {
              death_number: ++uF.deaths,
              seconds_since_join: Math.round((Date.now() - uF.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...AF,
              game_name_with_variation: FF,
              ...iF
            }), this.replay.addReplayMarker(KF.q.death, AF)
          }
        }))
      }
      YV() {
        this.health.attachToRender();
        const FF = performance.now(),
          cF = FF - this.lastTickMs,
          IF = cF <= 5e3,
          sF = this.flows.stay;
        if (null !== sF && null !== sF.playableAtMs && !document.hidden && IF && sF.visiblePlayedMs < 6e4 && (sF.visiblePlayedMs += cF, sF.visiblePlayedMs >= 6e4)) {
          const cF = Math.round(FF);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: sF.name,
            ms_since_page_load: cF,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: cF
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.mG();
        const AF = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(AF && IF && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / cF : null);
        const uF = AF ? Ac.d.getLastColyseusPingMs() : null;
        var iF;
        (null !== uF && this.replay.addPingSample(uF), this.framesThisTick = 0, this.lastTickMs = FF, this.ticks++, this.ticks % 2 === 0) && (AF && (this.inputSinceActiveMarker || !0 === (null === (iF = (0, Yc.e)()) || void 0 === iF ? void 0 : iF.isHeld())) && this.replay.addReplayMarker(KF.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Nc = IF(1413),
      wc = IF(1400),
      Ec = IF(42927);

    function gc(FF) {
      return FF.length + 64
    }
    async function Wc() {
      return new Response("{}")
    }

    function vc(FF, cF, IF) {
      return Ec.g.fetch(FF, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: cF,
        signal: (0, Nc.A)(3e4)
      }, IF)
    }
    class FI {
      constructor(FF) {
        var cF, IF, KF;
        let sF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = FF, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (cF = sF.url) && void 0 !== cF ? cF : `${wc.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (IF = sF.post) && void 0 !== IF ? IF : vc, this.isHidden = null !== (KF = sF.isHidden) && void 0 !== KF ? KF : () => "hidden" === document.visibilityState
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
        const cF = function(FF) {
            const cF = {
              ...FF.properties
            };
            return void 0 !== FF.$set && (cF.$set = {
              ...FF.properties.$set,
              ...FF.$set
            }), void 0 !== FF.$set_once && (cF.$set_once = {
              ...FF.$set_once,
              ...FF.properties.$set_once
            }), void 0 !== FF.$unset && (cF.$unset = FF.$unset), {
              uuid: FF.uuid,
              event: FF.event,
              timestampMs: FF.timestamp.getTime(),
              properties: JSON.stringify(cF)
            }
          }(FF),
          IF = (0, Ec.h)(JSON.stringify(cF));
        cF.properties.length > 32768 || cF.event.length > 64 || gc(this.uploadToken) + IF > 102400 ? console.warn(`Session replay timeline event ${cF.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: cF,
          bytes: IF,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((FF, cF) => FF.event.timestampMs - cF.event.timestampMs)), this.retries = []), this.sendQueued()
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
        const cF = Math.min(FF, this.retries.length);
        this.retries.splice(0, cF), FF -= cF, this.queue.splice(0, FF), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const FF = this.queue.shift(),
          cF = [FF];
        let IF = gc(FF.uploadToken) + FF.bytes;
        for (; this.queue.length > 0 && cF.length < 100 && this.queue[0].uploadToken === FF.uploadToken && IF + this.queue[0].bytes <= 32768;) {
          const FF = this.queue.shift();
          cF.push(FF), IF += FF.bytes
        }
        return {
          uploadToken: FF.uploadToken,
          events: cF
        }
      }
      async send(FF) {
        const cF = await this.sendOnce(FF);
        if ("refused" === cF && this.refusedTokens.add(FF.uploadToken), "retryLater" !== cF) return;
        const IF = FF.events.filter((FF => ++FF.attempts < 3));
        IF.length < FF.events.length && console.error(`Session replay timeline: dropped ${FF.events.length-IF.length} events after 3 attempts.`), this.retries.push(...IF), this.trimToCap()
      }
      async sendOnce(FF) {
        const cF = {
            uploadToken: FF.uploadToken,
            sentAtMs: Date.now(),
            events: FF.events.map((FF => FF.event))
          },
          IF = JSON.stringify(cF);
        let KF, sF = null;
        try {
          KF = await this.post(this.url, IF, (0, Ec.h)(IF)), KF.ok && (sF = await KF.json())
        } catch (AF) {
          return console.warn("Session replay timeline upload failed.", AF), "retryLater"
        }
        return null === sF ? 408 === KF.status || 429 === KF.status || KF.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${KF.status}; dropped ${FF.events.length} events.`), "dropped") : "rejected" in sF ? sF.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${sF.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var cI = IF(42909),
      II = IF(6055),
      KI = IF(1516);
    class sI {
      constructor(FF) {
        var cF;
        this.tags = new vF, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new uF(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: IF
        } = FF;
        this.onDomBatch = FF.onDomBatch;
        const iF = null !== FF.onDomBatch;
        iF && this.patchRecorder(), this.timeline = new FI(IF.uploadToken, FF.dryRun ? {
            post: Wc
          } : {}), this.timeline.start(),
          function(FF) {
            const cF = {
                supportedCompression: [sF.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              IF = window;
            IF._POSTHOG_REMOTE_CONFIG = {
              ...IF._POSTHOG_REMOTE_CONFIG,
              [FF]: {
                config: cF
              }
            }
          }(FF.posthog.projectApiKey), sF.g.init(FF.posthog.projectApiKey, lF({
            apiHost: FF.posthog.apiHost,
            recordingId: IF.recordingId,
            recordDom: iF,
            ownOrigins: [window.location.origin, new URL(wc.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: IF.anonymised,
            showsChat: (0, KF.A)(IF),
            allowAutomatedBrowsers: (0, II.e)((0, II.j)(), !1),
            onTimelineEvent: FF => {
              this.timeline.add(FF), "$pageview" === FF.event && FF.properties.$current_url && this.addReplayMarker("$pageview", {
                href: FF.properties.$current_url
              })
            },
            onDomBatch: FF => {
              this.takeDomBatch(FF)
            }
          })), iF && sF.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = IF.recordingId, sF.g.onSessionId((FF => {
            FF !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${FF} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(FF, cF) {
            const {
              recording: IF
            } = FF, KF = {
              ...IF.tags,
              site_used: UF.siteUsed,
              subsite_used: null !== UF.subsiteUsed && void 0 !== UF.subsiteUsed ? UF.subsiteUsed : "",
              is_iframed: UF.isIframed,
              entry_path: location.pathname,
              ...hF(),
              ...nF(IF, cF),
              client_build: OF.e
            };
            sF.g.register(KF), null !== FF.videoStatus && sF.g.register({
              replay_video_status: FF.videoStatus
            }), sF.g.setPersonProperties(KF, {
              ...ZF("initial_", KF),
              ...mF(IF)
            })
          }(FF, iF),
          function(FF) {
            if (FF) return;
            const cF = FF => {
                sF.g.register({
                  replay_visit_key: (0, NF.f)(FF)
                })
              },
              IF = (0, jF.peekVisitSessionId)();
            null !== IF && cF(IF), (0, jF.onVisitStarted)(cF)
          }(IF.anonymised), this.fpsMonitor = new AF.b({
            onEpisodeStarted: FF => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(FF)
              }), bc.k.YG("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: FF => {
              this.capture("low_fps_episode", {
                duration_ms: FF.durationMs,
                min_fps: FF.minFps,
                avg_fps: FF.avgFps
              }), bc.k.YG("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new gF({
            dashboardHost: null !== (cF = FF.posthog.dashboardHost) && void 0 !== cF ? cF : FF.posthog.apiHost,
            recordingId: IF.recordingId,
            getSessionId: () => sF.g.get_session_id(),
            domRecorded: iF,
            captureError: (FF, cF) => {
              this.captureClientError("logged", FF, cF)
            }
          }), (0, KI.annotateLoggedErrors)(((FF, cF) => this.errorLogLink.annotate(FF, cF))), new jc(this).start()
      }
      capture(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        sF.g.capture(FF, cF)
      }
      captureAt(FF, cF, IF) {
        sF.g.capture(FF, cF, {
          timestamp: new Date(IF)
        })
      }
      captureOnExit(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        sF.g.capture(FF, cF, {
          timestamp: new Date(IF)
        })
      }
      captureClientError(FF, cF, IF) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: FF,
          message: VF(cF).slice(0, 300),
          source: null,
          error_name: null,
          ...IF
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const FF = performance.now() + 1500,
          cF = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= FF) && clearInterval(cF)
          }), 100)
      }
      setVideoStatus(FF, cF) {
        sF.g.register({
          replay_video_status: FF
        });
        const IF = "stopped_cellular" === FF ? "cellular" : "stopped_error" === FF ? "error" : null;
        null !== IF && (this.capture("replay_video_stopped", {
          reason: IF,
          detail: null === cF ? null : VF(cF).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: IF
        }))
      }
      setVideoPaused(FF, cF) {
        this.heldMarkers.add(KF.q.videoPaused, {
          paused: FF,
          grabMs: Math.round(10 * cF) / 10
        })
      }
      stopDomRecording() {
        sF.g.stopSessionRecording(), sF.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), sF.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(FF) {
        null !== this.onDomBatch ? this.onDomBatch(FF) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var FF;
        return !(null === (FF = sF.g.sessionRecording) || void 0 === FF || !FF.started) && (HF().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const FF = HF().rrwebPlugins,
            cF = FF.getRecordConsolePlugin;
          FF.getRecordConsolePlugin = () => cF({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const FF = HF().rrweb.record,
          cF = FF.takeFullSnapshot;
        FF.takeFullSnapshot = FF => {
          cF(FF), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(KF.q.clock, {
          epochMs: (0, cI.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(FF, cF) {
        this.clockMarked && FF % cF !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(FF) {
        var cF, IF;
        let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || sF.g.sessionRecordingStarted()) && null !== (cF = null === (IF = sF.g.sessionRecording) || void 0 === IF ? void 0 : IF.tryAddCustomEvent(FF, KF)) && void 0 !== cF && cF
      }
      gameJoined(FF, cF) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(cF), sF.g.register(cF), this.firstGameJoined || (this.firstGameJoined = !0, sF.g.setPersonProperties(void 0, {
          first_game_ever: cF.game_name,
          first_game_ever_with_variation: cF.game_name_with_variation,
          first_game_ever_analytics_id: cF.game_analytics_id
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
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        sF.g.register(FF), cF && sF.g.setPersonProperties(FF)
      }
      addPingSample(FF) {
        this.tags.addPingSample(FF) && this.updateTags()
      }
      addFpsSample(FF) {
        this.fpsMonitor.addSample(FF, Date.now());
        const cF = this.fpsMonitor.getTags();
        null !== cF && (this.tags.setFpsTags(cF), this.updateTags())
      }
      addUnboundKeyPresses(FF) {
        this.tags.addUnboundKeyPresses(FF), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const FF = this.tags.toProperties(),
          cF = JSON.stringify(FF);
        cF !== this.lastTagsJson && (this.lastTagsJson = cF, sF.g.register(FF), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, sF.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const FF of this.gameContextKeys) sF.g.unregister(FF);
        this.gameContextKeys = []
      }
    }
  },
  42909: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = 20;
    let sF = Date.now() - performance.now();

    function AF() {
      const FF = performance.now(),
        cF = Date.now();
      return Math.abs(cF - (FF + sF)) > KF && (sF = cF - FF), FF + sF
    }
  },
  42927: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => uF,
      h: () => AF
    });
    var KF = IF(1930);
    const sF = 32768;

    function AF(FF) {
      return (new TextEncoder).encode(FF).byteLength
    }
    const uF = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(FF, cF, IF, sF) {
        if (this.inFlightBytes + IF > 49152) return await fetch(FF, cF);
        this.inFlightBytes += IF, this.countLabel(sF, 1);
        const AF = () => {
          this.inFlightBytes -= IF, this.countLabel(sF, -1)
        };
        let uF;
        try {
          uF = await fetch(FF, {
            ...cF,
            keepalive: !0
          })
        } catch (bF) {
          var iF;
          if (AF(), null !== (iF = cF.signal) && void 0 !== iF && iF.aborted || (0, KF.b)()) throw bF;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", bF), await fetch(FF, cF)
        }
        return AF(), uF
      }
      isInFlight(FF) {
        var cF;
        return (null !== (cF = this.inFlightLabels.get(FF)) && void 0 !== cF ? cF : 0) > 0
      }
      sendBeacon(FF, cF) {
        const IF = AF(cF);
        return !(this.inFlightBytes + IF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([cF], {
          type: "text/plain"
        })), IF)
      }
      sendUploadBeacon(FF, cF, IF) {
        return !(this.inFlightBytes + IF > 40960) && this.beaconSent(navigator.sendBeacon(FF, cF), IF)
      }
      countLabel(FF, cF) {
        var IF;
        void 0 !== FF && this.inFlightLabels.set(FF, (null !== (IF = this.inFlightLabels.get(FF)) && void 0 !== IF ? IF : 0) + cF)
      }
      beaconSent(FF, cF) {
        return FF && (this.inFlightBytes += cF, setTimeout((() => {
          this.inFlightBytes -= cF
        }), 1e4)), FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);