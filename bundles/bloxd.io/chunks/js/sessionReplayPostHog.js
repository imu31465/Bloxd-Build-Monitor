export const id = 63;
export const ids = [63];
export const modules = {
  42051: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ReplayPostHog: () => Cl
    });
    var oC = lC(4876),
      aC = lC(42055),
      PC = lC(42034);
    const AC = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      KC = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      LC = "redacted",
      vC = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      bC = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      cC = /\/play\//i,
      hC = /lobby|party/i;

    function kC(CC) {
      try {
        return decodeURIComponent(CC)
      } catch {
        return null
      }
    }

    function QC(CC) {
      const DC = CC.includes("%") ? kC(CC) : null;
      if (null === DC || DC === CC) return CC;
      let lC = rC(`?${DC}`).slice(1);
      return lC === DC && (lC = QC(DC)), lC === DC ? CC : encodeURIComponent(lC)
    }

    function rC(CC) {
      return CC.includes("=") || cC.test(CC) ? CC.replace(vC, ((CC, DC, lC, oC) => {
        var aC;
        const PC = (null !== (aC = kC(lC)) && void 0 !== aC ? aC : lC).toLowerCase();
        if (AC.has(PC)) return `${DC}${lC}=${LC}`;
        if (KC.has(PC) && "" !== oC) return `${DC}${lC}=<masked>`;
        const vC = QC(oC);
        return vC === oC ? CC : `${DC}${lC}=${vC}`
      })).replace(bC, `$1${LC}`) : CC
    }
    const yC = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function iC(CC, DC) {
      return yC.has(CC.toLowerCase()) ? rC(DC) : DC
    }

    function XC(CC) {
      return hC.test(CC) ? LC : rC(CC)
    }

    function RC(CC) {
      if (CC)
        for (const [DC, lC] of Object.entries(CC)) "string" === typeof lC && (CC[DC] = rC(lC))
    }

    function EC(CC) {
      var DC;
      Array.isArray(CC.payload) && (CC.payload = (DC = CC.payload).some((CC => "string" === typeof CC && hC.test(CC))) ? [JSON.stringify(LC)] : DC.map((CC => "string" === typeof CC ? rC(CC) : CC))), Array.isArray(CC.trace) && (CC.trace = CC.trace.map((CC => "string" === typeof CC ? rC(CC) : CC)))
    }

    function xC(CC) {
      if (null === CC) return null;
      const DC = CC.properties.$snapshot_data;
      return RC(CC.properties), RC(CC.properties.$set), RC(CC.properties.$set_once), RC(CC.$set), RC(CC.$set_once),
        function(CC) {
          if (Array.isArray(CC))
            for (const DC of CC) {
              const CC = null === DC || void 0 === DC ? void 0 : DC.data;
              if (!CC || "object" !== typeof CC) continue;
              "string" === typeof CC.href && (CC.href = rC(CC.href));
              const lC = CC.payload;
              lC && "object" === typeof lC && (DC.type === oC.e.Plugin && "string" === typeof CC.plugin && CC.plugin.includes("console") ? EC(lC) : RC(lC))
            }
        }(DC), CC
    }
    const nC = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      wC = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      uC = new Set(["data-pad-key", "data-pad-repeat"]),
      jC = new Set(["href", "src", "srcset", "xlink:href"]),
      SC = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      BC = "img, picture, video";

    function sC(CC, DC, lC) {
      const oC = CC.toLowerCase();
      return "style" === oC ? DC.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : jC.has(oC) && "A" !== lC.tagName ? iC(CC, DC) : nC.has(oC) || wC.has(oC) || oC.startsWith("data-pad-") && !uC.has(oC) ? DC : DC.replace(/\S/g, "*")
    }

    function ZC(CC) {
      if (!/^(https?:\/\/|\/)/i.test(CC)) return CC;
      let DC;
      try {
        DC = new URL(CC, "https://bloxd.invalid")
      } catch {
        return CC
      }
      const [lC = "", ...oC] = DC.pathname.split("/").slice(1), aC = `/${lC}${oC.some((CC=>""!==CC))?"/*":""}`;
      return CC.startsWith("/") ? aC : `${DC.origin}${aC}`
    }

    function UC(CC) {
      if (CC)
        for (const [DC, lC] of Object.entries(CC)) SC.has(DC) ? delete CC[DC] : "string" === typeof lC && (CC[DC] = ZC(lC))
    }

    function TC(CC) {
      ! function(CC) {
        if (Array.isArray(CC))
          for (const DC of CC) {
            const CC = null === DC || void 0 === DC ? void 0 : DC.data;
            CC && "object" === typeof CC && ("string" === typeof CC.href && (CC.href = ZC(CC.href)), CC.payload && "object" === typeof CC.payload && UC(CC.payload))
          }
      }(CC.properties.$snapshot_data), UC(CC.properties), "$screen" === CC.event && String(CC.properties.$screen_name).startsWith("custom: ") && (CC.properties.$screen_name = `custom: ${String(CC.properties.game_analytics_id)}`), UC(CC.properties.$set), UC(CC.properties.$set_once), UC(CC.$set), UC(CC.$set_once)
    }
    const dC = oC.j.map((CC => `.${CC}`)).join(", "),
      MC = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      IC = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function eC(CC, DC) {
      return null !== DC && void 0 !== DC && DC.closest(dC) ? CC : CC.replace(/\S/g, "*")
    }

    function qC(CC) {
      const DC = function(CC) {
        return CC.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...MC, BC].join(", "),
            maskTextSelector: "*",
            maskTextFn: CC.showsChat ? eC : null,
            maskAttributeFn: sC
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...MC, (DC = CC.ownOrigins, `img[src^="http"]${DC.map((CC=>`:not([src^="${CC}/"])`)).join("")}`)].join(", "),
            maskTextSelector: CC.showsChat ? IC : `${IC}, ${dC}`,
            maskAttributeFn: iC
          }
        };
        var DC
      }(CC);
      return {
        api_host: CC.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: CC.recordingId,
          isIdentifiedID: !1,
          sessionID: CC.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...KC],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: CC.allowAutomatedBrowsers,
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
        enable_recording_console_log: DC.enable_recording_console_log,
        before_send: DC => {
          const lC = xC(DC);
          return null === lC || (CC.anonymised && TC(lC), "$snapshot" === lC.event ? function(CC, DC) {
            const {
              $snapshot_data: lC,
              $window_id: oC
            } = CC.properties;
            try {
              DC({
                windowId: oC,
                events: lC
              })
            } catch (aC) {
              console.error("Session replay couldn't take a page recording batch.", aC)
            }
          }(lC, CC.onDomBatch) : CC.onTimelineEvent(lC)), null
        },
        disable_session_recording: !CC.recordDom,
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
          ...DC.session_recording
        }
      }
    }

    function tC() {
      return window.__PosthogExtensions__
    }
    var FC = lC(710),
      JC = lC(157);

    function OC() {
      var CC;
      const DC = navigator,
        lC = new Date;
      return {
        local_hour: lC.getHours(),
        local_weekday: lC.getDay(),
        ...DC.hardwareConcurrency ? {
          cpu_cores: DC.hardwareConcurrency
        } : {},
        ...DC.deviceMemory ? {
          device_memory_gb: DC.deviceMemory
        } : {},
        ...null !== (CC = DC.connection) && void 0 !== CC && CC.effectiveType ? {
          network_type: DC.connection.effectiveType
        } : {}
      }
    }

    function VC(CC) {
      var DC;
      const lC = CC.tags;
      return {
        panel_entry_reason: null !== (DC = lC.recording_reason) && void 0 !== DC ? DC : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === lC.sample_rate ? {} : {
          panel_entry_sample_rate: lC.sample_rate
        }
      }
    }

    function HC(CC, DC) {
      return {
        recording_id: CC.recordingId,
        recording_scopes: CC.scopes.join(","),
        dom_recorded: DC
      }
    }

    function WC(CC, DC) {
      const lC = {};
      for (const [oC, aC] of Object.entries(DC)) lC[`${CC}${oC}`] = aC;
      return lC
    }
    class mC {
      constructor(CC) {
        this.options = CC, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(CC, DC) {
        this.evictExpired(CC, DC);
        let lC = this.buckets.get(CC);
        var oC, aC;
        (void 0 === lC || DC - lC.startMs >= this.options.windowMs) && (lC = {
          startMs: DC,
          count: 0,
          suppressed: null !== (oC = null === (aC = lC) || void 0 === aC ? void 0 : aC.suppressed) && void 0 !== oC ? oC : 0
        }, this.buckets.set(CC, lC));
        if (lC.count >= this.options.maxPerWindow) return lC.suppressed++, null;
        lC.count++;
        const PC = lC.suppressed;
        return lC.suppressed = 0, PC
      }
      evictExpired(CC, DC) {
        if (!(DC - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = DC;
          for (const [lC, oC] of this.buckets) {
            const aC = (DC - oC.startMs) / this.options.windowMs;
            lC !== CC && aC >= (0 === oC.suppressed ? 1 : 10) && this.buckets.delete(lC)
          }
        }
      }
    }

    function fC(CC, DC, lC) {
      const oC = new URL(CC);
      return oC.pathname = `${oC.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(DC)}`, oC.searchParams.set("timestamp", String(Math.round(lC - 5e3))), oC.toString()
    }
    class GC {
      constructor(CC) {
        this.options = CC, this.throttle = new mC({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(CC, DC) {
        const lC = Date.now(),
          oC = this.throttle.allow("logged", lC);
        var aC;
        null !== oC && this.options.captureError(CC.message || CC.name, {
          error_name: CC.name || null,
          error_fingerprint: null !== (aC = DC.fingerprint) && void 0 !== aC ? aC : null,
          suppressed_since_last: oC
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: fC(this.options.dashboardHost, this.options.getSessionId(), lC)
          } : {}
        }
      }
    }

    function gC(CC) {
      return CC < 50 ? "<50" : CC < 100 ? "50-100" : CC < 200 ? "100-200" : CC < 400 ? "200-400" : "400+"
    }
    class zC {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(CC, DC) {
        this.gamesJoined.includes(CC) || this.gamesJoined.push(CC), null === this.firstGame && (this.firstGame = {
          joinedAtMs: DC,
          leftAtMs: null
        })
      }
      gameLeft(CC) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = CC)
      }
      setFlag(CC) {
        return !this.flags.has(CC) && (this.flags.add(CC), !0)
      }
      setFpsTags(CC) {
        this.fpsTags = CC
      }
      addHitch(CC) {
        return !(CC <= this.maxHitchMs) && (this.maxHitchMs = CC, !0)
      }
      addPingSample(CC) {
        const DC = this.pingTags();
        this.pingSumMs += CC, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, CC);
        const lC = this.pingTags();
        return (null === DC || void 0 === DC ? void 0 : DC.ping_avg_bucket) !== (null === lC || void 0 === lC ? void 0 : lC.ping_avg_bucket) || (null === DC || void 0 === DC ? void 0 : DC.ping_max_bucket) !== (null === lC || void 0 === lC ? void 0 : lC.ping_max_bucket)
      }
      addUnboundKeyPresses(CC) {
        for (const [lC, oC] of CC) {
          var DC;
          this.unboundKeyPresses.set(lC, (null !== (DC = this.unboundKeyPresses.get(lC)) && void 0 !== DC ? DC : 0) + oC)
        }
      }
      toProperties() {
        var CC;
        let DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (CC = this.gamesJoined[0]) && void 0 !== CC ? CC : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(DC),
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
        let CC = 0,
          DC = "",
          lC = 0;
        for (const [oC, aC] of this.unboundKeyPresses) CC += aC, (aC > lC || aC === lC && oC < DC) && (DC = oC, lC = aC);
        return {
          unbound_key_presses: CC,
          top_unbound_key: DC
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: gC(this.pingSumMs / this.pingSamples),
          ping_max_bucket: gC(this.maxPingMs)
        }
      }
      isQuickQuit(CC) {
        var DC;
        if (null === this.firstGame) return !1;
        const lC = null !== (DC = this.firstGame.leftAtMs) && void 0 !== DC ? DC : CC;
        return null !== lC && lC - this.firstGame.joinedAtMs < oC.m
      }
    }
    var YC = lC(1355),
      NC = lC(1185),
      pC = lC(382),
      CD = lC(1194),
      DD = lC(1180),
      lD = lC(4048),
      oD = lC(22),
      aD = lC(2215),
      PD = lC(29),
      AD = lC(1541),
      KD = lC(1450),
      LD = lC(1755),
      vD = lC(2482),
      bD = lC(1885),
      cD = lC(42023),
      hD = lC(125),
      kD = lC(42021),
      QD = lC(1475);
    class rD {
      constructor(CC, DC, lC) {
        this.replay = CC, this.quitContext = DC, this.flows = lC, this.errorThrottle = new mC({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new mC({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (CC => {
            const DC = CC.error;
            this.captureError("error", CC.message, CC.filename ? `${CC.filename}:${CC.lineno}:${CC.colno}` : null, DC instanceof Error ? DC.name : null, (0, kD.e)(CC))
          })), window.addEventListener("unhandledrejection", (CC => {
            const DC = CC.reason;
            this.captureError("unhandled_rejection", DC instanceof Error ? DC.message : String(DC), null, DC instanceof Error ? DC.name : null, (0, kD.e)(CC))
          })), PD.h.subscribe("unrecoverableError", (CC => {
            this.captureError("unrecoverable", CC, null, null, !0)
          })),
          function(CC) {
            var DC, lC;
            if ("undefined" === typeof PerformanceObserver || null === (DC = null === (lC = PerformanceObserver.supportedEntryTypes) || void 0 === lC ? void 0 : lC.includes("long-animation-frame")) || void 0 === DC || !DC) return;
            let oC = null;
            new PerformanceObserver((DC => {
              for (const PC of DC.getEntries()) {
                var lC, aC;
                const DC = PC,
                  AC = !(null !== oC && DC.startTime - oC.endMs < 50) || DC.duration >= 3 * (null !== (lC = null === (aC = oC) || void 0 === aC ? void 0 : aC.durationMs) && void 0 !== lC ? lC : 0);
                oC = {
                  endMs: DC.startTime + DC.duration,
                  durationMs: DC.duration
                }, !document.hidden && DC.duration >= 100 && AC && CC({
                  frameMs: DC.duration,
                  mainThreadMs: (0, QD.l)(DC)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((CC => {
            this.onFrameHitch(CC)
          }))
      }
      attachToRender() {
        var CC;
        if (this.attachedToRender) return;
        const DC = (0, KD.U)().gameRender();
        if (null === DC) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", DC.renderer],
          ["gpu_vendor", (0, hD.getGpuVendor)()]
        ]));
        const lC = null !== (CC = DC.contextEvents) && void 0 !== CC ? CC : DC.canvas;
        lC.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), lC.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(CC, DC, lC, aC, PC) {
        const AC = XC(DC).slice(0, 300);
        PC && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const KC = this.errorThrottle.allow(`${CC}:${AC}`, Date.now());
        null !== KC && (this.replay.captureClientError(CC, AC, {
          source: lC,
          error_name: aC,
          suppressed_since_last: KC
        }), this.replay.addReplayMarker(oC.l.error, {
          kind: CC,
          message: AC
        }))
      }
      onFrameHitch(CC) {
        let {
          frameMs: DC,
          mainThreadMs: lC
        } = CC;
        const oC = this.flows.stay;
        if (null === oC || null === oC.playableAtMs || performance.now() - oC.playableAtMs < 2e3) return;
        (0, bD.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(DC));
        const aC = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== aC && this.replay.capture("frame_hitch", {
          pL: Math.round(DC),
          main_thread_ms: Math.round(lC),
          game_name_with_variation: oC.name,
          suppressed_since_last: aC
        })
      }
    }
    var yD = lC(7713),
      iD = lC(368);
    class XD {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = CC, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === DC ? 1 / 0 : CC.indexOf(DC)
      }
      reach(CC) {
        const DC = this.steps.indexOf(CC);
        if (DC > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, DC), null;
        const lC = DC === this.gateIndex ? Math.max(DC, this.heldIndex) : DC;
        return lC <= this.furthestIndex ? null : (this.furthestIndex = lC, lC)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const RD = {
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
    class ED {
      constructor(CC) {
        this.threshold = CC, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(CC) {
        const {
          count: DC,
          windowMs: lC
        } = this.threshold;
        if (!this.armed && CC - this.lastAtMs >= lC && (this.armed = !0), this.lastAtMs = CC, !this.armed) return !1;
        for (this.times.push(CC); this.times.length > 0 && CC - this.times[0] >= lC;) this.times.shift();
        return !(this.times.length < DC) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class xD {
      constructor(CC) {
        this.onSignal = CC, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [DC, lC] of Object.entries(RD)) this.bursts.set(DC, new ED(lC))
      }
      note(CC, DC) {
        if (this.bursts.get(CC).note(DC)) {
          const {
            count: DC,
            windowMs: lC
          } = RD[CC];
          this.signal(CC, DC, lC)
        }
      }
      checkIdle(CC) {
        let {
          nowMs: DC,
          lastInputAtMs: lC,
          pointerLocked: oC,
          playable: aC,
          visible: PC
        } = CC;
        DC - (null !== lC && void 0 !== lC ? lC : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && oC && aC && PC && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = CC && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (CC ? 1 : 0),
          frustration_signals: DC.join(",")
        }
      }
      signal(CC, DC, lC) {
        this.signalCount++, this.seen.includes(CC) || this.seen.push(CC), this.onSignal(CC, DC, lC)
      }
    }
    const nD = yD.g.indexOf("first_input"),
      wD = yD.g.indexOf("first_move"),
      uD = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class jD {
      constructor(CC, DC, lC) {
        this.replay = CC, this.quitContext = DC, this.deps = lC, this.ladder = new XD(yD.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new mC({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.unsentStepMarkers = [], this.frustration = new xD(((CC, DC, lC) => {
          this.onFrustration(CC, DC, lC)
        })), DC.setFlowProperties((CC => this.quitProperties(CC)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var CC;
        this.reachStep("page_loaded"), PD.h.subscribe("sessionReplayStayOpened", (CC => {
          this.resendStay(CC)
        })), PD.h.subscribe("pointerLockUpdate", (CC => {
          this.pointerLockChanged(CC)
        })), PD.h.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), PD.h.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), PD.h.subscribe("controlsTutorialShown", (CC => {
          this.controlsTutorialShown(CC)
        })), PD.h.subscribe("showShopTouchTutorial", (CC => {
          !1 !== CC && this.controlsTutorialShown("shop")
        })), PD.h.subscribe("appManagerUpdated|openInGameMenuName", (CC => {
          this.inGameMenuChanged(CC)
        })), PD.h.subscribe("appManagerUpdated|openEverythingMenuName", (CC => {
          this.everythingMenuChanged(CC)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (CC = (0, cD.b)()) || void 0 === CC || CC.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(CC, DC, lC) {
        const oC = lC && DC === this.lastGameName;
        this.lastGameName = DC, this.stopWatchingMoves();
        const aC = {
          name: DC,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new XD(yD.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = aC, this.reachStayStep("joined"), CC >= 2 && !oC && this.reachStep("second_game"), aC
      }
      gamePlayable() {
        const CC = this.currentStay;
        null !== CC && (CC.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const CC = this.currentStay;
        null === CC || null === CC.playableAtMs || CC.ladder.furthestStepIndex >= nD || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      jc() {
        var CC, DC, lC;
        this.sendStepMarkers(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (CC = this.quitContext.getLastInputAtMs()) && void 0 !== CC ? CC : 0, null !== (DC = null === (lC = this.currentStay) || void 0 === lC ? void 0 : lC.playableAtMs) && void 0 !== DC ? DC : 0),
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
          input: uD[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(CC) {
        null !== CC && this.menuOpened(CC, "inventory" === CC ? "first_inventory_open" : null)
      }
      everythingMenuChanged(CC) {
        const DC = null === this.everythingMenu;
        this.everythingMenu = CC, null !== CC && (this.menuOpened(CC, CC === iD.n.SETTINGS ? "first_settings_open" : null), CC === iD.n.SETTINGS && DC && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(CC) {
        CC ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(CC) {
        const DC = `controls_tutorial_${CC}`;
        this.activations.has(DC) || (this.activations.add(DC), this.replay.capture("controls_tutorial_shown", {
          tutorial: CC,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const CC = this.currentStay;
        null !== CC && CC.unboundKeyPresses < yD.k && (CC.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: CC.unboundKeyPresses
        }))
      }
      noteFrustration(CC) {
        this.frustration.note(CC, this.deps.now())
      }
      quitProperties(CC) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(CC),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var CC;
        return {
          furthest_step: null !== (CC = this.ladder.furthest) && void 0 !== CC ? CC : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(CC) {
        null !== this.ladder.reach(CC) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(yD.d.indexOf(CC)), this.sendStepMarkers())
      }
      sendStepMarkers() {
        for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(oC.l.step, {
            step: this.unsentStepMarkers[0]
          }, !0);) this.unsentStepMarkers.shift()
      }
      resendStay(CC) {
        const DC = this.currentStay;
        var lC;
        null !== DC && DC.name === CC && this.deps.publishStayProgress({
          furthestStep: null !== (lC = DC.ladder.furthest) && void 0 !== lC ? lC : void 0,
          unboundKeyPresses: DC.unboundKeyPresses
        })
      }
      reachStayStep(CC) {
        var DC;
        const lC = null === (DC = this.currentStay) || void 0 === DC ? void 0 : DC.ladder;
        void 0 !== lC && null !== lC.reach(CC) && this.deps.publishStayProgress({
          furthestStep: lC.furthest
        })
      }
      menuOpened(CC, DC) {
        this.replay.capture("menu_opened", {
          menu: CC
        }), null !== DC && this.activate(DC)
      }
      activate(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(CC) || (this.activations.add(CC), this.replay.capture(CC, {
          ...DC,
          ...this.timing()
        }))
      }
      timing() {
        var CC, DC;
        const lC = this.deps.now(),
          oC = null !== (CC = null === (DC = this.currentStay) || void 0 === DC ? void 0 : DC.playableAtMs) && void 0 !== CC ? CC : null;
        return {
          ms_since_page_load: Math.round(lC),
          ms_since_playable: null === oC ? null : Math.round(lC - oC)
        }
      }
      onFrustration(CC, DC, lC) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(oC.l.frustration, {
          signal: yD.f.indexOf(CC)
        });
        const aC = this.frustrationThrottle.allow(CC, Date.now());
        null !== aC && this.replay.capture("frustration_signal", {
          signal: CC,
          count: DC,
          window_ms: lC,
          suppressed_since_last: aC
        })
      }
      watchMoves() {
        var CC, DC;
        if (0 === this.moveSubscriptions.length && (null !== (CC = null === (DC = this.currentStay) || void 0 === DC ? void 0 : DC.ladder.furthestStepIndex) && void 0 !== CC ? CC : 1 / 0) < wD) {
          const CC = () => {
            this.moved()
          };
          this.moveSubscriptions = [PD.h.subscribe("usedKeyboard", CC), PD.h.subscribe("stickMoved", CC)]
        }
      }
      stopWatchingMoves() {
        for (const CC of this.moveSubscriptions) PD.h.unsubscribe(CC);
        this.moveSubscriptions = []
      }
    }
    const SD = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      BD = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function sD(CC) {
      var DC;
      return null !== (DC = BD.find((DC => CC.includes(DC)))) && void 0 !== DC ? DC : "none"
    }

    function ZD(CC, DC, lC) {
      return null !== CC && DC - CC < lC
    }
    class UD {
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
      setFlowProperties(CC) {
        this.flowProperties = CC
      }
      noteInput(CC) {
        this.history.lastInputAtMs = CC
      }
      noteHitch(CC) {
        this.history.lastHitchAtMs = CC
      }
      noteDeath(CC) {
        this.history.lastDeathAtMs = CC
      }
      noteError(CC) {
        this.history.lastErrorAtMs = CC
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
      noteAdFinished(CC) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = CC
      }
      noteLoadStep(CC) {
        this.lastLoadStep = CC
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(CC) {
        const DC = function(CC, DC) {
            var lC, oC;
            const aC = [];
            return ZD(DC.lastHitchAtMs, CC.nowMs, 15e3) && aC.push("quit_after_hitch"), ZD(DC.lastDeathAtMs, CC.nowMs, 15e3) && aC.push("quit_after_death"), CC.loading ? aC.push("quit_during_load") : "page" !== CC.quitFrom || CC.inGame && !CC.menuOpen || aC.push("quit_in_menu"), ZD(null !== (lC = DC.lastInputAtMs) && void 0 !== lC ? lC : 0, CC.nowMs, 6e4) || aC.push("quit_idle"), (!0 === DC.adPlaying || ZD(null !== (oC = DC.lastAdFinishedAtMs) && void 0 !== oC ? oC : null, CC.nowMs, 3e4)) && aC.push("quit_after_ad"), aC
          }(CC, this.history),
          lC = function(CC, DC) {
            var lC;
            return ZD(DC.lastDeathAtMs, CC, 1e4) || ZD(null !== (lC = DC.lastErrorAtMs) && void 0 !== lC ? lC : null, CC, 1e4)
          }(CC.nowMs, this.history),
          oC = {
            quit_from: CC.quitFrom,
            in_game: CC.inGame,
            quit_reasons: DC.join(","),
            quit_reason: sD(DC),
            rage_quit: lC,
            ...this.flowProperties(lC)
          };
        var aC;
        DC.includes("quit_during_load") && (oC.last_load_step = null !== (aC = this.lastLoadStep) && void 0 !== aC ? aC : "none");
        null !== CC.gameName && (oC.game_name_with_variation = CC.gameName, oC.game_name = (0, pC._b)(CC.gameName));
        for (const PC of SD) oC[PC] = DC.includes(PC);
        return {
          reasons: DC,
          properties: oC
        }
      }
    }
    class TD {
      constructor(CC) {
        this.deps = CC, this.quitContext = new UD, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(CC) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", CC)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(CC) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: CC
        })
      }
      gameLeft(CC) {
        const DC = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          lC = this.switching,
          oC = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === CC) return;
        if (lC || (this.loading = !1), DC) return void this.quitContext.forgetGame();
        const aC = this.quitContext.quit({
          quitFrom: "game",
          gameName: CC,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: oC,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), lC ? this.captureSwitch(aC) : this.startPendingQuit(aC)
      }
      gameReplayOpened(CC) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(CC), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: CC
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
      pageHidden(CC) {
        if (this.exited) return;
        this.exited = !0;
        const DC = this.pendingQuit;
        null !== DC && (clearTimeout(DC.timer), this.pendingQuit = null, this.deps.onGameQuit(DC.quit), this.deps.captureOnExit("quit_context", DC.quit.properties, DC.atEpochMs));
        const lC = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          oC = this.quitContext.quit(lC);
        this.inGame && this.deps.onGameQuit(oC), this.deps.captureOnExit("quit_context", {
          ...CC,
          ...oC.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(CC) {
        this.resolvePendingQuitAsSwitch();
        const DC = {
          quit: CC,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === DC && (this.pendingQuit = null, this.deps.onGameQuit(CC), this.deps.capture("quit_context", CC.properties, DC.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = DC
      }
      resolvePendingQuitAsSwitch() {
        const CC = this.pendingQuit;
        null !== CC && (clearTimeout(CC.timer), this.pendingQuit = null, "string" === typeof CC.quit.properties.game_name_with_variation && this.captureSwitch(CC.quit))
      }
      captureSwitch(CC) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: CC.properties.game_name_with_variation,
          from_game_name: CC.properties.game_name,
          after_death: CC.reasons.includes("quit_after_death"),
          after_hitch: CC.reasons.includes("quit_after_hitch")
        })
      }
    }
    var dD = lC(7730);
    class MD {
      constructor(CC) {
        this.replay = CC, this.pointerLockThrottle = new mC({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(CC) {
        CC.onUnboundKey((CC => {
          this.onUnboundKey(CC)
        })), CC.onPointerLock((CC => {
          const DC = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== DC && this.replay.capture("pointer_lock_changed", {
            locked: CC,
            in_game: "inGame" === oD.e.get("gameState"),
            menu_open: (0, bD.p)(),
            suppressed_since_last: DC
          })
        })), PD.h.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(CC) {
        var DC, lC;
        const oC = (0, AD.e)().gameNameWithVariation;
        oC !== this.game && (this.flush(!1), this.game = oC);
        const aC = null !== (DC = (0, dD.h)(CC)) && void 0 !== DC ? DC : CC;
        this.counts.set(aC, (null !== (lC = this.counts.get(aC)) && void 0 !== lC ? lC : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(CC) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const DC = (lC = this.counts, [...lC].sort(((CC, DC) => DC[1] - CC[1] || (CC[0] < DC[0] ? -1 : 1))));
        var lC;
        let oC = 0;
        for (const [, PC] of DC) oC += PC;
        const aC = {
          key_counts: Object.fromEntries(DC),
          keys: DC.map((CC => {
            let [DC] = CC;
            return DC
          })).join(","),
          top_key: DC[0][0],
          presses: oC,
          game_name: null === this.game ? null : (0, pC._b)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), CC ? this.replay.captureOnExit("unbound_keys", aC) : this.replay.capture("unbound_keys", aC)
      }
    }
    var ID = lC(191);

    function eD(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = ID.k[CC]) || void 0 === lC ? void 0 : lC.toLowerCase()) && void 0 !== DC ? DC : String(CC)
    }
    class qD {
      constructor(CC, DC) {
        this.replay = CC, this.quitContext = DC, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(CC) {
        if (this.steps.has(CC)) return;
        const DC = performance.now();
        this.steps.set(CC, DC);
        const lC = eD(CC);
        this.quitContext.noteLoadStep(lC), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: lC,
          step_number: CC,
          ms_since_page_load: Math.round(DC),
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
        let CC = null,
          DC = null;
        for (const [oC, aC] of [...this.steps].sort(((CC, DC) => CC[1] - DC[1]))) null !== DC && (null === CC || aC - DC > CC.ms) && (CC = {
          step: oC,
          ms: aC - DC
        }), DC = aC;
        const lC = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: lC,
          slowest_load_step: null === CC ? null : eD(CC.step),
          slowest_load_step_ms: null === CC ? null : Math.round(CC.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const tD = ["keydown", "pointerdown", "touchstart"];
    class FD {
      constructor(CC) {
        this.replay = CC, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(CC) {
            var DC;
            let lC = !1;
            const oC = (DC, oC, aC) => {
              lC || (lC = !0, CC(DC, oC, aC))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (DC = PerformanceObserver.supportedEntryTypes) && void 0 !== DC && DC.includes("first-input")) {
              const CC = new PerformanceObserver((DC => {
                const [lC] = DC.getEntries();
                CC.disconnect(), oC(lC.name, lC.startTime, !0)
              }));
              return void CC.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const aC = new AbortController,
              PC = CC => {
                aC.abort(), oC(CC.type, CC.timeStamp, !1)
              };
            for (const AC of tD) window.addEventListener(AC, PC, {
              capture: !0,
              passive: !0,
              signal: aC.signal
            })
          }(((CC, DC, lC) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", CC],
              ["ms_since_page_load", Math.round(DC)],
              ["buffered", lC]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(CC, DC) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", CC],
          ["ms_since_playable", Math.round(performance.now() - DC)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const CC = performance.getEntriesByType("navigation")[0],
          DC = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: CC ? Math.round(CC.responseStart) : null,
          first_contentful_paint_ms: DC ? Math.round(DC.startTime) : null,
          dom_content_loaded_ms: CC ? Math.round(CC.domContentLoadedEventEnd) : null,
          load_ms: CC ? Math.round(CC.loadEventEnd) : null,
          transfer_kb: CC ? Math.round(CC.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        })
      }
    }
    class JD {
      constructor(CC, DC) {
        this.replay = CC, this.quitContext = DC, this.settings = oD.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        PD.h.subscribe("purchaseStarted", (CC => {
          let {
            product: DC
          } = CC;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: DC
          })
        })), PD.h.subscribe("purchaseEnded", (CC => {
          let {
            outcome: DC
          } = CC;
          this.replay.capture("purchase_ended", {
            outcome: DC
          })
        })), PD.h.subscribe("adRequested", (CC => {
          let {
            adKind: DC,
            provider: lC
          } = CC;
          this.adRequest = {
            adKind: DC,
            provider: lC,
            atMs: performance.now()
          }
        })), PD.h.subscribe("appManagerUpdated|soundOnFromAd", (CC => {
          CC && null !== this.playingAd ? this.onAdFinished() : CC || null !== this.playingAd || this.onAdStarted()
        })), PD.h.subscribe("appManagerUpdated|clientEscMenuOptions", (CC => {
          oD.e.isApplyingDefaults ? this.settings = CC : this.onSettingsChanged(CC)
        }))
      }
      onAdStarted() {
        var CC, DC;
        const lC = performance.now(),
          oC = null !== this.adRequest && lC - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (CC = null === oC || void 0 === oC ? void 0 : oC.adKind) && void 0 !== CC ? CC : "unknown",
          provider: null !== (DC = null === oC || void 0 === oC ? void 0 : oC.provider) && void 0 !== DC ? DC : null,
          startedAtMs: lC
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, lC))
      }
      onAdFinished() {
        const CC = performance.now(),
          DC = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(CC), this.replay.capture("ad_finished", {
          ...this.adProperties(DC, CC),
          ad_ms: Math.round(CC - DC.startedAtMs)
        })
      }
      adProperties(CC, DC) {
        return {
          ad_kind: CC.ad_kind,
          provider: CC.provider,
          minutes_since_page_load: Math.floor(DC / 6e4),
          in_game: "inGame" === oD.e.get("gameState")
        }
      }
      onSettingsChanged(CC) {
        Object.assign(this.pendingSettings, function(CC, DC) {
          const lC = {};
          for (const oC of Object.keys(DC)) CC[oC] !== DC[oC] && (lC[oC] = DC[oC]);
          return lC
        }(this.settings, CC)), this.settings = CC, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function OD(CC) {
      switch ((0, YC.s)(CC)) {
        case NC.c.DISCORD_GUILD:
          return "discord_guild";
        case NC.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, YC.E)(CC) ? "public" : "private"
      }
    }
    class VD {
      constructor(CC) {
        this.replay = CC, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new FD(CC), this.leaves = new TD({
          capture: (DC, lC, oC) => {
            void 0 === oC ? CC.capture(DC, lC) : CC.captureAt(DC, lC, oC)
          },
          captureOnExit: (DC, lC, oC) => {
            CC.captureOnExit(DC, lC, oC)
          },
          onGameQuit: CC => {
            let {
              reasons: DC,
              properties: lC
            } = CC;
            const oC = lC.game_name_with_variation;
            PD.h.zb("sessionReplayGameQuit", {
              reasons: DC,
              gameName: "string" === typeof oC ? oC : null
            })
          },
          isMenuOpen: bD.p,
          isJoinAbandoned: vD.d,
          now: () => performance.now()
        }), this.joinLoad = new qD(CC, this.leaves.quitContext), this.flows = function(CC, DC) {
          return new jD(CC, DC, {
            now: () => performance.now(),
            isTouchScreen: () => oD.e.get("isTouchScreen"),
            getInputDevice: () => oD.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: CC => {
              PD.h.zb("sessionReplayStayProgress", CC)
            }
          })
        }(CC, this.leaves.quitContext), this.health = new rD(CC, this.leaves.quitContext, this.flows)
      }
      start() {
        const CC = (0, cD.b)(),
          DC = new MD(this.replay);
        null !== CC && DC.start(CC), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const lC = oD.e.get("gameState");
        "inGame" === lC ? this.joinConnectedGame() : "loadingScreen" !== lC && "findingLobby" !== lC || this.leaves.joinStarted(), this.subscribeToGameFlow(), new JD(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, KD.L)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.uE()
        }), 1e3), window.addEventListener("pagehide", (() => {
          DC.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (CC => {
          CC.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const CC = CC => {
          var DC, lC;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(CC.timeStamp), this.flows.input();
          const oC = null !== (DC = null === (lC = this.flows.stay) || void 0 === lC ? void 0 : lC.playableAtMs) && void 0 !== DC ? DC : null;
          this.pageEvents.firstInGameInputSent || null === oC || this.pageEvents.onFirstInGameInput(CC.type, oC)
        };
        for (const DC of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(DC, CC, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        PD.h.subscribe("joinedGame", (CC => {
          let {
            gameNameWithVariation: DC,
            lobbyName: lC
          } = CC;
          (0, vD.d)() || this.onJoinedGame(DC, lC)
        })), PD.h.subscribe("leaveGame", (() => {
          var CC, DC;
          const lC = null !== (CC = null === (DC = this.flows.stay) || void 0 === DC ? void 0 : DC.name) && void 0 !== CC ? CC : null;
          this.onLeftGame(), this.leaves.gameLeft(lC)
        })), PD.h.subscribe("replayViewer|replayLoaded", (() => {
          const CC = this.flows.stay;
          null !== CC && (this.onLeftGame(), this.leaves.gameReplayOpened(CC.name))
        })), PD.h.subscribe("matchmakeAndPlayStepCompleted", (CC => {
          let {
            step: DC
          } = CC;
          this.joinLoad.stepCompleted(DC)
        })), PD.h.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), PD.h.subscribe("joinFailed", (CC => {
          let {
            step: DC,
            severity: lC
          } = CC;
          this.leaves.joinFailed({
            step: DC,
            severity: lC,
            game_name_with_variation: (0, AD.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), PD.h.subscribe("kickedForAfk", (() => {
          var CC, DC;
          this.leaves.kickedForAfk(null !== (CC = null === (DC = this.flows.stay) || void 0 === DC ? void 0 : DC.name) && void 0 !== CC ? CC : null)
        })), PD.h.subscribe("unwantedLeftGame", (CC => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: CC.reason,
            can_reconnect: CC.canReconnect,
            automatically_reconnect: CC.automaticallyReconnect,
            requires_refresh: CC.requiresRefresh
          })
        })), PD.h.subscribe("appManagerUpdated|gameState", (CC => {
          "loadingScreen" === CC ? this.leaves.joinStarted() : "findingLobby" === CC ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: oD.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === CC ? this.onPlayable() : "landingPage" === CC && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), PD.h.subscribe("appManagerUpdated|gameEntrySource", (CC => {
          "autoReconnect" !== CC && "manualReconnect" !== CC || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === CC
          })
        })), PD.h.subscribe("sessionReplayPlayerKill", (CC => {
          let {
            killstreak: DC
          } = CC;
          this.replay.capture("player_kill", {
            killstreak: DC
          })
        }))
      }
      onPlayable() {
        (0, vD.d)() || (0, AD.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, AD.f)()) return;
        const {
          gameNameWithVariation: CC,
          lobbyName: DC
        } = (0, AD.e)();
        null !== CC && null !== DC ? this.onJoinedGame(CC, DC) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(CC, DC) {
        this.replay.takeFullSnapshot();
        const lC = (0, YC.E)(DC),
          oC = oD.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, CC, "autoReconnect" === oC || "manualReconnect" === oC), "inGame" === oD.e.get("gameState") && this.flows.gamePlayable();
        const aC = LD.clientSidePartyStateManager.getPartyInformation(),
          PC = {
            game_name: (0, pC._b)(CC),
            game_name_with_variation: CC,
            game_number: this.gamesJoined,
            game_analytics_id: (0, CD.f)(CC, lC),
            is_custom_game: (0, DD.l)(CC),
            lobby_type: OD(DC),
            in_party: null !== aC,
            party_size: null === aC ? 0 : aC.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(CC, PC), this.replay.capture("game_joined", {
          ...PC,
          entry_source: oC
        }), this.replay.capture("$screen", {
          $screen_name: PC.is_custom_game ? `custom: ${PC.game_analytics_id}` : PC.game_name
        }), this.subscribeToDeaths(CC)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const CC = this.flows.stay;
        null !== CC && (this.replay.capture("game_left", {
          game_name_with_variation: CC.name,
          duration_ms: Date.now() - CC.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(CC) {
        this.unsubscribeDeaths();
        let DC = !0;
        this.unsubscribeDeaths = aD.gameBridge.subscribe("localPlayerAliveSet", (lC => {
          const aC = DC && !lC;
          if (DC = lC, aC) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [DC, lC, aC] = aD.gameBridge.lookup("localPos", null), PC = {
              x: Math.round(DC),
              y: Math.round(lC),
              z: Math.round(aC)
            }, AC = this.flows.stay, KC = null === AC ? {} : {
              death_number: ++AC.deaths,
              seconds_since_join: Math.round((Date.now() - AC.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...PC,
              game_name_with_variation: CC,
              ...KC
            }), this.replay.addReplayMarker(oC.l.death, PC)
          }
        }))
      }
      uE() {
        this.health.attachToRender();
        const CC = performance.now(),
          DC = CC - this.lastTickMs,
          lC = DC <= 5e3,
          aC = this.flows.stay;
        if (null !== aC && null !== aC.playableAtMs && !document.hidden && lC && aC.visiblePlayedMs < 6e4 && (aC.visiblePlayedMs += DC, aC.visiblePlayedMs >= 6e4)) {
          const DC = Math.round(CC);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: aC.name,
            ms_since_page_load: DC,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: DC
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.jc();
        const PC = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(PC && lC && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / DC : null);
        const AC = PC ? lD.b.getLastColyseusPingMs() : null;
        null !== AC && this.replay.addPingSample(AC), this.framesThisTick = 0, this.lastTickMs = CC, this.ticks++, this.ticks % 2 === 0 && (PC && this.inputSinceActiveMarker && this.replay.addReplayMarker(oC.l.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue(this.ticks, 30)
      }
    }
    var HD = lC(1331),
      WD = lC(1321),
      mD = lC(41986);

    function fD(CC) {
      return CC.length + 64
    }
    async function GD() {
      return new Response("{}")
    }

    function gD(CC, DC, lC) {
      return mD.f.fetch(CC, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: DC,
        signal: (0, HD.u)(3e4)
      }, lC)
    }
    class zD {
      constructor(CC) {
        var DC, lC, oC;
        let aC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = CC, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (DC = aC.url) && void 0 !== DC ? DC : `${WD.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (lC = aC.post) && void 0 !== lC ? lC : gD, this.isHidden = null !== (oC = aC.isHidden) && void 0 !== oC ? oC : () => "hidden" === document.visibilityState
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
      add(CC) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const DC = function(CC) {
            const DC = {
              ...CC.properties
            };
            return void 0 !== CC.$set && (DC.$set = {
              ...CC.properties.$set,
              ...CC.$set
            }), void 0 !== CC.$set_once && (DC.$set_once = {
              ...CC.$set_once,
              ...CC.properties.$set_once
            }), void 0 !== CC.$unset && (DC.$unset = CC.$unset), {
              uuid: CC.uuid,
              event: CC.event,
              timestampMs: CC.timestamp.getTime(),
              properties: JSON.stringify(DC)
            }
          }(CC),
          lC = (0, mD.j)(JSON.stringify(DC));
        DC.properties.length > 32768 || DC.event.length > 64 || fD(this.uploadToken) + lC > 102400 ? console.warn(`Session replay timeline event ${DC.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: DC,
          bytes: lC,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((CC, DC) => CC.event.timestampMs - DC.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const CC = this.takeBatch();
          this.refusedTokens.has(CC.uploadToken) || this.send(CC)
        }
      }
      trimToCap() {
        let CC = this.retries.length + this.queue.length - 1e3;
        if (CC <= 0) return void(this.overflowWarned = !1);
        const DC = Math.min(CC, this.retries.length);
        this.retries.splice(0, DC), CC -= DC, this.queue.splice(0, CC), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const CC = this.queue.shift(),
          DC = [CC];
        let lC = fD(CC.uploadToken) + CC.bytes;
        for (; this.queue.length > 0 && DC.length < 100 && this.queue[0].uploadToken === CC.uploadToken && lC + this.queue[0].bytes <= 32768;) {
          const CC = this.queue.shift();
          DC.push(CC), lC += CC.bytes
        }
        return {
          uploadToken: CC.uploadToken,
          events: DC
        }
      }
      async send(CC) {
        const DC = await this.sendOnce(CC);
        if ("refused" === DC && this.refusedTokens.add(CC.uploadToken), "retryLater" !== DC) return;
        const lC = CC.events.filter((CC => ++CC.attempts < 3));
        lC.length < CC.events.length && console.error(`Session replay timeline: dropped ${CC.events.length-lC.length} events after 3 attempts.`), this.retries.push(...lC), this.trimToCap()
      }
      async sendOnce(CC) {
        const DC = {
            uploadToken: CC.uploadToken,
            sentAtMs: Date.now(),
            events: CC.events.map((CC => CC.event))
          },
          lC = JSON.stringify(DC);
        let oC, aC = null;
        try {
          oC = await this.post(this.url, lC, (0, mD.j)(lC)), oC.ok && (aC = await oC.json())
        } catch (PC) {
          return console.warn("Session replay timeline upload failed.", PC), "retryLater"
        }
        return null === aC ? 408 === oC.status || 429 === oC.status || oC.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${oC.status}; dropped ${CC.events.length} events.`), "dropped") : "rejected" in aC ? aC.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${aC.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var YD = lC(41995),
      ND = lC(5743),
      pD = lC(1458);
    class Cl {
      constructor(CC) {
        var DC;
        this.tags = new zC, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: lC
        } = CC;
        this.onDomBatch = CC.onDomBatch;
        const AC = null !== CC.onDomBatch;
        AC && this.patchRecorder(), this.timeline = new zD(lC.uploadToken, CC.dryRun ? {
            post: GD
          } : {}), this.timeline.start(),
          function(CC) {
            const DC = {
                supportedCompression: [aC.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              lC = window;
            lC._POSTHOG_REMOTE_CONFIG = {
              ...lC._POSTHOG_REMOTE_CONFIG,
              [CC]: {
                config: DC
              }
            }
          }(CC.posthog.projectApiKey), aC.f.init(CC.posthog.projectApiKey, qC({
            apiHost: CC.posthog.apiHost,
            recordingId: lC.recordingId,
            recordDom: AC,
            ownOrigins: [window.location.origin, new URL(WD.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: lC.anonymised,
            showsChat: (0, oC.u)(lC),
            allowAutomatedBrowsers: (0, ND.b)((0, ND.h)(), !1),
            onTimelineEvent: CC => {
              this.timeline.add(CC), "$pageview" === CC.event && CC.properties.$current_url && this.addReplayMarker("$pageview", {
                href: CC.properties.$current_url
              })
            },
            onDomBatch: CC => {
              this.takeDomBatch(CC)
            }
          })), AC && aC.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = lC.recordingId, aC.f.onSessionId((CC => {
            CC !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${CC} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(CC, DC) {
            const {
              recording: lC
            } = CC, oC = {
              ...lC.tags,
              site_used: JC.siteUsed,
              subsite_used: null !== JC.subsiteUsed && void 0 !== JC.subsiteUsed ? JC.subsiteUsed : "",
              is_iframed: JC.isIframed,
              entry_path: location.pathname,
              ...OC(),
              ...HC(lC, DC),
              client_build: FC.c
            };
            aC.f.register(oC), null !== CC.videoStatus && aC.f.register({
              replay_video_status: CC.videoStatus
            }), aC.f.setPersonProperties(oC, {
              ...WC("initial_", oC),
              ...VC(lC)
            })
          }(CC, AC), this.fpsMonitor = new PC.e({
            onEpisodeStarted: CC => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(CC)
              }), PD.h.zb("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: CC => {
              this.capture("low_fps_episode", {
                duration_ms: CC.durationMs,
                min_fps: CC.minFps,
                avg_fps: CC.avgFps
              }), PD.h.zb("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new GC({
            dashboardHost: null !== (DC = CC.posthog.dashboardHost) && void 0 !== DC ? DC : CC.posthog.apiHost,
            recordingId: lC.recordingId,
            getSessionId: () => aC.f.get_session_id(),
            domRecorded: AC,
            captureError: (CC, DC) => {
              this.captureClientError("logged", CC, DC)
            }
          }), (0, pD.annotateLoggedErrors)(((CC, DC) => this.errorLogLink.annotate(CC, DC))), new VD(this).start()
      }
      capture(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        aC.f.capture(CC, DC)
      }
      captureAt(CC, DC, lC) {
        aC.f.capture(CC, DC, {
          timestamp: new Date(lC)
        })
      }
      captureOnExit(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        aC.f.capture(CC, DC, {
          timestamp: new Date(lC)
        })
      }
      captureClientError(CC, DC, lC) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: CC,
          message: XC(DC).slice(0, 300),
          source: null,
          error_name: null,
          ...lC
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const CC = performance.now() + 1500,
          DC = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= CC) && clearInterval(DC)
          }), 100)
      }
      setVideoStatus(CC, DC) {
        aC.f.register({
          replay_video_status: CC
        });
        const lC = "stopped_cellular" === CC ? "cellular" : "stopped_error" === CC ? "error" : null;
        null !== lC && (this.capture("replay_video_stopped", {
          reason: lC,
          detail: null === DC ? null : XC(DC).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: lC
        }))
      }
      stopDomRecording() {
        aC.f.stopSessionRecording(), aC.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), aC.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(CC) {
        null !== this.onDomBatch ? this.onDomBatch(CC) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var CC;
        return !(null === (CC = aC.f.sessionRecording) || void 0 === CC || !CC.started) && (tC().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const CC = tC().rrwebPlugins,
            DC = CC.getRecordConsolePlugin;
          CC.getRecordConsolePlugin = () => DC({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const CC = tC().rrweb.record,
          DC = CC.takeFullSnapshot;
        CC.takeFullSnapshot = CC => {
          DC(CC), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(oC.l.clock, {
          epochMs: (0, YD.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      markClockIfDue(CC, DC) {
        this.clockMarked && CC % DC !== 0 || this.markClock()
      }
      addReplayMarker(CC) {
        var DC, lC;
        let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || aC.f.sessionRecordingStarted()) && null !== (DC = null === (lC = aC.f.sessionRecording) || void 0 === lC ? void 0 : lC.tryAddCustomEvent(CC, oC)) && void 0 !== DC && DC
      }
      gameJoined(CC, DC) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(DC), aC.f.register(DC), this.firstGameJoined || (this.firstGameJoined = !0, aC.f.setPersonProperties(void 0, {
          first_game_ever: DC.game_name,
          first_game_ever_with_variation: DC.game_name_with_variation,
          first_game_ever_analytics_id: DC.game_analytics_id
        })), this.tags.gameJoined(CC, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(CC) {
        this.tags.setFlag(CC) && this.updateTags()
      }
      addHitch(CC) {
        this.tags.addHitch(CC) && this.updateTags()
      }
      setSessionProperties(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        aC.f.register(CC), DC && aC.f.setPersonProperties(CC)
      }
      addPingSample(CC) {
        this.tags.addPingSample(CC) && this.updateTags()
      }
      addFpsSample(CC) {
        this.fpsMonitor.addSample(CC, Date.now());
        const DC = this.fpsMonitor.getTags();
        null !== DC && (this.tags.setFpsTags(DC), this.updateTags())
      }
      addUnboundKeyPresses(CC) {
        this.tags.addUnboundKeyPresses(CC), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const CC = this.tags.toProperties(),
          DC = JSON.stringify(CC);
        DC !== this.lastTagsJson && (this.lastTagsJson = DC, aC.f.register(CC), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, aC.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const CC of this.gameContextKeys) aC.f.unregister(CC);
        this.gameContextKeys = []
      }
    }
  },
  41995: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    const oC = 20;
    let aC = Date.now() - performance.now();

    function PC() {
      const CC = performance.now(),
        DC = Date.now();
      return Math.abs(DC - (CC + aC)) > oC && (aC = DC - CC), CC + aC
    }
  },
  41986: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => PC,
      j: () => aC
    });
    const oC = 32768;

    function aC(CC) {
      return (new TextEncoder).encode(CC).byteLength
    }
    const PC = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(CC, DC, lC, oC) {
        if (this.inFlightBytes + lC > 49152) return await fetch(CC, DC);
        this.inFlightBytes += lC, this.countLabel(oC, 1);
        const aC = () => {
          this.inFlightBytes -= lC, this.countLabel(oC, -1)
        };
        let PC;
        try {
          PC = await fetch(CC, {
            ...DC,
            keepalive: !0
          })
        } catch (KC) {
          var AC;
          if (aC(), null !== (AC = DC.signal) && void 0 !== AC && AC.aborted) throw KC;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", KC), await fetch(CC, DC)
        }
        return aC(), PC
      }
      isInFlight(CC) {
        var DC;
        return (null !== (DC = this.inFlightLabels.get(CC)) && void 0 !== DC ? DC : 0) > 0
      }
      sendBeacon(CC, DC) {
        const lC = aC(DC);
        return !(this.inFlightBytes + lC > 57344) && this.beaconSent(navigator.sendBeacon(CC, new Blob([DC], {
          type: "text/plain"
        })), lC)
      }
      sendUploadBeacon(CC, DC, lC) {
        return !(this.inFlightBytes + lC > 40960) && this.beaconSent(navigator.sendBeacon(CC, DC), lC)
      }
      countLabel(CC, DC) {
        var lC;
        void 0 !== CC && this.inFlightLabels.set(CC, (null !== (lC = this.inFlightLabels.get(CC)) && void 0 !== lC ? lC : 0) + DC)
      }
      beaconSent(CC, DC) {
        return CC && (this.inFlightBytes += DC, setTimeout((() => {
          this.inFlightBytes -= DC
        }), 1e4)), CC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);