export const id = 68;
export const ids = [68];
export const modules = {
  43053: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ReplayPostHog: () => bq
    });
    var Ps = qs(4394),
      as = qs(43060),
      Ys = qs(43044);
    class bs {
      constructor(ss) {
        this.replay = ss, this.unsent = []
      }
      add(ss, Ms) {
        this.unsent.push({
          tag: ss,
          payload: Ms
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const gs = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      vs = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Fs = "redacted",
      zs = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Xs = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      ds = /\/play\//i,
      os = /lobby|party/i;

    function Bs(ss) {
      try {
        return decodeURIComponent(ss)
      } catch {
        return null
      }
    }

    function Os(ss) {
      const Ms = ss.includes("%") ? Bs(ss) : null;
      if (null === Ms || Ms === ss) return ss;
      let qs = is(`?${Ms}`).slice(1);
      return qs === Ms && (qs = Os(Ms)), qs === Ms ? ss : encodeURIComponent(qs)
    }

    function is(ss) {
      return ss.includes("=") || ds.test(ss) ? ss.replace(zs, ((ss, Ms, qs, Ps) => {
        var as;
        const Ys = (null !== (as = Bs(qs)) && void 0 !== as ? as : qs).toLowerCase();
        if (gs.has(Ys)) return `${Ms}${qs}=${Fs}`;
        if (vs.has(Ys) && "" !== Ps) return `${Ms}${qs}=<masked>`;
        const bs = Os(Ps);
        return bs === Ps ? ss : `${Ms}${qs}=${bs}`
      })).replace(Xs, `$1${Fs}`) : ss
    }
    const Ds = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ts(ss, Ms) {
      return Ds.has(ss.toLowerCase()) ? is(Ms) : Ms
    }

    function Gs(ss) {
      return os.test(ss) ? Fs : is(ss)
    }

    function Zs(ss) {
      if (ss)
        for (const [Ms, qs] of Object.entries(ss)) "string" === typeof qs && (ss[Ms] = is(qs))
    }

    function Us(ss) {
      var Ms;
      Array.isArray(ss.payload) && (ss.payload = (Ms = ss.payload).some((ss => "string" === typeof ss && os.test(ss))) ? [JSON.stringify(Fs)] : Ms.map((ss => "string" === typeof ss ? is(ss) : ss))), Array.isArray(ss.trace) && (ss.trace = ss.trace.map((ss => "string" === typeof ss ? is(ss) : ss)))
    }

    function Qs(ss) {
      if (null === ss) return null;
      const Ms = ss.properties.$snapshot_data;
      return Zs(ss.properties), Zs(ss.properties.$set), Zs(ss.properties.$set_once), Zs(ss.$set), Zs(ss.$set_once),
        function(ss) {
          if (Array.isArray(ss))
            for (const Ms of ss) {
              const ss = null === Ms || void 0 === Ms ? void 0 : Ms.data;
              if (!ss || "object" !== typeof ss) continue;
              "string" === typeof ss.href && (ss.href = is(ss.href));
              const qs = ss.payload;
              qs && "object" === typeof qs && (Ms.type === Ps.b.Plugin && "string" === typeof ss.plugin && ss.plugin.includes("console") ? Us(qs) : Zs(qs))
            }
        }(Ms), ss
    }
    const Ws = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Es = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      cs = new Set(["data-pad-key", "data-pad-repeat"]),
      Ss = new Set(["href", "src", "srcset", "xlink:href"]),
      ps = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Hs = "img, picture, video";

    function Ks(ss, Ms, qs) {
      const Ps = ss.toLowerCase();
      return "style" === Ps ? Ms.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Ss.has(Ps) && "A" !== qs.tagName ? ts(ss, Ms) : Ws.has(Ps) || Es.has(Ps) || Ps.startsWith("data-pad-") && !cs.has(Ps) ? Ms : Ms.replace(/\S/g, "*")
    }

    function ns(ss) {
      if (!/^(https?:\/\/|\/)/i.test(ss)) return ss;
      let Ms;
      try {
        Ms = new URL(ss, "https://bloxd.invalid")
      } catch {
        return ss
      }
      const [qs = "", ...Ps] = Ms.pathname.split("/").slice(1), as = `/${qs}${Ps.some((ss=>""!==ss))?"/*":""}`;
      return ss.startsWith("/") ? as : `${Ms.origin}${as}`
    }

    function Is(ss) {
      if (ss)
        for (const [Ms, qs] of Object.entries(ss)) ps.has(Ms) ? delete ss[Ms] : "string" === typeof qs && (ss[Ms] = ns(qs))
    }

    function ks(ss) {
      ! function(ss) {
        if (Array.isArray(ss))
          for (const Ms of ss) {
            const ss = null === Ms || void 0 === Ms ? void 0 : Ms.data;
            ss && "object" === typeof ss && ("string" === typeof ss.href && (ss.href = ns(ss.href)), ss.payload && "object" === typeof ss.payload && Is(ss.payload))
          }
      }(ss.properties.$snapshot_data), Is(ss.properties), "$screen" === ss.event && String(ss.properties.$screen_name).startsWith("custom: ") && (ss.properties.$screen_name = `custom: ${String(ss.properties.game_analytics_id)}`), Is(ss.properties.$set), Is(ss.properties.$set_once), Is(ss.$set), Is(ss.$set_once)
    }
    const xs = Ps.e.map((ss => `.${ss}`)).join(", "),
      Ls = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Ts = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function ls(ss, Ms) {
      return null !== Ms && void 0 !== Ms && Ms.closest(xs) ? ss : ss.replace(/\S/g, "*")
    }

    function As(ss) {
      const Ms = function(ss) {
        return ss.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Ls, Hs].join(", "),
            maskTextSelector: "*",
            maskTextFn: ss.showsChat ? ls : null,
            maskAttributeFn: Ks
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Ls, (Ms = ss.ownOrigins, `img[src^="http"]${Ms.map((ss=>`:not([src^="${ss}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ss.showsChat ? Ts : `${Ts}, ${xs}`,
            maskAttributeFn: ts
          }
        };
        var Ms
      }(ss);
      return {
        api_host: ss.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ss.recordingId,
          isIdentifiedID: !1,
          sessionID: ss.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...vs],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ss.allowAutomatedBrowsers,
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
        enable_recording_console_log: Ms.enable_recording_console_log,
        before_send: Ms => {
          const qs = Qs(Ms);
          return null === qs || (ss.anonymised && ks(qs), "$snapshot" === qs.event ? function(ss, Ms) {
            const {
              $snapshot_data: qs,
              $window_id: Ps
            } = ss.properties;
            try {
              Ms({
                windowId: Ps,
                events: qs
              })
            } catch (as) {
              console.error("Session replay couldn't take a page recording batch.", as)
            }
          }(qs, ss.onDomBatch) : ss.onTimelineEvent(qs)), null
        },
        disable_session_recording: !ss.recordDom,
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
          ...Ms.session_recording
        }
      }
    }

    function fs() {
      return window.__PosthogExtensions__
    }
    var Rs = qs(774),
      ys = qs(830);

    function Cs() {
      var ss;
      const Ms = navigator,
        qs = new Date;
      return {
        local_hour: qs.getHours(),
        local_weekday: qs.getDay(),
        ...Ms.hardwareConcurrency ? {
          cpu_cores: Ms.hardwareConcurrency
        } : {},
        ...Ms.deviceMemory ? {
          device_memory_gb: Ms.deviceMemory
        } : {},
        ...null !== (ss = Ms.connection) && void 0 !== ss && ss.effectiveType ? {
          network_type: Ms.connection.effectiveType
        } : {}
      }
    }

    function es(ss) {
      var Ms;
      const qs = ss.tags;
      return {
        panel_entry_reason: null !== (Ms = qs.recording_reason) && void 0 !== Ms ? Ms : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === qs.sample_rate ? {} : {
          panel_entry_sample_rate: qs.sample_rate
        }
      }
    }

    function hs(ss, Ms) {
      return {
        recording_id: ss.recordingId,
        recording_scopes: ss.scopes.join(","),
        dom_recorded: Ms
      }
    }

    function Ns(ss, Ms) {
      const qs = {};
      for (const [Ps, as] of Object.entries(Ms)) qs[`${ss}${Ps}`] = as;
      return qs
    }
    var us = qs(1072),
      Vs = qs(6087);
    class ws {
      constructor(ss) {
        this.options = ss, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ss, Ms) {
        this.evictExpired(ss, Ms);
        let qs = this.buckets.get(ss);
        var Ps, as;
        (void 0 === qs || Ms - qs.startMs >= this.options.windowMs) && (qs = {
          startMs: Ms,
          count: 0,
          suppressed: null !== (Ps = null === (as = qs) || void 0 === as ? void 0 : as.suppressed) && void 0 !== Ps ? Ps : 0
        }, this.buckets.set(ss, qs));
        if (qs.count >= this.options.maxPerWindow) return qs.suppressed++, null;
        qs.count++;
        const Ys = qs.suppressed;
        return qs.suppressed = 0, Ys
      }
      evictExpired(ss, Ms) {
        if (!(Ms - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Ms;
          for (const [qs, Ps] of this.buckets) {
            const as = (Ms - Ps.startMs) / this.options.windowMs;
            qs !== ss && as >= (0 === Ps.suppressed ? 1 : 10) && this.buckets.delete(qs)
          }
        }
      }
    }

    function rs(ss, Ms, qs) {
      const Ps = new URL(ss);
      return Ps.pathname = `${Ps.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Ms)}`, Ps.searchParams.set("timestamp", String(Math.round(qs - 5e3))), Ps.toString()
    }
    class ms {
      constructor(ss) {
        this.options = ss, this.throttle = new ws({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ss, Ms) {
        const qs = Date.now(),
          Ps = this.throttle.allow("logged", qs);
        var as;
        null !== Ps && this.options.captureError(ss.message || ss.name, {
          error_name: ss.name || null,
          error_fingerprint: null !== (as = Ms.fingerprint) && void 0 !== as ? as : null,
          suppressed_since_last: Ps
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: rs(this.options.dashboardHost, this.options.getSessionId(), qs)
          } : {}
        }
      }
    }

    function sM(ss) {
      return ss < 50 ? "<50" : ss < 100 ? "50-100" : ss < 200 ? "100-200" : ss < 400 ? "200-400" : "400+"
    }
    class MM {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(ss, Ms) {
        this.gamesJoined.includes(ss) || this.gamesJoined.push(ss), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Ms,
          leftAtMs: null
        })
      }
      gameLeft(ss) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ss)
      }
      setFlag(ss) {
        return !this.flags.has(ss) && (this.flags.add(ss), !0)
      }
      setFpsTags(ss) {
        this.fpsTags = ss
      }
      addHitch(ss) {
        return !(ss <= this.maxHitchMs) && (this.maxHitchMs = ss, !0)
      }
      addPingSample(ss) {
        const Ms = this.pingTags();
        this.pingSumMs += ss, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ss);
        const qs = this.pingTags();
        return (null === Ms || void 0 === Ms ? void 0 : Ms.ping_avg_bucket) !== (null === qs || void 0 === qs ? void 0 : qs.ping_avg_bucket) || (null === Ms || void 0 === Ms ? void 0 : Ms.ping_max_bucket) !== (null === qs || void 0 === qs ? void 0 : qs.ping_max_bucket)
      }
      addUnboundKeyPresses(ss) {
        for (const [qs, Ps] of ss) {
          var Ms;
          this.unboundKeyPresses.set(qs, (null !== (Ms = this.unboundKeyPresses.get(qs)) && void 0 !== Ms ? Ms : 0) + Ps)
        }
      }
      toProperties() {
        var ss;
        let Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ss = this.gamesJoined[0]) && void 0 !== ss ? ss : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Ms),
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
        let ss = 0,
          Ms = "",
          qs = 0;
        for (const [Ps, as] of this.unboundKeyPresses) ss += as, (as > qs || as === qs && Ps < Ms) && (Ms = Ps, qs = as);
        return {
          unbound_key_presses: ss,
          top_unbound_key: Ms
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: sM(this.pingSumMs / this.pingSamples),
          ping_max_bucket: sM(this.maxPingMs)
        }
      }
      isQuickQuit(ss) {
        var Ms;
        if (null === this.firstGame) return !1;
        const qs = null !== (Ms = this.firstGame.leftAtMs) && void 0 !== Ms ? Ms : ss;
        return null !== qs && qs - this.firstGame.joinedAtMs < Ps.o
      }
    }
    var qM = qs(422),
      PM = qs(785),
      aM = qs(450),
      YM = qs(1326),
      bM = qs(782),
      gM = qs(4417),
      vM = qs(25),
      FM = qs(2375),
      zM = qs(28),
      XM = qs(1654),
      dM = qs(1576),
      oM = qs(1839),
      BM = qs(2721),
      OM = qs(1985),
      JM = qs(43036),
      iM = qs(90),
      DM = qs(43034),
      tM = qs(1591);
    class GM {
      constructor(ss, Ms, qs) {
        this.replay = ss, this.quitContext = Ms, this.flows = qs, this.errorThrottle = new ws({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ws({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ss => {
            const Ms = ss.error;
            this.captureError("error", ss.message, ss.filename ? `${ss.filename}:${ss.lineno}:${ss.colno}` : null, Ms instanceof Error ? Ms.name : null, (0, DM.d)(ss))
          })), window.addEventListener("unhandledrejection", (ss => {
            const Ms = ss.reason;
            this.captureError("unhandled_rejection", Ms instanceof Error ? Ms.message : String(Ms), null, Ms instanceof Error ? Ms.name : null, (0, DM.d)(ss))
          })), zM.l.subscribe("unrecoverableError", (ss => {
            this.captureError("unrecoverable", ss, null, null, !0)
          })),
          function(ss) {
            var Ms, qs;
            if ("undefined" === typeof PerformanceObserver || null === (Ms = null === (qs = PerformanceObserver.supportedEntryTypes) || void 0 === qs ? void 0 : qs.includes("long-animation-frame")) || void 0 === Ms || !Ms) return;
            let Ps = null;
            new PerformanceObserver((Ms => {
              for (const Ys of Ms.getEntries()) {
                var qs, as;
                const Ms = Ys,
                  bs = !(null !== Ps && Ms.startTime - Ps.endMs < 50) || Ms.duration >= 3 * (null !== (qs = null === (as = Ps) || void 0 === as ? void 0 : as.durationMs) && void 0 !== qs ? qs : 0);
                Ps = {
                  endMs: Ms.startTime + Ms.duration,
                  durationMs: Ms.duration
                }, !document.hidden && Ms.duration >= 100 && bs && ss({
                  frameMs: Ms.duration,
                  mainThreadMs: (0, tM.i)(Ms)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ss => {
            this.onFrameHitch(ss)
          }))
      }
      attachToRender() {
        var ss;
        if (this.attachedToRender) return;
        const Ms = (0, dM.Z)().gameRender();
        if (null === Ms) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Ms.renderer],
          ["gpu_vendor", (0, iM.getGpuVendor)()]
        ]));
        const qs = null !== (ss = Ms.contextEvents) && void 0 !== ss ? ss : Ms.canvas;
        qs.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), qs.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ss, Ms, qs, as, Ys) {
        const bs = Gs(Ms).slice(0, 300);
        Ys && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const gs = this.errorThrottle.allow(`${ss}:${bs}`, Date.now());
        null !== gs && (this.replay.captureClientError(ss, bs, {
          source: qs,
          error_name: as,
          suppressed_since_last: gs
        }), this.replay.addReplayMarker(Ps.m.error, {
          kind: ss,
          message: bs
        }))
      }
      onFrameHitch(ss) {
        let {
          frameMs: Ms,
          mainThreadMs: qs
        } = ss;
        const Ps = this.flows.stay;
        if (null === Ps || null === Ps.playableAtMs || performance.now() - Ps.playableAtMs < 2e3) return;
        (0, OM.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Ms));
        const as = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== as && this.replay.capture("frame_hitch", {
          Rv: Math.round(Ms),
          main_thread_ms: Math.round(qs),
          game_name_with_variation: Ps.name,
          suppressed_since_last: as
        })
      }
    }
    var ZM = qs(8214),
      UM = qs(436);
    class QM {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ss, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Ms ? 1 / 0 : ss.indexOf(Ms)
      }
      reach(ss) {
        const Ms = this.steps.indexOf(ss);
        if (Ms > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Ms), null;
        const qs = Ms === this.gateIndex ? Math.max(Ms, this.heldIndex) : Ms;
        return qs <= this.furthestIndex ? null : (this.furthestIndex = qs, qs)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const WM = {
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
    class EM {
      constructor(ss) {
        this.threshold = ss, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ss) {
        const {
          count: Ms,
          windowMs: qs
        } = this.threshold;
        if (!this.armed && ss - this.lastAtMs >= qs && (this.armed = !0), this.lastAtMs = ss, !this.armed) return !1;
        for (this.times.push(ss); this.times.length > 0 && ss - this.times[0] >= qs;) this.times.shift();
        return !(this.times.length < Ms) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class cM {
      constructor(ss) {
        this.onSignal = ss, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Ms, qs] of Object.entries(WM)) this.bursts.set(Ms, new EM(qs))
      }
      note(ss, Ms) {
        if (this.bursts.get(ss).note(Ms)) {
          const {
            count: Ms,
            windowMs: qs
          } = WM[ss];
          this.signal(ss, Ms, qs)
        }
      }
      checkIdle(ss) {
        let {
          nowMs: Ms,
          lastInputAtMs: qs,
          pointerLocked: Ps,
          playable: as,
          visible: Ys
        } = ss;
        Ms - (null !== qs && void 0 !== qs ? qs : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Ps && as && Ys && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = ss && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ss ? 1 : 0),
          frustration_signals: Ms.join(",")
        }
      }
      signal(ss, Ms, qs) {
        this.signalCount++, this.seen.includes(ss) || this.seen.push(ss), this.onSignal(ss, Ms, qs)
      }
    }
    const SM = ZM.h.indexOf("first_input"),
      pM = ZM.h.indexOf("first_move"),
      HM = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class KM {
      constructor(ss, Ms, qs) {
        this.replay = ss, this.quitContext = Ms, this.deps = qs, this.ladder = new QM(ZM.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ws({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new bs(ss), this.frustration = new cM(((ss, Ms, qs) => {
          this.onFrustration(ss, Ms, qs)
        })), Ms.setFlowProperties((ss => this.quitProperties(ss)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ss;
        this.reachStep("page_loaded"), zM.l.subscribe("sessionReplayStayOpened", (ss => {
          this.resendStay(ss)
        })), zM.l.subscribe("pointerLockUpdate", (ss => {
          this.pointerLockChanged(ss)
        })), zM.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), zM.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), zM.l.subscribe("controlsTutorialShown", (ss => {
          this.controlsTutorialShown(ss)
        })), zM.l.subscribe("showShopTouchTutorial", (ss => {
          !1 !== ss && this.controlsTutorialShown("shop")
        })), zM.l.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
          this.inGameMenuChanged(ss)
        })), zM.l.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
          this.everythingMenuChanged(ss)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ss = (0, JM.c)()) || void 0 === ss || ss.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ss, Ms, qs) {
        const Ps = qs && Ms === this.lastGameName;
        this.lastGameName = Ms, this.stopWatchingMoves();
        const as = {
          name: Ms,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new QM(ZM.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = as, this.reachStayStep("joined"), ss >= 2 && !Ps && this.reachStep("second_game"), as
      }
      gamePlayable() {
        const ss = this.currentStay;
        null !== ss && (ss.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ss = this.currentStay;
        null === ss || null === ss.playableAtMs || ss.ladder.furthestStepIndex >= SM || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      iX() {
        var ss, Ms, qs;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ss = this.quitContext.getLastInputAtMs()) && void 0 !== ss ? ss : 0, null !== (Ms = null === (qs = this.currentStay) || void 0 === qs ? void 0 : qs.playableAtMs) && void 0 !== Ms ? Ms : 0),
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
          input: HM[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ss) {
        null !== ss && this.menuOpened(ss, "inventory" === ss ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ss) {
        const Ms = null === this.everythingMenu;
        this.everythingMenu = ss, null !== ss && (this.menuOpened(ss, ss === UM.q.SETTINGS ? "first_settings_open" : null), ss === UM.q.SETTINGS && Ms && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ss) {
        ss ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ss) {
        const Ms = `controls_tutorial_${ss}`;
        this.activations.has(Ms) || (this.activations.add(Ms), this.replay.capture("controls_tutorial_shown", {
          tutorial: ss,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ss = this.currentStay;
        null !== ss && ss.unboundKeyPresses < ZM.j && (ss.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ss.unboundKeyPresses
        }))
      }
      noteFrustration(ss) {
        this.frustration.note(ss, this.deps.now())
      }
      quitProperties(ss) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ss),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ss;
        return {
          furthest_step: null !== (ss = this.ladder.furthest) && void 0 !== ss ? ss : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ss) {
        null !== this.ladder.reach(ss) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Ps.m.step, {
          step: ZM.d.indexOf(ss)
        }))
      }
      resendStay(ss) {
        const Ms = this.currentStay;
        var qs;
        null !== Ms && Ms.name === ss && this.deps.publishStayProgress({
          furthestStep: null !== (qs = Ms.ladder.furthest) && void 0 !== qs ? qs : void 0,
          unboundKeyPresses: Ms.unboundKeyPresses
        })
      }
      reachStayStep(ss) {
        var Ms;
        const qs = null === (Ms = this.currentStay) || void 0 === Ms ? void 0 : Ms.ladder;
        void 0 !== qs && null !== qs.reach(ss) && this.deps.publishStayProgress({
          furthestStep: qs.furthest
        })
      }
      menuOpened(ss, Ms) {
        this.replay.capture("menu_opened", {
          menu: ss
        }), null !== Ms && this.activate(Ms)
      }
      activate(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ss) || (this.activations.add(ss), this.replay.capture(ss, {
          ...Ms,
          ...this.timing()
        }))
      }
      timing() {
        var ss, Ms;
        const qs = this.deps.now(),
          Ps = null !== (ss = null === (Ms = this.currentStay) || void 0 === Ms ? void 0 : Ms.playableAtMs) && void 0 !== ss ? ss : null;
        return {
          ms_since_page_load: Math.round(qs),
          ms_since_playable: null === Ps ? null : Math.round(qs - Ps)
        }
      }
      onFrustration(ss, Ms, qs) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Ps.m.frustration, {
          signal: ZM.g.indexOf(ss)
        });
        const as = this.frustrationThrottle.allow(ss, Date.now());
        null !== as && this.replay.capture("frustration_signal", {
          signal: ss,
          count: Ms,
          window_ms: qs,
          suppressed_since_last: as
        })
      }
      watchMoves() {
        var ss, Ms;
        if (0 === this.moveSubscriptions.length && (null !== (ss = null === (Ms = this.currentStay) || void 0 === Ms ? void 0 : Ms.ladder.furthestStepIndex) && void 0 !== ss ? ss : 1 / 0) < pM) {
          const ss = () => {
            this.moved()
          };
          this.moveSubscriptions = [zM.l.subscribe("usedKeyboard", ss), zM.l.subscribe("stickMoved", ss)]
        }
      }
      stopWatchingMoves() {
        for (const ss of this.moveSubscriptions) zM.l.unsubscribe(ss);
        this.moveSubscriptions = []
      }
    }
    const nM = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      IM = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function kM(ss) {
      var Ms;
      return null !== (Ms = IM.find((Ms => ss.includes(Ms)))) && void 0 !== Ms ? Ms : "none"
    }

    function xM(ss, Ms, qs) {
      return null !== ss && Ms - ss < qs
    }
    class LM {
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
      setFlowProperties(ss) {
        this.flowProperties = ss
      }
      noteInput(ss) {
        this.history.lastInputAtMs = ss
      }
      noteHitch(ss) {
        this.history.lastHitchAtMs = ss
      }
      noteDeath(ss) {
        this.history.lastDeathAtMs = ss
      }
      noteError(ss) {
        this.history.lastErrorAtMs = ss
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
      noteAdFinished(ss) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ss
      }
      noteLoadStep(ss) {
        this.lastLoadStep = ss
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ss) {
        const Ms = function(ss, Ms) {
            var qs, Ps;
            const as = [];
            return xM(Ms.lastHitchAtMs, ss.nowMs, 15e3) && as.push("quit_after_hitch"), xM(Ms.lastDeathAtMs, ss.nowMs, 15e3) && as.push("quit_after_death"), ss.loading ? as.push("quit_during_load") : "page" !== ss.quitFrom || ss.inGame && !ss.menuOpen || as.push("quit_in_menu"), xM(null !== (qs = Ms.lastInputAtMs) && void 0 !== qs ? qs : 0, ss.nowMs, 6e4) || as.push("quit_idle"), (!0 === Ms.adPlaying || xM(null !== (Ps = Ms.lastAdFinishedAtMs) && void 0 !== Ps ? Ps : null, ss.nowMs, 3e4)) && as.push("quit_after_ad"), as
          }(ss, this.history),
          qs = function(ss, Ms) {
            var qs;
            return xM(Ms.lastDeathAtMs, ss, 1e4) || xM(null !== (qs = Ms.lastErrorAtMs) && void 0 !== qs ? qs : null, ss, 1e4)
          }(ss.nowMs, this.history),
          Ps = {
            quit_from: ss.quitFrom,
            in_game: ss.inGame,
            quit_reasons: Ms.join(","),
            quit_reason: kM(Ms),
            rage_quit: qs,
            ...this.flowProperties(qs)
          };
        var as;
        Ms.includes("quit_during_load") && (Ps.last_load_step = null !== (as = this.lastLoadStep) && void 0 !== as ? as : "none");
        null !== ss.gameName && (Ps.game_name_with_variation = ss.gameName, Ps.game_name = (0, aM.mc)(ss.gameName));
        for (const Ys of nM) Ps[Ys] = Ms.includes(Ys);
        return {
          reasons: Ms,
          properties: Ps
        }
      }
    }
    class TM {
      constructor(ss) {
        this.deps = ss, this.quitContext = new LM, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(ss) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ss)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ss) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ss
        })
      }
      gameLeft(ss) {
        const Ms = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          qs = this.switching,
          Ps = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ss) return;
        if (qs || (this.loading = !1), Ms) return void this.quitContext.forgetGame();
        const as = this.quitContext.quit({
          quitFrom: "game",
          gameName: ss,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Ps,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), qs ? this.captureSwitch(as) : this.startPendingQuit(as)
      }
      gameReplayOpened(ss) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ss), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ss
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
      pageHidden(ss) {
        if (this.exited) return;
        this.exited = !0;
        const Ms = this.pendingQuit;
        null !== Ms && (clearTimeout(Ms.timer), this.pendingQuit = null, this.deps.onGameQuit(Ms.quit), this.deps.captureOnExit("quit_context", Ms.quit.properties, Ms.atEpochMs));
        const qs = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Ps = this.quitContext.quit(qs);
        this.inGame && this.deps.onGameQuit(Ps), this.deps.captureOnExit("quit_context", {
          ...ss,
          ...Ps.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ss) {
        this.resolvePendingQuitAsSwitch();
        const Ms = {
          quit: ss,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Ms && (this.pendingQuit = null, this.deps.onGameQuit(ss), this.deps.capture("quit_context", ss.properties, Ms.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Ms
      }
      resolvePendingQuitAsSwitch() {
        const ss = this.pendingQuit;
        null !== ss && (clearTimeout(ss.timer), this.pendingQuit = null, "string" === typeof ss.quit.properties.game_name_with_variation && this.captureSwitch(ss.quit))
      }
      captureSwitch(ss) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ss.properties.game_name_with_variation,
          from_game_name: ss.properties.game_name,
          after_death: ss.reasons.includes("quit_after_death"),
          after_hitch: ss.reasons.includes("quit_after_hitch")
        })
      }
    }
    var lM = qs(8226);
    class AM {
      constructor(ss) {
        this.replay = ss, this.pointerLockThrottle = new ws({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ss) {
        ss.onUnboundKey((ss => {
          this.onUnboundKey(ss)
        })), ss.onPointerLock((ss => {
          const Ms = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Ms && this.replay.capture("pointer_lock_changed", {
            locked: ss,
            in_game: "inGame" === vM.d.get("gameState"),
            menu_open: (0, OM.p)(),
            suppressed_since_last: Ms
          })
        })), zM.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ss) {
        var Ms, qs;
        const Ps = (0, XM.e)().gameNameWithVariation;
        Ps !== this.game && (this.flush(!1), this.game = Ps);
        const as = null !== (Ms = (0, lM.g)(ss)) && void 0 !== Ms ? Ms : ss;
        this.counts.set(as, (null !== (qs = this.counts.get(as)) && void 0 !== qs ? qs : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ss) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Ms = (qs = this.counts, [...qs].sort(((ss, Ms) => Ms[1] - ss[1] || (ss[0] < Ms[0] ? -1 : 1))));
        var qs;
        let Ps = 0;
        for (const [, Ys] of Ms) Ps += Ys;
        const as = {
          key_counts: Object.fromEntries(Ms),
          keys: Ms.map((ss => {
            let [Ms] = ss;
            return Ms
          })).join(","),
          top_key: Ms[0][0],
          presses: Ps,
          game_name: null === this.game ? null : (0, aM.mc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ss ? this.replay.captureOnExit("unbound_keys", as) : this.replay.capture("unbound_keys", as)
      }
    }
    var fM = qs(753);

    function RM(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = fM.h[ss]) || void 0 === qs ? void 0 : qs.toLowerCase()) && void 0 !== Ms ? Ms : String(ss)
    }
    class yM {
      constructor(ss, Ms) {
        this.replay = ss, this.quitContext = Ms, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ss) {
        if (this.steps.has(ss)) return;
        const Ms = performance.now();
        this.steps.set(ss, Ms);
        const qs = RM(ss);
        this.quitContext.noteLoadStep(qs), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: qs,
          step_number: ss,
          ms_since_page_load: Math.round(Ms),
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
        let ss = null,
          Ms = null;
        for (const [Ps, as] of [...this.steps].sort(((ss, Ms) => ss[1] - Ms[1]))) null !== Ms && (null === ss || as - Ms > ss.ms) && (ss = {
          step: Ps,
          ms: as - Ms
        }), Ms = as;
        const qs = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: qs,
          slowest_load_step: null === ss ? null : RM(ss.step),
          slowest_load_step_ms: null === ss ? null : Math.round(ss.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const CM = ["keydown", "pointerdown", "touchstart"];

    function eM() {
      return performance.getEntriesByType("navigation")[0]
    }
    class hM {
      constructor(ss) {
        this.replay = ss, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ss) {
            var Ms;
            let qs = !1;
            const Ps = (Ms, Ps, as) => {
              qs || (qs = !0, ss(Ms, Ps, as))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Ms = PerformanceObserver.supportedEntryTypes) && void 0 !== Ms && Ms.includes("first-input")) {
              const ss = new PerformanceObserver((Ms => {
                const [qs] = Ms.getEntries();
                ss.disconnect(), Ps(qs.name, qs.startTime, !0)
              }));
              return void ss.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const as = new AbortController,
              Ys = ss => {
                as.abort(), Ps(ss.type, ss.timeStamp, !1)
              };
            for (const bs of CM) window.addEventListener(bs, Ys, {
              capture: !0,
              passive: !0,
              signal: as.signal
            })
          }(((ss, Ms, qs) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ss],
              ["ms_since_page_load", Math.round(Ms)],
              ["buffered", qs]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ss, Ms) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ss],
          ["ms_since_playable", Math.round(performance.now() - Ms)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ss = eM(),
          Ms = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ss ? Math.round(ss.responseStart) : null,
          first_contentful_paint_ms: Ms ? Math.round(Ms.startTime) : null,
          dom_content_loaded_ms: null !== ss && void 0 !== ss && ss.domContentLoadedEventEnd ? Math.round(ss.domContentLoadedEventEnd) : null,
          transfer_kb: ss ? Math.round(ss.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const qs = () => {
          var ss, Ms;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ss = null === (Ms = eM()) || void 0 === Ms ? void 0 : Ms.loadEventStart) && void 0 !== ss ? ss : performance.now())
          })
        };
        "complete" === document.readyState ? qs() : window.addEventListener("load", qs, {
          once: !0
        })
      }
    }
    class NM {
      constructor(ss, Ms) {
        this.replay = ss, this.quitContext = Ms, this.settings = vM.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        zM.l.subscribe("purchaseStarted", (ss => {
          let {
            product: Ms
          } = ss;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Ms
          })
        })), zM.l.subscribe("purchaseEnded", (ss => {
          let {
            outcome: Ms
          } = ss;
          this.replay.capture("purchase_ended", {
            outcome: Ms
          })
        })), zM.l.subscribe("adRequested", (ss => {
          let {
            adKind: Ms,
            provider: qs
          } = ss;
          this.adRequest = {
            adKind: Ms,
            provider: qs,
            atMs: performance.now()
          }
        })), zM.l.subscribe("appManagerUpdated|soundOnFromAd", (ss => {
          ss && null !== this.playingAd ? this.onAdFinished() : ss || null !== this.playingAd || this.onAdStarted()
        })), zM.l.subscribe("appManagerUpdated|clientEscMenuOptions", (ss => {
          vM.d.isApplyingDefaults ? this.settings = ss : this.onSettingsChanged(ss)
        }))
      }
      onAdStarted() {
        var ss, Ms;
        const qs = performance.now(),
          Ps = null !== this.adRequest && qs - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ss = null === Ps || void 0 === Ps ? void 0 : Ps.adKind) && void 0 !== ss ? ss : "unknown",
          provider: null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.provider) && void 0 !== Ms ? Ms : null,
          startedAtMs: qs
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, qs))
      }
      onAdFinished() {
        const ss = performance.now(),
          Ms = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ss), this.replay.capture("ad_finished", {
          ...this.adProperties(Ms, ss),
          ad_ms: Math.round(ss - Ms.startedAtMs)
        })
      }
      adProperties(ss, Ms) {
        return {
          ad_kind: ss.ad_kind,
          provider: ss.provider,
          minutes_since_page_load: Math.floor(Ms / 6e4),
          in_game: "inGame" === vM.d.get("gameState")
        }
      }
      onSettingsChanged(ss) {
        Object.assign(this.pendingSettings, function(ss, Ms) {
          const qs = {};
          for (const Ps of Object.keys(Ms)) ss[Ps] !== Ms[Ps] && (qs[Ps] = Ms[Ps]);
          return qs
        }(this.settings, ss)), this.settings = ss, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function uM(ss) {
      switch ((0, qM.s)(ss)) {
        case PM.c.DISCORD_GUILD:
          return "discord_guild";
        case PM.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, qM.I)(ss) ? "public" : "private"
      }
    }
    class VM {
      constructor(ss) {
        this.replay = ss, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new hM(ss), this.leaves = new TM({
          capture: (Ms, qs, Ps) => {
            void 0 === Ps ? ss.capture(Ms, qs) : ss.captureAt(Ms, qs, Ps)
          },
          captureOnExit: (Ms, qs, Ps) => {
            ss.captureOnExit(Ms, qs, Ps)
          },
          onGameQuit: ss => {
            let {
              reasons: Ms,
              properties: qs
            } = ss;
            const Ps = qs.game_name_with_variation;
            zM.l.ez("sessionReplayGameQuit", {
              reasons: Ms,
              gameName: "string" === typeof Ps ? Ps : null
            })
          },
          isMenuOpen: OM.p,
          isJoinAbandoned: BM.h,
          now: () => performance.now()
        }), this.joinLoad = new yM(ss, this.leaves.quitContext), this.flows = function(ss, Ms) {
          return new KM(ss, Ms, {
            now: () => performance.now(),
            isTouchScreen: () => vM.d.get("isTouchScreen"),
            getInputDevice: () => vM.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ss => {
              zM.l.ez("sessionReplayStayProgress", ss)
            }
          })
        }(ss, this.leaves.quitContext), this.health = new GM(ss, this.leaves.quitContext, this.flows)
      }
      start() {
        const ss = (0, JM.c)(),
          Ms = new AM(this.replay);
        null !== ss && Ms.start(ss), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const qs = vM.d.get("gameState");
        "inGame" === qs ? this.joinConnectedGame() : "loadingScreen" !== qs && "findingLobby" !== qs || this.leaves.joinStarted(), this.subscribeToGameFlow(), new NM(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, dM.L)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.nG()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Ms.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ss = ss => {
          var Ms, qs;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ss.timeStamp), this.flows.input();
          const Ps = null !== (Ms = null === (qs = this.flows.stay) || void 0 === qs ? void 0 : qs.playableAtMs) && void 0 !== Ms ? Ms : null;
          this.pageEvents.firstInGameInputSent || null === Ps || this.pageEvents.onFirstInGameInput(ss.type, Ps)
        };
        for (const Ms of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Ms, ss, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        zM.l.subscribe("joinedGame", (ss => {
          let {
            gameNameWithVariation: Ms,
            lobbyName: qs
          } = ss;
          (0, BM.h)() || this.onJoinedGame(Ms, qs)
        })), zM.l.subscribe("leaveGame", (() => {
          var ss, Ms;
          const qs = null !== (ss = null === (Ms = this.flows.stay) || void 0 === Ms ? void 0 : Ms.name) && void 0 !== ss ? ss : null;
          this.onLeftGame(), this.leaves.gameLeft(qs)
        })), zM.l.subscribe("replayViewer|replayLoaded", (() => {
          const ss = this.flows.stay;
          null !== ss && (this.onLeftGame(), this.leaves.gameReplayOpened(ss.name))
        })), zM.l.subscribe("matchmakeAndPlayStepCompleted", (ss => {
          let {
            step: Ms
          } = ss;
          this.joinLoad.stepCompleted(Ms)
        })), zM.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), zM.l.subscribe("joinFailed", (ss => {
          let {
            step: Ms,
            severity: qs
          } = ss;
          this.leaves.joinFailed({
            step: Ms,
            severity: qs,
            game_name_with_variation: (0, XM.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), zM.l.subscribe("kickedForAfk", (() => {
          var ss, Ms;
          this.leaves.kickedForAfk(null !== (ss = null === (Ms = this.flows.stay) || void 0 === Ms ? void 0 : Ms.name) && void 0 !== ss ? ss : null)
        })), zM.l.subscribe("unwantedLeftGame", (ss => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ss.reason,
            can_reconnect: ss.canReconnect,
            automatically_reconnect: ss.automaticallyReconnect,
            requires_refresh: ss.requiresRefresh
          })
        })), zM.l.subscribe("appManagerUpdated|gameState", (ss => {
          "loadingScreen" === ss ? this.leaves.joinStarted() : "findingLobby" === ss ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: vM.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ss ? this.onPlayable() : "landingPage" === ss && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), zM.l.subscribe("appManagerUpdated|gameEntrySource", (ss => {
          "autoReconnect" !== ss && "manualReconnect" !== ss || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ss
          })
        })), zM.l.subscribe("sessionReplayPlayerKill", (ss => {
          let {
            killstreak: Ms
          } = ss;
          this.replay.capture("player_kill", {
            killstreak: Ms
          })
        }))
      }
      onPlayable() {
        (0, BM.h)() || (0, XM.h)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, XM.h)()) return;
        const {
          gameNameWithVariation: ss,
          lobbyName: Ms
        } = (0, XM.e)();
        null !== ss && null !== Ms ? this.onJoinedGame(ss, Ms) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ss, Ms) {
        this.replay.takeFullSnapshot();
        const qs = (0, qM.I)(Ms),
          Ps = vM.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ss, "autoReconnect" === Ps || "manualReconnect" === Ps), "inGame" === vM.d.get("gameState") && this.flows.gamePlayable();
        const as = oM.clientSidePartyStateManager.getPartyInformation(),
          Ys = {
            game_name: (0, aM.mc)(ss),
            game_name_with_variation: ss,
            game_number: this.gamesJoined,
            game_analytics_id: (0, YM.g)(ss, qs),
            is_custom_game: (0, bM.o)(ss),
            lobby_type: uM(Ms),
            in_party: null !== as,
            party_size: null === as ? 0 : as.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ss, Ys), this.replay.capture("game_joined", {
          ...Ys,
          entry_source: Ps
        }), this.replay.capture("$screen", {
          $screen_name: Ys.is_custom_game ? `custom: ${Ys.game_analytics_id}` : Ys.game_name
        }), this.subscribeToDeaths(ss)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ss = this.flows.stay;
        null !== ss && (this.replay.capture("game_left", {
          game_name_with_variation: ss.name,
          duration_ms: Date.now() - ss.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ss) {
        this.unsubscribeDeaths();
        let Ms = !0;
        this.unsubscribeDeaths = FM.gameBridge.subscribe("localPlayerAliveSet", (qs => {
          const as = Ms && !qs;
          if (Ms = qs, as) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Ms, qs, as] = FM.gameBridge.lookup("localPos", null), Ys = {
              x: Math.round(Ms),
              y: Math.round(qs),
              z: Math.round(as)
            }, bs = this.flows.stay, gs = null === bs ? {} : {
              death_number: ++bs.deaths,
              seconds_since_join: Math.round((Date.now() - bs.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Ys,
              game_name_with_variation: ss,
              ...gs
            }), this.replay.addReplayMarker(Ps.m.death, Ys)
          }
        }))
      }
      nG() {
        this.health.attachToRender();
        const ss = performance.now(),
          Ms = ss - this.lastTickMs,
          qs = Ms <= 5e3,
          as = this.flows.stay;
        if (null !== as && null !== as.playableAtMs && !document.hidden && qs && as.visiblePlayedMs < 6e4 && (as.visiblePlayedMs += Ms, as.visiblePlayedMs >= 6e4)) {
          const Ms = Math.round(ss);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: as.name,
            ms_since_page_load: Ms,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Ms
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.iX();
        const Ys = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Ys && qs && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Ms : null);
        const bs = Ys ? gM.d.getLastColyseusPingMs() : null;
        var gs;
        (null !== bs && this.replay.addPingSample(bs), this.framesThisTick = 0, this.lastTickMs = ss, this.ticks++, this.ticks % 2 === 0) && (Ys && (this.inputSinceActiveMarker || !0 === (null === (gs = (0, JM.c)()) || void 0 === gs ? void 0 : gs.isHeld())) && this.replay.addReplayMarker(Ps.m.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var wM = qs(1492),
      rM = qs(1480),
      jM = qs(42998);

    function mM(ss) {
      return ss.length + 64
    }
    async function sq() {
      return new Response("{}")
    }

    function Mq(ss, Ms, qs) {
      return jM.h.fetch(ss, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Ms,
        signal: (0, wM.u)(3e4)
      }, qs)
    }
    class qq {
      constructor(ss) {
        var Ms, qs, Ps;
        let as = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ss, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Ms = as.url) && void 0 !== Ms ? Ms : `${rM.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (qs = as.post) && void 0 !== qs ? qs : Mq, this.isHidden = null !== (Ps = as.isHidden) && void 0 !== Ps ? Ps : () => "hidden" === document.visibilityState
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
      add(ss) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Ms = function(ss) {
            const Ms = {
              ...ss.properties
            };
            return void 0 !== ss.$set && (Ms.$set = {
              ...ss.properties.$set,
              ...ss.$set
            }), void 0 !== ss.$set_once && (Ms.$set_once = {
              ...ss.$set_once,
              ...ss.properties.$set_once
            }), void 0 !== ss.$unset && (Ms.$unset = ss.$unset), {
              uuid: ss.uuid,
              event: ss.event,
              timestampMs: ss.timestamp.getTime(),
              properties: JSON.stringify(Ms)
            }
          }(ss),
          qs = (0, jM.l)(JSON.stringify(Ms));
        Ms.properties.length > 32768 || Ms.event.length > 64 || mM(this.uploadToken) + qs > 102400 ? console.warn(`Session replay timeline event ${Ms.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Ms,
          bytes: qs,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ss, Ms) => ss.event.timestampMs - Ms.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ss = this.takeBatch();
          this.refusedTokens.has(ss.uploadToken) || this.send(ss)
        }
      }
      trimToCap() {
        let ss = this.retries.length + this.queue.length - 1e3;
        if (ss <= 0) return void(this.overflowWarned = !1);
        const Ms = Math.min(ss, this.retries.length);
        this.retries.splice(0, Ms), ss -= Ms, this.queue.splice(0, ss), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ss = this.queue.shift(),
          Ms = [ss];
        let qs = mM(ss.uploadToken) + ss.bytes;
        for (; this.queue.length > 0 && Ms.length < 100 && this.queue[0].uploadToken === ss.uploadToken && qs + this.queue[0].bytes <= 32768;) {
          const ss = this.queue.shift();
          Ms.push(ss), qs += ss.bytes
        }
        return {
          uploadToken: ss.uploadToken,
          events: Ms
        }
      }
      async send(ss) {
        const Ms = await this.sendOnce(ss);
        if ("refused" === Ms && this.refusedTokens.add(ss.uploadToken), "retryLater" !== Ms) return;
        const qs = ss.events.filter((ss => ++ss.attempts < 3));
        qs.length < ss.events.length && console.error(`Session replay timeline: dropped ${ss.events.length-qs.length} events after 3 attempts.`), this.retries.push(...qs), this.trimToCap()
      }
      async sendOnce(ss) {
        const Ms = {
            uploadToken: ss.uploadToken,
            sentAtMs: Date.now(),
            events: ss.events.map((ss => ss.event))
          },
          qs = JSON.stringify(Ms);
        let Ps, as = null;
        try {
          Ps = await this.post(this.url, qs, (0, jM.l)(qs)), Ps.ok && (as = await Ps.json())
        } catch (Ys) {
          return console.warn("Session replay timeline upload failed.", Ys), "retryLater"
        }
        return null === as ? 408 === Ps.status || 429 === Ps.status || Ps.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${Ps.status}; dropped ${ss.events.length} events.`), "dropped") : "rejected" in as ? as.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${as.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var Pq = qs(42985),
      aq = qs(6062),
      Yq = qs(1578);
    class bq {
      constructor(ss) {
        var Ms;
        this.tags = new MM, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new bs(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: qs
        } = ss;
        this.onDomBatch = ss.onDomBatch;
        const gs = null !== ss.onDomBatch;
        gs && this.patchRecorder(), this.timeline = new qq(qs.uploadToken, ss.dryRun ? {
            post: sq
          } : {}), this.timeline.start(),
          function(ss) {
            const Ms = {
                supportedCompression: [as.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              qs = window;
            qs._POSTHOG_REMOTE_CONFIG = {
              ...qs._POSTHOG_REMOTE_CONFIG,
              [ss]: {
                config: Ms
              }
            }
          }(ss.posthog.projectApiKey), as.f.init(ss.posthog.projectApiKey, As({
            apiHost: ss.posthog.apiHost,
            recordingId: qs.recordingId,
            recordDom: gs,
            ownOrigins: [window.location.origin, new URL(rM.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: qs.anonymised,
            showsChat: (0, Ps.z)(qs),
            allowAutomatedBrowsers: (0, aq.b)((0, aq.d)(), !1),
            onTimelineEvent: ss => {
              this.timeline.add(ss), "$pageview" === ss.event && ss.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ss.properties.$current_url
              })
            },
            onDomBatch: ss => {
              this.takeDomBatch(ss)
            }
          })), gs && as.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = qs.recordingId, as.f.onSessionId((ss => {
            ss !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ss} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ss, Ms) {
            const {
              recording: qs
            } = ss, Ps = {
              ...qs.tags,
              site_used: ys.siteUsed,
              subsite_used: null !== ys.subsiteUsed && void 0 !== ys.subsiteUsed ? ys.subsiteUsed : "",
              is_iframed: ys.isIframed,
              entry_path: location.pathname,
              ...Cs(),
              ...hs(qs, Ms),
              client_build: Rs.b
            };
            as.f.register(Ps), null !== ss.videoStatus && as.f.register({
              replay_video_status: ss.videoStatus
            }), as.f.setPersonProperties(Ps, {
              ...Ns("initial_", Ps),
              ...es(qs)
            })
          }(ss, gs),
          function(ss) {
            if (ss) return;
            const Ms = ss => {
                as.f.register({
                  replay_visit_key: (0, Vs.g)(ss)
                })
              },
              qs = (0, us.peekVisitSessionId)();
            null !== qs && Ms(qs), (0, us.onVisitStarted)(Ms)
          }(qs.anonymised), this.fpsMonitor = new Ys.d({
            onEpisodeStarted: ss => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ss)
              }), zM.l.ez("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ss => {
              this.capture("low_fps_episode", {
                duration_ms: ss.durationMs,
                min_fps: ss.minFps,
                avg_fps: ss.avgFps
              }), zM.l.ez("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new ms({
            dashboardHost: null !== (Ms = ss.posthog.dashboardHost) && void 0 !== Ms ? Ms : ss.posthog.apiHost,
            recordingId: qs.recordingId,
            getSessionId: () => as.f.get_session_id(),
            domRecorded: gs,
            captureError: (ss, Ms) => {
              this.captureClientError("logged", ss, Ms)
            }
          }), (0, Yq.annotateLoggedErrors)(((ss, Ms) => this.errorLogLink.annotate(ss, Ms))), new VM(this).start()
      }
      capture(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        as.f.capture(ss, Ms)
      }
      captureAt(ss, Ms, qs) {
        as.f.capture(ss, Ms, {
          timestamp: new Date(qs)
        })
      }
      captureOnExit(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        as.f.capture(ss, Ms, {
          timestamp: new Date(qs)
        })
      }
      captureClientError(ss, Ms, qs) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ss,
          message: Gs(Ms).slice(0, 300),
          source: null,
          error_name: null,
          ...qs
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ss = performance.now() + 1500,
          Ms = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ss) && clearInterval(Ms)
          }), 100)
      }
      setVideoStatus(ss, Ms) {
        as.f.register({
          replay_video_status: ss
        });
        const qs = "stopped_cellular" === ss ? "cellular" : "stopped_error" === ss ? "error" : null;
        null !== qs && (this.capture("replay_video_stopped", {
          reason: qs,
          detail: null === Ms ? null : Gs(Ms).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: qs
        }))
      }
      setVideoPaused(ss, Ms) {
        this.heldMarkers.add(Ps.m.videoPaused, {
          paused: ss,
          grabMs: Math.round(10 * Ms) / 10
        })
      }
      stopDomRecording() {
        as.f.stopSessionRecording(), as.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), as.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ss) {
        null !== this.onDomBatch ? this.onDomBatch(ss) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ss;
        return !(null === (ss = as.f.sessionRecording) || void 0 === ss || !ss.started) && (fs().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ss = fs().rrwebPlugins,
            Ms = ss.getRecordConsolePlugin;
          ss.getRecordConsolePlugin = () => Ms({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ss = fs().rrweb.record,
          Ms = ss.takeFullSnapshot;
        ss.takeFullSnapshot = ss => {
          Ms(ss), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Ps.m.clock, {
          epochMs: (0, Pq.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ss, Ms) {
        this.clockMarked && ss % Ms !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ss) {
        var Ms, qs;
        let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || as.f.sessionRecordingStarted()) && null !== (Ms = null === (qs = as.f.sessionRecording) || void 0 === qs ? void 0 : qs.tryAddCustomEvent(ss, Ps)) && void 0 !== Ms && Ms
      }
      gameJoined(ss, Ms) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Ms), as.f.register(Ms), this.firstGameJoined || (this.firstGameJoined = !0, as.f.setPersonProperties(void 0, {
          first_game_ever: Ms.game_name,
          first_game_ever_with_variation: Ms.game_name_with_variation,
          first_game_ever_analytics_id: Ms.game_analytics_id
        })), this.tags.gameJoined(ss, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ss) {
        this.tags.setFlag(ss) && this.updateTags()
      }
      addHitch(ss) {
        this.tags.addHitch(ss) && this.updateTags()
      }
      setSessionProperties(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        as.f.register(ss), Ms && as.f.setPersonProperties(ss)
      }
      addPingSample(ss) {
        this.tags.addPingSample(ss) && this.updateTags()
      }
      addFpsSample(ss) {
        this.fpsMonitor.addSample(ss, Date.now());
        const Ms = this.fpsMonitor.getTags();
        null !== Ms && (this.tags.setFpsTags(Ms), this.updateTags())
      }
      addUnboundKeyPresses(ss) {
        this.tags.addUnboundKeyPresses(ss), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ss = this.tags.toProperties(),
          Ms = JSON.stringify(ss);
        Ms !== this.lastTagsJson && (this.lastTagsJson = Ms, as.f.register(ss), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, as.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ss of this.gameContextKeys) as.f.unregister(ss);
        this.gameContextKeys = []
      }
    }
  },
  42985: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    const Ps = 20;
    let as = Date.now() - performance.now();

    function Ys() {
      const ss = performance.now(),
        Ms = Date.now();
      return Math.abs(Ms - (ss + as)) > Ps && (as = Ms - ss), ss + as
    }
  },
  42998: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => bs,
      l: () => Ys
    });
    var Ps = qs(2018);
    const as = 32768;

    function Ys(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const bs = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, Ms, qs, as) {
        if (this.inFlightBytes + qs > 49152) return await fetch(ss, Ms);
        this.inFlightBytes += qs, this.countLabel(as, 1);
        const Ys = () => {
          this.inFlightBytes -= qs, this.countLabel(as, -1)
        };
        let bs;
        try {
          bs = await fetch(ss, {
            ...Ms,
            keepalive: !0
          })
        } catch (vs) {
          var gs;
          if (Ys(), null !== (gs = Ms.signal) && void 0 !== gs && gs.aborted || (0, Ps.e)()) throw vs;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", vs), await fetch(ss, Ms)
        }
        return Ys(), bs
      }
      isInFlight(ss) {
        var Ms;
        return (null !== (Ms = this.inFlightLabels.get(ss)) && void 0 !== Ms ? Ms : 0) > 0
      }
      sendBeacon(ss, Ms) {
        const qs = Ys(Ms);
        return !(this.inFlightBytes + qs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([Ms], {
          type: "text/plain"
        })), qs)
      }
      sendUploadBeacon(ss, Ms, qs) {
        return !(this.inFlightBytes + qs > 40960) && this.beaconSent(navigator.sendBeacon(ss, Ms), qs)
      }
      countLabel(ss, Ms) {
        var qs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (qs = this.inFlightLabels.get(ss)) && void 0 !== qs ? qs : 0) + Ms)
      }
      beaconSent(ss, Ms) {
        return ss && (this.inFlightBytes += Ms, setTimeout((() => {
          this.inFlightBytes -= Ms
        }), 1e4)), ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);