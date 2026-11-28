export const id = 62;
export const ids = [62];
export const modules = {
  41497: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ReplayPostHog: () => Jc
    });
    var eJ = cJ(4716),
      sJ = cJ(41502),
      nJ = cJ(41488);
    const WJ = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      PJ = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      xJ = "redacted",
      FJ = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      iJ = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      hJ = /\/play\//i,
      SJ = /lobby|party/i;

    function RJ(JJ) {
      try {
        return decodeURIComponent(JJ)
      } catch {
        return null
      }
    }

    function CJ(JJ) {
      const ZJ = JJ.includes("%") ? RJ(JJ) : null;
      if (null === ZJ || ZJ === JJ) return JJ;
      let cJ = tJ(`?${ZJ}`).slice(1);
      return cJ === ZJ && (cJ = CJ(ZJ)), cJ === ZJ ? JJ : encodeURIComponent(cJ)
    }

    function tJ(JJ) {
      return JJ.includes("=") || hJ.test(JJ) ? JJ.replace(FJ, ((JJ, ZJ, cJ, eJ) => {
        var sJ;
        const nJ = (null !== (sJ = RJ(cJ)) && void 0 !== sJ ? sJ : cJ).toLowerCase();
        if (WJ.has(nJ)) return `${ZJ}${cJ}=${xJ}`;
        if (PJ.has(nJ) && "" !== eJ) return `${ZJ}${cJ}=<masked>`;
        const FJ = CJ(eJ);
        return FJ === eJ ? JJ : `${ZJ}${cJ}=${FJ}`
      })).replace(iJ, `$1${xJ}`) : JJ
    }
    const gJ = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function pJ(JJ, ZJ) {
      return gJ.has(JJ.toLowerCase()) ? tJ(ZJ) : ZJ
    }

    function qJ(JJ) {
      return SJ.test(JJ) ? xJ : tJ(JJ)
    }

    function jJ(JJ) {
      if (JJ)
        for (const [ZJ, cJ] of Object.entries(JJ)) "string" === typeof cJ && (JJ[ZJ] = tJ(cJ))
    }

    function IJ(JJ) {
      var ZJ;
      Array.isArray(JJ.payload) && (JJ.payload = (ZJ = JJ.payload).some((JJ => "string" === typeof JJ && SJ.test(JJ))) ? [JSON.stringify(xJ)] : ZJ.map((JJ => "string" === typeof JJ ? tJ(JJ) : JJ))), Array.isArray(JJ.trace) && (JJ.trace = JJ.trace.map((JJ => "string" === typeof JJ ? tJ(JJ) : JJ)))
    }

    function wJ(JJ) {
      if (null === JJ) return null;
      const ZJ = JJ.properties.$snapshot_data;
      return jJ(JJ.properties), jJ(JJ.properties.$set), jJ(JJ.properties.$set_once), jJ(JJ.$set), jJ(JJ.$set_once),
        function(JJ) {
          if (Array.isArray(JJ))
            for (const ZJ of JJ) {
              const JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.data;
              if (!JJ || "object" !== typeof JJ) continue;
              "string" === typeof JJ.href && (JJ.href = tJ(JJ.href));
              const cJ = JJ.payload;
              cJ && "object" === typeof cJ && (ZJ.type === eJ.d.Plugin && "string" === typeof JJ.plugin && JJ.plugin.includes("console") ? IJ(cJ) : jJ(cJ))
            }
        }(ZJ), JJ
    }
    const LJ = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      AJ = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      bJ = new Set(["data-pad-key", "data-pad-repeat"]),
      EJ = new Set(["href", "src", "srcset", "xlink:href"]),
      HJ = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      aJ = "img, picture, video";

    function vJ(JJ, ZJ, cJ) {
      const eJ = JJ.toLowerCase();
      return "style" === eJ ? ZJ.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : EJ.has(eJ) && "A" !== cJ.tagName ? pJ(JJ, ZJ) : LJ.has(eJ) || AJ.has(eJ) || eJ.startsWith("data-pad-") && !bJ.has(eJ) ? ZJ : ZJ.replace(/\S/g, "*")
    }

    function zJ(JJ) {
      if (!/^(https?:\/\/|\/)/i.test(JJ)) return JJ;
      let ZJ;
      try {
        ZJ = new URL(JJ, "https://bloxd.invalid")
      } catch {
        return JJ
      }
      const [cJ = "", ...eJ] = ZJ.pathname.split("/").slice(1), sJ = `/${cJ}${eJ.some((JJ=>""!==JJ))?"/*":""}`;
      return JJ.startsWith("/") ? sJ : `${ZJ.origin}${sJ}`
    }

    function QJ(JJ) {
      if (JJ)
        for (const [ZJ, cJ] of Object.entries(JJ)) HJ.has(ZJ) ? delete JJ[ZJ] : "string" === typeof cJ && (JJ[ZJ] = zJ(cJ))
    }

    function VJ(JJ) {
      ! function(JJ) {
        if (Array.isArray(JJ))
          for (const ZJ of JJ) {
            const JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.data;
            JJ && "object" === typeof JJ && ("string" === typeof JJ.href && (JJ.href = zJ(JJ.href)), JJ.payload && "object" === typeof JJ.payload && QJ(JJ.payload))
          }
      }(JJ.properties.$snapshot_data), QJ(JJ.properties), "$screen" === JJ.event && String(JJ.properties.$screen_name).startsWith("custom: ") && (JJ.properties.$screen_name = `custom: ${String(JJ.properties.game_analytics_id)}`), QJ(JJ.properties.$set), QJ(JJ.properties.$set_once), QJ(JJ.$set), QJ(JJ.$set_once)
    }
    const GJ = eJ.i.map((JJ => `.${JJ}`)).join(", "),
      kJ = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      dJ = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function MJ(JJ, ZJ) {
      return null !== ZJ && void 0 !== ZJ && ZJ.closest(GJ) ? JJ : JJ.replace(/\S/g, "*")
    }

    function YJ(JJ) {
      const ZJ = function(JJ) {
        return JJ.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...kJ, aJ].join(", "),
            maskTextSelector: "*",
            maskTextFn: JJ.showsChat ? MJ : null,
            maskAttributeFn: vJ
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...kJ, (ZJ = JJ.ownOrigins, `img[src^="http"]${ZJ.map((JJ=>`:not([src^="${JJ}/"])`)).join("")}`)].join(", "),
            maskTextSelector: JJ.showsChat ? dJ : `${dJ}, ${GJ}`,
            maskAttributeFn: pJ
          }
        };
        var ZJ
      }(JJ);
      return {
        api_host: JJ.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: JJ.recordingId,
          isIdentifiedID: !1,
          sessionID: JJ.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...PJ],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: JJ.allowAutomatedBrowsers,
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
        enable_recording_console_log: ZJ.enable_recording_console_log,
        before_send: ZJ => {
          const cJ = wJ(ZJ);
          return null === cJ || (JJ.anonymised && VJ(cJ), "$snapshot" === cJ.event ? function(JJ, ZJ) {
            const {
              $snapshot_data: cJ,
              $window_id: eJ
            } = JJ.properties;
            try {
              ZJ({
                windowId: eJ,
                events: cJ
              })
            } catch (sJ) {
              console.error("Session replay couldn't take a page recording batch.", sJ)
            }
          }(cJ, JJ.onDomBatch) : JJ.onTimelineEvent(cJ)), null
        },
        disable_session_recording: !JJ.recordDom,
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
          ...ZJ.session_recording
        }
      }
    }

    function uJ() {
      return window.__PosthogExtensions__
    }
    var OJ = cJ(646),
      KJ = cJ(119);

    function lJ() {
      var JJ;
      const ZJ = navigator,
        cJ = new Date;
      return {
        local_hour: cJ.getHours(),
        local_weekday: cJ.getDay(),
        ...ZJ.hardwareConcurrency ? {
          cpu_cores: ZJ.hardwareConcurrency
        } : {},
        ...ZJ.deviceMemory ? {
          device_memory_gb: ZJ.deviceMemory
        } : {},
        ...null !== (JJ = ZJ.connection) && void 0 !== JJ && JJ.effectiveType ? {
          network_type: ZJ.connection.effectiveType
        } : {}
      }
    }

    function NJ(JJ) {
      var ZJ;
      const cJ = JJ.tags;
      return {
        panel_entry_reason: null !== (ZJ = cJ.recording_reason) && void 0 !== ZJ ? ZJ : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === cJ.sample_rate ? {} : {
          panel_entry_sample_rate: cJ.sample_rate
        }
      }
    }

    function yJ(JJ, ZJ) {
      return {
        recording_id: JJ.recordingId,
        recording_scopes: JJ.scopes.join(","),
        dom_recorded: ZJ
      }
    }

    function DJ(JJ, ZJ) {
      const cJ = {};
      for (const [eJ, sJ] of Object.entries(ZJ)) cJ[`${JJ}${eJ}`] = sJ;
      return cJ
    }
    class BJ {
      constructor(JJ) {
        this.options = JJ, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(JJ, ZJ) {
        this.evictExpired(JJ, ZJ);
        let cJ = this.buckets.get(JJ);
        var eJ, sJ;
        (void 0 === cJ || ZJ - cJ.startMs >= this.options.windowMs) && (cJ = {
          startMs: ZJ,
          count: 0,
          suppressed: null !== (eJ = null === (sJ = cJ) || void 0 === sJ ? void 0 : sJ.suppressed) && void 0 !== eJ ? eJ : 0
        }, this.buckets.set(JJ, cJ));
        if (cJ.count >= this.options.maxPerWindow) return cJ.suppressed++, null;
        cJ.count++;
        const nJ = cJ.suppressed;
        return cJ.suppressed = 0, nJ
      }
      evictExpired(JJ, ZJ) {
        if (!(ZJ - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = ZJ;
          for (const [cJ, eJ] of this.buckets) {
            const sJ = (ZJ - eJ.startMs) / this.options.windowMs;
            cJ !== JJ && sJ >= (0 === eJ.suppressed ? 1 : 10) && this.buckets.delete(cJ)
          }
        }
      }
    }

    function rJ(JJ, ZJ, cJ) {
      const eJ = new URL(JJ);
      return eJ.pathname = `${eJ.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ZJ)}`, eJ.searchParams.set("timestamp", String(Math.round(cJ - 5e3))), eJ.toString()
    }
    class mJ {
      constructor(JJ) {
        this.options = JJ, this.throttle = new BJ({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(JJ, ZJ) {
        const cJ = Date.now(),
          eJ = this.throttle.allow("logged", cJ);
        var sJ;
        null !== eJ && this.options.captureError(JJ.message || JJ.name, {
          error_name: JJ.name || null,
          error_fingerprint: null !== (sJ = ZJ.fingerprint) && void 0 !== sJ ? sJ : null,
          suppressed_since_last: eJ
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: rJ(this.options.dashboardHost, this.options.getSessionId(), cJ)
          } : {}
        }
      }
    }

    function fJ(JJ) {
      return JJ < 50 ? "<50" : JJ < 100 ? "50-100" : JJ < 200 ? "100-200" : JJ < 400 ? "200-400" : "400+"
    }
    class XJ {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(JJ, ZJ) {
        this.gamesJoined.includes(JJ) || this.gamesJoined.push(JJ), null === this.firstGame && (this.firstGame = {
          joinedAtMs: ZJ,
          leftAtMs: null
        })
      }
      gameLeft(JJ) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = JJ)
      }
      setFlag(JJ) {
        return !this.flags.has(JJ) && (this.flags.add(JJ), !0)
      }
      setFpsTags(JJ) {
        this.fpsTags = JJ
      }
      addHitch(JJ) {
        return !(JJ <= this.maxHitchMs) && (this.maxHitchMs = JJ, !0)
      }
      addPingSample(JJ) {
        const ZJ = this.pingTags();
        this.pingSumMs += JJ, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, JJ);
        const cJ = this.pingTags();
        return (null === ZJ || void 0 === ZJ ? void 0 : ZJ.ping_avg_bucket) !== (null === cJ || void 0 === cJ ? void 0 : cJ.ping_avg_bucket) || (null === ZJ || void 0 === ZJ ? void 0 : ZJ.ping_max_bucket) !== (null === cJ || void 0 === cJ ? void 0 : cJ.ping_max_bucket)
      }
      addUnboundKeyPresses(JJ) {
        for (const [cJ, eJ] of JJ) {
          var ZJ;
          this.unboundKeyPresses.set(cJ, (null !== (ZJ = this.unboundKeyPresses.get(cJ)) && void 0 !== ZJ ? ZJ : 0) + eJ)
        }
      }
      toProperties() {
        var JJ;
        let ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (JJ = this.gamesJoined[0]) && void 0 !== JJ ? JJ : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(ZJ),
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
        let JJ = 0,
          ZJ = "",
          cJ = 0;
        for (const [eJ, sJ] of this.unboundKeyPresses) JJ += sJ, (sJ > cJ || sJ === cJ && eJ < ZJ) && (ZJ = eJ, cJ = sJ);
        return {
          unbound_key_presses: JJ,
          top_unbound_key: ZJ
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: fJ(this.pingSumMs / this.pingSamples),
          ping_max_bucket: fJ(this.maxPingMs)
        }
      }
      isQuickQuit(JJ) {
        var ZJ;
        if (null === this.firstGame) return !1;
        const cJ = null !== (ZJ = this.firstGame.leftAtMs) && void 0 !== ZJ ? ZJ : JJ;
        return null !== cJ && cJ - this.firstGame.joinedAtMs < eJ.n
      }
    }
    var UJ = cJ(1247),
      TJ = cJ(1088),
      oJ = cJ(378),
      JZ = cJ(1091),
      ZZ = cJ(1084),
      cZ = cJ(3950),
      eZ = cJ(16),
      sZ = cJ(2085),
      nZ = cJ(18),
      WZ = cJ(1385),
      PZ = cJ(1332),
      xZ = cJ(1599),
      FZ = cJ(2341),
      iZ = cJ(1748),
      hZ = cJ(41481),
      SZ = cJ(80),
      RZ = cJ(41476),
      CZ = cJ(1353);
    class tZ {
      constructor(JJ, ZJ, cJ) {
        this.replay = JJ, this.quitContext = ZJ, this.flows = cJ, this.errorThrottle = new BJ({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new BJ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (JJ => {
            const ZJ = JJ.error;
            this.captureError("error", JJ.message, JJ.filename ? `${JJ.filename}:${JJ.lineno}:${JJ.colno}` : null, ZJ instanceof Error ? ZJ.name : null, (0, RZ.b)(JJ))
          })), window.addEventListener("unhandledrejection", (JJ => {
            const ZJ = JJ.reason;
            this.captureError("unhandled_rejection", ZJ instanceof Error ? ZJ.message : String(ZJ), null, ZJ instanceof Error ? ZJ.name : null, (0, RZ.b)(JJ))
          })), nZ.j.subscribe("unrecoverableError", (JJ => {
            this.captureError("unrecoverable", JJ, null, null, !0)
          })),
          function(JJ) {
            var ZJ, cJ;
            if ("undefined" === typeof PerformanceObserver || null === (ZJ = null === (cJ = PerformanceObserver.supportedEntryTypes) || void 0 === cJ ? void 0 : cJ.includes("long-animation-frame")) || void 0 === ZJ || !ZJ) return;
            let eJ = null;
            new PerformanceObserver((ZJ => {
              for (const nJ of ZJ.getEntries()) {
                var cJ, sJ;
                const ZJ = nJ,
                  WJ = !(null !== eJ && ZJ.startTime - eJ.endMs < 50) || ZJ.duration >= 3 * (null !== (cJ = null === (sJ = eJ) || void 0 === sJ ? void 0 : sJ.durationMs) && void 0 !== cJ ? cJ : 0);
                eJ = {
                  endMs: ZJ.startTime + ZJ.duration,
                  durationMs: ZJ.duration
                }, !document.hidden && ZJ.duration >= 100 && WJ && JJ({
                  frameMs: ZJ.duration,
                  mainThreadMs: (0, CZ.m)(ZJ)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((JJ => {
            this.onFrameHitch(JJ)
          }))
      }
      attachToRender() {
        if (this.attachedToRender) return;
        const JJ = (0, PZ.N)().gameRender();
        null !== JJ && (this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", JJ.renderer],
          ["gpu_vendor", (0, SZ.getGpuVendor)()]
        ])), JJ.canvas.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), JJ.canvas.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        })))
      }
      captureError(JJ, ZJ, cJ, sJ, nJ) {
        const WJ = qJ(ZJ).slice(0, 300);
        nJ && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const PJ = this.errorThrottle.allow(`${JJ}:${WJ}`, Date.now());
        null !== PJ && (this.replay.captureClientError(JJ, WJ, {
          source: cJ,
          error_name: sJ,
          suppressed_since_last: PJ
        }), this.replay.addReplayMarker(eJ.k.error, {
          kind: JJ,
          message: WJ
        }))
      }
      onFrameHitch(JJ) {
        let {
          frameMs: ZJ,
          mainThreadMs: cJ
        } = JJ;
        const eJ = this.flows.stay;
        if (null === eJ || null === eJ.playableAtMs || performance.now() - eJ.playableAtMs < 2e3) return;
        (0, iZ.l)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ZJ));
        const sJ = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== sJ && this.replay.capture("frame_hitch", {
          lx: Math.round(ZJ),
          main_thread_ms: Math.round(cJ),
          game_name_with_variation: eJ.name,
          suppressed_since_last: sJ
        })
      }
    }
    var gZ = cJ(7580),
      pZ = cJ(365);
    class qZ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = JJ, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === ZJ ? 1 / 0 : JJ.indexOf(ZJ)
      }
      reach(JJ) {
        const ZJ = this.steps.indexOf(JJ);
        if (ZJ > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, ZJ), null;
        const cJ = ZJ === this.gateIndex ? Math.max(ZJ, this.heldIndex) : ZJ;
        return cJ <= this.furthestIndex ? null : (this.furthestIndex = cJ, cJ)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const jZ = {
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
    class IZ {
      constructor(JJ) {
        this.threshold = JJ, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(JJ) {
        const {
          count: ZJ,
          windowMs: cJ
        } = this.threshold;
        if (!this.armed && JJ - this.lastAtMs >= cJ && (this.armed = !0), this.lastAtMs = JJ, !this.armed) return !1;
        for (this.times.push(JJ); this.times.length > 0 && JJ - this.times[0] >= cJ;) this.times.shift();
        return !(this.times.length < ZJ) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class wZ {
      constructor(JJ) {
        this.onSignal = JJ, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [ZJ, cJ] of Object.entries(jZ)) this.bursts.set(ZJ, new IZ(cJ))
      }
      note(JJ, ZJ) {
        if (this.bursts.get(JJ).note(ZJ)) {
          const {
            count: ZJ,
            windowMs: cJ
          } = jZ[JJ];
          this.signal(JJ, ZJ, cJ)
        }
      }
      checkIdle(JJ) {
        let {
          nowMs: ZJ,
          lastInputAtMs: cJ,
          pointerLocked: eJ,
          playable: sJ,
          visible: nJ
        } = JJ;
        ZJ - (null !== cJ && void 0 !== cJ ? cJ : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && eJ && sJ && nJ && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = JJ && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (JJ ? 1 : 0),
          frustration_signals: ZJ.join(",")
        }
      }
      signal(JJ, ZJ, cJ) {
        this.signalCount++, this.seen.includes(JJ) || this.seen.push(JJ), this.onSignal(JJ, ZJ, cJ)
      }
    }
    const LZ = gZ.i.indexOf("first_input"),
      AZ = gZ.i.indexOf("first_move"),
      bZ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class EZ {
      constructor(JJ, ZJ, cJ) {
        this.replay = JJ, this.quitContext = ZJ, this.deps = cJ, this.ladder = new qZ(gZ.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new BJ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.unsentStepMarkers = [], this.frustration = new wZ(((JJ, ZJ, cJ) => {
          this.onFrustration(JJ, ZJ, cJ)
        })), ZJ.setFlowProperties((JJ => this.quitProperties(JJ)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var JJ;
        this.reachStep("page_loaded"), nZ.j.subscribe("sessionReplayStayOpened", (JJ => {
          this.resendStay(JJ)
        })), nZ.j.subscribe("pointerLockUpdate", (JJ => {
          this.pointerLockChanged(JJ)
        })), nZ.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), nZ.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), nZ.j.subscribe("controlsTutorialShown", (JJ => {
          this.controlsTutorialShown(JJ)
        })), nZ.j.subscribe("showShopTouchTutorial", (JJ => {
          !1 !== JJ && this.controlsTutorialShown("shop")
        })), nZ.j.subscribe("appManagerUpdated|openInGameMenuName", (JJ => {
          this.inGameMenuChanged(JJ)
        })), nZ.j.subscribe("appManagerUpdated|openEverythingMenuName", (JJ => {
          this.everythingMenuChanged(JJ)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (JJ = (0, hZ.d)()) || void 0 === JJ || JJ.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(JJ, ZJ, cJ) {
        const eJ = cJ && ZJ === this.lastGameName;
        this.lastGameName = ZJ, this.stopWatchingMoves();
        const sJ = {
          name: ZJ,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new qZ(gZ.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = sJ, this.reachStayStep("joined"), JJ >= 2 && !eJ && this.reachStep("second_game"), sJ
      }
      gamePlayable() {
        const JJ = this.currentStay;
        null !== JJ && (JJ.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const JJ = this.currentStay;
        null === JJ || null === JJ.playableAtMs || JJ.ladder.furthestStepIndex >= LZ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      rh() {
        var JJ, ZJ, cJ;
        this.sendStepMarkers(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (JJ = this.quitContext.getLastInputAtMs()) && void 0 !== JJ ? JJ : 0, null !== (ZJ = null === (cJ = this.currentStay) || void 0 === cJ ? void 0 : cJ.playableAtMs) && void 0 !== ZJ ? ZJ : 0),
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
          input: bZ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(JJ) {
        null !== JJ && this.menuOpened(JJ, "inventory" === JJ ? "first_inventory_open" : null)
      }
      everythingMenuChanged(JJ) {
        const ZJ = null === this.everythingMenu;
        this.everythingMenu = JJ, null !== JJ && (this.menuOpened(JJ, JJ === pZ.o.SETTINGS ? "first_settings_open" : null), JJ === pZ.o.SETTINGS && ZJ && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(JJ) {
        JJ ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(JJ) {
        const ZJ = `controls_tutorial_${JJ}`;
        this.activations.has(ZJ) || (this.activations.add(ZJ), this.replay.capture("controls_tutorial_shown", {
          tutorial: JJ,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const JJ = this.currentStay;
        null !== JJ && JJ.unboundKeyPresses < gZ.j && (JJ.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: JJ.unboundKeyPresses
        }))
      }
      noteFrustration(JJ) {
        this.frustration.note(JJ, this.deps.now())
      }
      quitProperties(JJ) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(JJ),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var JJ;
        return {
          furthest_step: null !== (JJ = this.ladder.furthest) && void 0 !== JJ ? JJ : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(JJ) {
        null !== this.ladder.reach(JJ) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(gZ.c.indexOf(JJ)), this.sendStepMarkers())
      }
      sendStepMarkers() {
        for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(eJ.k.step, {
            step: this.unsentStepMarkers[0]
          }, !0);) this.unsentStepMarkers.shift()
      }
      resendStay(JJ) {
        const ZJ = this.currentStay;
        var cJ;
        null !== ZJ && ZJ.name === JJ && this.deps.publishStayProgress({
          furthestStep: null !== (cJ = ZJ.ladder.furthest) && void 0 !== cJ ? cJ : void 0,
          unboundKeyPresses: ZJ.unboundKeyPresses
        })
      }
      reachStayStep(JJ) {
        var ZJ;
        const cJ = null === (ZJ = this.currentStay) || void 0 === ZJ ? void 0 : ZJ.ladder;
        void 0 !== cJ && null !== cJ.reach(JJ) && this.deps.publishStayProgress({
          furthestStep: cJ.furthest
        })
      }
      menuOpened(JJ, ZJ) {
        this.replay.capture("menu_opened", {
          menu: JJ
        }), null !== ZJ && this.activate(ZJ)
      }
      activate(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(JJ) || (this.activations.add(JJ), this.replay.capture(JJ, {
          ...ZJ,
          ...this.timing()
        }))
      }
      timing() {
        var JJ, ZJ;
        const cJ = this.deps.now(),
          eJ = null !== (JJ = null === (ZJ = this.currentStay) || void 0 === ZJ ? void 0 : ZJ.playableAtMs) && void 0 !== JJ ? JJ : null;
        return {
          ms_since_page_load: Math.round(cJ),
          ms_since_playable: null === eJ ? null : Math.round(cJ - eJ)
        }
      }
      onFrustration(JJ, ZJ, cJ) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(eJ.k.frustration, {
          signal: gZ.g.indexOf(JJ)
        });
        const sJ = this.frustrationThrottle.allow(JJ, Date.now());
        null !== sJ && this.replay.capture("frustration_signal", {
          signal: JJ,
          count: ZJ,
          window_ms: cJ,
          suppressed_since_last: sJ
        })
      }
      watchMoves() {
        var JJ, ZJ;
        if (0 === this.moveSubscriptions.length && (null !== (JJ = null === (ZJ = this.currentStay) || void 0 === ZJ ? void 0 : ZJ.ladder.furthestStepIndex) && void 0 !== JJ ? JJ : 1 / 0) < AZ) {
          const JJ = () => {
            this.moved()
          };
          this.moveSubscriptions = [nZ.j.subscribe("usedKeyboard", JJ), nZ.j.subscribe("stickMoved", JJ)]
        }
      }
      stopWatchingMoves() {
        for (const JJ of this.moveSubscriptions) nZ.j.unsubscribe(JJ);
        this.moveSubscriptions = []
      }
    }
    const HZ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      aZ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function vZ(JJ) {
      var ZJ;
      return null !== (ZJ = aZ.find((ZJ => JJ.includes(ZJ)))) && void 0 !== ZJ ? ZJ : "none"
    }

    function zZ(JJ, ZJ, cJ) {
      return null !== JJ && ZJ - JJ < cJ
    }
    class QZ {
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
      setFlowProperties(JJ) {
        this.flowProperties = JJ
      }
      noteInput(JJ) {
        this.history.lastInputAtMs = JJ
      }
      noteHitch(JJ) {
        this.history.lastHitchAtMs = JJ
      }
      noteDeath(JJ) {
        this.history.lastDeathAtMs = JJ
      }
      noteError(JJ) {
        this.history.lastErrorAtMs = JJ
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
      noteAdFinished(JJ) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = JJ
      }
      noteLoadStep(JJ) {
        this.lastLoadStep = JJ
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(JJ) {
        const ZJ = function(JJ, ZJ) {
            var cJ, eJ;
            const sJ = [];
            return zZ(ZJ.lastHitchAtMs, JJ.nowMs, 15e3) && sJ.push("quit_after_hitch"), zZ(ZJ.lastDeathAtMs, JJ.nowMs, 15e3) && sJ.push("quit_after_death"), JJ.loading ? sJ.push("quit_during_load") : "page" !== JJ.quitFrom || JJ.inGame && !JJ.menuOpen || sJ.push("quit_in_menu"), zZ(null !== (cJ = ZJ.lastInputAtMs) && void 0 !== cJ ? cJ : 0, JJ.nowMs, 6e4) || sJ.push("quit_idle"), (!0 === ZJ.adPlaying || zZ(null !== (eJ = ZJ.lastAdFinishedAtMs) && void 0 !== eJ ? eJ : null, JJ.nowMs, 3e4)) && sJ.push("quit_after_ad"), sJ
          }(JJ, this.history),
          cJ = function(JJ, ZJ) {
            var cJ;
            return zZ(ZJ.lastDeathAtMs, JJ, 1e4) || zZ(null !== (cJ = ZJ.lastErrorAtMs) && void 0 !== cJ ? cJ : null, JJ, 1e4)
          }(JJ.nowMs, this.history),
          eJ = {
            quit_from: JJ.quitFrom,
            in_game: JJ.inGame,
            quit_reasons: ZJ.join(","),
            quit_reason: vZ(ZJ),
            rage_quit: cJ,
            ...this.flowProperties(cJ)
          };
        var sJ;
        ZJ.includes("quit_during_load") && (eJ.last_load_step = null !== (sJ = this.lastLoadStep) && void 0 !== sJ ? sJ : "none");
        null !== JJ.gameName && (eJ.game_name_with_variation = JJ.gameName, eJ.game_name = (0, oJ.cc)(JJ.gameName));
        for (const nJ of HZ) eJ[nJ] = ZJ.includes(nJ);
        return {
          reasons: ZJ,
          properties: eJ
        }
      }
    }
    class VZ {
      constructor(JJ) {
        this.deps = JJ, this.quitContext = new QZ, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(JJ) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", JJ)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(JJ) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: JJ
        })
      }
      gameLeft(JJ) {
        const ZJ = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          cJ = this.switching,
          eJ = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === JJ) return;
        if (cJ || (this.loading = !1), ZJ) return void this.quitContext.forgetGame();
        const sJ = this.quitContext.quit({
          quitFrom: "game",
          gameName: JJ,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: eJ,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), cJ ? this.captureSwitch(sJ) : this.startPendingQuit(sJ)
      }
      gameReplayOpened(JJ) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(JJ), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: JJ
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
      pageHidden(JJ) {
        if (this.exited) return;
        this.exited = !0;
        const ZJ = this.pendingQuit;
        null !== ZJ && (clearTimeout(ZJ.timer), this.pendingQuit = null, this.deps.onGameQuit(ZJ.quit), this.deps.captureOnExit("quit_context", ZJ.quit.properties, ZJ.atEpochMs));
        const cJ = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          eJ = this.quitContext.quit(cJ);
        this.inGame && this.deps.onGameQuit(eJ), this.deps.captureOnExit("quit_context", {
          ...JJ,
          ...eJ.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(JJ) {
        this.resolvePendingQuitAsSwitch();
        const ZJ = {
          quit: JJ,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === ZJ && (this.pendingQuit = null, this.deps.onGameQuit(JJ), this.deps.capture("quit_context", JJ.properties, ZJ.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = ZJ
      }
      resolvePendingQuitAsSwitch() {
        const JJ = this.pendingQuit;
        null !== JJ && (clearTimeout(JJ.timer), this.pendingQuit = null, "string" === typeof JJ.quit.properties.game_name_with_variation && this.captureSwitch(JJ.quit))
      }
      captureSwitch(JJ) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: JJ.properties.game_name_with_variation,
          from_game_name: JJ.properties.game_name,
          after_death: JJ.reasons.includes("quit_after_death"),
          after_hitch: JJ.reasons.includes("quit_after_hitch")
        })
      }
    }
    var GZ = cJ(7587);
    class kZ {
      constructor(JJ) {
        this.replay = JJ, this.pointerLockThrottle = new BJ({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(JJ) {
        JJ.onUnboundKey((JJ => {
          this.onUnboundKey(JJ)
        })), JJ.onPointerLock((JJ => {
          const ZJ = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== ZJ && this.replay.capture("pointer_lock_changed", {
            locked: JJ,
            in_game: "inGame" === eZ.d.get("gameState"),
            menu_open: (0, iZ.l)(),
            suppressed_since_last: ZJ
          })
        })), nZ.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(JJ) {
        var ZJ, cJ;
        const eJ = (0, WZ.b)().gameNameWithVariation;
        eJ !== this.game && (this.flush(!1), this.game = eJ);
        const sJ = null !== (ZJ = (0, GZ.h)(JJ)) && void 0 !== ZJ ? ZJ : JJ;
        this.counts.set(sJ, (null !== (cJ = this.counts.get(sJ)) && void 0 !== cJ ? cJ : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(JJ) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const ZJ = (cJ = this.counts, [...cJ].sort(((JJ, ZJ) => ZJ[1] - JJ[1] || (JJ[0] < ZJ[0] ? -1 : 1))));
        var cJ;
        let eJ = 0;
        for (const [, nJ] of ZJ) eJ += nJ;
        const sJ = {
          key_counts: Object.fromEntries(ZJ),
          keys: ZJ.map((JJ => {
            let [ZJ] = JJ;
            return ZJ
          })).join(","),
          top_key: ZJ[0][0],
          presses: eJ,
          game_name: null === this.game ? null : (0, oJ.cc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), JJ ? this.replay.captureOnExit("unbound_keys", sJ) : this.replay.capture("unbound_keys", sJ)
      }
    }
    var dZ = cJ(150);

    function MZ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = dZ.j[JJ]) || void 0 === cJ ? void 0 : cJ.toLowerCase()) && void 0 !== ZJ ? ZJ : String(JJ)
    }
    class YZ {
      constructor(JJ, ZJ) {
        this.replay = JJ, this.quitContext = ZJ, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(JJ) {
        if (this.steps.has(JJ)) return;
        const ZJ = performance.now();
        this.steps.set(JJ, ZJ);
        const cJ = MZ(JJ);
        this.quitContext.noteLoadStep(cJ), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: cJ,
          step_number: JJ,
          ms_since_page_load: Math.round(ZJ),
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
        let JJ = null,
          ZJ = null;
        for (const [eJ, sJ] of [...this.steps].sort(((JJ, ZJ) => JJ[1] - ZJ[1]))) null !== ZJ && (null === JJ || sJ - ZJ > JJ.ms) && (JJ = {
          step: eJ,
          ms: sJ - ZJ
        }), ZJ = sJ;
        const cJ = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: cJ,
          slowest_load_step: null === JJ ? null : MZ(JJ.step),
          slowest_load_step_ms: null === JJ ? null : Math.round(JJ.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const uZ = ["keydown", "pointerdown", "touchstart"];
    class OZ {
      constructor(JJ) {
        this.replay = JJ, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(JJ) {
            var ZJ;
            let cJ = !1;
            const eJ = (ZJ, eJ, sJ) => {
              cJ || (cJ = !0, JJ(ZJ, eJ, sJ))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (ZJ = PerformanceObserver.supportedEntryTypes) && void 0 !== ZJ && ZJ.includes("first-input")) {
              const JJ = new PerformanceObserver((ZJ => {
                const [cJ] = ZJ.getEntries();
                JJ.disconnect(), eJ(cJ.name, cJ.startTime, !0)
              }));
              return void JJ.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const sJ = new AbortController,
              nJ = JJ => {
                sJ.abort(), eJ(JJ.type, JJ.timeStamp, !1)
              };
            for (const WJ of uZ) window.addEventListener(WJ, nJ, {
              capture: !0,
              passive: !0,
              signal: sJ.signal
            })
          }(((JJ, ZJ, cJ) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", JJ],
              ["ms_since_page_load", Math.round(ZJ)],
              ["buffered", cJ]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(JJ, ZJ) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", JJ],
          ["ms_since_playable", Math.round(performance.now() - ZJ)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const JJ = performance.getEntriesByType("navigation")[0],
          ZJ = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: JJ ? Math.round(JJ.responseStart) : null,
          first_contentful_paint_ms: ZJ ? Math.round(ZJ.startTime) : null,
          dom_content_loaded_ms: JJ ? Math.round(JJ.domContentLoadedEventEnd) : null,
          load_ms: JJ ? Math.round(JJ.loadEventEnd) : null,
          transfer_kb: JJ ? Math.round(JJ.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        })
      }
    }
    class KZ {
      constructor(JJ, ZJ) {
        this.replay = JJ, this.quitContext = ZJ, this.settings = eZ.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        nZ.j.subscribe("purchaseStarted", (JJ => {
          let {
            product: ZJ
          } = JJ;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: ZJ
          })
        })), nZ.j.subscribe("purchaseEnded", (JJ => {
          let {
            outcome: ZJ
          } = JJ;
          this.replay.capture("purchase_ended", {
            outcome: ZJ
          })
        })), nZ.j.subscribe("adRequested", (JJ => {
          let {
            adKind: ZJ,
            provider: cJ
          } = JJ;
          this.adRequest = {
            adKind: ZJ,
            provider: cJ,
            atMs: performance.now()
          }
        })), nZ.j.subscribe("appManagerUpdated|soundOnFromAd", (JJ => {
          JJ && null !== this.playingAd ? this.onAdFinished() : JJ || null !== this.playingAd || this.onAdStarted()
        })), nZ.j.subscribe("appManagerUpdated|clientEscMenuOptions", (JJ => {
          eZ.d.isApplyingDefaults ? this.settings = JJ : this.onSettingsChanged(JJ)
        }))
      }
      onAdStarted() {
        var JJ, ZJ;
        const cJ = performance.now(),
          eJ = null !== this.adRequest && cJ - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (JJ = null === eJ || void 0 === eJ ? void 0 : eJ.adKind) && void 0 !== JJ ? JJ : "unknown",
          provider: null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.provider) && void 0 !== ZJ ? ZJ : null,
          startedAtMs: cJ
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, cJ))
      }
      onAdFinished() {
        const JJ = performance.now(),
          ZJ = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(JJ), this.replay.capture("ad_finished", {
          ...this.adProperties(ZJ, JJ),
          ad_ms: Math.round(JJ - ZJ.startedAtMs)
        })
      }
      adProperties(JJ, ZJ) {
        return {
          ad_kind: JJ.ad_kind,
          provider: JJ.provider,
          minutes_since_page_load: Math.floor(ZJ / 6e4),
          in_game: "inGame" === eZ.d.get("gameState")
        }
      }
      onSettingsChanged(JJ) {
        Object.assign(this.pendingSettings, function(JJ, ZJ) {
          const cJ = {};
          for (const eJ of Object.keys(ZJ)) JJ[eJ] !== ZJ[eJ] && (cJ[eJ] = ZJ[eJ]);
          return cJ
        }(this.settings, JJ)), this.settings = JJ, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function lZ(JJ) {
      switch ((0, UJ.q)(JJ)) {
        case TJ.d.DISCORD_GUILD:
          return "discord_guild";
        case TJ.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, UJ.G)(JJ) ? "public" : "private"
      }
    }
    class NZ {
      constructor(JJ) {
        this.replay = JJ, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new OZ(JJ), this.leaves = new VZ({
          capture: (ZJ, cJ, eJ) => {
            void 0 === eJ ? JJ.capture(ZJ, cJ) : JJ.captureAt(ZJ, cJ, eJ)
          },
          captureOnExit: (ZJ, cJ, eJ) => {
            JJ.captureOnExit(ZJ, cJ, eJ)
          },
          onGameQuit: JJ => {
            let {
              reasons: ZJ,
              properties: cJ
            } = JJ;
            const eJ = cJ.game_name_with_variation;
            nZ.j.ph("sessionReplayGameQuit", {
              reasons: ZJ,
              gameName: "string" === typeof eJ ? eJ : null
            })
          },
          isMenuOpen: iZ.l,
          isJoinAbandoned: FZ.h,
          now: () => performance.now()
        }), this.joinLoad = new YZ(JJ, this.leaves.quitContext), this.flows = function(JJ, ZJ) {
          return new EZ(JJ, ZJ, {
            now: () => performance.now(),
            isTouchScreen: () => eZ.d.get("isTouchScreen"),
            getInputDevice: () => eZ.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: JJ => {
              nZ.j.ph("sessionReplayStayProgress", JJ)
            }
          })
        }(JJ, this.leaves.quitContext), this.health = new tZ(JJ, this.leaves.quitContext, this.flows)
      }
      start() {
        const JJ = (0, hZ.d)(),
          ZJ = new kZ(this.replay);
        null !== JJ && ZJ.start(JJ), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const cJ = eZ.d.get("gameState");
        "inGame" === cJ ? this.joinConnectedGame() : "loadingScreen" !== cJ && "findingLobby" !== cJ || this.leaves.joinStarted(), this.subscribeToGameFlow(), new KZ(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, PZ.A)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.xI()
        }), 1e3), window.addEventListener("pagehide", (() => {
          ZJ.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (JJ => {
          JJ.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const JJ = JJ => {
          var ZJ, cJ;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(JJ.timeStamp), this.flows.input();
          const eJ = null !== (ZJ = null === (cJ = this.flows.stay) || void 0 === cJ ? void 0 : cJ.playableAtMs) && void 0 !== ZJ ? ZJ : null;
          this.pageEvents.firstInGameInputSent || null === eJ || this.pageEvents.onFirstInGameInput(JJ.type, eJ)
        };
        for (const ZJ of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(ZJ, JJ, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        nZ.j.subscribe("joinedGame", (JJ => {
          let {
            gameNameWithVariation: ZJ,
            lobbyName: cJ
          } = JJ;
          (0, FZ.h)() || this.onJoinedGame(ZJ, cJ)
        })), nZ.j.subscribe("leaveGame", (() => {
          var JJ, ZJ;
          const cJ = null !== (JJ = null === (ZJ = this.flows.stay) || void 0 === ZJ ? void 0 : ZJ.name) && void 0 !== JJ ? JJ : null;
          this.onLeftGame(), this.leaves.gameLeft(cJ)
        })), nZ.j.subscribe("replayViewer|replayLoaded", (() => {
          const JJ = this.flows.stay;
          null !== JJ && (this.onLeftGame(), this.leaves.gameReplayOpened(JJ.name))
        })), nZ.j.subscribe("matchmakeAndPlayStepCompleted", (JJ => {
          let {
            step: ZJ
          } = JJ;
          this.joinLoad.stepCompleted(ZJ)
        })), nZ.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), nZ.j.subscribe("joinFailed", (JJ => {
          let {
            step: ZJ,
            severity: cJ
          } = JJ;
          this.leaves.joinFailed({
            step: ZJ,
            severity: cJ,
            game_name_with_variation: (0, WZ.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), nZ.j.subscribe("kickedForAfk", (() => {
          var JJ, ZJ;
          this.leaves.kickedForAfk(null !== (JJ = null === (ZJ = this.flows.stay) || void 0 === ZJ ? void 0 : ZJ.name) && void 0 !== JJ ? JJ : null)
        })), nZ.j.subscribe("unwantedLeftGame", (JJ => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: JJ.reason,
            can_reconnect: JJ.canReconnect,
            automatically_reconnect: JJ.automaticallyReconnect,
            requires_refresh: JJ.requiresRefresh
          })
        })), nZ.j.subscribe("appManagerUpdated|gameState", (JJ => {
          "loadingScreen" === JJ ? this.leaves.joinStarted() : "findingLobby" === JJ ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: eZ.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === JJ ? this.onPlayable() : "landingPage" === JJ && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), nZ.j.subscribe("appManagerUpdated|gameEntrySource", (JJ => {
          "autoReconnect" !== JJ && "manualReconnect" !== JJ || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === JJ
          })
        })), nZ.j.subscribe("sessionReplayPlayerKill", (JJ => {
          let {
            killstreak: ZJ
          } = JJ;
          this.replay.capture("player_kill", {
            killstreak: ZJ
          })
        }))
      }
      onPlayable() {
        (0, FZ.h)() || (0, WZ.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, WZ.d)()) return;
        const {
          gameNameWithVariation: JJ,
          lobbyName: ZJ
        } = (0, WZ.b)();
        null !== JJ && null !== ZJ ? this.onJoinedGame(JJ, ZJ) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(JJ, ZJ) {
        this.replay.takeFullSnapshot();
        const cJ = (0, UJ.G)(ZJ),
          eJ = eZ.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, JJ, "autoReconnect" === eJ || "manualReconnect" === eJ), "inGame" === eZ.d.get("gameState") && this.flows.gamePlayable();
        const sJ = xZ.clientSidePartyStateManager.getPartyInformation(),
          nJ = {
            game_name: (0, oJ.cc)(JJ),
            game_name_with_variation: JJ,
            game_number: this.gamesJoined,
            game_analytics_id: (0, JZ.g)(JJ, cJ),
            is_custom_game: (0, ZZ.k)(JJ),
            lobby_type: lZ(ZJ),
            in_party: null !== sJ,
            party_size: null === sJ ? 0 : sJ.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(JJ, nJ), this.replay.capture("game_joined", {
          ...nJ,
          entry_source: eJ
        }), this.replay.capture("$screen", {
          $screen_name: nJ.is_custom_game ? `custom: ${nJ.game_analytics_id}` : nJ.game_name
        }), this.subscribeToDeaths(JJ)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const JJ = this.flows.stay;
        null !== JJ && (this.replay.capture("game_left", {
          game_name_with_variation: JJ.name,
          duration_ms: Date.now() - JJ.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(JJ) {
        this.unsubscribeDeaths();
        let ZJ = !0;
        this.unsubscribeDeaths = sZ.gameBridge.subscribe("localPlayerAliveSet", (cJ => {
          const sJ = ZJ && !cJ;
          if (ZJ = cJ, sJ) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [ZJ, cJ, sJ] = sZ.gameBridge.lookup("localPos", null), nJ = {
              x: Math.round(ZJ),
              y: Math.round(cJ),
              z: Math.round(sJ)
            }, WJ = this.flows.stay, PJ = null === WJ ? {} : {
              death_number: ++WJ.deaths,
              seconds_since_join: Math.round((Date.now() - WJ.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...nJ,
              game_name_with_variation: JJ,
              ...PJ
            }), this.replay.addReplayMarker(eJ.k.death, nJ)
          }
        }))
      }
      xI() {
        this.health.attachToRender();
        const JJ = performance.now(),
          ZJ = JJ - this.lastTickMs,
          cJ = ZJ <= 5e3,
          sJ = this.flows.stay;
        if (null !== sJ && null !== sJ.playableAtMs && !document.hidden && cJ && sJ.visiblePlayedMs < 6e4 && (sJ.visiblePlayedMs += ZJ, sJ.visiblePlayedMs >= 6e4)) {
          const ZJ = Math.round(JJ);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: sJ.name,
            ms_since_page_load: ZJ,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: ZJ
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.rh();
        const nJ = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(nJ && cJ && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ZJ : null);
        const WJ = nJ ? cZ.c.getLastColyseusPingMs() : null;
        null !== WJ && this.replay.addPingSample(WJ), this.framesThisTick = 0, this.lastTickMs = JJ, this.ticks++, this.ticks % 2 === 0 && (nJ && this.inputSinceActiveMarker && this.replay.addReplayMarker(eJ.k.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue(this.ticks, 30)
      }
    }
    var yZ = cJ(1229),
      DZ = cJ(1215),
      BZ = cJ(41428);

    function rZ(JJ) {
      return JJ.length + 64
    }
    async function mZ() {
      return new Response("{}")
    }

    function fZ(JJ, ZJ, cJ) {
      return BZ.c.fetch(JJ, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: ZJ,
        signal: (0, yZ.n)(3e4)
      }, cJ)
    }
    class XZ {
      constructor(JJ) {
        var ZJ, cJ, eJ;
        let sJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = JJ, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ZJ = sJ.url) && void 0 !== ZJ ? ZJ : `${DZ.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (cJ = sJ.post) && void 0 !== cJ ? cJ : fZ, this.isHidden = null !== (eJ = sJ.isHidden) && void 0 !== eJ ? eJ : () => "hidden" === document.visibilityState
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
      add(JJ) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const ZJ = function(JJ) {
            const ZJ = {
              ...JJ.properties
            };
            return void 0 !== JJ.$set && (ZJ.$set = {
              ...JJ.properties.$set,
              ...JJ.$set
            }), void 0 !== JJ.$set_once && (ZJ.$set_once = {
              ...JJ.$set_once,
              ...JJ.properties.$set_once
            }), void 0 !== JJ.$unset && (ZJ.$unset = JJ.$unset), {
              uuid: JJ.uuid,
              event: JJ.event,
              timestampMs: JJ.timestamp.getTime(),
              properties: JSON.stringify(ZJ)
            }
          }(JJ),
          cJ = (0, BZ.e)(JSON.stringify(ZJ));
        ZJ.properties.length > 32768 || ZJ.event.length > 64 || rZ(this.uploadToken) + cJ > 102400 ? console.warn(`Session replay timeline event ${ZJ.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: ZJ,
          bytes: cJ,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((JJ, ZJ) => JJ.event.timestampMs - ZJ.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const JJ = this.takeBatch();
          this.refusedTokens.has(JJ.uploadToken) || this.send(JJ)
        }
      }
      trimToCap() {
        let JJ = this.retries.length + this.queue.length - 1e3;
        if (JJ <= 0) return void(this.overflowWarned = !1);
        const ZJ = Math.min(JJ, this.retries.length);
        this.retries.splice(0, ZJ), JJ -= ZJ, this.queue.splice(0, JJ), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const JJ = this.queue.shift(),
          ZJ = [JJ];
        let cJ = rZ(JJ.uploadToken) + JJ.bytes;
        for (; this.queue.length > 0 && ZJ.length < 100 && this.queue[0].uploadToken === JJ.uploadToken && cJ + this.queue[0].bytes <= 32768;) {
          const JJ = this.queue.shift();
          ZJ.push(JJ), cJ += JJ.bytes
        }
        return {
          uploadToken: JJ.uploadToken,
          events: ZJ
        }
      }
      async send(JJ) {
        const ZJ = await this.sendOnce(JJ);
        if ("refused" === ZJ && this.refusedTokens.add(JJ.uploadToken), "retryLater" !== ZJ) return;
        const cJ = JJ.events.filter((JJ => ++JJ.attempts < 3));
        cJ.length < JJ.events.length && console.error(`Session replay timeline: dropped ${JJ.events.length-cJ.length} events after 3 attempts.`), this.retries.push(...cJ), this.trimToCap()
      }
      async sendOnce(JJ) {
        const ZJ = {
            uploadToken: JJ.uploadToken,
            sentAtMs: Date.now(),
            events: JJ.events.map((JJ => JJ.event))
          },
          cJ = JSON.stringify(ZJ);
        let eJ, sJ = null;
        try {
          eJ = await this.post(this.url, cJ, (0, BZ.e)(cJ)), eJ.ok && (sJ = await eJ.json())
        } catch (nJ) {
          return console.warn("Session replay timeline upload failed.", nJ), "retryLater"
        }
        return null === sJ ? 408 === eJ.status || 429 === eJ.status || eJ.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${eJ.status}; dropped ${JJ.events.length} events.`), "dropped") : "rejected" in sJ ? sJ.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${sJ.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var UZ = cJ(41447),
      TZ = cJ(5513),
      oZ = cJ(1334);
    class Jc {
      constructor(JJ) {
        var ZJ;
        this.tags = new XJ, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: cJ
        } = JJ;
        this.onDomBatch = JJ.onDomBatch;
        const WJ = null !== JJ.onDomBatch;
        WJ && this.patchRecorder(), this.timeline = new XZ(cJ.uploadToken, JJ.dryRun ? {
            post: mZ
          } : {}), this.timeline.start(),
          function(JJ) {
            const ZJ = {
                supportedCompression: [sJ.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              cJ = window;
            cJ._POSTHOG_REMOTE_CONFIG = {
              ...cJ._POSTHOG_REMOTE_CONFIG,
              [JJ]: {
                config: ZJ
              }
            }
          }(JJ.posthog.projectApiKey), sJ.e.init(JJ.posthog.projectApiKey, YJ({
            apiHost: JJ.posthog.apiHost,
            recordingId: cJ.recordingId,
            recordDom: WJ,
            ownOrigins: [window.location.origin, new URL(DZ.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: cJ.anonymised,
            showsChat: (0, eJ.x)(cJ),
            allowAutomatedBrowsers: (0, TZ.d)((0, TZ.h)(), !1),
            onTimelineEvent: JJ => {
              this.timeline.add(JJ), "$pageview" === JJ.event && JJ.properties.$current_url && this.addReplayMarker("$pageview", {
                href: JJ.properties.$current_url
              })
            },
            onDomBatch: JJ => {
              this.takeDomBatch(JJ)
            }
          })), WJ && sJ.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = cJ.recordingId, sJ.e.onSessionId((JJ => {
            JJ !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${JJ} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(JJ, ZJ) {
            const {
              recording: cJ
            } = JJ, eJ = {
              ...cJ.tags,
              site_used: KJ.siteUsed,
              subsite_used: null !== KJ.subsiteUsed && void 0 !== KJ.subsiteUsed ? KJ.subsiteUsed : "",
              is_iframed: KJ.isIframed,
              entry_path: location.pathname,
              ...lJ(),
              ...yJ(cJ, ZJ),
              client_build: OJ.d
            };
            sJ.e.register(eJ), null !== JJ.videoStatus && sJ.e.register({
              replay_video_status: JJ.videoStatus
            }), sJ.e.setPersonProperties(eJ, {
              ...DJ("initial_", eJ),
              ...NJ(cJ)
            })
          }(JJ, WJ), this.fpsMonitor = new nJ.e({
            onEpisodeStarted: JJ => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(JJ)
              }), nZ.j.ph("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: JJ => {
              this.capture("low_fps_episode", {
                duration_ms: JJ.durationMs,
                min_fps: JJ.minFps,
                avg_fps: JJ.avgFps
              }), nZ.j.ph("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new mJ({
            dashboardHost: null !== (ZJ = JJ.posthog.dashboardHost) && void 0 !== ZJ ? ZJ : JJ.posthog.apiHost,
            recordingId: cJ.recordingId,
            getSessionId: () => sJ.e.get_session_id(),
            domRecorded: WJ,
            captureError: (JJ, ZJ) => {
              this.captureClientError("logged", JJ, ZJ)
            }
          }), (0, oZ.annotateLoggedErrors)(((JJ, ZJ) => this.errorLogLink.annotate(JJ, ZJ))), new NZ(this).start()
      }
      capture(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        sJ.e.capture(JJ, ZJ)
      }
      captureAt(JJ, ZJ, cJ) {
        sJ.e.capture(JJ, ZJ, {
          timestamp: new Date(cJ)
        })
      }
      captureOnExit(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        sJ.e.capture(JJ, ZJ, {
          timestamp: new Date(cJ)
        })
      }
      captureClientError(JJ, ZJ, cJ) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: JJ,
          message: qJ(ZJ).slice(0, 300),
          source: null,
          error_name: null,
          ...cJ
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const JJ = performance.now() + 1500,
          ZJ = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= JJ) && clearInterval(ZJ)
          }), 100)
      }
      setVideoStatus(JJ, ZJ) {
        sJ.e.register({
          replay_video_status: JJ
        });
        const cJ = "stopped_cellular" === JJ ? "cellular" : "stopped_error" === JJ ? "error" : null;
        null !== cJ && (this.capture("replay_video_stopped", {
          reason: cJ,
          detail: null === ZJ ? null : qJ(ZJ).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: cJ
        }))
      }
      stopDomRecording() {
        sJ.e.stopSessionRecording(), sJ.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), sJ.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(JJ) {
        null !== this.onDomBatch ? this.onDomBatch(JJ) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var JJ;
        return !(null === (JJ = sJ.e.sessionRecording) || void 0 === JJ || !JJ.started) && (uJ().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const JJ = uJ().rrwebPlugins,
            ZJ = JJ.getRecordConsolePlugin;
          JJ.getRecordConsolePlugin = () => ZJ({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const JJ = uJ().rrweb.record,
          ZJ = JJ.takeFullSnapshot;
        JJ.takeFullSnapshot = JJ => {
          ZJ(JJ), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(eJ.k.clock, {
          epochMs: (0, UZ.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      markClockIfDue(JJ, ZJ) {
        this.clockMarked && JJ % ZJ !== 0 || this.markClock()
      }
      addReplayMarker(JJ) {
        var ZJ, cJ;
        let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || sJ.e.sessionRecordingStarted()) && null !== (ZJ = null === (cJ = sJ.e.sessionRecording) || void 0 === cJ ? void 0 : cJ.tryAddCustomEvent(JJ, eJ)) && void 0 !== ZJ && ZJ
      }
      gameJoined(JJ, ZJ) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(ZJ), sJ.e.register(ZJ), this.firstGameJoined || (this.firstGameJoined = !0, sJ.e.setPersonProperties(void 0, {
          first_game_ever: ZJ.game_name,
          first_game_ever_with_variation: ZJ.game_name_with_variation,
          first_game_ever_analytics_id: ZJ.game_analytics_id
        })), this.tags.gameJoined(JJ, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(JJ) {
        this.tags.setFlag(JJ) && this.updateTags()
      }
      addHitch(JJ) {
        this.tags.addHitch(JJ) && this.updateTags()
      }
      setSessionProperties(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        sJ.e.register(JJ), ZJ && sJ.e.setPersonProperties(JJ)
      }
      addPingSample(JJ) {
        this.tags.addPingSample(JJ) && this.updateTags()
      }
      addFpsSample(JJ) {
        this.fpsMonitor.addSample(JJ, Date.now());
        const ZJ = this.fpsMonitor.getTags();
        null !== ZJ && (this.tags.setFpsTags(ZJ), this.updateTags())
      }
      addUnboundKeyPresses(JJ) {
        this.tags.addUnboundKeyPresses(JJ), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const JJ = this.tags.toProperties(),
          ZJ = JSON.stringify(JJ);
        ZJ !== this.lastTagsJson && (this.lastTagsJson = ZJ, sJ.e.register(JJ), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, sJ.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const JJ of this.gameContextKeys) sJ.e.unregister(JJ);
        this.gameContextKeys = []
      }
    }
  },
  41447: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    const eJ = 20;
    let sJ = Date.now() - performance.now();

    function nJ() {
      const JJ = performance.now(),
        ZJ = Date.now();
      return Math.abs(ZJ - (JJ + sJ)) > eJ && (sJ = ZJ - JJ), JJ + sJ
    }
  },
  41428: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      c: () => nJ,
      e: () => sJ
    });
    const eJ = 32768;

    function sJ(JJ) {
      return (new TextEncoder).encode(JJ).byteLength
    }
    const nJ = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(JJ, ZJ, cJ, eJ) {
        if (this.inFlightBytes + cJ > 49152) return await fetch(JJ, ZJ);
        this.inFlightBytes += cJ, this.countLabel(eJ, 1);
        const sJ = () => {
          this.inFlightBytes -= cJ, this.countLabel(eJ, -1)
        };
        let nJ;
        try {
          nJ = await fetch(JJ, {
            ...ZJ,
            keepalive: !0
          })
        } catch (PJ) {
          var WJ;
          if (sJ(), null !== (WJ = ZJ.signal) && void 0 !== WJ && WJ.aborted) throw PJ;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", PJ), await fetch(JJ, ZJ)
        }
        return sJ(), nJ
      }
      isInFlight(JJ) {
        var ZJ;
        return (null !== (ZJ = this.inFlightLabels.get(JJ)) && void 0 !== ZJ ? ZJ : 0) > 0
      }
      sendBeacon(JJ, ZJ) {
        const cJ = sJ(ZJ);
        return !(this.inFlightBytes + cJ > 57344) && this.beaconSent(navigator.sendBeacon(JJ, new Blob([ZJ], {
          type: "text/plain"
        })), cJ)
      }
      sendUploadBeacon(JJ, ZJ, cJ) {
        return !(this.inFlightBytes + cJ > 40960) && this.beaconSent(navigator.sendBeacon(JJ, ZJ), cJ)
      }
      countLabel(JJ, ZJ) {
        var cJ;
        void 0 !== JJ && this.inFlightLabels.set(JJ, (null !== (cJ = this.inFlightLabels.get(JJ)) && void 0 !== cJ ? cJ : 0) + ZJ)
      }
      beaconSent(JJ, ZJ) {
        return JJ && (this.inFlightBytes += ZJ, setTimeout((() => {
          this.inFlightBytes -= ZJ
        }), 1e4)), JJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);