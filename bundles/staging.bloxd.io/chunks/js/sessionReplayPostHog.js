export const id = 68;
export const ids = [68];
export const modules = {
  43142: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ReplayPostHog: () => Pt
    });
    var ks = ts(4482),
      os = ts(43149),
      Es = ts(43125);
    class Ps {
      constructor(ss) {
        this.replay = ss, this.unsent = []
      }
      add(ss, Cs) {
        this.unsent.push({
          tag: ss,
          payload: Cs
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Os = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      zs = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      hs = "redacted",
      ps = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      xs = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Ds = /\/play\//i,
      qs = /lobby|party/i;

    function fs(ss) {
      try {
        return decodeURIComponent(ss)
      } catch {
        return null
      }
    }

    function Hs(ss) {
      const Cs = ss.includes("%") ? fs(ss) : null;
      if (null === Cs || Cs === ss) return ss;
      let ts = Ts(`?${Cs}`).slice(1);
      return ts === Cs && (ts = Hs(Cs)), ts === Cs ? ss : encodeURIComponent(ts)
    }

    function Ts(ss) {
      return ss.includes("=") || Ds.test(ss) ? ss.replace(ps, ((ss, Cs, ts, ks) => {
        var os;
        const Es = (null !== (os = fs(ts)) && void 0 !== os ? os : ts).toLowerCase();
        if (Os.has(Es)) return `${Cs}${ts}=${hs}`;
        if (zs.has(Es) && "" !== ks) return `${Cs}${ts}=<masked>`;
        const Ps = Hs(ks);
        return Ps === ks ? ss : `${Cs}${ts}=${Ps}`
      })).replace(xs, `$1${hs}`) : ss
    }
    const Ms = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ws(ss, Cs) {
      return Ms.has(ss.toLowerCase()) ? Ts(Cs) : Cs
    }

    function Xs(ss) {
      return qs.test(ss) ? hs : Ts(ss)
    }

    function As(ss) {
      if (ss)
        for (const [Cs, ts] of Object.entries(ss)) "string" === typeof ts && (ss[Cs] = Ts(ts))
    }

    function Ss(ss) {
      var Cs;
      Array.isArray(ss.payload) && (ss.payload = (Cs = ss.payload).some((ss => "string" === typeof ss && qs.test(ss))) ? [JSON.stringify(hs)] : Cs.map((ss => "string" === typeof ss ? Ts(ss) : ss))), Array.isArray(ss.trace) && (ss.trace = ss.trace.map((ss => "string" === typeof ss ? Ts(ss) : ss)))
    }

    function us(ss) {
      if (null === ss) return null;
      const Cs = ss.properties.$snapshot_data;
      return As(ss.properties), As(ss.properties.$set), As(ss.properties.$set_once), As(ss.$set), As(ss.$set_once),
        function(ss) {
          if (Array.isArray(ss))
            for (const Cs of ss) {
              const ss = null === Cs || void 0 === Cs ? void 0 : Cs.data;
              if (!ss || "object" !== typeof ss) continue;
              "string" === typeof ss.href && (ss.href = Ts(ss.href));
              const ts = ss.payload;
              ts && "object" === typeof ts && (Cs.type === ks.d.Plugin && "string" === typeof ss.plugin && ss.plugin.includes("console") ? Ss(ts) : As(ts))
            }
        }(Cs), ss
    }
    const ns = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      vs = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ls = new Set(["data-pad-key", "data-pad-repeat"]),
      Vs = new Set(["href", "src", "srcset", "xlink:href"]),
      Gs = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      as = "img, picture, video";

    function Fs(ss, Cs, ts) {
      const ks = ss.toLowerCase();
      return "style" === ks ? Cs.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Vs.has(ks) && "A" !== ts.tagName ? ws(ss, Cs) : ns.has(ks) || vs.has(ks) || ks.startsWith("data-pad-") && !ls.has(ks) ? Cs : Cs.replace(/\S/g, "*")
    }

    function Bs(ss) {
      if (!/^(https?:\/\/|\/)/i.test(ss)) return ss;
      let Cs;
      try {
        Cs = new URL(ss, "https://bloxd.invalid")
      } catch {
        return ss
      }
      const [ts = "", ...ks] = Cs.pathname.split("/").slice(1), os = `/${ts}${ks.some((ss=>""!==ss))?"/*":""}`;
      return ss.startsWith("/") ? os : `${Cs.origin}${os}`
    }

    function bs(ss) {
      if (ss)
        for (const [Cs, ts] of Object.entries(ss)) Gs.has(Cs) ? delete ss[Cs] : "string" === typeof ts && (ss[Cs] = Bs(ts))
    }

    function cs(ss) {
      ! function(ss) {
        if (Array.isArray(ss))
          for (const Cs of ss) {
            const ss = null === Cs || void 0 === Cs ? void 0 : Cs.data;
            ss && "object" === typeof ss && ("string" === typeof ss.href && (ss.href = Bs(ss.href)), ss.payload && "object" === typeof ss.payload && bs(ss.payload))
          }
      }(ss.properties.$snapshot_data), bs(ss.properties), "$screen" === ss.event && String(ss.properties.$screen_name).startsWith("custom: ") && (ss.properties.$screen_name = `custom: ${String(ss.properties.game_analytics_id)}`), bs(ss.properties.$set), bs(ss.properties.$set_once), bs(ss.$set), bs(ss.$set_once)
    }
    const Ks = ks.j.map((ss => `.${ss}`)).join(", "),
      Rs = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Ls = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function gs(ss, Cs) {
      return null !== Cs && void 0 !== Cs && Cs.closest(Ks) ? ss : ss.replace(/\S/g, "*")
    }

    function Us(ss) {
      const Cs = function(ss) {
        return ss.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Rs, as].join(", "),
            maskTextSelector: "*",
            maskTextFn: ss.showsChat ? gs : null,
            maskAttributeFn: Fs
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Rs, (Cs = ss.ownOrigins, `img[src^="http"]${Cs.map((ss=>`:not([src^="${ss}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ss.showsChat ? Ls : `${Ls}, ${Ks}`,
            maskAttributeFn: ws
          }
        };
        var Cs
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
        custom_personal_data_properties: [...zs],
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
        enable_recording_console_log: Cs.enable_recording_console_log,
        before_send: Cs => {
          const ts = us(Cs);
          return null === ts || (ss.anonymised && cs(ts), "$snapshot" === ts.event ? function(ss, Cs) {
            const {
              $snapshot_data: ts,
              $window_id: ks
            } = ss.properties;
            try {
              Cs({
                windowId: ks,
                events: ts
              })
            } catch (os) {
              console.error("Session replay couldn't take a page recording batch.", os)
            }
          }(ts, ss.onDomBatch) : ss.onTimelineEvent(ts)), null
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
          ...Cs.session_recording
        }
      }
    }

    function ys() {
      return window.__PosthogExtensions__
    }
    var Ws = ts(715),
      is = ts(763);

    function rs() {
      var ss;
      const Cs = navigator,
        ts = new Date;
      return {
        local_hour: ts.getHours(),
        local_weekday: ts.getDay(),
        ...Cs.hardwareConcurrency ? {
          cpu_cores: Cs.hardwareConcurrency
        } : {},
        ...Cs.deviceMemory ? {
          device_memory_gb: Cs.deviceMemory
        } : {},
        ...null !== (ss = Cs.connection) && void 0 !== ss && ss.effectiveType ? {
          network_type: Cs.connection.effectiveType
        } : {}
      }
    }

    function Zs(ss) {
      var Cs;
      const ts = ss.tags;
      return {
        panel_entry_reason: null !== (Cs = ts.recording_reason) && void 0 !== Cs ? Cs : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === ts.sample_rate ? {} : {
          panel_entry_sample_rate: ts.sample_rate
        }
      }
    }

    function Qs(ss, Cs) {
      return {
        recording_id: ss.recordingId,
        recording_scopes: ss.scopes.join(","),
        dom_recorded: Cs
      }
    }

    function Is(ss, Cs) {
      const ts = {};
      for (const [ks, os] of Object.entries(Cs)) ts[`${ss}${ks}`] = os;
      return ts
    }
    var Ys = ts(1016),
      ds = ts(6211);
    class es {
      constructor(ss) {
        this.options = ss, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ss, Cs) {
        this.evictExpired(ss, Cs);
        let ts = this.buckets.get(ss);
        var ks, os;
        (void 0 === ts || Cs - ts.startMs >= this.options.windowMs) && (ts = {
          startMs: Cs,
          count: 0,
          suppressed: null !== (ks = null === (os = ts) || void 0 === os ? void 0 : os.suppressed) && void 0 !== ks ? ks : 0
        }, this.buckets.set(ss, ts));
        if (ts.count >= this.options.maxPerWindow) return ts.suppressed++, null;
        ts.count++;
        const Es = ts.suppressed;
        return ts.suppressed = 0, Es
      }
      evictExpired(ss, Cs) {
        if (!(Cs - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Cs;
          for (const [ts, ks] of this.buckets) {
            const os = (Cs - ks.startMs) / this.options.windowMs;
            ts !== ss && os >= (0 === ks.suppressed ? 1 : 10) && this.buckets.delete(ts)
          }
        }
      }
    }

    function Ns(ss, Cs, ts) {
      const ks = new URL(ss);
      return ks.pathname = `${ks.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Cs)}`, ks.searchParams.set("timestamp", String(Math.round(ts - 5e3))), ks.toString()
    }
    class ms {
      constructor(ss) {
        this.options = ss, this.throttle = new es({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ss, Cs) {
        const ts = Date.now(),
          ks = this.throttle.allow("logged", ts);
        var os;
        null !== ks && this.options.captureError(ss.message || ss.name, {
          error_name: ss.name || null,
          error_fingerprint: null !== (os = Cs.fingerprint) && void 0 !== os ? os : null,
          suppressed_since_last: ks
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Ns(this.options.dashboardHost, this.options.getSessionId(), ts)
          } : {}
        }
      }
    }

    function sC(ss) {
      return ss < 50 ? "<50" : ss < 100 ? "50-100" : ss < 200 ? "100-200" : ss < 400 ? "200-400" : "400+"
    }
    class CC {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(ss, Cs) {
        this.gamesJoined.includes(ss) || this.gamesJoined.push(ss), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Cs,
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
        const Cs = this.pingTags();
        this.pingSumMs += ss, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ss);
        const ts = this.pingTags();
        return (null === Cs || void 0 === Cs ? void 0 : Cs.ping_avg_bucket) !== (null === ts || void 0 === ts ? void 0 : ts.ping_avg_bucket) || (null === Cs || void 0 === Cs ? void 0 : Cs.ping_max_bucket) !== (null === ts || void 0 === ts ? void 0 : ts.ping_max_bucket)
      }
      addUnboundKeyPresses(ss) {
        for (const [ts, ks] of ss) {
          var Cs;
          this.unboundKeyPresses.set(ts, (null !== (Cs = this.unboundKeyPresses.get(ts)) && void 0 !== Cs ? Cs : 0) + ks)
        }
      }
      toProperties() {
        var ss;
        let Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ss = this.gamesJoined[0]) && void 0 !== ss ? ss : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Cs),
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
          Cs = "",
          ts = 0;
        for (const [ks, os] of this.unboundKeyPresses) ss += os, (os > ts || os === ts && ks < Cs) && (Cs = ks, ts = os);
        return {
          unbound_key_presses: ss,
          top_unbound_key: Cs
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: sC(this.pingSumMs / this.pingSamples),
          ping_max_bucket: sC(this.maxPingMs)
        }
      }
      isQuickQuit(ss) {
        var Cs;
        if (null === this.firstGame) return !1;
        const ts = null !== (Cs = this.firstGame.leftAtMs) && void 0 !== Cs ? Cs : ss;
        return null !== ts && ts - this.firstGame.joinedAtMs < ks.t
      }
    }
    var tC = ts(380),
      kC = ts(720),
      oC = ts(404),
      EC = ts(1300),
      PC = ts(717),
      OC = ts(4506),
      zC = ts(12),
      hC = ts(2347),
      pC = ts(14),
      xC = ts(1619),
      DC = ts(1540),
      qC = ts(1828),
      fC = ts(2739),
      HC = ts(1974),
      TC = ts(43114),
      MC = ts(91),
      wC = ts(43107),
      XC = ts(1560);
    class AC {
      constructor(ss, Cs, ts) {
        this.replay = ss, this.quitContext = Cs, this.flows = ts, this.errorThrottle = new es({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new es({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ss => {
            const Cs = ss.error;
            this.captureError("error", ss.message, ss.filename ? `${ss.filename}:${ss.lineno}:${ss.colno}` : null, Cs instanceof Error ? Cs.name : null, (0, wC.b)(ss))
          })), window.addEventListener("unhandledrejection", (ss => {
            const Cs = ss.reason;
            this.captureError("unhandled_rejection", Cs instanceof Error ? Cs.message : String(Cs), null, Cs instanceof Error ? Cs.name : null, (0, wC.b)(ss))
          })), pC.j.subscribe("unrecoverableError", (ss => {
            this.captureError("unrecoverable", ss, null, null, !0)
          })),
          function(ss) {
            var Cs, ts;
            if ("undefined" === typeof PerformanceObserver || null === (Cs = null === (ts = PerformanceObserver.supportedEntryTypes) || void 0 === ts ? void 0 : ts.includes("long-animation-frame")) || void 0 === Cs || !Cs) return;
            let ks = null;
            new PerformanceObserver((Cs => {
              for (const Es of Cs.getEntries()) {
                var ts, os;
                const Cs = Es,
                  Ps = !(null !== ks && Cs.startTime - ks.endMs < 50) || Cs.duration >= 3 * (null !== (ts = null === (os = ks) || void 0 === os ? void 0 : os.durationMs) && void 0 !== ts ? ts : 0);
                ks = {
                  endMs: Cs.startTime + Cs.duration,
                  durationMs: Cs.duration
                }, !document.hidden && Cs.duration >= 100 && Ps && ss({
                  frameMs: Cs.duration,
                  mainThreadMs: (0, XC.l)(Cs)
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
        const Cs = (0, DC.V)().gameRender();
        if (null === Cs) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Cs.renderer],
          ["gpu_vendor", (0, MC.getGpuVendor)()]
        ]));
        const ts = null !== (ss = Cs.contextEvents) && void 0 !== ss ? ss : Cs.canvas;
        ts.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), ts.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ss, Cs, ts, os, Es) {
        const Ps = Xs(Cs).slice(0, 300);
        Es && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Os = this.errorThrottle.allow(`${ss}:${Ps}`, Date.now());
        null !== Os && (this.replay.captureClientError(ss, Ps, {
          source: ts,
          error_name: os,
          suppressed_since_last: Os
        }), this.replay.addReplayMarker(ks.q.error, {
          kind: ss,
          message: Ps
        }))
      }
      onFrameHitch(ss) {
        let {
          frameMs: Cs,
          mainThreadMs: ts
        } = ss;
        const ks = this.flows.stay;
        if (null === ks || null === ks.playableAtMs || performance.now() - ks.playableAtMs < 2e3) return;
        (0, HC.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Cs));
        const os = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== os && this.replay.capture("frame_hitch", {
          qh: Math.round(Cs),
          main_thread_ms: Math.round(ts),
          game_name_with_variation: ks.name,
          suppressed_since_last: os
        })
      }
    }
    var SC = ts(8422),
      uC = ts(392);
    class nC {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ss, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Cs ? 1 / 0 : ss.indexOf(Cs)
      }
      reach(ss) {
        const Cs = this.steps.indexOf(ss);
        if (Cs > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Cs), null;
        const ts = Cs === this.gateIndex ? Math.max(Cs, this.heldIndex) : Cs;
        return ts <= this.furthestIndex ? null : (this.furthestIndex = ts, ts)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const vC = {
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
    class lC {
      constructor(ss) {
        this.threshold = ss, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ss) {
        const {
          count: Cs,
          windowMs: ts
        } = this.threshold;
        if (!this.armed && ss - this.lastAtMs >= ts && (this.armed = !0), this.lastAtMs = ss, !this.armed) return !1;
        for (this.times.push(ss); this.times.length > 0 && ss - this.times[0] >= ts;) this.times.shift();
        return !(this.times.length < Cs) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class VC {
      constructor(ss) {
        this.onSignal = ss, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Cs, ts] of Object.entries(vC)) this.bursts.set(Cs, new lC(ts))
      }
      note(ss, Cs) {
        if (this.bursts.get(ss).note(Cs)) {
          const {
            count: Cs,
            windowMs: ts
          } = vC[ss];
          this.signal(ss, Cs, ts)
        }
      }
      checkIdle(ss) {
        let {
          nowMs: Cs,
          lastInputAtMs: ts,
          pointerLocked: ks,
          playable: os,
          visible: Es
        } = ss;
        Cs - (null !== ts && void 0 !== ts ? ts : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && ks && os && Es && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = ss && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ss ? 1 : 0),
          frustration_signals: Cs.join(",")
        }
      }
      signal(ss, Cs, ts) {
        this.signalCount++, this.seen.includes(ss) || this.seen.push(ss), this.onSignal(ss, Cs, ts)
      }
    }
    const GC = SC.h.indexOf("first_input"),
      aC = SC.h.indexOf("first_move"),
      FC = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class BC {
      constructor(ss, Cs, ts) {
        this.replay = ss, this.quitContext = Cs, this.deps = ts, this.ladder = new nC(SC.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new es({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Ps(ss), this.frustration = new VC(((ss, Cs, ts) => {
          this.onFrustration(ss, Cs, ts)
        })), Cs.setFlowProperties((ss => this.quitProperties(ss)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ss;
        this.reachStep("page_loaded"), pC.j.subscribe("sessionReplayStayOpened", (ss => {
          this.resendStay(ss)
        })), pC.j.subscribe("pointerLockUpdate", (ss => {
          this.pointerLockChanged(ss)
        })), pC.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), pC.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), pC.j.subscribe("controlsTutorialShown", (ss => {
          this.controlsTutorialShown(ss)
        })), pC.j.subscribe("showShopTouchTutorial", (ss => {
          !1 !== ss && this.controlsTutorialShown("shop")
        })), pC.j.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
          this.inGameMenuChanged(ss)
        })), pC.j.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
          this.everythingMenuChanged(ss)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ss = (0, TC.c)()) || void 0 === ss || ss.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ss, Cs, ts) {
        const ks = ts && Cs === this.lastGameName;
        this.lastGameName = Cs, this.stopWatchingMoves();
        const os = {
          name: Cs,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new nC(SC.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = os, this.reachStayStep("joined"), ss >= 2 && !ks && this.reachStep("second_game"), os
      }
      gamePlayable() {
        const ss = this.currentStay;
        null !== ss && (ss.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ss = this.currentStay;
        null === ss || null === ss.playableAtMs || ss.ladder.furthestStepIndex >= GC || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      kD() {
        var ss, Cs, ts;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ss = this.quitContext.getLastInputAtMs()) && void 0 !== ss ? ss : 0, null !== (Cs = null === (ts = this.currentStay) || void 0 === ts ? void 0 : ts.playableAtMs) && void 0 !== Cs ? Cs : 0),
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
          input: FC[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ss) {
        null !== ss && this.menuOpened(ss, "inventory" === ss ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ss) {
        const Cs = null === this.everythingMenu;
        this.everythingMenu = ss, null !== ss && (this.menuOpened(ss, ss === uC.l.SETTINGS ? "first_settings_open" : null), ss === uC.l.SETTINGS && Cs && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ss) {
        ss ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ss) {
        const Cs = `controls_tutorial_${ss}`;
        this.activations.has(Cs) || (this.activations.add(Cs), this.replay.capture("controls_tutorial_shown", {
          tutorial: ss,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ss = this.currentStay;
        null !== ss && ss.unboundKeyPresses < SC.k && (ss.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(ss) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(ks.q.step, {
          step: SC.b.indexOf(ss)
        }))
      }
      resendStay(ss) {
        const Cs = this.currentStay;
        var ts;
        null !== Cs && Cs.name === ss && this.deps.publishStayProgress({
          furthestStep: null !== (ts = Cs.ladder.furthest) && void 0 !== ts ? ts : void 0,
          unboundKeyPresses: Cs.unboundKeyPresses
        })
      }
      reachStayStep(ss) {
        var Cs;
        const ts = null === (Cs = this.currentStay) || void 0 === Cs ? void 0 : Cs.ladder;
        void 0 !== ts && null !== ts.reach(ss) && this.deps.publishStayProgress({
          furthestStep: ts.furthest
        })
      }
      menuOpened(ss, Cs) {
        this.replay.capture("menu_opened", {
          menu: ss
        }), null !== Cs && this.activate(Cs)
      }
      activate(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ss) || (this.activations.add(ss), this.replay.capture(ss, {
          ...Cs,
          ...this.timing()
        }))
      }
      timing() {
        var ss, Cs;
        const ts = this.deps.now(),
          ks = null !== (ss = null === (Cs = this.currentStay) || void 0 === Cs ? void 0 : Cs.playableAtMs) && void 0 !== ss ? ss : null;
        return {
          ms_since_page_load: Math.round(ts),
          ms_since_playable: null === ks ? null : Math.round(ts - ks)
        }
      }
      onFrustration(ss, Cs, ts) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(ks.q.frustration, {
          signal: SC.e.indexOf(ss)
        });
        const os = this.frustrationThrottle.allow(ss, Date.now());
        null !== os && this.replay.capture("frustration_signal", {
          signal: ss,
          count: Cs,
          window_ms: ts,
          suppressed_since_last: os
        })
      }
      watchMoves() {
        var ss, Cs;
        if (0 === this.moveSubscriptions.length && (null !== (ss = null === (Cs = this.currentStay) || void 0 === Cs ? void 0 : Cs.ladder.furthestStepIndex) && void 0 !== ss ? ss : 1 / 0) < aC) {
          const ss = () => {
            this.moved()
          };
          this.moveSubscriptions = [pC.j.subscribe("usedKeyboard", ss), pC.j.subscribe("stickMoved", ss)]
        }
      }
      stopWatchingMoves() {
        for (const ss of this.moveSubscriptions) pC.j.unsubscribe(ss);
        this.moveSubscriptions = []
      }
    }
    const bC = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      cC = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function KC(ss) {
      var Cs;
      return null !== (Cs = cC.find((Cs => ss.includes(Cs)))) && void 0 !== Cs ? Cs : "none"
    }

    function RC(ss, Cs, ts) {
      return null !== ss && Cs - ss < ts
    }
    class LC {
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
        const Cs = function(ss, Cs) {
            var ts, ks;
            const os = [];
            return RC(Cs.lastHitchAtMs, ss.nowMs, 15e3) && os.push("quit_after_hitch"), RC(Cs.lastDeathAtMs, ss.nowMs, 15e3) && os.push("quit_after_death"), ss.loading ? os.push("quit_during_load") : "page" !== ss.quitFrom || ss.inGame && !ss.menuOpen || os.push("quit_in_menu"), RC(null !== (ts = Cs.lastInputAtMs) && void 0 !== ts ? ts : 0, ss.nowMs, 6e4) || os.push("quit_idle"), (!0 === Cs.adPlaying || RC(null !== (ks = Cs.lastAdFinishedAtMs) && void 0 !== ks ? ks : null, ss.nowMs, 3e4)) && os.push("quit_after_ad"), os
          }(ss, this.history),
          ts = function(ss, Cs) {
            var ts;
            return RC(Cs.lastDeathAtMs, ss, 1e4) || RC(null !== (ts = Cs.lastErrorAtMs) && void 0 !== ts ? ts : null, ss, 1e4)
          }(ss.nowMs, this.history),
          ks = {
            quit_from: ss.quitFrom,
            in_game: ss.inGame,
            quit_reasons: Cs.join(","),
            quit_reason: KC(Cs),
            rage_quit: ts,
            ...this.flowProperties(ts)
          };
        var os;
        Cs.includes("quit_during_load") && (ks.last_load_step = null !== (os = this.lastLoadStep) && void 0 !== os ? os : "none");
        null !== ss.gameName && (ks.game_name_with_variation = ss.gameName, ks.game_name = (0, oC.mc)(ss.gameName));
        for (const Es of bC) ks[Es] = Cs.includes(Es);
        return {
          reasons: Cs,
          properties: ks
        }
      }
    }
    class gC {
      constructor(ss) {
        this.deps = ss, this.quitContext = new LC, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Cs = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          ts = this.switching,
          ks = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ss) return;
        if (ts || (this.loading = !1), Cs) return void this.quitContext.forgetGame();
        const os = this.quitContext.quit({
          quitFrom: "game",
          gameName: ss,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: ks,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), ts ? this.captureSwitch(os) : this.startPendingQuit(os)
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
        const Cs = this.pendingQuit;
        null !== Cs && (clearTimeout(Cs.timer), this.pendingQuit = null, this.deps.onGameQuit(Cs.quit), this.deps.captureOnExit("quit_context", Cs.quit.properties, Cs.atEpochMs));
        const ts = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          ks = this.quitContext.quit(ts);
        this.inGame && this.deps.onGameQuit(ks), this.deps.captureOnExit("quit_context", {
          ...ss,
          ...ks.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ss) {
        this.resolvePendingQuitAsSwitch();
        const Cs = {
          quit: ss,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Cs && (this.pendingQuit = null, this.deps.onGameQuit(ss), this.deps.capture("quit_context", ss.properties, Cs.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Cs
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
    var UC = ts(8435);
    class yC {
      constructor(ss) {
        this.replay = ss, this.pointerLockThrottle = new es({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ss) {
        ss.onUnboundKey((ss => {
          this.onUnboundKey(ss)
        })), ss.onPointerLock((ss => {
          const Cs = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Cs && this.replay.capture("pointer_lock_changed", {
            locked: ss,
            in_game: "inGame" === zC.c.get("gameState"),
            menu_open: (0, HC.p)(),
            suppressed_since_last: Cs
          })
        })), pC.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ss) {
        var Cs, ts;
        const ks = (0, xC.b)().gameNameWithVariation;
        ks !== this.game && (this.flush(!1), this.game = ks);
        const os = null !== (Cs = (0, UC.j)(ss)) && void 0 !== Cs ? Cs : ss;
        this.counts.set(os, (null !== (ts = this.counts.get(os)) && void 0 !== ts ? ts : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ss) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Cs = (ts = this.counts, [...ts].sort(((ss, Cs) => Cs[1] - ss[1] || (ss[0] < Cs[0] ? -1 : 1))));
        var ts;
        let ks = 0;
        for (const [, Es] of Cs) ks += Es;
        const os = {
          key_counts: Object.fromEntries(Cs),
          keys: Cs.map((ss => {
            let [Cs] = ss;
            return Cs
          })).join(","),
          top_key: Cs[0][0],
          presses: ks,
          game_name: null === this.game ? null : (0, oC.mc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ss ? this.replay.captureOnExit("unbound_keys", os) : this.replay.capture("unbound_keys", os)
      }
    }
    var WC = ts(692);

    function iC(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = WC.j[ss]) || void 0 === ts ? void 0 : ts.toLowerCase()) && void 0 !== Cs ? Cs : String(ss)
    }
    class rC {
      constructor(ss, Cs) {
        this.replay = ss, this.quitContext = Cs, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ss) {
        if (this.steps.has(ss)) return;
        const Cs = performance.now();
        this.steps.set(ss, Cs);
        const ts = iC(ss);
        this.quitContext.noteLoadStep(ts), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: ts,
          step_number: ss,
          ms_since_page_load: Math.round(Cs),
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
          Cs = null;
        for (const [ks, os] of [...this.steps].sort(((ss, Cs) => ss[1] - Cs[1]))) null !== Cs && (null === ss || os - Cs > ss.ms) && (ss = {
          step: ks,
          ms: os - Cs
        }), Cs = os;
        const ts = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: ts,
          slowest_load_step: null === ss ? null : iC(ss.step),
          slowest_load_step_ms: null === ss ? null : Math.round(ss.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const ZC = ["keydown", "pointerdown", "touchstart"];

    function QC() {
      return performance.getEntriesByType("navigation")[0]
    }
    class JC {
      constructor(ss) {
        this.replay = ss, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ss) {
            var Cs;
            let ts = !1;
            const ks = (Cs, ks, os) => {
              ts || (ts = !0, ss(Cs, ks, os))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Cs = PerformanceObserver.supportedEntryTypes) && void 0 !== Cs && Cs.includes("first-input")) {
              const ss = new PerformanceObserver((Cs => {
                const [ts] = Cs.getEntries();
                ss.disconnect(), ks(ts.name, ts.startTime, !0)
              }));
              return void ss.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const os = new AbortController,
              Es = ss => {
                os.abort(), ks(ss.type, ss.timeStamp, !1)
              };
            for (const Ps of ZC) window.addEventListener(Ps, Es, {
              capture: !0,
              passive: !0,
              signal: os.signal
            })
          }(((ss, Cs, ts) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ss],
              ["ms_since_page_load", Math.round(Cs)],
              ["buffered", ts]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ss, Cs) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ss],
          ["ms_since_playable", Math.round(performance.now() - Cs)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ss = QC(),
          Cs = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ss ? Math.round(ss.responseStart) : null,
          first_contentful_paint_ms: Cs ? Math.round(Cs.startTime) : null,
          dom_content_loaded_ms: null !== ss && void 0 !== ss && ss.domContentLoadedEventEnd ? Math.round(ss.domContentLoadedEventEnd) : null,
          transfer_kb: ss ? Math.round(ss.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const ts = () => {
          var ss, Cs;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ss = null === (Cs = QC()) || void 0 === Cs ? void 0 : Cs.loadEventStart) && void 0 !== ss ? ss : performance.now())
          })
        };
        "complete" === document.readyState ? ts() : window.addEventListener("load", ts, {
          once: !0
        })
      }
    }
    class IC {
      constructor(ss, Cs) {
        this.replay = ss, this.quitContext = Cs, this.settings = zC.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        pC.j.subscribe("purchaseStarted", (ss => {
          let {
            product: Cs
          } = ss;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Cs
          })
        })), pC.j.subscribe("purchaseEnded", (ss => {
          let {
            outcome: Cs
          } = ss;
          this.replay.capture("purchase_ended", {
            outcome: Cs
          })
        })), pC.j.subscribe("adRequested", (ss => {
          let {
            adKind: Cs,
            provider: ts
          } = ss;
          this.adRequest = {
            adKind: Cs,
            provider: ts,
            atMs: performance.now()
          }
        })), pC.j.subscribe("appManagerUpdated|soundOnFromAd", (ss => {
          ss && null !== this.playingAd ? this.onAdFinished() : ss || null !== this.playingAd || this.onAdStarted()
        })), pC.j.subscribe("appManagerUpdated|clientEscMenuOptions", (ss => {
          zC.c.isApplyingDefaults ? this.settings = ss : this.onSettingsChanged(ss)
        }))
      }
      onAdStarted() {
        var ss, Cs;
        const ts = performance.now(),
          ks = null !== this.adRequest && ts - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ss = null === ks || void 0 === ks ? void 0 : ks.adKind) && void 0 !== ss ? ss : "unknown",
          provider: null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.provider) && void 0 !== Cs ? Cs : null,
          startedAtMs: ts
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, ts))
      }
      onAdFinished() {
        const ss = performance.now(),
          Cs = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ss), this.replay.capture("ad_finished", {
          ...this.adProperties(Cs, ss),
          ad_ms: Math.round(ss - Cs.startedAtMs)
        })
      }
      adProperties(ss, Cs) {
        return {
          ad_kind: ss.ad_kind,
          provider: ss.provider,
          minutes_since_page_load: Math.floor(Cs / 6e4),
          in_game: "inGame" === zC.c.get("gameState")
        }
      }
      onSettingsChanged(ss) {
        Object.assign(this.pendingSettings, function(ss, Cs) {
          const ts = {};
          for (const ks of Object.keys(Cs)) ss[ks] !== Cs[ks] && (ts[ks] = Cs[ks]);
          return ts
        }(this.settings, ss)), this.settings = ss, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function YC(ss) {
      switch ((0, tC.p)(ss)) {
        case kC.b.DISCORD_GUILD:
          return "discord_guild";
        case kC.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, tC.z)(ss) ? "public" : "private"
      }
    }
    class dC {
      constructor(ss) {
        this.replay = ss, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new JC(ss), this.leaves = new gC({
          capture: (Cs, ts, ks) => {
            void 0 === ks ? ss.capture(Cs, ts) : ss.captureAt(Cs, ts, ks)
          },
          captureOnExit: (Cs, ts, ks) => {
            ss.captureOnExit(Cs, ts, ks)
          },
          onGameQuit: ss => {
            let {
              reasons: Cs,
              properties: ts
            } = ss;
            const ks = ts.game_name_with_variation;
            pC.j.vx("sessionReplayGameQuit", {
              reasons: Cs,
              gameName: "string" === typeof ks ? ks : null
            })
          },
          isMenuOpen: HC.p,
          isJoinAbandoned: fC.f,
          now: () => performance.now()
        }), this.joinLoad = new rC(ss, this.leaves.quitContext), this.flows = function(ss, Cs) {
          return new BC(ss, Cs, {
            now: () => performance.now(),
            isTouchScreen: () => zC.c.get("isTouchScreen"),
            getInputDevice: () => zC.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ss => {
              pC.j.vx("sessionReplayStayProgress", ss)
            }
          })
        }(ss, this.leaves.quitContext), this.health = new AC(ss, this.leaves.quitContext, this.flows)
      }
      start() {
        const ss = (0, TC.c)(),
          Cs = new yC(this.replay);
        null !== ss && Cs.start(ss), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const ts = zC.c.get("gameState");
        "inGame" === ts ? this.joinConnectedGame() : "loadingScreen" !== ts && "findingLobby" !== ts || this.leaves.joinStarted(), this.subscribeToGameFlow(), new IC(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, DC.L)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.VV()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Cs.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ss = ss => {
          var Cs, ts;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ss.timeStamp), this.flows.input();
          const ks = null !== (Cs = null === (ts = this.flows.stay) || void 0 === ts ? void 0 : ts.playableAtMs) && void 0 !== Cs ? Cs : null;
          this.pageEvents.firstInGameInputSent || null === ks || this.pageEvents.onFirstInGameInput(ss.type, ks)
        };
        for (const Cs of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Cs, ss, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        pC.j.subscribe("joinedGame", (ss => {
          let {
            gameNameWithVariation: Cs,
            lobbyName: ts
          } = ss;
          (0, fC.f)() || this.onJoinedGame(Cs, ts)
        })), pC.j.subscribe("leaveGame", (() => {
          var ss, Cs;
          const ts = null !== (ss = null === (Cs = this.flows.stay) || void 0 === Cs ? void 0 : Cs.name) && void 0 !== ss ? ss : null;
          this.onLeftGame(), this.leaves.gameLeft(ts)
        })), pC.j.subscribe("replayViewer|replayLoaded", (() => {
          const ss = this.flows.stay;
          null !== ss && (this.onLeftGame(), this.leaves.gameReplayOpened(ss.name))
        })), pC.j.subscribe("matchmakeAndPlayStepCompleted", (ss => {
          let {
            step: Cs
          } = ss;
          this.joinLoad.stepCompleted(Cs)
        })), pC.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), pC.j.subscribe("joinFailed", (ss => {
          let {
            step: Cs,
            severity: ts
          } = ss;
          this.leaves.joinFailed({
            step: Cs,
            severity: ts,
            game_name_with_variation: (0, xC.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), pC.j.subscribe("kickedForAfk", (() => {
          var ss, Cs;
          this.leaves.kickedForAfk(null !== (ss = null === (Cs = this.flows.stay) || void 0 === Cs ? void 0 : Cs.name) && void 0 !== ss ? ss : null)
        })), pC.j.subscribe("unwantedLeftGame", (ss => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ss.reason,
            can_reconnect: ss.canReconnect,
            automatically_reconnect: ss.automaticallyReconnect,
            requires_refresh: ss.requiresRefresh
          })
        })), pC.j.subscribe("appManagerUpdated|gameState", (ss => {
          "loadingScreen" === ss ? this.leaves.joinStarted() : "findingLobby" === ss ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: zC.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ss ? this.onPlayable() : "landingPage" === ss && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), pC.j.subscribe("appManagerUpdated|gameEntrySource", (ss => {
          "autoReconnect" !== ss && "manualReconnect" !== ss || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ss
          })
        })), pC.j.subscribe("sessionReplayPlayerKill", (ss => {
          let {
            killstreak: Cs
          } = ss;
          this.replay.capture("player_kill", {
            killstreak: Cs
          })
        }))
      }
      onPlayable() {
        (0, fC.f)() || (0, xC.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, xC.d)()) return;
        const {
          gameNameWithVariation: ss,
          lobbyName: Cs
        } = (0, xC.b)();
        null !== ss && null !== Cs ? this.onJoinedGame(ss, Cs) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ss, Cs) {
        this.replay.takeFullSnapshot();
        const ts = (0, tC.z)(Cs),
          ks = zC.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ss, "autoReconnect" === ks || "manualReconnect" === ks), "inGame" === zC.c.get("gameState") && this.flows.gamePlayable();
        const os = qC.clientSidePartyStateManager.getPartyInformation(),
          Es = {
            game_name: (0, oC.mc)(ss),
            game_name_with_variation: ss,
            game_number: this.gamesJoined,
            game_analytics_id: (0, EC.f)(ss, ts),
            is_custom_game: (0, PC.j)(ss),
            lobby_type: YC(Cs),
            in_party: null !== os,
            party_size: null === os ? 0 : os.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ss, Es), this.replay.capture("game_joined", {
          ...Es,
          entry_source: ks
        }), this.replay.capture("$screen", {
          $screen_name: Es.is_custom_game ? `custom: ${Es.game_analytics_id}` : Es.game_name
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
        let Cs = !0;
        this.unsubscribeDeaths = hC.gameBridge.subscribe("localPlayerAliveSet", (ts => {
          const os = Cs && !ts;
          if (Cs = ts, os) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Cs, ts, os] = hC.gameBridge.lookup("localPos", null), Es = {
              x: Math.round(Cs),
              y: Math.round(ts),
              z: Math.round(os)
            }, Ps = this.flows.stay, Os = null === Ps ? {} : {
              death_number: ++Ps.deaths,
              seconds_since_join: Math.round((Date.now() - Ps.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Es,
              game_name_with_variation: ss,
              ...Os
            }), this.replay.addReplayMarker(ks.q.death, Es)
          }
        }))
      }
      VV() {
        this.health.attachToRender();
        const ss = performance.now(),
          Cs = ss - this.lastTickMs,
          ts = Cs <= 5e3,
          os = this.flows.stay;
        if (null !== os && null !== os.playableAtMs && !document.hidden && ts && os.visiblePlayedMs < 6e4 && (os.visiblePlayedMs += Cs, os.visiblePlayedMs >= 6e4)) {
          const Cs = Math.round(ss);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: os.name,
            ms_since_page_load: Cs,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Cs
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.kD();
        const Es = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Es && ts && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Cs : null);
        const Ps = Es ? OC.d.getLastColyseusPingMs() : null;
        var Os;
        (null !== Ps && this.replay.addPingSample(Ps), this.framesThisTick = 0, this.lastTickMs = ss, this.ticks++, this.ticks % 2 === 0) && (Es && (this.inputSinceActiveMarker || !0 === (null === (Os = (0, TC.c)()) || void 0 === Os ? void 0 : Os.isHeld())) && this.replay.addReplayMarker(ks.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var eC = ts(1444),
      NC = ts(1438),
      mC = ts(43068);

    function jC(ss) {
      return ss.length + 64
    }
    async function st() {
      return new Response("{}")
    }

    function Ct(ss, Cs, ts) {
      return mC.e.fetch(ss, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Cs,
        signal: (0, eC.A)(3e4)
      }, ts)
    }
    class tt {
      constructor(ss) {
        var Cs, ts, ks;
        let os = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ss, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Cs = os.url) && void 0 !== Cs ? Cs : `${NC.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (ts = os.post) && void 0 !== ts ? ts : Ct, this.isHidden = null !== (ks = os.isHidden) && void 0 !== ks ? ks : () => "hidden" === document.visibilityState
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
        const Cs = function(ss) {
            const Cs = {
              ...ss.properties
            };
            return void 0 !== ss.$set && (Cs.$set = {
              ...ss.properties.$set,
              ...ss.$set
            }), void 0 !== ss.$set_once && (Cs.$set_once = {
              ...ss.$set_once,
              ...ss.properties.$set_once
            }), void 0 !== ss.$unset && (Cs.$unset = ss.$unset), {
              uuid: ss.uuid,
              event: ss.event,
              timestampMs: ss.timestamp.getTime(),
              properties: JSON.stringify(Cs)
            }
          }(ss),
          ts = (0, mC.h)(JSON.stringify(Cs));
        Cs.properties.length > 32768 || Cs.event.length > 64 || jC(this.uploadToken) + ts > 102400 ? console.warn(`Session replay timeline event ${Cs.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Cs,
          bytes: ts,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ss, Cs) => ss.event.timestampMs - Cs.event.timestampMs)), this.retries = []), this.sendQueued()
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
        const Cs = Math.min(ss, this.retries.length);
        this.retries.splice(0, Cs), ss -= Cs, this.queue.splice(0, ss), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ss = this.queue.shift(),
          Cs = [ss];
        let ts = jC(ss.uploadToken) + ss.bytes;
        for (; this.queue.length > 0 && Cs.length < 100 && this.queue[0].uploadToken === ss.uploadToken && ts + this.queue[0].bytes <= 32768;) {
          const ss = this.queue.shift();
          Cs.push(ss), ts += ss.bytes
        }
        return {
          uploadToken: ss.uploadToken,
          events: Cs
        }
      }
      async send(ss) {
        const Cs = await this.sendOnce(ss);
        if ("refused" === Cs && this.refusedTokens.add(ss.uploadToken), "retryLater" !== Cs) return;
        const ts = ss.events.filter((ss => ++ss.attempts < 3));
        ts.length < ss.events.length && console.error(`Session replay timeline: dropped ${ss.events.length-ts.length} events after 3 attempts.`), this.retries.push(...ts), this.trimToCap()
      }
      async sendOnce(ss) {
        const Cs = {
            uploadToken: ss.uploadToken,
            sentAtMs: Date.now(),
            events: ss.events.map((ss => ss.event))
          },
          ts = JSON.stringify(Cs);
        let ks, os = null;
        try {
          ks = await this.post(this.url, ts, (0, mC.h)(ts)), ks.ok && (os = await ks.json())
        } catch (Es) {
          return console.warn("Session replay timeline upload failed.", Es), "retryLater"
        }
        return null === os ? 408 === ks.status || 429 === ks.status || ks.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${ks.status}; dropped ${ss.events.length} events.`), "dropped") : "rejected" in os ? os.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${os.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var kt = ts(43043),
      ot = ts(6178),
      Et = ts(1544);
    class Pt {
      constructor(ss) {
        var Cs;
        this.tags = new CC, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Ps(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: ts
        } = ss;
        this.onDomBatch = ss.onDomBatch;
        const Os = null !== ss.onDomBatch;
        Os && this.patchRecorder(), this.timeline = new tt(ts.uploadToken, ss.dryRun ? {
            post: st
          } : {}), this.timeline.start(),
          function(ss) {
            const Cs = {
                supportedCompression: [os.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              ts = window;
            ts._POSTHOG_REMOTE_CONFIG = {
              ...ts._POSTHOG_REMOTE_CONFIG,
              [ss]: {
                config: Cs
              }
            }
          }(ss.posthog.projectApiKey), os.h.init(ss.posthog.projectApiKey, Us({
            apiHost: ss.posthog.apiHost,
            recordingId: ts.recordingId,
            recordDom: Os,
            ownOrigins: [window.location.origin, new URL(NC.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: ts.anonymised,
            showsChat: (0, ks.D)(ts),
            allowAutomatedBrowsers: (0, ot.c)((0, ot.i)(), !1),
            onTimelineEvent: ss => {
              this.timeline.add(ss), "$pageview" === ss.event && ss.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ss.properties.$current_url
              })
            },
            onDomBatch: ss => {
              this.takeDomBatch(ss)
            }
          })), Os && os.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = ts.recordingId, os.h.onSessionId((ss => {
            ss !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ss} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ss, Cs) {
            const {
              recording: ts
            } = ss, ks = {
              ...ts.tags,
              site_used: is.siteUsed,
              subsite_used: null !== is.subsiteUsed && void 0 !== is.subsiteUsed ? is.subsiteUsed : "",
              is_iframed: is.isIframed,
              entry_path: location.pathname,
              ...rs(),
              ...Qs(ts, Cs),
              client_build: Ws.e
            };
            os.h.register(ks), null !== ss.videoStatus && os.h.register({
              replay_video_status: ss.videoStatus
            }), os.h.setPersonProperties(ks, {
              ...Is("initial_", ks),
              ...Zs(ts)
            })
          }(ss, Os),
          function(ss) {
            if (ss) return;
            const Cs = ss => {
                os.h.register({
                  replay_visit_key: (0, ds.f)(ss)
                })
              },
              ts = (0, Ys.peekVisitSessionId)();
            null !== ts && Cs(ts), (0, Ys.onVisitStarted)(Cs)
          }(ts.anonymised), this.fpsMonitor = new Es.d({
            onEpisodeStarted: ss => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ss)
              }), pC.j.vx("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ss => {
              this.capture("low_fps_episode", {
                duration_ms: ss.durationMs,
                min_fps: ss.minFps,
                avg_fps: ss.avgFps
              }), pC.j.vx("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new ms({
            dashboardHost: null !== (Cs = ss.posthog.dashboardHost) && void 0 !== Cs ? Cs : ss.posthog.apiHost,
            recordingId: ts.recordingId,
            getSessionId: () => os.h.get_session_id(),
            domRecorded: Os,
            captureError: (ss, Cs) => {
              this.captureClientError("logged", ss, Cs)
            }
          }), (0, Et.annotateLoggedErrors)(((ss, Cs) => this.errorLogLink.annotate(ss, Cs))), new dC(this).start()
      }
      capture(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        os.h.capture(ss, Cs)
      }
      captureAt(ss, Cs, ts) {
        os.h.capture(ss, Cs, {
          timestamp: new Date(ts)
        })
      }
      captureOnExit(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        os.h.capture(ss, Cs, {
          timestamp: new Date(ts)
        })
      }
      captureClientError(ss, Cs, ts) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ss,
          message: Xs(Cs).slice(0, 300),
          source: null,
          error_name: null,
          ...ts
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ss = performance.now() + 1500,
          Cs = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ss) && clearInterval(Cs)
          }), 100)
      }
      setVideoStatus(ss, Cs) {
        os.h.register({
          replay_video_status: ss
        });
        const ts = "stopped_cellular" === ss ? "cellular" : "stopped_error" === ss ? "error" : null;
        null !== ts && (this.capture("replay_video_stopped", {
          reason: ts,
          detail: null === Cs ? null : Xs(Cs).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: ts
        }))
      }
      setVideoPaused(ss, Cs) {
        this.heldMarkers.add(ks.q.videoPaused, {
          paused: ss,
          grabMs: Math.round(10 * Cs) / 10
        })
      }
      stopDomRecording() {
        os.h.stopSessionRecording(), os.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), os.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ss) {
        null !== this.onDomBatch ? this.onDomBatch(ss) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ss;
        return !(null === (ss = os.h.sessionRecording) || void 0 === ss || !ss.started) && (ys().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ss = ys().rrwebPlugins,
            Cs = ss.getRecordConsolePlugin;
          ss.getRecordConsolePlugin = () => Cs({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ss = ys().rrweb.record,
          Cs = ss.takeFullSnapshot;
        ss.takeFullSnapshot = ss => {
          Cs(ss), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(ks.q.clock, {
          epochMs: (0, kt.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ss, Cs) {
        this.clockMarked && ss % Cs !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ss) {
        var Cs, ts;
        let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || os.h.sessionRecordingStarted()) && null !== (Cs = null === (ts = os.h.sessionRecording) || void 0 === ts ? void 0 : ts.tryAddCustomEvent(ss, ks)) && void 0 !== Cs && Cs
      }
      gameJoined(ss, Cs) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Cs), os.h.register(Cs), this.firstGameJoined || (this.firstGameJoined = !0, os.h.setPersonProperties(void 0, {
          first_game_ever: Cs.game_name,
          first_game_ever_with_variation: Cs.game_name_with_variation,
          first_game_ever_analytics_id: Cs.game_analytics_id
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
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        os.h.register(ss), Cs && os.h.setPersonProperties(ss)
      }
      addPingSample(ss) {
        this.tags.addPingSample(ss) && this.updateTags()
      }
      addFpsSample(ss) {
        this.fpsMonitor.addSample(ss, Date.now());
        const Cs = this.fpsMonitor.getTags();
        null !== Cs && (this.tags.setFpsTags(Cs), this.updateTags())
      }
      addUnboundKeyPresses(ss) {
        this.tags.addUnboundKeyPresses(ss), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ss = this.tags.toProperties(),
          Cs = JSON.stringify(ss);
        Cs !== this.lastTagsJson && (this.lastTagsJson = Cs, os.h.register(ss), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, os.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ss of this.gameContextKeys) os.h.unregister(ss);
        this.gameContextKeys = []
      }
    }
  },
  43043: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = 20;
    let os = Date.now() - performance.now();

    function Es() {
      const ss = performance.now(),
        Cs = Date.now();
      return Math.abs(Cs - (ss + os)) > ks && (os = Cs - ss), ss + os
    }
  },
  43068: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Ps,
      h: () => Es
    });
    var ks = ts(2004);
    const os = 32768;

    function Es(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Ps = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, Cs, ts, os) {
        if (this.inFlightBytes + ts > 49152) return await fetch(ss, Cs);
        this.inFlightBytes += ts, this.countLabel(os, 1);
        const Es = () => {
          this.inFlightBytes -= ts, this.countLabel(os, -1)
        };
        let Ps;
        try {
          Ps = await fetch(ss, {
            ...Cs,
            keepalive: !0
          })
        } catch (zs) {
          var Os;
          if (Es(), null !== (Os = Cs.signal) && void 0 !== Os && Os.aborted || (0, ks.e)()) throw zs;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", zs), await fetch(ss, Cs)
        }
        return Es(), Ps
      }
      isInFlight(ss) {
        var Cs;
        return (null !== (Cs = this.inFlightLabels.get(ss)) && void 0 !== Cs ? Cs : 0) > 0
      }
      sendBeacon(ss, Cs) {
        const ts = Es(Cs);
        return !(this.inFlightBytes + ts > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([Cs], {
          type: "text/plain"
        })), ts)
      }
      sendUploadBeacon(ss, Cs, ts) {
        return !(this.inFlightBytes + ts > 40960) && this.beaconSent(navigator.sendBeacon(ss, Cs), ts)
      }
      countLabel(ss, Cs) {
        var ts;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (ts = this.inFlightLabels.get(ss)) && void 0 !== ts ? ts : 0) + Cs)
      }
      beaconSent(ss, Cs) {
        return ss && (this.inFlightBytes += Cs, setTimeout((() => {
          this.inFlightBytes -= Cs
        }), 1e4)), ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);