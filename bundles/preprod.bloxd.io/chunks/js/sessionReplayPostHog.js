export const id = 65;
export const ids = [65];
export const modules = {
  42866: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ReplayPostHog: () => pP
    });
    var tV = PV(4342),
      pV = PV(42875),
      fV = PV(42853);
    class IV {
      constructor(VV) {
        this.replay = VV, this.unsent = []
      }
      add(VV, XV) {
        this.unsent.push({
          tag: VV,
          payload: XV
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const SV = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      gV = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      jV = "redacted",
      ZV = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      cV = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      bV = /\/play\//i,
      kV = /lobby|party/i;

    function LV(VV) {
      try {
        return decodeURIComponent(VV)
      } catch {
        return null
      }
    }

    function TV(VV) {
      const XV = VV.includes("%") ? LV(VV) : null;
      if (null === XV || XV === VV) return VV;
      let PV = wV(`?${XV}`).slice(1);
      return PV === XV && (PV = TV(XV)), PV === XV ? VV : encodeURIComponent(PV)
    }

    function wV(VV) {
      return VV.includes("=") || bV.test(VV) ? VV.replace(ZV, ((VV, XV, PV, tV) => {
        var pV;
        const fV = (null !== (pV = LV(PV)) && void 0 !== pV ? pV : PV).toLowerCase();
        if (SV.has(fV)) return `${XV}${PV}=${jV}`;
        if (gV.has(fV) && "" !== tV) return `${XV}${PV}=<masked>`;
        const IV = TV(tV);
        return IV === tV ? VV : `${XV}${PV}=${IV}`
      })).replace(cV, `$1${jV}`) : VV
    }
    const nV = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function eV(VV, XV) {
      return nV.has(VV.toLowerCase()) ? wV(XV) : XV
    }

    function sV(VV) {
      return kV.test(VV) ? jV : wV(VV)
    }

    function YV(VV) {
      if (VV)
        for (const [XV, PV] of Object.entries(VV)) "string" === typeof PV && (VV[XV] = wV(PV))
    }

    function UV(VV) {
      var XV;
      Array.isArray(VV.payload) && (VV.payload = (XV = VV.payload).some((VV => "string" === typeof VV && kV.test(VV))) ? [JSON.stringify(jV)] : XV.map((VV => "string" === typeof VV ? wV(VV) : VV))), Array.isArray(VV.trace) && (VV.trace = VV.trace.map((VV => "string" === typeof VV ? wV(VV) : VV)))
    }

    function CV(VV) {
      if (null === VV) return null;
      const XV = VV.properties.$snapshot_data;
      return YV(VV.properties), YV(VV.properties.$set), YV(VV.properties.$set_once), YV(VV.$set), YV(VV.$set_once),
        function(VV) {
          if (Array.isArray(VV))
            for (const XV of VV) {
              const VV = null === XV || void 0 === XV ? void 0 : XV.data;
              if (!VV || "object" !== typeof VV) continue;
              "string" === typeof VV.href && (VV.href = wV(VV.href));
              const PV = VV.payload;
              PV && "object" === typeof PV && (XV.type === tV.b.Plugin && "string" === typeof VV.plugin && VV.plugin.includes("console") ? UV(PV) : YV(PV))
            }
        }(XV), VV
    }
    const lV = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      EV = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      OV = new Set(["data-pad-key", "data-pad-repeat"]),
      FV = new Set(["href", "src", "srcset", "xlink:href"]),
      KV = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      rV = "img, picture, video";

    function WV(VV, XV, PV) {
      const tV = VV.toLowerCase();
      return "style" === tV ? XV.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : FV.has(tV) && "A" !== PV.tagName ? eV(VV, XV) : lV.has(tV) || EV.has(tV) || tV.startsWith("data-pad-") && !OV.has(tV) ? XV : XV.replace(/\S/g, "*")
    }

    function dV(VV) {
      if (!/^(https?:\/\/|\/)/i.test(VV)) return VV;
      let XV;
      try {
        XV = new URL(VV, "https://bloxd.invalid")
      } catch {
        return VV
      }
      const [PV = "", ...tV] = XV.pathname.split("/").slice(1), pV = `/${PV}${tV.some((VV=>""!==VV))?"/*":""}`;
      return VV.startsWith("/") ? pV : `${XV.origin}${pV}`
    }

    function aV(VV) {
      if (VV)
        for (const [XV, PV] of Object.entries(VV)) KV.has(XV) ? delete VV[XV] : "string" === typeof PV && (VV[XV] = dV(PV))
    }

    function iV(VV) {
      ! function(VV) {
        if (Array.isArray(VV))
          for (const XV of VV) {
            const VV = null === XV || void 0 === XV ? void 0 : XV.data;
            VV && "object" === typeof VV && ("string" === typeof VV.href && (VV.href = dV(VV.href)), VV.payload && "object" === typeof VV.payload && aV(VV.payload))
          }
      }(VV.properties.$snapshot_data), aV(VV.properties), "$screen" === VV.event && String(VV.properties.$screen_name).startsWith("custom: ") && (VV.properties.$screen_name = `custom: ${String(VV.properties.game_analytics_id)}`), aV(VV.properties.$set), aV(VV.properties.$set_once), aV(VV.$set), aV(VV.$set_once)
    }
    const zV = tV.f.map((VV => `.${VV}`)).join(", "),
      uV = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      vV = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function DV(VV, XV) {
      return null !== XV && void 0 !== XV && XV.closest(zV) ? VV : VV.replace(/\S/g, "*")
    }

    function BV(VV) {
      const XV = function(VV) {
        return VV.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...uV, rV].join(", "),
            maskTextSelector: "*",
            maskTextFn: VV.showsChat ? DV : null,
            maskAttributeFn: WV
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...uV, (XV = VV.ownOrigins, `img[src^="http"]${XV.map((VV=>`:not([src^="${VV}/"])`)).join("")}`)].join(", "),
            maskTextSelector: VV.showsChat ? vV : `${vV}, ${zV}`,
            maskAttributeFn: eV
          }
        };
        var XV
      }(VV);
      return {
        api_host: VV.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: VV.recordingId,
          isIdentifiedID: !1,
          sessionID: VV.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...gV],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: VV.allowAutomatedBrowsers,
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
        enable_recording_console_log: XV.enable_recording_console_log,
        before_send: XV => {
          const PV = CV(XV);
          return null === PV || (VV.anonymised && iV(PV), "$snapshot" === PV.event ? function(VV, XV) {
            const {
              $snapshot_data: PV,
              $window_id: tV
            } = VV.properties;
            try {
              XV({
                windowId: tV,
                events: PV
              })
            } catch (pV) {
              console.error("Session replay couldn't take a page recording batch.", pV)
            }
          }(PV, VV.onDomBatch) : VV.onTimelineEvent(PV)), null
        },
        disable_session_recording: !VV.recordDom,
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
          ...XV.session_recording
        }
      }
    }

    function QV() {
      return window.__PosthogExtensions__
    }
    var oV = PV(676),
      hV = PV(146);

    function qV() {
      var VV;
      const XV = navigator,
        PV = new Date;
      return {
        local_hour: PV.getHours(),
        local_weekday: PV.getDay(),
        ...XV.hardwareConcurrency ? {
          cpu_cores: XV.hardwareConcurrency
        } : {},
        ...XV.deviceMemory ? {
          device_memory_gb: XV.deviceMemory
        } : {},
        ...null !== (VV = XV.connection) && void 0 !== VV && VV.effectiveType ? {
          network_type: XV.connection.effectiveType
        } : {}
      }
    }

    function GV(VV) {
      var XV;
      const PV = VV.tags;
      return {
        panel_entry_reason: null !== (XV = PV.recording_reason) && void 0 !== XV ? XV : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === PV.sample_rate ? {} : {
          panel_entry_sample_rate: PV.sample_rate
        }
      }
    }

    function JV(VV, XV) {
      return {
        recording_id: VV.recordingId,
        recording_scopes: VV.scopes.join(","),
        dom_recorded: XV
      }
    }

    function NV(VV, XV) {
      const PV = {};
      for (const [tV, pV] of Object.entries(XV)) PV[`${VV}${tV}`] = pV;
      return PV
    }
    var RV = PV(717),
      MV = PV(6057);
    class AV {
      constructor(VV) {
        this.options = VV, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(VV, XV) {
        this.evictExpired(VV, XV);
        let PV = this.buckets.get(VV);
        var tV, pV;
        (void 0 === PV || XV - PV.startMs >= this.options.windowMs) && (PV = {
          startMs: XV,
          count: 0,
          suppressed: null !== (tV = null === (pV = PV) || void 0 === pV ? void 0 : pV.suppressed) && void 0 !== tV ? tV : 0
        }, this.buckets.set(VV, PV));
        if (PV.count >= this.options.maxPerWindow) return PV.suppressed++, null;
        PV.count++;
        const fV = PV.suppressed;
        return PV.suppressed = 0, fV
      }
      evictExpired(VV, XV) {
        if (!(XV - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = XV;
          for (const [PV, tV] of this.buckets) {
            const pV = (XV - tV.startMs) / this.options.windowMs;
            PV !== VV && pV >= (0 === tV.suppressed ? 1 : 10) && this.buckets.delete(PV)
          }
        }
      }
    }

    function yV(VV, XV, PV) {
      const tV = new URL(VV);
      return tV.pathname = `${tV.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(XV)}`, tV.searchParams.set("timestamp", String(Math.round(PV - 5e3))), tV.toString()
    }
    class xV {
      constructor(VV) {
        this.options = VV, this.throttle = new AV({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(VV, XV) {
        const PV = Date.now(),
          tV = this.throttle.allow("logged", PV);
        var pV;
        null !== tV && this.options.captureError(VV.message || VV.name, {
          error_name: VV.name || null,
          error_fingerprint: null !== (pV = XV.fingerprint) && void 0 !== pV ? pV : null,
          suppressed_since_last: tV
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: yV(this.options.dashboardHost, this.options.getSessionId(), PV)
          } : {}
        }
      }
    }

    function HV(VV) {
      return VV < 50 ? "<50" : VV < 100 ? "50-100" : VV < 200 ? "100-200" : VV < 400 ? "200-400" : "400+"
    }
    class mV {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(VV, XV) {
        this.gamesJoined.includes(VV) || this.gamesJoined.push(VV), null === this.firstGame && (this.firstGame = {
          joinedAtMs: XV,
          leftAtMs: null
        })
      }
      gameLeft(VV) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = VV)
      }
      setFlag(VV) {
        return !this.flags.has(VV) && (this.flags.add(VV), !0)
      }
      setFpsTags(VV) {
        this.fpsTags = VV
      }
      addHitch(VV) {
        return !(VV <= this.maxHitchMs) && (this.maxHitchMs = VV, !0)
      }
      addPingSample(VV) {
        const XV = this.pingTags();
        this.pingSumMs += VV, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, VV);
        const PV = this.pingTags();
        return (null === XV || void 0 === XV ? void 0 : XV.ping_avg_bucket) !== (null === PV || void 0 === PV ? void 0 : PV.ping_avg_bucket) || (null === XV || void 0 === XV ? void 0 : XV.ping_max_bucket) !== (null === PV || void 0 === PV ? void 0 : PV.ping_max_bucket)
      }
      addUnboundKeyPresses(VV) {
        for (const [PV, tV] of VV) {
          var XV;
          this.unboundKeyPresses.set(PV, (null !== (XV = this.unboundKeyPresses.get(PV)) && void 0 !== XV ? XV : 0) + tV)
        }
      }
      toProperties() {
        var VV;
        let XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (VV = this.gamesJoined[0]) && void 0 !== VV ? VV : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(XV),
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
        let VV = 0,
          XV = "",
          PV = 0;
        for (const [tV, pV] of this.unboundKeyPresses) VV += pV, (pV > PV || pV === PV && tV < XV) && (XV = tV, PV = pV);
        return {
          unbound_key_presses: VV,
          top_unbound_key: XV
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: HV(this.pingSumMs / this.pingSamples),
          ping_max_bucket: HV(this.maxPingMs)
        }
      }
      isQuickQuit(VV) {
        var XV;
        if (null === this.firstGame) return !1;
        const PV = null !== (XV = this.firstGame.leftAtMs) && void 0 !== XV ? XV : VV;
        return null !== PV && PV - this.firstGame.joinedAtMs < tV.m
      }
    }
    var VX = PV(1379),
      XX = PV(1236),
      PX = PV(411),
      tX = PV(1239),
      pX = PV(1232),
      fX = PV(4370),
      IX = PV(24),
      SX = PV(2298),
      gX = PV(32),
      jX = PV(1559),
      ZX = PV(1470),
      cX = PV(1789),
      bX = PV(2645),
      kX = PV(1949),
      LX = PV(42845),
      TX = PV(112),
      wX = PV(42842),
      nX = PV(1493);
    class eX {
      constructor(VV, XV, PV) {
        this.replay = VV, this.quitContext = XV, this.flows = PV, this.errorThrottle = new AV({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new AV({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (VV => {
            const XV = VV.error;
            this.captureError("error", VV.message, VV.filename ? `${VV.filename}:${VV.lineno}:${VV.colno}` : null, XV instanceof Error ? XV.name : null, (0, wX.e)(VV))
          })), window.addEventListener("unhandledrejection", (VV => {
            const XV = VV.reason;
            this.captureError("unhandled_rejection", XV instanceof Error ? XV.message : String(XV), null, XV instanceof Error ? XV.name : null, (0, wX.e)(VV))
          })), gX.j.subscribe("unrecoverableError", (VV => {
            this.captureError("unrecoverable", VV, null, null, !0)
          })),
          function(VV) {
            var XV, PV;
            if ("undefined" === typeof PerformanceObserver || null === (XV = null === (PV = PerformanceObserver.supportedEntryTypes) || void 0 === PV ? void 0 : PV.includes("long-animation-frame")) || void 0 === XV || !XV) return;
            let tV = null;
            new PerformanceObserver((XV => {
              for (const fV of XV.getEntries()) {
                var PV, pV;
                const XV = fV,
                  IV = !(null !== tV && XV.startTime - tV.endMs < 50) || XV.duration >= 3 * (null !== (PV = null === (pV = tV) || void 0 === pV ? void 0 : pV.durationMs) && void 0 !== PV ? PV : 0);
                tV = {
                  endMs: XV.startTime + XV.duration,
                  durationMs: XV.duration
                }, !document.hidden && XV.duration >= 100 && IV && VV({
                  frameMs: XV.duration,
                  mainThreadMs: (0, nX.k)(XV)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((VV => {
            this.onFrameHitch(VV)
          }))
      }
      attachToRender() {
        var VV;
        if (this.attachedToRender) return;
        const XV = (0, ZX.O)().gameRender();
        if (null === XV) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", XV.renderer],
          ["gpu_vendor", (0, TX.getGpuVendor)()]
        ]));
        const PV = null !== (VV = XV.contextEvents) && void 0 !== VV ? VV : XV.canvas;
        PV.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), PV.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(VV, XV, PV, pV, fV) {
        const IV = sV(XV).slice(0, 300);
        fV && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const SV = this.errorThrottle.allow(`${VV}:${IV}`, Date.now());
        null !== SV && (this.replay.captureClientError(VV, IV, {
          source: PV,
          error_name: pV,
          suppressed_since_last: SV
        }), this.replay.addReplayMarker(tV.l.error, {
          kind: VV,
          message: IV
        }))
      }
      onFrameHitch(VV) {
        let {
          frameMs: XV,
          mainThreadMs: PV
        } = VV;
        const tV = this.flows.stay;
        if (null === tV || null === tV.playableAtMs || performance.now() - tV.playableAtMs < 2e3) return;
        (0, kX.l)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(XV));
        const pV = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== pV && this.replay.capture("frame_hitch", {
          tj: Math.round(XV),
          main_thread_ms: Math.round(PV),
          game_name_with_variation: tV.name,
          suppressed_since_last: pV
        })
      }
    }
    var sX = PV(7988),
      YX = PV(396);
    class UX {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = VV, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === XV ? 1 / 0 : VV.indexOf(XV)
      }
      reach(VV) {
        const XV = this.steps.indexOf(VV);
        if (XV > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, XV), null;
        const PV = XV === this.gateIndex ? Math.max(XV, this.heldIndex) : XV;
        return PV <= this.furthestIndex ? null : (this.furthestIndex = PV, PV)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const CX = {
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
    class lX {
      constructor(VV) {
        this.threshold = VV, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(VV) {
        const {
          count: XV,
          windowMs: PV
        } = this.threshold;
        if (!this.armed && VV - this.lastAtMs >= PV && (this.armed = !0), this.lastAtMs = VV, !this.armed) return !1;
        for (this.times.push(VV); this.times.length > 0 && VV - this.times[0] >= PV;) this.times.shift();
        return !(this.times.length < XV) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class EX {
      constructor(VV) {
        this.onSignal = VV, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [XV, PV] of Object.entries(CX)) this.bursts.set(XV, new lX(PV))
      }
      note(VV, XV) {
        if (this.bursts.get(VV).note(XV)) {
          const {
            count: XV,
            windowMs: PV
          } = CX[VV];
          this.signal(VV, XV, PV)
        }
      }
      checkIdle(VV) {
        let {
          nowMs: XV,
          lastInputAtMs: PV,
          pointerLocked: tV,
          playable: pV,
          visible: fV
        } = VV;
        XV - (null !== PV && void 0 !== PV ? PV : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && tV && pV && fV && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = VV && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (VV ? 1 : 0),
          frustration_signals: XV.join(",")
        }
      }
      signal(VV, XV, PV) {
        this.signalCount++, this.seen.includes(VV) || this.seen.push(VV), this.onSignal(VV, XV, PV)
      }
    }
    const OX = sX.i.indexOf("first_input"),
      FX = sX.i.indexOf("first_move"),
      KX = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class rX {
      constructor(VV, XV, PV) {
        this.replay = VV, this.quitContext = XV, this.deps = PV, this.ladder = new UX(sX.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new AV({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new IV(VV), this.frustration = new EX(((VV, XV, PV) => {
          this.onFrustration(VV, XV, PV)
        })), XV.setFlowProperties((VV => this.quitProperties(VV)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var VV;
        this.reachStep("page_loaded"), gX.j.subscribe("sessionReplayStayOpened", (VV => {
          this.resendStay(VV)
        })), gX.j.subscribe("pointerLockUpdate", (VV => {
          this.pointerLockChanged(VV)
        })), gX.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), gX.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), gX.j.subscribe("controlsTutorialShown", (VV => {
          this.controlsTutorialShown(VV)
        })), gX.j.subscribe("showShopTouchTutorial", (VV => {
          !1 !== VV && this.controlsTutorialShown("shop")
        })), gX.j.subscribe("appManagerUpdated|openInGameMenuName", (VV => {
          this.inGameMenuChanged(VV)
        })), gX.j.subscribe("appManagerUpdated|openEverythingMenuName", (VV => {
          this.everythingMenuChanged(VV)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (VV = (0, LX.e)()) || void 0 === VV || VV.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(VV, XV, PV) {
        const tV = PV && XV === this.lastGameName;
        this.lastGameName = XV, this.stopWatchingMoves();
        const pV = {
          name: XV,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new UX(sX.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = pV, this.reachStayStep("joined"), VV >= 2 && !tV && this.reachStep("second_game"), pV
      }
      gamePlayable() {
        const VV = this.currentStay;
        null !== VV && (VV.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const VV = this.currentStay;
        null === VV || null === VV.playableAtMs || VV.ladder.furthestStepIndex >= OX || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      rc() {
        var VV, XV, PV;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (VV = this.quitContext.getLastInputAtMs()) && void 0 !== VV ? VV : 0, null !== (XV = null === (PV = this.currentStay) || void 0 === PV ? void 0 : PV.playableAtMs) && void 0 !== XV ? XV : 0),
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
          input: KX[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(VV) {
        null !== VV && this.menuOpened(VV, "inventory" === VV ? "first_inventory_open" : null)
      }
      everythingMenuChanged(VV) {
        const XV = null === this.everythingMenu;
        this.everythingMenu = VV, null !== VV && (this.menuOpened(VV, VV === YX.m.SETTINGS ? "first_settings_open" : null), VV === YX.m.SETTINGS && XV && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(VV) {
        VV ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(VV) {
        const XV = `controls_tutorial_${VV}`;
        this.activations.has(XV) || (this.activations.add(XV), this.replay.capture("controls_tutorial_shown", {
          tutorial: VV,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const VV = this.currentStay;
        null !== VV && VV.unboundKeyPresses < sX.m && (VV.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: VV.unboundKeyPresses
        }))
      }
      noteFrustration(VV) {
        this.frustration.note(VV, this.deps.now())
      }
      quitProperties(VV) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(VV),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var VV;
        return {
          furthest_step: null !== (VV = this.ladder.furthest) && void 0 !== VV ? VV : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(VV) {
        null !== this.ladder.reach(VV) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(tV.l.step, {
          step: sX.b.indexOf(VV)
        }))
      }
      resendStay(VV) {
        const XV = this.currentStay;
        var PV;
        null !== XV && XV.name === VV && this.deps.publishStayProgress({
          furthestStep: null !== (PV = XV.ladder.furthest) && void 0 !== PV ? PV : void 0,
          unboundKeyPresses: XV.unboundKeyPresses
        })
      }
      reachStayStep(VV) {
        var XV;
        const PV = null === (XV = this.currentStay) || void 0 === XV ? void 0 : XV.ladder;
        void 0 !== PV && null !== PV.reach(VV) && this.deps.publishStayProgress({
          furthestStep: PV.furthest
        })
      }
      menuOpened(VV, XV) {
        this.replay.capture("menu_opened", {
          menu: VV
        }), null !== XV && this.activate(XV)
      }
      activate(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(VV) || (this.activations.add(VV), this.replay.capture(VV, {
          ...XV,
          ...this.timing()
        }))
      }
      timing() {
        var VV, XV;
        const PV = this.deps.now(),
          tV = null !== (VV = null === (XV = this.currentStay) || void 0 === XV ? void 0 : XV.playableAtMs) && void 0 !== VV ? VV : null;
        return {
          ms_since_page_load: Math.round(PV),
          ms_since_playable: null === tV ? null : Math.round(PV - tV)
        }
      }
      onFrustration(VV, XV, PV) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(tV.l.frustration, {
          signal: sX.e.indexOf(VV)
        });
        const pV = this.frustrationThrottle.allow(VV, Date.now());
        null !== pV && this.replay.capture("frustration_signal", {
          signal: VV,
          count: XV,
          window_ms: PV,
          suppressed_since_last: pV
        })
      }
      watchMoves() {
        var VV, XV;
        if (0 === this.moveSubscriptions.length && (null !== (VV = null === (XV = this.currentStay) || void 0 === XV ? void 0 : XV.ladder.furthestStepIndex) && void 0 !== VV ? VV : 1 / 0) < FX) {
          const VV = () => {
            this.moved()
          };
          this.moveSubscriptions = [gX.j.subscribe("usedKeyboard", VV), gX.j.subscribe("stickMoved", VV)]
        }
      }
      stopWatchingMoves() {
        for (const VV of this.moveSubscriptions) gX.j.unsubscribe(VV);
        this.moveSubscriptions = []
      }
    }
    const WX = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      dX = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function aX(VV) {
      var XV;
      return null !== (XV = dX.find((XV => VV.includes(XV)))) && void 0 !== XV ? XV : "none"
    }

    function iX(VV, XV, PV) {
      return null !== VV && XV - VV < PV
    }
    class zX {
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
      setFlowProperties(VV) {
        this.flowProperties = VV
      }
      noteInput(VV) {
        this.history.lastInputAtMs = VV
      }
      noteHitch(VV) {
        this.history.lastHitchAtMs = VV
      }
      noteDeath(VV) {
        this.history.lastDeathAtMs = VV
      }
      noteError(VV) {
        this.history.lastErrorAtMs = VV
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
      noteAdFinished(VV) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = VV
      }
      noteLoadStep(VV) {
        this.lastLoadStep = VV
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(VV) {
        const XV = function(VV, XV) {
            var PV, tV;
            const pV = [];
            return iX(XV.lastHitchAtMs, VV.nowMs, 15e3) && pV.push("quit_after_hitch"), iX(XV.lastDeathAtMs, VV.nowMs, 15e3) && pV.push("quit_after_death"), VV.loading ? pV.push("quit_during_load") : "page" !== VV.quitFrom || VV.inGame && !VV.menuOpen || pV.push("quit_in_menu"), iX(null !== (PV = XV.lastInputAtMs) && void 0 !== PV ? PV : 0, VV.nowMs, 6e4) || pV.push("quit_idle"), (!0 === XV.adPlaying || iX(null !== (tV = XV.lastAdFinishedAtMs) && void 0 !== tV ? tV : null, VV.nowMs, 3e4)) && pV.push("quit_after_ad"), pV
          }(VV, this.history),
          PV = function(VV, XV) {
            var PV;
            return iX(XV.lastDeathAtMs, VV, 1e4) || iX(null !== (PV = XV.lastErrorAtMs) && void 0 !== PV ? PV : null, VV, 1e4)
          }(VV.nowMs, this.history),
          tV = {
            quit_from: VV.quitFrom,
            in_game: VV.inGame,
            quit_reasons: XV.join(","),
            quit_reason: aX(XV),
            rage_quit: PV,
            ...this.flowProperties(PV)
          };
        var pV;
        XV.includes("quit_during_load") && (tV.last_load_step = null !== (pV = this.lastLoadStep) && void 0 !== pV ? pV : "none");
        null !== VV.gameName && (tV.game_name_with_variation = VV.gameName, tV.game_name = (0, PX.bc)(VV.gameName));
        for (const fV of WX) tV[fV] = XV.includes(fV);
        return {
          reasons: XV,
          properties: tV
        }
      }
    }
    class uX {
      constructor(VV) {
        this.deps = VV, this.quitContext = new zX, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(VV) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", VV)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(VV) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: VV
        })
      }
      gameLeft(VV) {
        const XV = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          PV = this.switching,
          tV = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === VV) return;
        if (PV || (this.loading = !1), XV) return void this.quitContext.forgetGame();
        const pV = this.quitContext.quit({
          quitFrom: "game",
          gameName: VV,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: tV,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), PV ? this.captureSwitch(pV) : this.startPendingQuit(pV)
      }
      gameReplayOpened(VV) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(VV), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: VV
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
      pageHidden(VV) {
        if (this.exited) return;
        this.exited = !0;
        const XV = this.pendingQuit;
        null !== XV && (clearTimeout(XV.timer), this.pendingQuit = null, this.deps.onGameQuit(XV.quit), this.deps.captureOnExit("quit_context", XV.quit.properties, XV.atEpochMs));
        const PV = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          tV = this.quitContext.quit(PV);
        this.inGame && this.deps.onGameQuit(tV), this.deps.captureOnExit("quit_context", {
          ...VV,
          ...tV.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(VV) {
        this.resolvePendingQuitAsSwitch();
        const XV = {
          quit: VV,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === XV && (this.pendingQuit = null, this.deps.onGameQuit(VV), this.deps.capture("quit_context", VV.properties, XV.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = XV
      }
      resolvePendingQuitAsSwitch() {
        const VV = this.pendingQuit;
        null !== VV && (clearTimeout(VV.timer), this.pendingQuit = null, "string" === typeof VV.quit.properties.game_name_with_variation && this.captureSwitch(VV.quit))
      }
      captureSwitch(VV) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: VV.properties.game_name_with_variation,
          from_game_name: VV.properties.game_name,
          after_death: VV.reasons.includes("quit_after_death"),
          after_hitch: VV.reasons.includes("quit_after_hitch")
        })
      }
    }
    var vX = PV(8003);
    class DX {
      constructor(VV) {
        this.replay = VV, this.pointerLockThrottle = new AV({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(VV) {
        VV.onUnboundKey((VV => {
          this.onUnboundKey(VV)
        })), VV.onPointerLock((VV => {
          const XV = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== XV && this.replay.capture("pointer_lock_changed", {
            locked: VV,
            in_game: "inGame" === IX.b.get("gameState"),
            menu_open: (0, kX.l)(),
            suppressed_since_last: XV
          })
        })), gX.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(VV) {
        var XV, PV;
        const tV = (0, jX.d)().gameNameWithVariation;
        tV !== this.game && (this.flush(!1), this.game = tV);
        const pV = null !== (XV = (0, vX.l)(VV)) && void 0 !== XV ? XV : VV;
        this.counts.set(pV, (null !== (PV = this.counts.get(pV)) && void 0 !== PV ? PV : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(VV) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const XV = (PV = this.counts, [...PV].sort(((VV, XV) => XV[1] - VV[1] || (VV[0] < XV[0] ? -1 : 1))));
        var PV;
        let tV = 0;
        for (const [, fV] of XV) tV += fV;
        const pV = {
          key_counts: Object.fromEntries(XV),
          keys: XV.map((VV => {
            let [XV] = VV;
            return XV
          })).join(","),
          top_key: XV[0][0],
          presses: tV,
          game_name: null === this.game ? null : (0, PX.bc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), VV ? this.replay.captureOnExit("unbound_keys", pV) : this.replay.capture("unbound_keys", pV)
      }
    }
    var BX = PV(185);

    function QX(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = BX.m[VV]) || void 0 === PV ? void 0 : PV.toLowerCase()) && void 0 !== XV ? XV : String(VV)
    }
    class oX {
      constructor(VV, XV) {
        this.replay = VV, this.quitContext = XV, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(VV) {
        if (this.steps.has(VV)) return;
        const XV = performance.now();
        this.steps.set(VV, XV);
        const PV = QX(VV);
        this.quitContext.noteLoadStep(PV), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: PV,
          step_number: VV,
          ms_since_page_load: Math.round(XV),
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
        let VV = null,
          XV = null;
        for (const [tV, pV] of [...this.steps].sort(((VV, XV) => VV[1] - XV[1]))) null !== XV && (null === VV || pV - XV > VV.ms) && (VV = {
          step: tV,
          ms: pV - XV
        }), XV = pV;
        const PV = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: PV,
          slowest_load_step: null === VV ? null : QX(VV.step),
          slowest_load_step_ms: null === VV ? null : Math.round(VV.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const hX = ["keydown", "pointerdown", "touchstart"];

    function qX() {
      return performance.getEntriesByType("navigation")[0]
    }
    class GX {
      constructor(VV) {
        this.replay = VV, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(VV) {
            var XV;
            let PV = !1;
            const tV = (XV, tV, pV) => {
              PV || (PV = !0, VV(XV, tV, pV))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (XV = PerformanceObserver.supportedEntryTypes) && void 0 !== XV && XV.includes("first-input")) {
              const VV = new PerformanceObserver((XV => {
                const [PV] = XV.getEntries();
                VV.disconnect(), tV(PV.name, PV.startTime, !0)
              }));
              return void VV.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const pV = new AbortController,
              fV = VV => {
                pV.abort(), tV(VV.type, VV.timeStamp, !1)
              };
            for (const IV of hX) window.addEventListener(IV, fV, {
              capture: !0,
              passive: !0,
              signal: pV.signal
            })
          }(((VV, XV, PV) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", VV],
              ["ms_since_page_load", Math.round(XV)],
              ["buffered", PV]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(VV, XV) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", VV],
          ["ms_since_playable", Math.round(performance.now() - XV)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const VV = qX(),
          XV = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: VV ? Math.round(VV.responseStart) : null,
          first_contentful_paint_ms: XV ? Math.round(XV.startTime) : null,
          dom_content_loaded_ms: null !== VV && void 0 !== VV && VV.domContentLoadedEventEnd ? Math.round(VV.domContentLoadedEventEnd) : null,
          transfer_kb: VV ? Math.round(VV.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const PV = () => {
          var VV, XV;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (VV = null === (XV = qX()) || void 0 === XV ? void 0 : XV.loadEventStart) && void 0 !== VV ? VV : performance.now())
          })
        };
        "complete" === document.readyState ? PV() : window.addEventListener("load", PV, {
          once: !0
        })
      }
    }
    class JX {
      constructor(VV, XV) {
        this.replay = VV, this.quitContext = XV, this.settings = IX.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        gX.j.subscribe("purchaseStarted", (VV => {
          let {
            product: XV
          } = VV;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: XV
          })
        })), gX.j.subscribe("purchaseEnded", (VV => {
          let {
            outcome: XV
          } = VV;
          this.replay.capture("purchase_ended", {
            outcome: XV
          })
        })), gX.j.subscribe("adRequested", (VV => {
          let {
            adKind: XV,
            provider: PV
          } = VV;
          this.adRequest = {
            adKind: XV,
            provider: PV,
            atMs: performance.now()
          }
        })), gX.j.subscribe("appManagerUpdated|soundOnFromAd", (VV => {
          VV && null !== this.playingAd ? this.onAdFinished() : VV || null !== this.playingAd || this.onAdStarted()
        })), gX.j.subscribe("appManagerUpdated|clientEscMenuOptions", (VV => {
          IX.b.isApplyingDefaults ? this.settings = VV : this.onSettingsChanged(VV)
        }))
      }
      onAdStarted() {
        var VV, XV;
        const PV = performance.now(),
          tV = null !== this.adRequest && PV - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (VV = null === tV || void 0 === tV ? void 0 : tV.adKind) && void 0 !== VV ? VV : "unknown",
          provider: null !== (XV = null === tV || void 0 === tV ? void 0 : tV.provider) && void 0 !== XV ? XV : null,
          startedAtMs: PV
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, PV))
      }
      onAdFinished() {
        const VV = performance.now(),
          XV = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(VV), this.replay.capture("ad_finished", {
          ...this.adProperties(XV, VV),
          ad_ms: Math.round(VV - XV.startedAtMs)
        })
      }
      adProperties(VV, XV) {
        return {
          ad_kind: VV.ad_kind,
          provider: VV.provider,
          minutes_since_page_load: Math.floor(XV / 6e4),
          in_game: "inGame" === IX.b.get("gameState")
        }
      }
      onSettingsChanged(VV) {
        Object.assign(this.pendingSettings, function(VV, XV) {
          const PV = {};
          for (const tV of Object.keys(XV)) VV[tV] !== XV[tV] && (PV[tV] = XV[tV]);
          return PV
        }(this.settings, VV)), this.settings = VV, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function NX(VV) {
      switch ((0, VX.p)(VV)) {
        case XX.b.DISCORD_GUILD:
          return "discord_guild";
        case XX.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, VX.G)(VV) ? "public" : "private"
      }
    }
    class RX {
      constructor(VV) {
        this.replay = VV, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new GX(VV), this.leaves = new uX({
          capture: (XV, PV, tV) => {
            void 0 === tV ? VV.capture(XV, PV) : VV.captureAt(XV, PV, tV)
          },
          captureOnExit: (XV, PV, tV) => {
            VV.captureOnExit(XV, PV, tV)
          },
          onGameQuit: VV => {
            let {
              reasons: XV,
              properties: PV
            } = VV;
            const tV = PV.game_name_with_variation;
            gX.j.mZ("sessionReplayGameQuit", {
              reasons: XV,
              gameName: "string" === typeof tV ? tV : null
            })
          },
          isMenuOpen: kX.l,
          isJoinAbandoned: bX.e,
          now: () => performance.now()
        }), this.joinLoad = new oX(VV, this.leaves.quitContext), this.flows = function(VV, XV) {
          return new rX(VV, XV, {
            now: () => performance.now(),
            isTouchScreen: () => IX.b.get("isTouchScreen"),
            getInputDevice: () => IX.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: VV => {
              gX.j.mZ("sessionReplayStayProgress", VV)
            }
          })
        }(VV, this.leaves.quitContext), this.health = new eX(VV, this.leaves.quitContext, this.flows)
      }
      start() {
        const VV = (0, LX.e)(),
          XV = new DX(this.replay);
        null !== VV && XV.start(VV), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const PV = IX.b.get("gameState");
        "inGame" === PV ? this.joinConnectedGame() : "loadingScreen" !== PV && "findingLobby" !== PV || this.leaves.joinStarted(), this.subscribeToGameFlow(), new JX(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, ZX.H)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.PU()
        }), 1e3), window.addEventListener("pagehide", (() => {
          XV.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (VV => {
          VV.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const VV = VV => {
          var XV, PV;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(VV.timeStamp), this.flows.input();
          const tV = null !== (XV = null === (PV = this.flows.stay) || void 0 === PV ? void 0 : PV.playableAtMs) && void 0 !== XV ? XV : null;
          this.pageEvents.firstInGameInputSent || null === tV || this.pageEvents.onFirstInGameInput(VV.type, tV)
        };
        for (const XV of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(XV, VV, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        gX.j.subscribe("joinedGame", (VV => {
          let {
            gameNameWithVariation: XV,
            lobbyName: PV
          } = VV;
          (0, bX.e)() || this.onJoinedGame(XV, PV)
        })), gX.j.subscribe("leaveGame", (() => {
          var VV, XV;
          const PV = null !== (VV = null === (XV = this.flows.stay) || void 0 === XV ? void 0 : XV.name) && void 0 !== VV ? VV : null;
          this.onLeftGame(), this.leaves.gameLeft(PV)
        })), gX.j.subscribe("replayViewer|replayLoaded", (() => {
          const VV = this.flows.stay;
          null !== VV && (this.onLeftGame(), this.leaves.gameReplayOpened(VV.name))
        })), gX.j.subscribe("matchmakeAndPlayStepCompleted", (VV => {
          let {
            step: XV
          } = VV;
          this.joinLoad.stepCompleted(XV)
        })), gX.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), gX.j.subscribe("joinFailed", (VV => {
          let {
            step: XV,
            severity: PV
          } = VV;
          this.leaves.joinFailed({
            step: XV,
            severity: PV,
            game_name_with_variation: (0, jX.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), gX.j.subscribe("kickedForAfk", (() => {
          var VV, XV;
          this.leaves.kickedForAfk(null !== (VV = null === (XV = this.flows.stay) || void 0 === XV ? void 0 : XV.name) && void 0 !== VV ? VV : null)
        })), gX.j.subscribe("unwantedLeftGame", (VV => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: VV.reason,
            can_reconnect: VV.canReconnect,
            automatically_reconnect: VV.automaticallyReconnect,
            requires_refresh: VV.requiresRefresh
          })
        })), gX.j.subscribe("appManagerUpdated|gameState", (VV => {
          "loadingScreen" === VV ? this.leaves.joinStarted() : "findingLobby" === VV ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: IX.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === VV ? this.onPlayable() : "landingPage" === VV && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), gX.j.subscribe("appManagerUpdated|gameEntrySource", (VV => {
          "autoReconnect" !== VV && "manualReconnect" !== VV || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === VV
          })
        })), gX.j.subscribe("sessionReplayPlayerKill", (VV => {
          let {
            killstreak: XV
          } = VV;
          this.replay.capture("player_kill", {
            killstreak: XV
          })
        }))
      }
      onPlayable() {
        (0, bX.e)() || (0, jX.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, jX.f)()) return;
        const {
          gameNameWithVariation: VV,
          lobbyName: XV
        } = (0, jX.d)();
        null !== VV && null !== XV ? this.onJoinedGame(VV, XV) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(VV, XV) {
        this.replay.takeFullSnapshot();
        const PV = (0, VX.G)(XV),
          tV = IX.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, VV, "autoReconnect" === tV || "manualReconnect" === tV), "inGame" === IX.b.get("gameState") && this.flows.gamePlayable();
        const pV = cX.clientSidePartyStateManager.getPartyInformation(),
          fV = {
            game_name: (0, PX.bc)(VV),
            game_name_with_variation: VV,
            game_number: this.gamesJoined,
            game_analytics_id: (0, tX.d)(VV, PV),
            is_custom_game: (0, pX.k)(VV),
            lobby_type: NX(XV),
            in_party: null !== pV,
            party_size: null === pV ? 0 : pV.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(VV, fV), this.replay.capture("game_joined", {
          ...fV,
          entry_source: tV
        }), this.replay.capture("$screen", {
          $screen_name: fV.is_custom_game ? `custom: ${fV.game_analytics_id}` : fV.game_name
        }), this.subscribeToDeaths(VV)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const VV = this.flows.stay;
        null !== VV && (this.replay.capture("game_left", {
          game_name_with_variation: VV.name,
          duration_ms: Date.now() - VV.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(VV) {
        this.unsubscribeDeaths();
        let XV = !0;
        this.unsubscribeDeaths = SX.gameBridge.subscribe("localPlayerAliveSet", (PV => {
          const pV = XV && !PV;
          if (XV = PV, pV) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [XV, PV, pV] = SX.gameBridge.lookup("localPos", null), fV = {
              x: Math.round(XV),
              y: Math.round(PV),
              z: Math.round(pV)
            }, IV = this.flows.stay, SV = null === IV ? {} : {
              death_number: ++IV.deaths,
              seconds_since_join: Math.round((Date.now() - IV.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...fV,
              game_name_with_variation: VV,
              ...SV
            }), this.replay.addReplayMarker(tV.l.death, fV)
          }
        }))
      }
      PU() {
        this.health.attachToRender();
        const VV = performance.now(),
          XV = VV - this.lastTickMs,
          PV = XV <= 5e3,
          pV = this.flows.stay;
        if (null !== pV && null !== pV.playableAtMs && !document.hidden && PV && pV.visiblePlayedMs < 6e4 && (pV.visiblePlayedMs += XV, pV.visiblePlayedMs >= 6e4)) {
          const XV = Math.round(VV);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: pV.name,
            ms_since_page_load: XV,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: XV
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.rc();
        const fV = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(fV && PV && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / XV : null);
        const IV = fV ? fX.b.getLastColyseusPingMs() : null;
        null !== IV && this.replay.addPingSample(IV), this.framesThisTick = 0, this.lastTickMs = VV, this.ticks++, this.ticks % 2 === 0 && (fV && this.inputSinceActiveMarker && this.replay.addReplayMarker(tV.l.active), this.inputSinceActiveMarker = !1), this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var MX = PV(1360),
      AX = PV(1351),
      yX = PV(42810);

    function xX(VV) {
      return VV.length + 64
    }
    async function HX() {
      return new Response("{}")
    }

    function mX(VV, XV, PV) {
      return yX.g.fetch(VV, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: XV,
        signal: (0, MX.z)(3e4)
      }, PV)
    }
    class VP {
      constructor(VV) {
        var XV, PV, tV;
        let pV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = VV, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (XV = pV.url) && void 0 !== XV ? XV : `${AX.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (PV = pV.post) && void 0 !== PV ? PV : mX, this.isHidden = null !== (tV = pV.isHidden) && void 0 !== tV ? tV : () => "hidden" === document.visibilityState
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
      add(VV) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const XV = function(VV) {
            const XV = {
              ...VV.properties
            };
            return void 0 !== VV.$set && (XV.$set = {
              ...VV.properties.$set,
              ...VV.$set
            }), void 0 !== VV.$set_once && (XV.$set_once = {
              ...VV.$set_once,
              ...VV.properties.$set_once
            }), void 0 !== VV.$unset && (XV.$unset = VV.$unset), {
              uuid: VV.uuid,
              event: VV.event,
              timestampMs: VV.timestamp.getTime(),
              properties: JSON.stringify(XV)
            }
          }(VV),
          PV = (0, yX.j)(JSON.stringify(XV));
        XV.properties.length > 32768 || XV.event.length > 64 || xX(this.uploadToken) + PV > 102400 ? console.warn(`Session replay timeline event ${XV.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: XV,
          bytes: PV,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((VV, XV) => VV.event.timestampMs - XV.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const VV = this.takeBatch();
          this.refusedTokens.has(VV.uploadToken) || this.send(VV)
        }
      }
      trimToCap() {
        let VV = this.retries.length + this.queue.length - 1e3;
        if (VV <= 0) return void(this.overflowWarned = !1);
        const XV = Math.min(VV, this.retries.length);
        this.retries.splice(0, XV), VV -= XV, this.queue.splice(0, VV), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const VV = this.queue.shift(),
          XV = [VV];
        let PV = xX(VV.uploadToken) + VV.bytes;
        for (; this.queue.length > 0 && XV.length < 100 && this.queue[0].uploadToken === VV.uploadToken && PV + this.queue[0].bytes <= 32768;) {
          const VV = this.queue.shift();
          XV.push(VV), PV += VV.bytes
        }
        return {
          uploadToken: VV.uploadToken,
          events: XV
        }
      }
      async send(VV) {
        const XV = await this.sendOnce(VV);
        if ("refused" === XV && this.refusedTokens.add(VV.uploadToken), "retryLater" !== XV) return;
        const PV = VV.events.filter((VV => ++VV.attempts < 3));
        PV.length < VV.events.length && console.error(`Session replay timeline: dropped ${VV.events.length-PV.length} events after 3 attempts.`), this.retries.push(...PV), this.trimToCap()
      }
      async sendOnce(VV) {
        const XV = {
            uploadToken: VV.uploadToken,
            sentAtMs: Date.now(),
            events: VV.events.map((VV => VV.event))
          },
          PV = JSON.stringify(XV);
        let tV, pV = null;
        try {
          tV = await this.post(this.url, PV, (0, yX.j)(PV)), tV.ok && (pV = await tV.json())
        } catch (fV) {
          return console.warn("Session replay timeline upload failed.", fV), "retryLater"
        }
        return null === pV ? 408 === tV.status || 429 === tV.status || tV.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${tV.status}; dropped ${VV.events.length} events.`), "dropped") : "rejected" in pV ? pV.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${pV.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var XP = PV(42796),
      PP = PV(6028),
      tP = PV(1475);
    class pP {
      constructor(VV) {
        var XV;
        this.tags = new mV, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new IV(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: PV
        } = VV;
        this.onDomBatch = VV.onDomBatch;
        const SV = null !== VV.onDomBatch;
        SV && this.patchRecorder(), this.timeline = new VP(PV.uploadToken, VV.dryRun ? {
            post: HX
          } : {}), this.timeline.start(),
          function(VV) {
            const XV = {
                supportedCompression: [pV.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              PV = window;
            PV._POSTHOG_REMOTE_CONFIG = {
              ...PV._POSTHOG_REMOTE_CONFIG,
              [VV]: {
                config: XV
              }
            }
          }(VV.posthog.projectApiKey), pV.i.init(VV.posthog.projectApiKey, BV({
            apiHost: VV.posthog.apiHost,
            recordingId: PV.recordingId,
            recordDom: SV,
            ownOrigins: [window.location.origin, new URL(AX.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: PV.anonymised,
            showsChat: (0, tV.w)(PV),
            allowAutomatedBrowsers: (0, PP.b)((0, PP.g)(), !1),
            onTimelineEvent: VV => {
              this.timeline.add(VV), "$pageview" === VV.event && VV.properties.$current_url && this.addReplayMarker("$pageview", {
                href: VV.properties.$current_url
              })
            },
            onDomBatch: VV => {
              this.takeDomBatch(VV)
            }
          })), SV && pV.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = PV.recordingId, pV.i.onSessionId((VV => {
            VV !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${VV} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(VV, XV) {
            const {
              recording: PV
            } = VV, tV = {
              ...PV.tags,
              site_used: hV.siteUsed,
              subsite_used: null !== hV.subsiteUsed && void 0 !== hV.subsiteUsed ? hV.subsiteUsed : "",
              is_iframed: hV.isIframed,
              entry_path: location.pathname,
              ...qV(),
              ...JV(PV, XV),
              client_build: oV.c
            };
            pV.i.register(tV), null !== VV.videoStatus && pV.i.register({
              replay_video_status: VV.videoStatus
            }), pV.i.setPersonProperties(tV, {
              ...NV("initial_", tV),
              ...GV(PV)
            })
          }(VV, SV),
          function(VV) {
            if (VV) return;
            const XV = VV => {
                pV.i.register({
                  replay_visit_key: (0, MV.f)(VV)
                })
              },
              PV = (0, RV.peekVisitSessionId)();
            null !== PV && XV(PV), (0, RV.onVisitStarted)(XV)
          }(PV.anonymised), this.fpsMonitor = new fV.c({
            onEpisodeStarted: VV => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(VV)
              }), gX.j.mZ("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: VV => {
              this.capture("low_fps_episode", {
                duration_ms: VV.durationMs,
                min_fps: VV.minFps,
                avg_fps: VV.avgFps
              }), gX.j.mZ("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new xV({
            dashboardHost: null !== (XV = VV.posthog.dashboardHost) && void 0 !== XV ? XV : VV.posthog.apiHost,
            recordingId: PV.recordingId,
            getSessionId: () => pV.i.get_session_id(),
            domRecorded: SV,
            captureError: (VV, XV) => {
              this.captureClientError("logged", VV, XV)
            }
          }), (0, tP.annotateLoggedErrors)(((VV, XV) => this.errorLogLink.annotate(VV, XV))), new RX(this).start()
      }
      capture(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        pV.i.capture(VV, XV)
      }
      captureAt(VV, XV, PV) {
        pV.i.capture(VV, XV, {
          timestamp: new Date(PV)
        })
      }
      captureOnExit(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        pV.i.capture(VV, XV, {
          timestamp: new Date(PV)
        })
      }
      captureClientError(VV, XV, PV) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: VV,
          message: sV(XV).slice(0, 300),
          source: null,
          error_name: null,
          ...PV
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const VV = performance.now() + 1500,
          XV = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= VV) && clearInterval(XV)
          }), 100)
      }
      setVideoStatus(VV, XV) {
        pV.i.register({
          replay_video_status: VV
        });
        const PV = "stopped_cellular" === VV ? "cellular" : "stopped_error" === VV ? "error" : null;
        null !== PV && (this.capture("replay_video_stopped", {
          reason: PV,
          detail: null === XV ? null : sV(XV).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: PV
        }))
      }
      setVideoPaused(VV, XV) {
        this.heldMarkers.add(tV.l.videoPaused, {
          paused: VV,
          grabMs: Math.round(10 * XV) / 10
        })
      }
      stopDomRecording() {
        pV.i.stopSessionRecording(), pV.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), pV.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(VV) {
        null !== this.onDomBatch ? this.onDomBatch(VV) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var VV;
        return !(null === (VV = pV.i.sessionRecording) || void 0 === VV || !VV.started) && (QV().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const VV = QV().rrwebPlugins,
            XV = VV.getRecordConsolePlugin;
          VV.getRecordConsolePlugin = () => XV({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const VV = QV().rrweb.record,
          XV = VV.takeFullSnapshot;
        VV.takeFullSnapshot = VV => {
          XV(VV), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(tV.l.clock, {
          epochMs: (0, XP.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(VV, XV) {
        this.clockMarked && VV % XV !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(VV) {
        var XV, PV;
        let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || pV.i.sessionRecordingStarted()) && null !== (XV = null === (PV = pV.i.sessionRecording) || void 0 === PV ? void 0 : PV.tryAddCustomEvent(VV, tV)) && void 0 !== XV && XV
      }
      gameJoined(VV, XV) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(XV), pV.i.register(XV), this.firstGameJoined || (this.firstGameJoined = !0, pV.i.setPersonProperties(void 0, {
          first_game_ever: XV.game_name,
          first_game_ever_with_variation: XV.game_name_with_variation,
          first_game_ever_analytics_id: XV.game_analytics_id
        })), this.tags.gameJoined(VV, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(VV) {
        this.tags.setFlag(VV) && this.updateTags()
      }
      addHitch(VV) {
        this.tags.addHitch(VV) && this.updateTags()
      }
      setSessionProperties(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        pV.i.register(VV), XV && pV.i.setPersonProperties(VV)
      }
      addPingSample(VV) {
        this.tags.addPingSample(VV) && this.updateTags()
      }
      addFpsSample(VV) {
        this.fpsMonitor.addSample(VV, Date.now());
        const XV = this.fpsMonitor.getTags();
        null !== XV && (this.tags.setFpsTags(XV), this.updateTags())
      }
      addUnboundKeyPresses(VV) {
        this.tags.addUnboundKeyPresses(VV), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const VV = this.tags.toProperties(),
          XV = JSON.stringify(VV);
        XV !== this.lastTagsJson && (this.lastTagsJson = XV, pV.i.register(VV), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, pV.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const VV of this.gameContextKeys) pV.i.unregister(VV);
        this.gameContextKeys = []
      }
    }
  },
  42796: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    const tV = 20;
    let pV = Date.now() - performance.now();

    function fV() {
      const VV = performance.now(),
        XV = Date.now();
      return Math.abs(XV - (VV + pV)) > tV && (pV = XV - VV), VV + pV
    }
  },
  42810: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      g: () => fV,
      j: () => pV
    });
    const tV = 32768;

    function pV(VV) {
      return (new TextEncoder).encode(VV).byteLength
    }
    const fV = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(VV, XV, PV, tV) {
        if (this.inFlightBytes + PV > 49152) return await fetch(VV, XV);
        this.inFlightBytes += PV, this.countLabel(tV, 1);
        const pV = () => {
          this.inFlightBytes -= PV, this.countLabel(tV, -1)
        };
        let fV;
        try {
          fV = await fetch(VV, {
            ...XV,
            keepalive: !0
          })
        } catch (SV) {
          var IV;
          if (pV(), null !== (IV = XV.signal) && void 0 !== IV && IV.aborted) throw SV;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", SV), await fetch(VV, XV)
        }
        return pV(), fV
      }
      isInFlight(VV) {
        var XV;
        return (null !== (XV = this.inFlightLabels.get(VV)) && void 0 !== XV ? XV : 0) > 0
      }
      sendBeacon(VV, XV) {
        const PV = pV(XV);
        return !(this.inFlightBytes + PV > 57344) && this.beaconSent(navigator.sendBeacon(VV, new Blob([XV], {
          type: "text/plain"
        })), PV)
      }
      sendUploadBeacon(VV, XV, PV) {
        return !(this.inFlightBytes + PV > 40960) && this.beaconSent(navigator.sendBeacon(VV, XV), PV)
      }
      countLabel(VV, XV) {
        var PV;
        void 0 !== VV && this.inFlightLabels.set(VV, (null !== (PV = this.inFlightLabels.get(VV)) && void 0 !== PV ? PV : 0) + XV)
      }
      beaconSent(VV, XV) {
        return VV && (this.inFlightBytes += XV, setTimeout((() => {
          this.inFlightBytes -= XV
        }), 1e4)), VV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);