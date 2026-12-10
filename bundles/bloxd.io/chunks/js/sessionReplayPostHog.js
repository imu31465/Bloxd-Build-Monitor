export const id = 68;
export const ids = [68];
export const modules = {
  44327: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ReplayPostHog: () => Le
    });
    var tN = eN(5211),
      ON = eN(44336),
      VN = eN(44315);
    class uN {
      constructor(NN) {
        this.replay = NN, this.unsent = []
      }
      add(NN, nN) {
        this.unsent.push({
          tag: NN,
          payload: nN
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const KN = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      HN = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      FN = "redacted",
      fN = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      rN = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      dN = /\/play\//i,
      LN = /lobby|party/i;

    function BN(NN) {
      try {
        return decodeURIComponent(NN)
      } catch {
        return null
      }
    }

    function jN(NN) {
      const nN = NN.includes("%") ? BN(NN) : null;
      if (null === nN || nN === NN) return NN;
      let eN = TN(`?${nN}`).slice(1);
      return eN === nN && (eN = jN(nN)), eN === nN ? NN : encodeURIComponent(eN)
    }

    function TN(NN) {
      return NN.includes("=") || dN.test(NN) ? NN.replace(fN, ((NN, nN, eN, tN) => {
        var ON;
        const VN = (null !== (ON = BN(eN)) && void 0 !== ON ? ON : eN).toLowerCase();
        if (KN.has(VN)) return `${nN}${eN}=${FN}`;
        if (HN.has(VN) && "" !== tN) return `${nN}${eN}=<masked>`;
        const uN = jN(tN);
        return uN === tN ? NN : `${nN}${eN}=${uN}`
      })).replace(rN, `$1${FN}`) : NN
    }
    const hN = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function RN(NN, nN) {
      return hN.has(NN.toLowerCase()) ? TN(nN) : nN
    }

    function XN(NN) {
      return LN.test(NN) ? FN : TN(NN)
    }

    function YN(NN) {
      if (NN)
        for (const [nN, eN] of Object.entries(NN)) "string" === typeof eN && (NN[nN] = TN(eN))
    }

    function gN(NN) {
      var nN;
      Array.isArray(NN.payload) && (NN.payload = (nN = NN.payload).some((NN => "string" === typeof NN && LN.test(NN))) ? [JSON.stringify(FN)] : nN.map((NN => "string" === typeof NN ? TN(NN) : NN))), Array.isArray(NN.trace) && (NN.trace = NN.trace.map((NN => "string" === typeof NN ? TN(NN) : NN)))
    }

    function JN(NN) {
      if (null === NN) return null;
      const nN = NN.properties.$snapshot_data;
      return YN(NN.properties), YN(NN.properties.$set), YN(NN.properties.$set_once), YN(NN.$set), YN(NN.$set_once),
        function(NN) {
          if (Array.isArray(NN))
            for (const nN of NN) {
              const NN = null === nN || void 0 === nN ? void 0 : nN.data;
              if (!NN || "object" !== typeof NN) continue;
              "string" === typeof NN.href && (NN.href = TN(NN.href));
              const eN = NN.payload;
              eN && "object" === typeof eN && (nN.type === tN.b.Plugin && "string" === typeof NN.plugin && NN.plugin.includes("console") ? gN(eN) : YN(eN))
            }
        }(nN), NN
    }
    const iN = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      wN = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ZN = new Set(["data-pad-key", "data-pad-repeat"]),
      bN = new Set(["href", "src", "srcset", "xlink:href"]),
      GN = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      sN = "img, picture, video";

    function cN(NN, nN, eN) {
      const tN = NN.toLowerCase();
      return "style" === tN ? nN.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : bN.has(tN) && "A" !== eN.tagName ? RN(NN, nN) : iN.has(tN) || wN.has(tN) || tN.startsWith("data-pad-") && !ZN.has(tN) ? nN : nN.replace(/\S/g, "*")
    }

    function oN(NN) {
      if (!/^(https?:\/\/|\/)/i.test(NN)) return NN;
      let nN;
      try {
        nN = new URL(NN, "https://bloxd.invalid")
      } catch {
        return NN
      }
      const [eN = "", ...tN] = nN.pathname.split("/").slice(1), ON = `/${eN}${tN.some((NN=>""!==NN))?"/*":""}`;
      return NN.startsWith("/") ? ON : `${nN.origin}${ON}`
    }

    function yN(NN) {
      if (NN)
        for (const [nN, eN] of Object.entries(NN)) GN.has(nN) ? delete NN[nN] : "string" === typeof eN && (NN[nN] = oN(eN))
    }

    function CN(NN) {
      ! function(NN) {
        if (Array.isArray(NN))
          for (const nN of NN) {
            const NN = null === nN || void 0 === nN ? void 0 : nN.data;
            NN && "object" === typeof NN && ("string" === typeof NN.href && (NN.href = oN(NN.href)), NN.payload && "object" === typeof NN.payload && yN(NN.payload))
          }
      }(NN.properties.$snapshot_data), yN(NN.properties), "$screen" === NN.event && String(NN.properties.$screen_name).startsWith("custom: ") && (NN.properties.$screen_name = `custom: ${String(NN.properties.game_analytics_id)}`), yN(NN.properties.$set), yN(NN.properties.$set_once), yN(NN.$set), yN(NN.$set_once)
    }
    const MN = tN.f.map((NN => `.${NN}`)).join(", "),
      DN = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      pN = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function vN(NN, nN) {
      return null !== nN && void 0 !== nN && nN.closest(MN) ? NN : NN.replace(/\S/g, "*")
    }

    function IN(NN) {
      const nN = function(NN) {
        return NN.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...DN, sN].join(", "),
            maskTextSelector: "*",
            maskTextFn: NN.showsChat ? vN : null,
            maskAttributeFn: cN
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...DN, (nN = NN.ownOrigins, `img[src^="http"]${nN.map((NN=>`:not([src^="${NN}/"])`)).join("")}`)].join(", "),
            maskTextSelector: NN.showsChat ? pN : `${pN}, ${MN}`,
            maskAttributeFn: RN
          }
        };
        var nN
      }(NN);
      return {
        api_host: NN.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: NN.recordingId,
          isIdentifiedID: !1,
          sessionID: NN.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...HN],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: NN.allowAutomatedBrowsers,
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
        enable_recording_console_log: nN.enable_recording_console_log,
        before_send: nN => {
          const eN = JN(nN);
          return null === eN || (NN.anonymised && CN(eN), "$snapshot" === eN.event ? function(NN, nN) {
            const {
              $snapshot_data: eN,
              $window_id: tN
            } = NN.properties;
            try {
              nN({
                windowId: tN,
                events: eN
              })
            } catch (ON) {
              console.error("Session replay couldn't take a page recording batch.", ON)
            }
          }(eN, NN.onDomBatch) : NN.onTimelineEvent(eN)), null
        },
        disable_session_recording: !NN.recordDom,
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
          ...nN.session_recording
        }
      }
    }

    function SN() {
      return window.__PosthogExtensions__
    }
    var kN = eN(748),
      UN = eN(817);

    function QN() {
      var NN;
      const nN = navigator,
        eN = new Date;
      return {
        local_hour: eN.getHours(),
        local_weekday: eN.getDay(),
        ...nN.hardwareConcurrency ? {
          cpu_cores: nN.hardwareConcurrency
        } : {},
        ...nN.deviceMemory ? {
          device_memory_gb: nN.deviceMemory
        } : {},
        ...null !== (NN = nN.connection) && void 0 !== NN && NN.effectiveType ? {
          network_type: nN.connection.effectiveType
        } : {}
      }
    }

    function lN(NN) {
      var nN;
      const eN = NN.tags;
      return {
        panel_entry_reason: null !== (nN = eN.recording_reason) && void 0 !== nN ? nN : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === eN.sample_rate ? {} : {
          panel_entry_sample_rate: eN.sample_rate
        }
      }
    }

    function xN(NN, nN) {
      return {
        recording_id: NN.recordingId,
        recording_scopes: NN.scopes.join(","),
        dom_recorded: nN
      }
    }

    function aN(NN, nN) {
      const eN = {};
      for (const [tN, ON] of Object.entries(nN)) eN[`${NN}${tN}`] = ON;
      return eN
    }
    var PN = eN(1079),
      EN = eN(6746);
    class mN {
      constructor(NN) {
        this.options = NN, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(NN, nN) {
        this.evictExpired(NN, nN);
        let eN = this.buckets.get(NN);
        var tN, ON;
        (void 0 === eN || nN - eN.startMs >= this.options.windowMs) && (eN = {
          startMs: nN,
          count: 0,
          suppressed: null !== (tN = null === (ON = eN) || void 0 === ON ? void 0 : ON.suppressed) && void 0 !== tN ? tN : 0
        }, this.buckets.set(NN, eN));
        if (eN.count >= this.options.maxPerWindow) return eN.suppressed++, null;
        eN.count++;
        const VN = eN.suppressed;
        return eN.suppressed = 0, VN
      }
      evictExpired(NN, nN) {
        if (!(nN - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = nN;
          for (const [eN, tN] of this.buckets) {
            const ON = (nN - tN.startMs) / this.options.windowMs;
            eN !== NN && ON >= (0 === tN.suppressed ? 1 : 10) && this.buckets.delete(eN)
          }
        }
      }
    }

    function WN(NN, nN, eN) {
      const tN = new URL(NN);
      return tN.pathname = `${tN.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(nN)}`, tN.searchParams.set("timestamp", String(Math.round(eN - 5e3))), tN.toString()
    }
    class zN {
      constructor(NN) {
        this.options = NN, this.throttle = new mN({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(NN, nN) {
        const eN = Date.now(),
          tN = this.throttle.allow("logged", eN);
        var ON;
        null !== tN && this.options.captureError(NN.message || NN.name, {
          error_name: NN.name || null,
          error_fingerprint: null !== (ON = nN.fingerprint) && void 0 !== ON ? ON : null,
          suppressed_since_last: tN
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: WN(this.options.dashboardHost, this.options.getSessionId(), eN)
          } : {}
        }
      }
    }

    function qN(NN) {
      return NN < 50 ? "<50" : NN < 100 ? "50-100" : NN < 200 ? "100-200" : NN < 400 ? "200-400" : "400+"
    }
    class AN {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(NN, nN) {
        this.gamesJoined.includes(NN) || this.gamesJoined.push(NN), null === this.firstGame && (this.firstGame = {
          joinedAtMs: nN,
          leftAtMs: null
        })
      }
      gameLeft(NN) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = NN)
      }
      setFlag(NN) {
        return !this.flags.has(NN) && (this.flags.add(NN), !0)
      }
      setFpsTags(NN) {
        this.fpsTags = NN
      }
      addHitch(NN) {
        return !(NN <= this.maxHitchMs) && (this.maxHitchMs = NN, !0)
      }
      addPingSample(NN) {
        const nN = this.pingTags();
        this.pingSumMs += NN, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, NN);
        const eN = this.pingTags();
        return (null === nN || void 0 === nN ? void 0 : nN.ping_avg_bucket) !== (null === eN || void 0 === eN ? void 0 : eN.ping_avg_bucket) || (null === nN || void 0 === nN ? void 0 : nN.ping_max_bucket) !== (null === eN || void 0 === eN ? void 0 : eN.ping_max_bucket)
      }
      addUnboundKeyPresses(NN) {
        for (const [eN, tN] of NN) {
          var nN;
          this.unboundKeyPresses.set(eN, (null !== (nN = this.unboundKeyPresses.get(eN)) && void 0 !== nN ? nN : 0) + tN)
        }
      }
      setPointerDevice(NN) {
        const nN = NN !== this.pointerDevice;
        return this.pointerDevice = NN, nN
      }
      toProperties() {
        var NN;
        let nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (NN = this.gamesJoined[0]) && void 0 !== NN ? NN : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(nN),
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
        let NN = 0,
          nN = "",
          eN = 0;
        for (const [tN, ON] of this.unboundKeyPresses) NN += ON, (ON > eN || ON === eN && tN < nN) && (nN = tN, eN = ON);
        return {
          unbound_key_presses: NN,
          top_unbound_key: nN
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: qN(this.pingSumMs / this.pingSamples),
          ping_max_bucket: qN(this.maxPingMs)
        }
      }
      isQuickQuit(NN) {
        var nN;
        if (null === this.firstGame) return !1;
        const eN = null !== (nN = this.firstGame.leftAtMs) && void 0 !== nN ? nN : NN;
        return null !== eN && eN - this.firstGame.joinedAtMs < tN.q
      }
    }
    var Nn = eN(423),
      nn = eN(762),
      en = eN(448),
      tn = eN(1329),
      On = eN(757),
      Vn = eN(5244),
      un = eN(21),
      Kn = eN(2428),
      Hn = eN(27),
      Fn = eN(1650),
      fn = eN(1542),
      rn = eN(1871),
      dn = eN(2797),
      Ln = eN(2004),
      Bn = eN(44294),
      jn = eN(125),
      Tn = eN(44289),
      hn = eN(1568);
    class Rn {
      constructor(NN, nN, eN) {
        this.replay = NN, this.quitContext = nN, this.flows = eN, this.errorThrottle = new mN({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new mN({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (NN => {
            const nN = NN.error;
            this.captureError("error", NN.message, NN.filename ? `${NN.filename}:${NN.lineno}:${NN.colno}` : null, nN instanceof Error ? nN.name : null, (0, Tn.b)(NN))
          })), window.addEventListener("unhandledrejection", (NN => {
            const nN = NN.reason;
            this.captureError("unhandled_rejection", nN instanceof Error ? nN.message : String(nN), null, nN instanceof Error ? nN.name : null, (0, Tn.b)(NN))
          })), Hn.k.subscribe("unrecoverableError", (NN => {
            this.captureError("unrecoverable", NN, null, null, !0)
          })),
          function(NN) {
            var nN, eN;
            if ("undefined" === typeof PerformanceObserver || null === (nN = null === (eN = PerformanceObserver.supportedEntryTypes) || void 0 === eN ? void 0 : eN.includes("long-animation-frame")) || void 0 === nN || !nN) return;
            let tN = null;
            new PerformanceObserver((nN => {
              for (const VN of nN.getEntries()) {
                var eN, ON;
                const nN = VN,
                  uN = !(null !== tN && nN.startTime - tN.endMs < 50) || nN.duration >= 3 * (null !== (eN = null === (ON = tN) || void 0 === ON ? void 0 : ON.durationMs) && void 0 !== eN ? eN : 0);
                tN = {
                  endMs: nN.startTime + nN.duration,
                  durationMs: nN.duration
                }, !document.hidden && nN.duration >= 100 && uN && NN({
                  frameMs: nN.duration,
                  mainThreadMs: (0, hn.n)(nN)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((NN => {
            this.onFrameHitch(NN)
          }))
      }
      attachToRender() {
        var NN;
        if (this.attachedToRender) return;
        const nN = (0, fn.W)().gameRender();
        if (null === nN) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", nN.renderer],
          ["gpu_vendor", (0, jn.getGpuVendor)()]
        ]));
        const eN = null !== (NN = nN.contextEvents) && void 0 !== NN ? NN : nN.canvas;
        eN.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), eN.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(NN, nN, eN, ON, VN) {
        const uN = XN(nN).slice(0, 300);
        VN && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const KN = this.errorThrottle.allow(`${NN}:${uN}`, Date.now());
        null !== KN && (this.replay.captureClientError(NN, uN, {
          source: eN,
          error_name: ON,
          suppressed_since_last: KN
        }), this.replay.addReplayMarker(tN.m.error, {
          kind: NN,
          message: uN
        }))
      }
      onFrameHitch(NN) {
        let {
          frameMs: nN,
          mainThreadMs: eN
        } = NN;
        const tN = this.flows.stay;
        if (null === tN || null === tN.playableAtMs || performance.now() - tN.playableAtMs < 2e3) return;
        (0, Ln.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(nN));
        const ON = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== ON && this.replay.capture("frame_hitch", {
          uK: Math.round(nN),
          main_thread_ms: Math.round(eN),
          game_name_with_variation: tN.name,
          suppressed_since_last: ON
        })
      }
    }
    var Xn = eN(8989),
      Yn = eN(435);
    class gn {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = NN, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === nN ? 1 / 0 : NN.indexOf(nN)
      }
      reach(NN) {
        const nN = this.steps.indexOf(NN);
        if (nN > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, nN), null;
        const eN = nN === this.gateIndex ? Math.max(nN, this.heldIndex) : nN;
        return eN <= this.furthestIndex ? null : (this.furthestIndex = eN, eN)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Jn = {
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
    class wn {
      constructor(NN) {
        this.threshold = NN, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(NN) {
        const {
          count: nN,
          windowMs: eN
        } = this.threshold;
        if (!this.armed && NN - this.lastAtMs >= eN && (this.armed = !0), this.lastAtMs = NN, !this.armed) return !1;
        for (this.times.push(NN); this.times.length > 0 && NN - this.times[0] >= eN;) this.times.shift();
        return !(this.times.length < nN) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Zn {
      constructor(NN) {
        this.onSignal = NN, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [nN, eN] of Object.entries(Jn)) this.bursts.set(nN, new wn(eN))
      }
      note(NN, nN) {
        if (this.bursts.get(NN).note(nN)) {
          const {
            count: nN,
            windowMs: eN
          } = Jn[NN];
          this.signal(NN, nN, eN)
        }
      }
      checkIdle(NN) {
        let {
          nowMs: nN,
          lastInputAtMs: eN,
          pointerLocked: tN,
          playable: ON,
          visible: VN
        } = NN;
        nN - (null !== eN && void 0 !== eN ? eN : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && tN && ON && VN && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = NN && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (NN ? 1 : 0),
          frustration_signals: nN.join(",")
        }
      }
      signal(NN, nN, eN) {
        this.signalCount++, this.seen.includes(NN) || this.seen.push(NN), this.onSignal(NN, nN, eN)
      }
    }
    const bn = Xn.d.indexOf("first_input"),
      Gn = Xn.d.indexOf("first_move"),
      sn = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class cn {
      constructor(NN, nN, eN) {
        this.replay = NN, this.quitContext = nN, this.deps = eN, this.ladder = new gn(Xn.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new mN({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new uN(NN), this.frustration = new Zn(((NN, nN, eN) => {
          this.onFrustration(NN, nN, eN)
        })), nN.setFlowProperties((NN => this.quitProperties(NN)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var NN;
        this.reachStep("page_loaded"), Hn.k.subscribe("sessionReplayStayOpened", (NN => {
          this.resendStay(NN)
        })), Hn.k.subscribe("pointerLockUpdate", (NN => {
          this.pointerLockChanged(NN)
        })), Hn.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Hn.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Hn.k.subscribe("controlsTutorialShown", (NN => {
          this.controlsTutorialShown(NN)
        })), Hn.k.subscribe("showShopTouchTutorial", (NN => {
          !1 !== NN && this.controlsTutorialShown("shop")
        })), Hn.k.subscribe("appManagerUpdated|openInGameMenuName", (NN => {
          this.inGameMenuChanged(NN)
        })), Hn.k.subscribe("appManagerUpdated|openEverythingMenuName", (NN => {
          this.everythingMenuChanged(NN)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (NN = (0, Bn.c)()) || void 0 === NN || NN.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(NN, nN, eN) {
        const tN = eN && nN === this.lastGameName;
        this.lastGameName = nN, this.stopWatchingMoves();
        const ON = {
          name: nN,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new gn(Xn.d, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = ON, this.reachStayStep("joined"), NN >= 2 && !tN && this.reachStep("second_game"), ON
      }
      gamePlayable() {
        const NN = this.currentStay;
        null !== NN && (NN.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const NN = this.currentStay;
        null === NN || null === NN.playableAtMs || NN.ladder.furthestStepIndex >= bn || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      kr() {
        var NN, nN, eN;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (NN = this.quitContext.getLastInputAtMs()) && void 0 !== NN ? NN : 0, null !== (nN = null === (eN = this.currentStay) || void 0 === eN ? void 0 : eN.playableAtMs) && void 0 !== nN ? nN : 0),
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
          input: sn[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(NN) {
        null !== NN && this.menuOpened(NN, "inventory" === NN ? "first_inventory_open" : null)
      }
      everythingMenuChanged(NN) {
        const nN = null === this.everythingMenu;
        this.everythingMenu = NN, null !== NN && (this.menuOpened(NN, NN === Yn.o.SETTINGS ? "first_settings_open" : null), NN === Yn.o.SETTINGS && nN && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(NN) {
        NN ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(NN) {
        const nN = `controls_tutorial_${NN}`;
        this.activations.has(nN) || (this.activations.add(nN), this.replay.capture("controls_tutorial_shown", {
          tutorial: NN,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const NN = this.currentStay;
        null !== NN && NN.unboundKeyPresses < Xn.g && (NN.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: NN.unboundKeyPresses
        }))
      }
      noteFrustration(NN) {
        this.frustration.note(NN, this.deps.now())
      }
      quitProperties(NN) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(NN),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var NN;
        return {
          furthest_step: null !== (NN = this.ladder.furthest) && void 0 !== NN ? NN : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(NN) {
        null !== this.ladder.reach(NN) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(tN.m.step, {
          step: Xn.b.indexOf(NN)
        }))
      }
      resendStay(NN) {
        const nN = this.currentStay;
        var eN;
        null !== nN && nN.name === NN && this.deps.publishStayProgress({
          furthestStep: null !== (eN = nN.ladder.furthest) && void 0 !== eN ? eN : void 0,
          unboundKeyPresses: nN.unboundKeyPresses
        })
      }
      reachStayStep(NN) {
        var nN;
        const eN = null === (nN = this.currentStay) || void 0 === nN ? void 0 : nN.ladder;
        void 0 !== eN && null !== eN.reach(NN) && this.deps.publishStayProgress({
          furthestStep: eN.furthest
        })
      }
      menuOpened(NN, nN) {
        this.replay.capture("menu_opened", {
          menu: NN
        }), null !== nN && this.activate(nN)
      }
      activate(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(NN) || (this.activations.add(NN), this.replay.capture(NN, {
          ...nN,
          ...this.timing()
        }))
      }
      timing() {
        var NN, nN;
        const eN = this.deps.now(),
          tN = null !== (NN = null === (nN = this.currentStay) || void 0 === nN ? void 0 : nN.playableAtMs) && void 0 !== NN ? NN : null;
        return {
          ms_since_page_load: Math.round(eN),
          ms_since_playable: null === tN ? null : Math.round(eN - tN)
        }
      }
      onFrustration(NN, nN, eN) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(tN.m.frustration, {
          signal: Xn.c.indexOf(NN)
        });
        const ON = this.frustrationThrottle.allow(NN, Date.now());
        null !== ON && this.replay.capture("frustration_signal", {
          signal: NN,
          count: nN,
          window_ms: eN,
          suppressed_since_last: ON
        })
      }
      watchMoves() {
        var NN, nN;
        if (0 === this.moveSubscriptions.length && (null !== (NN = null === (nN = this.currentStay) || void 0 === nN ? void 0 : nN.ladder.furthestStepIndex) && void 0 !== NN ? NN : 1 / 0) < Gn) {
          const NN = () => {
            this.moved()
          };
          this.moveSubscriptions = [Hn.k.subscribe("usedKeyboard", NN), Hn.k.subscribe("stickMoved", NN)]
        }
      }
      stopWatchingMoves() {
        for (const NN of this.moveSubscriptions) Hn.k.unsubscribe(NN);
        this.moveSubscriptions = []
      }
    }
    const yn = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Cn = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Mn(NN) {
      var nN;
      return null !== (nN = Cn.find((nN => NN.includes(nN)))) && void 0 !== nN ? nN : "none"
    }

    function Dn(NN, nN, eN) {
      return null !== NN && nN - NN < eN
    }
    class pn {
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
      setFlowProperties(NN) {
        this.flowProperties = NN
      }
      noteInput(NN) {
        this.history.lastInputAtMs = NN
      }
      noteHitch(NN) {
        this.history.lastHitchAtMs = NN
      }
      noteDeath(NN) {
        this.history.lastDeathAtMs = NN
      }
      noteError(NN) {
        this.history.lastErrorAtMs = NN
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
      noteAdFinished(NN) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = NN
      }
      noteLoadStep(NN) {
        this.lastLoadStep = NN
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(NN) {
        const nN = function(NN, nN) {
            var eN, tN;
            const ON = [];
            return Dn(nN.lastHitchAtMs, NN.nowMs, 15e3) && ON.push("quit_after_hitch"), Dn(nN.lastDeathAtMs, NN.nowMs, 15e3) && ON.push("quit_after_death"), NN.loading ? ON.push("quit_during_load") : "page" !== NN.quitFrom || NN.inGame && !NN.menuOpen || ON.push("quit_in_menu"), Dn(null !== (eN = nN.lastInputAtMs) && void 0 !== eN ? eN : 0, NN.nowMs, 6e4) || ON.push("quit_idle"), (!0 === nN.adPlaying || Dn(null !== (tN = nN.lastAdFinishedAtMs) && void 0 !== tN ? tN : null, NN.nowMs, 3e4)) && ON.push("quit_after_ad"), ON
          }(NN, this.history),
          eN = function(NN, nN) {
            var eN;
            return Dn(nN.lastDeathAtMs, NN, 1e4) || Dn(null !== (eN = nN.lastErrorAtMs) && void 0 !== eN ? eN : null, NN, 1e4)
          }(NN.nowMs, this.history),
          tN = {
            quit_from: NN.quitFrom,
            in_game: NN.inGame,
            quit_reasons: nN.join(","),
            quit_reason: Mn(nN),
            rage_quit: eN,
            ...this.flowProperties(eN)
          };
        var ON;
        nN.includes("quit_during_load") && (tN.last_load_step = null !== (ON = this.lastLoadStep) && void 0 !== ON ? ON : "none");
        null !== NN.gameName && (tN.game_name_with_variation = NN.gameName, tN.game_name = (0, en.sc)(NN.gameName));
        for (const VN of yn) tN[VN] = nN.includes(VN);
        return {
          reasons: nN,
          properties: tN
        }
      }
    }
    class vn {
      constructor(NN) {
        this.deps = NN, this.quitContext = new pn, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(NN) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", NN)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(NN) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: NN
        })
      }
      gameLeft(NN) {
        const nN = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          eN = this.switching,
          tN = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === NN) return;
        if (eN || (this.loading = !1), nN) return void this.quitContext.forgetGame();
        const ON = this.quitContext.quit({
          quitFrom: "game",
          gameName: NN,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: tN,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), eN ? this.captureSwitch(ON) : this.startPendingQuit(ON)
      }
      gameReplayOpened(NN) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(NN), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: NN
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
      pageHidden(NN) {
        if (this.exited) return;
        this.exited = !0;
        const nN = this.pendingQuit;
        null !== nN && (clearTimeout(nN.timer), this.pendingQuit = null, this.deps.onGameQuit(nN.quit), this.deps.captureOnExit("quit_context", nN.quit.properties, nN.atEpochMs));
        const eN = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          tN = this.quitContext.quit(eN);
        this.inGame && this.deps.onGameQuit(tN), this.deps.captureOnExit("quit_context", {
          ...NN,
          ...tN.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(NN) {
        this.resolvePendingQuitAsSwitch();
        const nN = {
          quit: NN,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === nN && (this.pendingQuit = null, this.deps.onGameQuit(NN), this.deps.capture("quit_context", NN.properties, nN.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = nN
      }
      resolvePendingQuitAsSwitch() {
        const NN = this.pendingQuit;
        null !== NN && (clearTimeout(NN.timer), this.pendingQuit = null, "string" === typeof NN.quit.properties.game_name_with_variation && this.captureSwitch(NN.quit))
      }
      captureSwitch(NN) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: NN.properties.game_name_with_variation,
          from_game_name: NN.properties.game_name,
          after_death: NN.reasons.includes("quit_after_death"),
          after_hitch: NN.reasons.includes("quit_after_hitch")
        })
      }
    }
    var In = eN(9001);
    class Sn {
      constructor(NN) {
        this.replay = NN, this.pointerLockThrottle = new mN({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(NN) {
        NN.onUnboundKey((NN => {
          this.onUnboundKey(NN)
        })), NN.onPointerLock((NN => {
          const nN = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== nN && this.replay.capture("pointer_lock_changed", {
            locked: NN,
            in_game: "inGame" === un.d.get("gameState"),
            menu_open: (0, Ln.s)(),
            suppressed_since_last: nN
          })
        })), Hn.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(NN) {
        var nN, eN;
        const tN = (0, Fn.b)().gameNameWithVariation;
        tN !== this.game && (this.flush(!1), this.game = tN);
        const ON = null !== (nN = (0, In.d)(NN)) && void 0 !== nN ? nN : NN;
        this.counts.set(ON, (null !== (eN = this.counts.get(ON)) && void 0 !== eN ? eN : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(NN) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const nN = (eN = this.counts, [...eN].sort(((NN, nN) => nN[1] - NN[1] || (NN[0] < nN[0] ? -1 : 1))));
        var eN;
        let tN = 0;
        for (const [, VN] of nN) tN += VN;
        const ON = {
          key_counts: Object.fromEntries(nN),
          keys: nN.map((NN => {
            let [nN] = NN;
            return nN
          })).join(","),
          top_key: nN[0][0],
          presses: tN,
          game_name: null === this.game ? null : (0, en.sc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), NN ? this.replay.captureOnExit("unbound_keys", ON) : this.replay.capture("unbound_keys", ON)
      }
    }
    var kn = eN(730);

    function Un(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = kn.n[NN]) || void 0 === eN ? void 0 : eN.toLowerCase()) && void 0 !== nN ? nN : String(NN)
    }
    class Qn {
      constructor(NN, nN) {
        this.replay = NN, this.quitContext = nN, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(NN) {
        if (this.steps.has(NN)) return;
        const nN = performance.now();
        this.steps.set(NN, nN);
        const eN = Un(NN);
        this.quitContext.noteLoadStep(eN), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: eN,
          step_number: NN,
          ms_since_page_load: Math.round(nN),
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
        let NN = null,
          nN = null;
        for (const [tN, ON] of [...this.steps].sort(((NN, nN) => NN[1] - nN[1]))) null !== nN && (null === NN || ON - nN > NN.ms) && (NN = {
          step: tN,
          ms: ON - nN
        }), nN = ON;
        const eN = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: eN,
          slowest_load_step: null === NN ? null : Un(NN.step),
          slowest_load_step_ms: null === NN ? null : Math.round(NN.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var xn = eN(787);
    class an {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(NN) {
        if (this.events++, 0 !== NN.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: nN,
            deltaY: eN
          } = NN;
          0 === nN || 0 === eN || NN.shiftKey || this.diagonals++, 0 !== eN && this.addPixelStep(Math.abs(eN))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(NN) {
        this.pixelEvents++, 0 === this.notch && NN >= 10 && (this.notch = NN), (NN >= 2 && NN === this.previousDelta || this.isWholeNotches(NN)) && this.mouseLikeEvents++, this.previousDelta = NN
      }
      isWholeNotches(NN) {
        if (0 === this.notch || NN < 10) return !1;
        const nN = NN > this.notch ? NN / this.notch : this.notch / NN;
        return Math.abs(nN - Math.round(nN)) < .02
      }
      decide() {
        const NN = this.pixelEvents >= 20,
          nN = this.sawPinchGesture || this.diagonals > 0,
          eN = this.sawPinchGesture || this.diagonals >= 3 || NN && this.mouseLikeEvents <= .3 * this.pixelEvents,
          tN = this.lineEvents >= 3 || NN && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return eN && this.lineEvents > 0 || tN && nN ? "unknown" : eN ? "touchpad" : tN ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Pn {
      constructor(NN) {
        this.replay = NN, this.classifier = new an, this.listening = new AbortController
      }
      start() {
        const NN = (0, xn.b)();
        if ("touchOnly" === NN) return;
        const nN = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (NN => {
          this.settle(this.classifier.addWheel(NN))
        }), nN), "mouseOnly" === NN && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), nN)
      }
      settle(NN) {
        null !== NN && (this.listening.abort(), this.replay.setPointerDevice(NN))
      }
    }
    const En = ["keydown", "pointerdown", "touchstart"];

    function mn() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Wn {
      constructor(NN) {
        this.replay = NN, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(NN) {
            var nN;
            let eN = !1;
            const tN = (nN, tN, ON) => {
              eN || (eN = !0, NN(nN, tN, ON))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (nN = PerformanceObserver.supportedEntryTypes) && void 0 !== nN && nN.includes("first-input")) {
              const NN = new PerformanceObserver((nN => {
                const [eN] = nN.getEntries();
                NN.disconnect(), tN(eN.name, eN.startTime, !0)
              }));
              return void NN.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const ON = new AbortController,
              VN = NN => {
                ON.abort(), tN(NN.type, NN.timeStamp, !1)
              };
            for (const uN of En) window.addEventListener(uN, VN, {
              capture: !0,
              passive: !0,
              signal: ON.signal
            })
          }(((NN, nN, eN) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", NN],
              ["ms_since_page_load", Math.round(nN)],
              ["buffered", eN]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(NN, nN) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", NN],
          ["ms_since_playable", Math.round(performance.now() - nN)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const NN = mn(),
          nN = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: NN ? Math.round(NN.responseStart) : null,
          first_contentful_paint_ms: nN ? Math.round(nN.startTime) : null,
          dom_content_loaded_ms: null !== NN && void 0 !== NN && NN.domContentLoadedEventEnd ? Math.round(NN.domContentLoadedEventEnd) : null,
          transfer_kb: NN ? Math.round(NN.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const eN = () => {
          var NN, nN;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (NN = null === (nN = mn()) || void 0 === nN ? void 0 : nN.loadEventStart) && void 0 !== NN ? NN : performance.now())
          })
        };
        "complete" === document.readyState ? eN() : window.addEventListener("load", eN, {
          once: !0
        })
      }
    }
    class zn {
      constructor(NN, nN) {
        this.replay = NN, this.quitContext = nN, this.settings = un.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Hn.k.subscribe("purchaseStarted", (NN => {
          let {
            product: nN
          } = NN;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: nN
          })
        })), Hn.k.subscribe("purchaseEnded", (NN => {
          let {
            outcome: nN
          } = NN;
          this.replay.capture("purchase_ended", {
            outcome: nN
          })
        })), Hn.k.subscribe("adRequested", (NN => {
          let {
            adKind: nN,
            provider: eN
          } = NN;
          this.adRequest = {
            adKind: nN,
            provider: eN,
            atMs: performance.now()
          }
        })), Hn.k.subscribe("appManagerUpdated|soundOnFromAd", (NN => {
          NN && null !== this.playingAd ? this.onAdFinished() : NN || null !== this.playingAd || this.onAdStarted()
        })), Hn.k.subscribe("appManagerUpdated|clientEscMenuOptions", (NN => {
          un.d.isApplyingDefaults ? this.settings = NN : this.onSettingsChanged(NN)
        }))
      }
      onAdStarted() {
        var NN, nN;
        const eN = performance.now(),
          tN = null !== this.adRequest && eN - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (NN = null === tN || void 0 === tN ? void 0 : tN.adKind) && void 0 !== NN ? NN : "unknown",
          provider: null !== (nN = null === tN || void 0 === tN ? void 0 : tN.provider) && void 0 !== nN ? nN : null,
          startedAtMs: eN
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, eN))
      }
      onAdFinished() {
        const NN = performance.now(),
          nN = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(NN), this.replay.capture("ad_finished", {
          ...this.adProperties(nN, NN),
          ad_ms: Math.round(NN - nN.startedAtMs)
        })
      }
      adProperties(NN, nN) {
        return {
          ad_kind: NN.ad_kind,
          provider: NN.provider,
          minutes_since_page_load: Math.floor(nN / 6e4),
          in_game: "inGame" === un.d.get("gameState")
        }
      }
      onSettingsChanged(NN) {
        Object.assign(this.pendingSettings, function(NN, nN) {
          const eN = {};
          for (const tN of Object.keys(nN)) NN[tN] !== nN[tN] && (eN[tN] = nN[tN]);
          return eN
        }(this.settings, NN)), this.settings = NN, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function qn(NN) {
      switch ((0, Nn.s)(NN)) {
        case nn.c.DISCORD_GUILD:
          return "discord_guild";
        case nn.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Nn.E)(NN) ? "public" : "private"
      }
    }
    class An {
      constructor(NN) {
        this.replay = NN, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Wn(NN), this.leaves = new vn({
          capture: (nN, eN, tN) => {
            void 0 === tN ? NN.capture(nN, eN) : NN.captureAt(nN, eN, tN)
          },
          captureOnExit: (nN, eN, tN) => {
            NN.captureOnExit(nN, eN, tN)
          },
          onGameQuit: NN => {
            let {
              reasons: nN,
              properties: eN
            } = NN;
            const tN = eN.game_name_with_variation;
            Hn.k.dr("sessionReplayGameQuit", {
              reasons: nN,
              gameName: "string" === typeof tN ? tN : null
            })
          },
          isMenuOpen: Ln.s,
          isJoinAbandoned: dn.g,
          now: () => performance.now()
        }), this.joinLoad = new Qn(NN, this.leaves.quitContext), this.flows = function(NN, nN) {
          return new cn(NN, nN, {
            now: () => performance.now(),
            isTouchScreen: () => un.d.get("isTouchScreen"),
            getInputDevice: () => un.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: NN => {
              Hn.k.dr("sessionReplayStayProgress", NN)
            }
          })
        }(NN, this.leaves.quitContext), this.health = new Rn(NN, this.leaves.quitContext, this.flows)
      }
      start() {
        const NN = (0, Bn.c)(),
          nN = new Sn(this.replay);
        null !== NN && nN.start(NN), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const eN = un.d.get("gameState");
        "inGame" === eN ? this.joinConnectedGame() : "loadingScreen" !== eN && "findingLobby" !== eN || this.leaves.joinStarted(), this.subscribeToGameFlow(), new zn(this.replay, this.leaves.quitContext).start(), new Pn(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, fn.L)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.pY()
        }), 1e3), window.addEventListener("pagehide", (() => {
          nN.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (NN => {
          NN.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const NN = NN => {
          var nN, eN;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(NN.timeStamp), this.flows.input();
          const tN = null !== (nN = null === (eN = this.flows.stay) || void 0 === eN ? void 0 : eN.playableAtMs) && void 0 !== nN ? nN : null;
          this.pageEvents.firstInGameInputSent || null === tN || this.pageEvents.onFirstInGameInput(NN.type, tN)
        };
        for (const nN of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(nN, NN, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Hn.k.subscribe("joinedGame", (NN => {
          let {
            gameNameWithVariation: nN,
            lobbyName: eN
          } = NN;
          (0, dn.g)() || this.onJoinedGame(nN, eN)
        })), Hn.k.subscribe("leaveGame", (() => {
          var NN, nN;
          const eN = null !== (NN = null === (nN = this.flows.stay) || void 0 === nN ? void 0 : nN.name) && void 0 !== NN ? NN : null;
          this.onLeftGame(), this.leaves.gameLeft(eN)
        })), Hn.k.subscribe("replayViewer|replayLoaded", (() => {
          const NN = this.flows.stay;
          null !== NN && (this.onLeftGame(), this.leaves.gameReplayOpened(NN.name))
        })), Hn.k.subscribe("matchmakeAndPlayStepCompleted", (NN => {
          let {
            step: nN
          } = NN;
          this.joinLoad.stepCompleted(nN)
        })), Hn.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Hn.k.subscribe("joinFailed", (NN => {
          let {
            step: nN,
            severity: eN
          } = NN;
          this.leaves.joinFailed({
            step: nN,
            severity: eN,
            game_name_with_variation: (0, Fn.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Hn.k.subscribe("kickedForAfk", (() => {
          var NN, nN;
          this.leaves.kickedForAfk(null !== (NN = null === (nN = this.flows.stay) || void 0 === nN ? void 0 : nN.name) && void 0 !== NN ? NN : null)
        })), Hn.k.subscribe("unwantedLeftGame", (NN => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: NN.reason,
            can_reconnect: NN.canReconnect,
            automatically_reconnect: NN.automaticallyReconnect,
            requires_refresh: NN.requiresRefresh
          })
        })), Hn.k.subscribe("appManagerUpdated|gameState", (NN => {
          "loadingScreen" === NN ? this.leaves.joinStarted() : "findingLobby" === NN ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: un.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === NN ? this.onPlayable() : "landingPage" === NN && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Hn.k.subscribe("appManagerUpdated|gameEntrySource", (NN => {
          "autoReconnect" !== NN && "manualReconnect" !== NN || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === NN
          })
        })), Hn.k.subscribe("sessionReplayPlayerKill", (NN => {
          let {
            killstreak: nN
          } = NN;
          this.replay.capture("player_kill", {
            killstreak: nN
          })
        }))
      }
      onPlayable() {
        (0, dn.g)() || (0, Fn.c)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Fn.c)()) return;
        const {
          gameNameWithVariation: NN,
          lobbyName: nN
        } = (0, Fn.b)();
        null !== NN && null !== nN ? this.onJoinedGame(NN, nN) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(NN, nN) {
        this.replay.takeFullSnapshot();
        const eN = (0, Nn.E)(nN),
          tN = un.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, NN, "autoReconnect" === tN || "manualReconnect" === tN), "inGame" === un.d.get("gameState") && this.flows.gamePlayable();
        const ON = rn.clientSidePartyStateManager.getPartyInformation(),
          VN = {
            game_name: (0, en.sc)(NN),
            game_name_with_variation: NN,
            game_number: this.gamesJoined,
            game_analytics_id: (0, tn.g)(NN, eN),
            is_custom_game: (0, On.k)(NN),
            lobby_type: qn(nN),
            in_party: null !== ON,
            party_size: null === ON ? 0 : ON.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(NN, VN), this.replay.capture("game_joined", {
          ...VN,
          entry_source: tN
        }), this.replay.capture("$screen", {
          $screen_name: VN.is_custom_game ? `custom: ${VN.game_analytics_id}` : VN.game_name
        }), this.subscribeToDeaths(NN)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const NN = this.flows.stay;
        null !== NN && (this.replay.capture("game_left", {
          game_name_with_variation: NN.name,
          duration_ms: Date.now() - NN.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(NN) {
        this.unsubscribeDeaths();
        let nN = !0;
        this.unsubscribeDeaths = Kn.gameBridge.subscribe("localPlayerAliveSet", (eN => {
          const ON = nN && !eN;
          if (nN = eN, ON) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [nN, eN, ON] = Kn.gameBridge.lookup("localPos", null), VN = {
              x: Math.round(nN),
              y: Math.round(eN),
              z: Math.round(ON)
            }, uN = this.flows.stay, KN = null === uN ? {} : {
              death_number: ++uN.deaths,
              seconds_since_join: Math.round((Date.now() - uN.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...VN,
              game_name_with_variation: NN,
              ...KN
            }), this.replay.addReplayMarker(tN.m.death, VN)
          }
        }))
      }
      pY() {
        this.health.attachToRender();
        const NN = performance.now(),
          nN = NN - this.lastTickMs,
          eN = nN <= 5e3,
          ON = this.flows.stay;
        if (null !== ON && null !== ON.playableAtMs && !document.hidden && eN && ON.visiblePlayedMs < 6e4 && (ON.visiblePlayedMs += nN, ON.visiblePlayedMs >= 6e4)) {
          const nN = Math.round(NN);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: ON.name,
            ms_since_page_load: nN,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: nN
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.kr();
        const VN = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(VN && eN && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / nN : null);
        const uN = VN ? Vn.b.getLastColyseusPingMs() : null;
        var KN;
        (null !== uN && this.replay.addPingSample(uN), this.framesThisTick = 0, this.lastTickMs = NN, this.ticks++, this.ticks % 2 === 0) && (VN && (this.inputSinceActiveMarker || !0 === (null === (KN = (0, Bn.c)()) || void 0 === KN ? void 0 : KN.isHeld())) && this.replay.addReplayMarker(tN.m.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Ne = eN(44250),
      ne = eN(1459),
      ee = eN(1448),
      te = eN(44252),
      Oe = eN(44338);

    function Ve(NN) {
      return NN.map((NN => {
        let {
          event: nN
        } = NN;
        return nN.uuid
      }))
    }

    function ue(NN) {
      return NN.length + 64
    }
    async function Ke() {
      return new Response("{}")
    }

    function He(NN, nN, eN, tN) {
      return te.f.fetch(NN, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: nN,
        signal: (0, ne.x)(3e4)
      }, eN, void 0, tN)
    }
    class Fe {
      constructor(NN) {
        var nN, eN, tN, ON;
        let VN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = NN, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (nN = VN.url) && void 0 !== nN ? nN : `${ee.clientSideServerUrls.indexUrl}${Ne.m}`, this.post = null !== (eN = VN.post) && void 0 !== eN ? eN : He, this.isHidden = null !== (tN = VN.isHidden) && void 0 !== tN ? tN : () => "hidden" === document.visibilityState, this.journal = null !== (ON = VN.journal) && void 0 !== ON ? ON : null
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
      add(NN) {
        var nN;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const eN = function(NN) {
            const nN = {
              ...NN.properties
            };
            return void 0 !== NN.$set && (nN.$set = {
              ...NN.properties.$set,
              ...NN.$set
            }), void 0 !== NN.$set_once && (nN.$set_once = {
              ...NN.$set_once,
              ...NN.properties.$set_once
            }), void 0 !== NN.$unset && (nN.$unset = NN.$unset), {
              uuid: NN.uuid,
              event: NN.event,
              timestampMs: NN.timestamp.getTime(),
              properties: JSON.stringify(nN)
            }
          }(NN),
          tN = (0, te.i)(JSON.stringify(eN));
        eN.properties.length > Ne.j || eN.event.length > Ne.h || ue(this.uploadToken) + tN > Ne.d ? console.warn(`Session replay timeline event ${eN.event.slice(0,Ne.h)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: eN,
          bytes: tN,
          attempts: 0
        }), null === (nN = this.journal) || void 0 === nN || nN.timelineQueued(eN), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((NN, nN) => NN.event.timestampMs - nN.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const NN = this.takeBatch();
          this.refusedTokens.has(NN.uploadToken) ? this.settle(NN, NN.events) : this.send(NN, this.unloading || this.isHidden())
        }
      }
      settle(NN, nN) {
        var eN;
        NN.journalled && nN.length > 0 && (null === (eN = this.journal) || void 0 === eN || eN.timelineSettled(Ve(nN)))
      }
      rejournal(NN, nN) {
        if (!NN.journalled) {
          NN.journalled = !0;
          for (const {
              event: NN
            }
            of nN) {
            var eN;
            null === (eN = this.journal) || void 0 === eN || eN.timelineQueued(NN)
          }
        }
      }
      trimToCap() {
        var NN;
        let nN = this.retries.length + this.queue.length - 1e3;
        if (nN <= 0) return void(this.overflowWarned = !1);
        const eN = Math.min(nN, this.retries.length),
          tN = this.retries.splice(0, eN);
        nN -= eN, tN.push(...this.queue.splice(0, nN)), null === (NN = this.journal) || void 0 === NN || NN.timelineSettled(Ve(tN)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const NN = this.queue.shift(),
          nN = [NN];
        let eN = ue(NN.uploadToken) + NN.bytes;
        for (; this.queue.length > 0 && nN.length < Ne.e && this.queue[0].uploadToken === NN.uploadToken && eN + this.queue[0].bytes <= 32768;) {
          const NN = this.queue.shift();
          nN.push(NN), eN += NN.bytes
        }
        return {
          uploadToken: NN.uploadToken,
          events: nN,
          journalled: !0
        }
      }
      async send(NN, nN) {
        const eN = await this.sendOnce(NN, nN ? nN => {
          nN ? (this.settle(NN, NN.events), NN.journalled = !1) : this.rejournal(NN, NN.events)
        } : void 0);
        if ("refused" === eN && this.refusedTokens.add(NN.uploadToken), "retryLater" !== eN) return void this.settle(NN, NN.events);
        const tN = [],
          ON = [];
        for (const VN of NN.events)(++VN.attempts < 3 ? tN : ON).push(VN);
        ON.length > 0 && (this.settle(NN, ON), console.error(`Session replay timeline: dropped ${ON.length} events after 3 attempts.`)), this.rejournal(NN, tN), this.retries.push(...tN), this.trimToCap()
      }
      async sendOnce(NN, nN) {
        const eN = {
            uploadToken: NN.uploadToken,
            sentAtMs: Date.now(),
            events: NN.events.map((NN => NN.event))
          },
          tN = JSON.stringify(eN);
        let ON, VN;
        try {
          ON = await this.post(this.url, tN, (0, te.i)(tN), nN), VN = await (0, Oe.h)(ON)
        } catch (uN) {
          return console.warn("Session replay timeline upload failed.", uN), "retryLater"
        }
        return "dropped" === VN.outcome ? console.error(`Session replay timeline upload failed with ${ON.status}; dropped ${NN.events.length} events.`) : "refused" === VN.outcome && console.warn(`Session replay timeline refused: ${VN.reason}; dropping this recording's events.`), VN.outcome
      }
    }
    var fe = eN(44236),
      re = eN(6721),
      de = eN(1546);
    class Le {
      constructor(NN) {
        var nN;
        this.tags = new AN, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new uN(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: eN
        } = NN;
        this.onDomBatch = NN.onDomBatch;
        const KN = null !== NN.onDomBatch;
        KN && this.patchRecorder(), this.timeline = new Fe(eN.uploadToken, NN.dryRun ? {
            post: Ke
          } : {
            journal: NN.timelineJournal
          }), this.timeline.start(),
          function(NN) {
            const nN = {
                supportedCompression: [ON.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              eN = window;
            eN._POSTHOG_REMOTE_CONFIG = {
              ...eN._POSTHOG_REMOTE_CONFIG,
              [NN]: {
                config: nN
              }
            }
          }(NN.posthog.projectApiKey), ON.i.init(NN.posthog.projectApiKey, IN({
            apiHost: NN.posthog.apiHost,
            recordingId: eN.recordingId,
            recordDom: KN,
            ownOrigins: [window.location.origin, new URL(ee.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: eN.anonymised,
            showsChat: (0, tN.B)(eN),
            allowAutomatedBrowsers: (0, re.b)((0, re.g)(), !1),
            onTimelineEvent: NN => {
              this.timeline.add(NN), "$pageview" === NN.event && NN.properties.$current_url && this.addReplayMarker("$pageview", {
                href: NN.properties.$current_url
              })
            },
            onDomBatch: NN => {
              this.takeDomBatch(NN)
            }
          })), KN && ON.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = eN.recordingId, ON.i.onSessionId((NN => {
            NN !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${NN} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(NN, nN) {
            const {
              recording: eN
            } = NN, tN = {
              ...eN.tags,
              site_used: UN.siteUsed,
              subsite_used: null !== UN.subsiteUsed && void 0 !== UN.subsiteUsed ? UN.subsiteUsed : "",
              is_iframed: UN.isIframed,
              entry_path: location.pathname,
              ...QN(),
              ...xN(eN, nN),
              client_build: kN.b
            };
            ON.i.register(tN), null !== NN.videoStatus && ON.i.register({
              replay_video_status: NN.videoStatus
            }), ON.i.setPersonProperties(tN, {
              ...aN("initial_", tN),
              ...lN(eN)
            })
          }(NN, KN),
          function(NN) {
            if (NN) return;
            const nN = NN => {
                ON.i.register({
                  replay_visit_key: (0, EN.e)(NN)
                })
              },
              eN = (0, PN.peekVisitSessionId)();
            null !== eN && nN(eN), (0, PN.onVisitStarted)(nN)
          }(eN.anonymised), this.fpsMonitor = new VN.e({
            onEpisodeStarted: NN => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(NN)
              }), Hn.k.dr("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: NN => {
              this.capture("low_fps_episode", {
                duration_ms: NN.durationMs,
                min_fps: NN.minFps,
                avg_fps: NN.avgFps
              }), Hn.k.dr("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new zN({
            dashboardHost: null !== (nN = NN.posthog.dashboardHost) && void 0 !== nN ? nN : NN.posthog.apiHost,
            recordingId: eN.recordingId,
            getSessionId: () => ON.i.get_session_id(),
            domRecorded: KN,
            captureError: (NN, nN) => {
              this.captureClientError("logged", NN, nN)
            }
          }), (0, de.annotateLoggedErrors)(((NN, nN) => this.errorLogLink.annotate(NN, nN))), new An(this).start()
      }
      capture(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        ON.i.capture(NN, nN)
      }
      captureAt(NN, nN, eN) {
        ON.i.capture(NN, nN, {
          timestamp: new Date(eN)
        })
      }
      captureOnExit(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        ON.i.capture(NN, nN, {
          timestamp: new Date(eN)
        })
      }
      captureClientError(NN, nN, eN) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: NN,
          message: XN(nN).slice(0, 300),
          source: null,
          error_name: null,
          ...eN
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const NN = performance.now() + 1500,
          nN = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= NN) && clearInterval(nN)
          }), 100)
      }
      setVideoStatus(NN, nN) {
        ON.i.register({
          replay_video_status: NN
        });
        const eN = "stopped_cellular" === NN ? "cellular" : "stopped_error" === NN ? "error" : null;
        null !== eN ? (this.capture("replay_video_stopped", {
          reason: eN,
          detail: null === nN ? null : XN(nN).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: eN
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(NN, nN) {
        this.heldMarkers.add(tN.m.videoPaused, {
          paused: NN,
          grabMs: Math.round(10 * nN) / 10
        })
      }
      stopDomRecording() {
        ON.i.stopSessionRecording(), ON.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), ON.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(NN) {
        null !== this.onDomBatch ? this.onDomBatch(NN) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var NN;
        return !(null === (NN = ON.i.sessionRecording) || void 0 === NN || !NN.started) && (SN().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const NN = SN().rrwebPlugins,
            nN = NN.getRecordConsolePlugin;
          NN.getRecordConsolePlugin = () => nN({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const NN = SN().rrweb.record,
          nN = NN.takeFullSnapshot;
        NN.takeFullSnapshot = NN => {
          nN(NN), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(tN.m.clock, {
          epochMs: (0, fe.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(NN, nN) {
        this.clockMarked && NN % nN !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(NN) {
        var nN, eN;
        let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || ON.i.sessionRecordingStarted()) && null !== (nN = null === (eN = ON.i.sessionRecording) || void 0 === eN ? void 0 : eN.tryAddCustomEvent(NN, tN)) && void 0 !== nN && nN
      }
      gameJoined(NN, nN) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(nN), ON.i.register(nN), this.firstGameJoined || (this.firstGameJoined = !0, ON.i.setPersonProperties(void 0, {
          first_game_ever: nN.game_name,
          first_game_ever_with_variation: nN.game_name_with_variation,
          first_game_ever_analytics_id: nN.game_analytics_id
        })), this.tags.gameJoined(NN, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(NN) {
        this.tags.setFlag(NN) && this.updateTags()
      }
      addHitch(NN) {
        this.tags.addHitch(NN) && this.updateTags()
      }
      setSessionProperties(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ON.i.register(NN), nN && ON.i.setPersonProperties(NN)
      }
      addPingSample(NN) {
        this.tags.addPingSample(NN) && this.updateTags()
      }
      addFpsSample(NN) {
        this.fpsMonitor.addSample(NN, Date.now());
        const nN = this.fpsMonitor.getTags();
        null !== nN && (this.tags.setFpsTags(nN), this.updateTags())
      }
      addUnboundKeyPresses(NN) {
        this.tags.addUnboundKeyPresses(NN), this.updateTags()
      }
      setPointerDevice(NN) {
        this.tags.setPointerDevice(NN) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const NN = this.tags.toProperties(),
          nN = JSON.stringify(NN);
        nN !== this.lastTagsJson && (this.lastTagsJson = nN, ON.i.register(NN), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, ON.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const NN of this.gameContextKeys) ON.i.unregister(NN);
        this.gameContextKeys = []
      }
    }
  },
  44236: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    const tN = 20;
    let ON = Date.now() - performance.now();

    function VN() {
      const NN = performance.now(),
        nN = Date.now();
      return Math.abs(nN - (NN + ON)) > tN && (ON = nN - NN), NN + ON
    }
  },
  44252: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => uN,
      i: () => VN
    });
    var tN = eN(2061);
    const ON = 32768;

    function VN(NN) {
      return (new TextEncoder).encode(NN).byteLength
    }
    const uN = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(NN, nN, eN, ON, VN) {
        if (this.inFlightBytes + eN > 49152) return await fetch(NN, nN);
        this.inFlightBytes += eN, this.countLabel(ON, 1), null === VN || void 0 === VN || VN(!0);
        const uN = () => {
          this.inFlightBytes -= eN, this.countLabel(ON, -1)
        };
        let KN;
        try {
          KN = await fetch(NN, {
            ...nN,
            keepalive: !0
          })
        } catch (FN) {
          var HN;
          if (uN(), null !== (HN = nN.signal) && void 0 !== HN && HN.aborted || (0, tN.b)()) throw FN;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", FN), null === VN || void 0 === VN || VN(!1), await fetch(NN, nN)
        }
        return uN(), KN
      }
      isInFlight(NN) {
        var nN;
        return (null !== (nN = this.inFlightLabels.get(NN)) && void 0 !== nN ? nN : 0) > 0
      }
      sendBeacon(NN, nN) {
        const eN = VN(nN);
        return !(this.inFlightBytes + eN > 57344) && this.beaconSent(navigator.sendBeacon(NN, new Blob([nN], {
          type: "text/plain"
        })), eN)
      }
      sendUploadBeacon(NN, nN, eN) {
        return !(this.inFlightBytes + eN > 40960) && this.beaconSent(navigator.sendBeacon(NN, nN), eN)
      }
      countLabel(NN, nN) {
        var eN;
        void 0 !== NN && this.inFlightLabels.set(NN, (null !== (eN = this.inFlightLabels.get(NN)) && void 0 !== eN ? eN : 0) + nN)
      }
      beaconSent(NN, nN) {
        return NN && (this.inFlightBytes += nN, setTimeout((() => {
          this.inFlightBytes -= nN
        }), 1e4)), NN
      }
    }
  },
  44338: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      h: () => KN,
      i: () => uN
    });
    var tN = eN(44252),
      ON = eN(1459);
    const VN = 3e4;

    function uN(NN, nN, eN, ON) {
      const VN = (0, tN.i)(JSON.stringify({
          uploadToken: NN,
          sentAtMs: ON,
          events: []
        })),
        uN = [];
      let KN = [],
        HN = VN;
      for (const FN of nN) {
        const nN = (0, tN.i)(JSON.stringify(FN)) + 1;
        KN.length > 0 && (KN.length >= eN.maxEvents || HN + nN > eN.maxBodyBytes) && (uN.push({
          uploadToken: NN,
          sentAtMs: ON,
          events: KN
        }), KN = [], HN = VN), KN.push(FN), HN += nN
      }
      return KN.length > 0 && uN.push({
        uploadToken: NN,
        sentAtMs: ON,
        events: KN
      }), uN
    }
    async function KN(NN) {
      if (!NN.ok) return {
        outcome: 408 === NN.status || 429 === NN.status || NN.status >= 500 ? "retryLater" : "dropped"
      };
      const nN = await NN.json();
      return "rejected" in nN ? {
        outcome: nN.retryable ? "retryLater" : "refused",
        reason: nN.reason
      } : {
        outcome: "sent"
      }
    }
    async function HN(NN, nN, eN) {
      const tN = (0, ON.x)(VN);
      try {
        const VN = await fetch(NN, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(nN),
            signal: void 0 === eN ? tN : (0, ON.n)([tN, eN])
          }),
          {
            outcome: uN,
            reason: HN
          } = await KN(VN);
        return "refused" === uN || "dropped" === uN ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==HN&&void 0!==HN?HN:VN.status}`), uN) : "sent" === uN ? "uploaded" : "retryLater"
      } catch (uN) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", uN), "retryLater"
      }
    }
  },
  44250: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => VN,
      h: () => uN,
      j: () => KN,
      m: () => tN
    });
    const tN = "/index/replay/timeline",
      ON = 102400,
      VN = 100,
      uN = 64,
      KN = 32768
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);