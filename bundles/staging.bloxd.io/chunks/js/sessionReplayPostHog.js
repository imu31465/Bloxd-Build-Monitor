export const id = 63;
export const ids = [63];
export const modules = {
  41928: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ReplayPostHog: () => ff
    });
    var Ts = fs(4886),
      ws = fs(41936),
      Ds = fs(41912);
    const Ks = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      ls = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Fs = "redacted",
      vs = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Us = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Hs = /\/play\//i,
      as = /lobby|party/i;

    function Bs(ss) {
      try {
        return decodeURIComponent(ss)
      } catch {
        return null
      }
    }

    function Os(ss) {
      const Qs = ss.includes("%") ? Bs(ss) : null;
      if (null === Qs || Qs === ss) return ss;
      let fs = As(`?${Qs}`).slice(1);
      return fs === Qs && (fs = Os(Qs)), fs === Qs ? ss : encodeURIComponent(fs)
    }

    function As(ss) {
      return ss.includes("=") || Hs.test(ss) ? ss.replace(vs, ((ss, Qs, fs, Ts) => {
        var ws;
        const Ds = (null !== (ws = Bs(fs)) && void 0 !== ws ? ws : fs).toLowerCase();
        if (Ks.has(Ds)) return `${Qs}${fs}=${Fs}`;
        if (ls.has(Ds) && "" !== Ts) return `${Qs}${fs}=<masked>`;
        const vs = Os(Ts);
        return vs === Ts ? ss : `${Qs}${fs}=${vs}`
      })).replace(Us, `$1${Fs}`) : ss
    }
    const Ms = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ys(ss, Qs) {
      return Ms.has(ss.toLowerCase()) ? As(Qs) : Qs
    }

    function es(ss) {
      return as.test(ss) ? Fs : As(ss)
    }

    function ns(ss) {
      if (ss)
        for (const [Qs, fs] of Object.entries(ss)) "string" === typeof fs && (ss[Qs] = As(fs))
    }

    function Ns(ss) {
      var Qs;
      Array.isArray(ss.payload) && (ss.payload = (Qs = ss.payload).some((ss => "string" === typeof ss && as.test(ss))) ? [JSON.stringify(Fs)] : Qs.map((ss => "string" === typeof ss ? As(ss) : ss))), Array.isArray(ss.trace) && (ss.trace = ss.trace.map((ss => "string" === typeof ss ? As(ss) : ss)))
    }

    function cs(ss) {
      if (null === ss) return null;
      const Qs = ss.properties.$snapshot_data;
      return ns(ss.properties), ns(ss.properties.$set), ns(ss.properties.$set_once), ns(ss.$set), ns(ss.$set_once),
        function(ss) {
          if (Array.isArray(ss))
            for (const Qs of ss) {
              const ss = null === Qs || void 0 === Qs ? void 0 : Qs.data;
              if (!ss || "object" !== typeof ss) continue;
              "string" === typeof ss.href && (ss.href = As(ss.href));
              const fs = ss.payload;
              fs && "object" === typeof fs && (Qs.type === Ts.d.Plugin && "string" === typeof ss.plugin && ss.plugin.includes("console") ? Ns(fs) : ns(fs))
            }
        }(Qs), ss
    }
    const Gs = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Cs = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ks = new Set(["data-pad-key", "data-pad-repeat"]),
      hs = new Set(["href", "src", "srcset", "xlink:href"]),
      Zs = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Ls = "img, picture, video";

    function ds(ss, Qs, fs) {
      const Ts = ss.toLowerCase();
      return "style" === Ts ? Qs.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : hs.has(Ts) && "A" !== fs.tagName ? ys(ss, Qs) : Gs.has(Ts) || Cs.has(Ts) || Ts.startsWith("data-pad-") && !ks.has(Ts) ? Qs : Qs.replace(/\S/g, "*")
    }

    function ts(ss) {
      if (!/^(https?:\/\/|\/)/i.test(ss)) return ss;
      let Qs;
      try {
        Qs = new URL(ss, "https://bloxd.invalid")
      } catch {
        return ss
      }
      const [fs = "", ...Ts] = Qs.pathname.split("/").slice(1), ws = `/${fs}${Ts.some((ss=>""!==ss))?"/*":""}`;
      return ss.startsWith("/") ? ws : `${Qs.origin}${ws}`
    }

    function rs(ss) {
      if (ss)
        for (const [Qs, fs] of Object.entries(ss)) Zs.has(Qs) ? delete ss[Qs] : "string" === typeof fs && (ss[Qs] = ts(fs))
    }

    function us(ss) {
      ! function(ss) {
        if (Array.isArray(ss))
          for (const Qs of ss) {
            const ss = null === Qs || void 0 === Qs ? void 0 : Qs.data;
            ss && "object" === typeof ss && ("string" === typeof ss.href && (ss.href = ts(ss.href)), ss.payload && "object" === typeof ss.payload && rs(ss.payload))
          }
      }(ss.properties.$snapshot_data), rs(ss.properties), "$screen" === ss.event && String(ss.properties.$screen_name).startsWith("custom: ") && (ss.properties.$screen_name = `custom: ${String(ss.properties.game_analytics_id)}`), rs(ss.properties.$set), rs(ss.properties.$set_once), rs(ss.$set), rs(ss.$set_once)
    }
    const Is = Ts.k.map((ss => `.${ss}`)).join(", "),
      ps = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      xs = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function qs(ss, Qs) {
      return null !== Qs && void 0 !== Qs && Qs.closest(Is) ? ss : ss.replace(/\S/g, "*")
    }

    function ms(ss) {
      const Qs = function(ss) {
        return ss.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...ps, Ls].join(", "),
            maskTextSelector: "*",
            maskTextFn: ss.showsChat ? qs : null,
            maskAttributeFn: ds
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...ps, (Qs = ss.ownOrigins, `img[src^="http"]${Qs.map((ss=>`:not([src^="${ss}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ss.showsChat ? xs : `${xs}, ${Is}`,
            maskAttributeFn: ys
          }
        };
        var Qs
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
        custom_personal_data_properties: [...ls],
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
        enable_recording_console_log: Qs.enable_recording_console_log,
        before_send: Qs => {
          const fs = cs(Qs);
          return null === fs || (ss.anonymised && us(fs), "$snapshot" === fs.event ? function(ss, Qs) {
            const {
              $snapshot_data: fs,
              $window_id: Ts
            } = ss.properties;
            try {
              Qs({
                windowId: Ts,
                events: fs
              })
            } catch (ws) {
              console.error("Session replay couldn't take a page recording batch.", ws)
            }
          }(fs, ss.onDomBatch) : ss.onTimelineEvent(fs)), null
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
          ...Qs.session_recording
        }
      }
    }

    function is() {
      return window.__PosthogExtensions__
    }
    var Vs = fs(649),
      Es = fs(128);

    function zs() {
      var ss;
      const Qs = navigator,
        fs = new Date;
      return {
        local_hour: fs.getHours(),
        local_weekday: fs.getDay(),
        ...Qs.hardwareConcurrency ? {
          cpu_cores: Qs.hardwareConcurrency
        } : {},
        ...Qs.deviceMemory ? {
          device_memory_gb: Qs.deviceMemory
        } : {},
        ...null !== (ss = Qs.connection) && void 0 !== ss && ss.effectiveType ? {
          network_type: Qs.connection.effectiveType
        } : {}
      }
    }

    function Ys(ss) {
      var Qs;
      const fs = ss.tags;
      return {
        panel_entry_reason: null !== (Qs = fs.recording_reason) && void 0 !== Qs ? Qs : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === fs.sample_rate ? {} : {
          panel_entry_sample_rate: fs.sample_rate
        }
      }
    }

    function gs(ss, Qs) {
      return {
        recording_id: ss.recordingId,
        recording_scopes: ss.scopes.join(","),
        dom_recorded: Qs
      }
    }

    function bs(ss, Qs) {
      const fs = {};
      for (const [Ts, ws] of Object.entries(Qs)) fs[`${ss}${Ts}`] = ws;
      return fs
    }
    class Ws {
      constructor(ss) {
        this.options = ss, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ss, Qs) {
        this.evictExpired(ss, Qs);
        let fs = this.buckets.get(ss);
        var Ts, ws;
        (void 0 === fs || Qs - fs.startMs >= this.options.windowMs) && (fs = {
          startMs: Qs,
          count: 0,
          suppressed: null !== (Ts = null === (ws = fs) || void 0 === ws ? void 0 : ws.suppressed) && void 0 !== Ts ? Ts : 0
        }, this.buckets.set(ss, fs));
        if (fs.count >= this.options.maxPerWindow) return fs.suppressed++, null;
        fs.count++;
        const Ds = fs.suppressed;
        return fs.suppressed = 0, Ds
      }
      evictExpired(ss, Qs) {
        if (!(Qs - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Qs;
          for (const [fs, Ts] of this.buckets) {
            const ws = (Qs - Ts.startMs) / this.options.windowMs;
            fs !== ss && ws >= (0 === Ts.suppressed ? 1 : 10) && this.buckets.delete(fs)
          }
        }
      }
    }

    function Xs(ss, Qs, fs) {
      const Ts = new URL(ss);
      return Ts.pathname = `${Ts.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Qs)}`, Ts.searchParams.set("timestamp", String(Math.round(fs - 5e3))), Ts.toString()
    }
    class Rs {
      constructor(ss) {
        this.options = ss, this.throttle = new Ws({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ss, Qs) {
        const fs = Date.now(),
          Ts = this.throttle.allow("logged", fs);
        var ws;
        null !== Ts && this.options.captureError(ss.message || ss.name, {
          error_name: ss.name || null,
          error_fingerprint: null !== (ws = Qs.fingerprint) && void 0 !== ws ? ws : null,
          suppressed_since_last: Ts
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Xs(this.options.dashboardHost, this.options.getSessionId(), fs)
          } : {}
        }
      }
    }

    function Ps(ss) {
      return ss < 50 ? "<50" : ss < 100 ? "50-100" : ss < 200 ? "100-200" : ss < 400 ? "200-400" : "400+"
    }
    class os {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(ss, Qs) {
        this.gamesJoined.includes(ss) || this.gamesJoined.push(ss), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Qs,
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
        const Qs = this.pingTags();
        this.pingSumMs += ss, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ss);
        const fs = this.pingTags();
        return (null === Qs || void 0 === Qs ? void 0 : Qs.ping_avg_bucket) !== (null === fs || void 0 === fs ? void 0 : fs.ping_avg_bucket) || (null === Qs || void 0 === Qs ? void 0 : Qs.ping_max_bucket) !== (null === fs || void 0 === fs ? void 0 : fs.ping_max_bucket)
      }
      addUnboundKeyPresses(ss) {
        for (const [fs, Ts] of ss) {
          var Qs;
          this.unboundKeyPresses.set(fs, (null !== (Qs = this.unboundKeyPresses.get(fs)) && void 0 !== Qs ? Qs : 0) + Ts)
        }
      }
      toProperties() {
        var ss;
        let Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ss = this.gamesJoined[0]) && void 0 !== ss ? ss : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Qs),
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
          Qs = "",
          fs = 0;
        for (const [Ts, ws] of this.unboundKeyPresses) ss += ws, (ws > fs || ws === fs && Ts < Qs) && (Qs = Ts, fs = ws);
        return {
          unbound_key_presses: ss,
          top_unbound_key: Qs
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Ps(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Ps(this.maxPingMs)
        }
      }
      isQuickQuit(ss) {
        var Qs;
        if (null === this.firstGame) return !1;
        const fs = null !== (Qs = this.firstGame.leftAtMs) && void 0 !== Qs ? Qs : ss;
        return null !== fs && fs - this.firstGame.joinedAtMs < Ts.o
      }
    }
    var Ss = fs(1303),
      sQ = fs(1141),
      QQ = fs(351),
      fQ = fs(1146),
      TQ = fs(1132),
      wQ = fs(4028),
      DQ = fs(20),
      KQ = fs(2147),
      lQ = fs(28),
      FQ = fs(1461),
      vQ = fs(1380),
      UQ = fs(1662),
      HQ = fs(2388),
      aQ = fs(1794),
      BQ = fs(41900),
      OQ = fs(101),
      AQ = fs(41892),
      MQ = fs(1405);
    class yQ {
      constructor(ss, Qs, fs) {
        this.replay = ss, this.quitContext = Qs, this.flows = fs, this.errorThrottle = new Ws({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Ws({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ss => {
            const Qs = ss.error;
            this.captureError("error", ss.message, ss.filename ? `${ss.filename}:${ss.lineno}:${ss.colno}` : null, Qs instanceof Error ? Qs.name : null, (0, AQ.d)(ss))
          })), window.addEventListener("unhandledrejection", (ss => {
            const Qs = ss.reason;
            this.captureError("unhandled_rejection", Qs instanceof Error ? Qs.message : String(Qs), null, Qs instanceof Error ? Qs.name : null, (0, AQ.d)(ss))
          })), lQ.k.subscribe("unrecoverableError", (ss => {
            this.captureError("unrecoverable", ss, null, null, !0)
          })),
          function(ss) {
            var Qs, fs;
            if ("undefined" === typeof PerformanceObserver || null === (Qs = null === (fs = PerformanceObserver.supportedEntryTypes) || void 0 === fs ? void 0 : fs.includes("long-animation-frame")) || void 0 === Qs || !Qs) return;
            let Ts = null;
            new PerformanceObserver((Qs => {
              for (const Ds of Qs.getEntries()) {
                var fs, ws;
                const Qs = Ds,
                  Ks = !(null !== Ts && Qs.startTime - Ts.endMs < 50) || Qs.duration >= 3 * (null !== (fs = null === (ws = Ts) || void 0 === ws ? void 0 : ws.durationMs) && void 0 !== fs ? fs : 0);
                Ts = {
                  endMs: Qs.startTime + Qs.duration,
                  durationMs: Qs.duration
                }, !document.hidden && Qs.duration >= 100 && Ks && ss({
                  frameMs: Qs.duration,
                  mainThreadMs: (0, MQ.k)(Qs)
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
        const Qs = (0, vQ.V)().gameRender();
        if (null === Qs) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Qs.renderer],
          ["gpu_vendor", (0, OQ.getGpuVendor)()]
        ]));
        const fs = null !== (ss = Qs.contextEvents) && void 0 !== ss ? ss : Qs.canvas;
        fs.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), fs.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ss, Qs, fs, ws, Ds) {
        const Ks = es(Qs).slice(0, 300);
        Ds && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const ls = this.errorThrottle.allow(`${ss}:${Ks}`, Date.now());
        null !== ls && (this.replay.captureClientError(ss, Ks, {
          source: fs,
          error_name: ws,
          suppressed_since_last: ls
        }), this.replay.addReplayMarker(Ts.n.error, {
          kind: ss,
          message: Ks
        }))
      }
      onFrameHitch(ss) {
        let {
          frameMs: Qs,
          mainThreadMs: fs
        } = ss;
        const Ts = this.flows.stay;
        if (null === Ts || null === Ts.playableAtMs || performance.now() - Ts.playableAtMs < 2e3) return;
        (0, aQ.j)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Qs));
        const ws = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== ws && this.replay.capture("frame_hitch", {
          Tv: Math.round(Qs),
          main_thread_ms: Math.round(fs),
          game_name_with_variation: Ts.name,
          suppressed_since_last: ws
        })
      }
    }
    var eQ = fs(7662),
      nQ = fs(340);
    class NQ {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ss, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Qs ? 1 / 0 : ss.indexOf(Qs)
      }
      reach(ss) {
        const Qs = this.steps.indexOf(ss);
        if (Qs > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Qs), null;
        const fs = Qs === this.gateIndex ? Math.max(Qs, this.heldIndex) : Qs;
        return fs <= this.furthestIndex ? null : (this.furthestIndex = fs, fs)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const cQ = {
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
    class GQ {
      constructor(ss) {
        this.threshold = ss, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ss) {
        const {
          count: Qs,
          windowMs: fs
        } = this.threshold;
        if (!this.armed && ss - this.lastAtMs >= fs && (this.armed = !0), this.lastAtMs = ss, !this.armed) return !1;
        for (this.times.push(ss); this.times.length > 0 && ss - this.times[0] >= fs;) this.times.shift();
        return !(this.times.length < Qs) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class jQ {
      constructor(ss) {
        this.onSignal = ss, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Qs, fs] of Object.entries(cQ)) this.bursts.set(Qs, new GQ(fs))
      }
      note(ss, Qs) {
        if (this.bursts.get(ss).note(Qs)) {
          const {
            count: Qs,
            windowMs: fs
          } = cQ[ss];
          this.signal(ss, Qs, fs)
        }
      }
      checkIdle(ss) {
        let {
          nowMs: Qs,
          lastInputAtMs: fs,
          pointerLocked: Ts,
          playable: ws,
          visible: Ds
        } = ss;
        Qs - (null !== fs && void 0 !== fs ? fs : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Ts && ws && Ds && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = ss && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ss ? 1 : 0),
          frustration_signals: Qs.join(",")
        }
      }
      signal(ss, Qs, fs) {
        this.signalCount++, this.seen.includes(ss) || this.seen.push(ss), this.onSignal(ss, Qs, fs)
      }
    }
    const CQ = eQ.f.indexOf("first_input"),
      kQ = eQ.f.indexOf("first_move"),
      hQ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class ZQ {
      constructor(ss, Qs, fs) {
        this.replay = ss, this.quitContext = Qs, this.deps = fs, this.ladder = new NQ(eQ.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Ws({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.unsentStepMarkers = [], this.frustration = new jQ(((ss, Qs, fs) => {
          this.onFrustration(ss, Qs, fs)
        })), Qs.setFlowProperties((ss => this.quitProperties(ss)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ss;
        this.reachStep("page_loaded"), lQ.k.subscribe("sessionReplayStayOpened", (ss => {
          this.resendStay(ss)
        })), lQ.k.subscribe("pointerLockUpdate", (ss => {
          this.pointerLockChanged(ss)
        })), lQ.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), lQ.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), lQ.k.subscribe("controlsTutorialShown", (ss => {
          this.controlsTutorialShown(ss)
        })), lQ.k.subscribe("showShopTouchTutorial", (ss => {
          !1 !== ss && this.controlsTutorialShown("shop")
        })), lQ.k.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
          this.inGameMenuChanged(ss)
        })), lQ.k.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
          this.everythingMenuChanged(ss)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ss = (0, BQ.b)()) || void 0 === ss || ss.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ss, Qs, fs) {
        const Ts = fs && Qs === this.lastGameName;
        this.lastGameName = Qs, this.stopWatchingMoves();
        const ws = {
          name: Qs,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new NQ(eQ.f, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = ws, this.reachStayStep("joined"), ss >= 2 && !Ts && this.reachStep("second_game"), ws
      }
      gamePlayable() {
        const ss = this.currentStay;
        null !== ss && (ss.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ss = this.currentStay;
        null === ss || null === ss.playableAtMs || ss.ladder.furthestStepIndex >= CQ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      kH() {
        var ss, Qs, fs;
        this.sendStepMarkers(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ss = this.quitContext.getLastInputAtMs()) && void 0 !== ss ? ss : 0, null !== (Qs = null === (fs = this.currentStay) || void 0 === fs ? void 0 : fs.playableAtMs) && void 0 !== Qs ? Qs : 0),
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
          input: hQ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ss) {
        null !== ss && this.menuOpened(ss, "inventory" === ss ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ss) {
        const Qs = null === this.everythingMenu;
        this.everythingMenu = ss, null !== ss && (this.menuOpened(ss, ss === nQ.p.SETTINGS ? "first_settings_open" : null), ss === nQ.p.SETTINGS && Qs && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ss) {
        ss ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ss) {
        const Qs = `controls_tutorial_${ss}`;
        this.activations.has(Qs) || (this.activations.add(Qs), this.replay.capture("controls_tutorial_shown", {
          tutorial: ss,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ss = this.currentStay;
        null !== ss && ss.unboundKeyPresses < eQ.j && (ss.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(ss) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(eQ.b.indexOf(ss)), this.sendStepMarkers())
      }
      sendStepMarkers() {
        for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(Ts.n.step, {
            step: this.unsentStepMarkers[0]
          }, !0);) this.unsentStepMarkers.shift()
      }
      resendStay(ss) {
        const Qs = this.currentStay;
        var fs;
        null !== Qs && Qs.name === ss && this.deps.publishStayProgress({
          furthestStep: null !== (fs = Qs.ladder.furthest) && void 0 !== fs ? fs : void 0,
          unboundKeyPresses: Qs.unboundKeyPresses
        })
      }
      reachStayStep(ss) {
        var Qs;
        const fs = null === (Qs = this.currentStay) || void 0 === Qs ? void 0 : Qs.ladder;
        void 0 !== fs && null !== fs.reach(ss) && this.deps.publishStayProgress({
          furthestStep: fs.furthest
        })
      }
      menuOpened(ss, Qs) {
        this.replay.capture("menu_opened", {
          menu: ss
        }), null !== Qs && this.activate(Qs)
      }
      activate(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ss) || (this.activations.add(ss), this.replay.capture(ss, {
          ...Qs,
          ...this.timing()
        }))
      }
      timing() {
        var ss, Qs;
        const fs = this.deps.now(),
          Ts = null !== (ss = null === (Qs = this.currentStay) || void 0 === Qs ? void 0 : Qs.playableAtMs) && void 0 !== ss ? ss : null;
        return {
          ms_since_page_load: Math.round(fs),
          ms_since_playable: null === Ts ? null : Math.round(fs - Ts)
        }
      }
      onFrustration(ss, Qs, fs) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Ts.n.frustration, {
          signal: eQ.c.indexOf(ss)
        });
        const ws = this.frustrationThrottle.allow(ss, Date.now());
        null !== ws && this.replay.capture("frustration_signal", {
          signal: ss,
          count: Qs,
          window_ms: fs,
          suppressed_since_last: ws
        })
      }
      watchMoves() {
        var ss, Qs;
        if (0 === this.moveSubscriptions.length && (null !== (ss = null === (Qs = this.currentStay) || void 0 === Qs ? void 0 : Qs.ladder.furthestStepIndex) && void 0 !== ss ? ss : 1 / 0) < kQ) {
          const ss = () => {
            this.moved()
          };
          this.moveSubscriptions = [lQ.k.subscribe("usedKeyboard", ss), lQ.k.subscribe("stickMoved", ss)]
        }
      }
      stopWatchingMoves() {
        for (const ss of this.moveSubscriptions) lQ.k.unsubscribe(ss);
        this.moveSubscriptions = []
      }
    }
    const LQ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      dQ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function tQ(ss) {
      var Qs;
      return null !== (Qs = dQ.find((Qs => ss.includes(Qs)))) && void 0 !== Qs ? Qs : "none"
    }

    function JQ(ss, Qs, fs) {
      return null !== ss && Qs - ss < fs
    }
    class rQ {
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
        const Qs = function(ss, Qs) {
            var fs, Ts;
            const ws = [];
            return JQ(Qs.lastHitchAtMs, ss.nowMs, 15e3) && ws.push("quit_after_hitch"), JQ(Qs.lastDeathAtMs, ss.nowMs, 15e3) && ws.push("quit_after_death"), ss.loading ? ws.push("quit_during_load") : "page" !== ss.quitFrom || ss.inGame && !ss.menuOpen || ws.push("quit_in_menu"), JQ(null !== (fs = Qs.lastInputAtMs) && void 0 !== fs ? fs : 0, ss.nowMs, 6e4) || ws.push("quit_idle"), (!0 === Qs.adPlaying || JQ(null !== (Ts = Qs.lastAdFinishedAtMs) && void 0 !== Ts ? Ts : null, ss.nowMs, 3e4)) && ws.push("quit_after_ad"), ws
          }(ss, this.history),
          fs = function(ss, Qs) {
            var fs;
            return JQ(Qs.lastDeathAtMs, ss, 1e4) || JQ(null !== (fs = Qs.lastErrorAtMs) && void 0 !== fs ? fs : null, ss, 1e4)
          }(ss.nowMs, this.history),
          Ts = {
            quit_from: ss.quitFrom,
            in_game: ss.inGame,
            quit_reasons: Qs.join(","),
            quit_reason: tQ(Qs),
            rage_quit: fs,
            ...this.flowProperties(fs)
          };
        var ws;
        Qs.includes("quit_during_load") && (Ts.last_load_step = null !== (ws = this.lastLoadStep) && void 0 !== ws ? ws : "none");
        null !== ss.gameName && (Ts.game_name_with_variation = ss.gameName, Ts.game_name = (0, QQ.kc)(ss.gameName));
        for (const Ds of LQ) Ts[Ds] = Qs.includes(Ds);
        return {
          reasons: Qs,
          properties: Ts
        }
      }
    }
    class uQ {
      constructor(ss) {
        this.deps = ss, this.quitContext = new rQ, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Qs = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          fs = this.switching,
          Ts = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ss) return;
        if (fs || (this.loading = !1), Qs) return void this.quitContext.forgetGame();
        const ws = this.quitContext.quit({
          quitFrom: "game",
          gameName: ss,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Ts,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), fs ? this.captureSwitch(ws) : this.startPendingQuit(ws)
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
        const Qs = this.pendingQuit;
        null !== Qs && (clearTimeout(Qs.timer), this.pendingQuit = null, this.deps.onGameQuit(Qs.quit), this.deps.captureOnExit("quit_context", Qs.quit.properties, Qs.atEpochMs));
        const fs = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Ts = this.quitContext.quit(fs);
        this.inGame && this.deps.onGameQuit(Ts), this.deps.captureOnExit("quit_context", {
          ...ss,
          ...Ts.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ss) {
        this.resolvePendingQuitAsSwitch();
        const Qs = {
          quit: ss,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Qs && (this.pendingQuit = null, this.deps.onGameQuit(ss), this.deps.capture("quit_context", ss.properties, Qs.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Qs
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
    var IQ = fs(7671);
    class pQ {
      constructor(ss) {
        this.replay = ss, this.pointerLockThrottle = new Ws({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ss) {
        ss.onUnboundKey((ss => {
          this.onUnboundKey(ss)
        })), ss.onPointerLock((ss => {
          const Qs = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Qs && this.replay.capture("pointer_lock_changed", {
            locked: ss,
            in_game: "inGame" === DQ.d.get("gameState"),
            menu_open: (0, aQ.j)(),
            suppressed_since_last: Qs
          })
        })), lQ.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ss) {
        var Qs, fs;
        const Ts = (0, FQ.e)().gameNameWithVariation;
        Ts !== this.game && (this.flush(!1), this.game = Ts);
        const ws = null !== (Qs = (0, IQ.i)(ss)) && void 0 !== Qs ? Qs : ss;
        this.counts.set(ws, (null !== (fs = this.counts.get(ws)) && void 0 !== fs ? fs : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ss) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Qs = (fs = this.counts, [...fs].sort(((ss, Qs) => Qs[1] - ss[1] || (ss[0] < Qs[0] ? -1 : 1))));
        var fs;
        let Ts = 0;
        for (const [, Ds] of Qs) Ts += Ds;
        const ws = {
          key_counts: Object.fromEntries(Qs),
          keys: Qs.map((ss => {
            let [Qs] = ss;
            return Qs
          })).join(","),
          top_key: Qs[0][0],
          presses: Ts,
          game_name: null === this.game ? null : (0, QQ.kc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ss ? this.replay.captureOnExit("unbound_keys", ws) : this.replay.capture("unbound_keys", ws)
      }
    }
    var xQ = fs(155);

    function qQ(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = xQ.h[ss]) || void 0 === fs ? void 0 : fs.toLowerCase()) && void 0 !== Qs ? Qs : String(ss)
    }
    class mQ {
      constructor(ss, Qs) {
        this.replay = ss, this.quitContext = Qs, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ss) {
        if (this.steps.has(ss)) return;
        const Qs = performance.now();
        this.steps.set(ss, Qs);
        const fs = qQ(ss);
        this.quitContext.noteLoadStep(fs), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: fs,
          step_number: ss,
          ms_since_page_load: Math.round(Qs),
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
          Qs = null;
        for (const [Ts, ws] of [...this.steps].sort(((ss, Qs) => ss[1] - Qs[1]))) null !== Qs && (null === ss || ws - Qs > ss.ms) && (ss = {
          step: Ts,
          ms: ws - Qs
        }), Qs = ws;
        const fs = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: fs,
          slowest_load_step: null === ss ? null : qQ(ss.step),
          slowest_load_step_ms: null === ss ? null : Math.round(ss.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const iQ = ["keydown", "pointerdown", "touchstart"];
    class VQ {
      constructor(ss) {
        this.replay = ss, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ss) {
            var Qs;
            let fs = !1;
            const Ts = (Qs, Ts, ws) => {
              fs || (fs = !0, ss(Qs, Ts, ws))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Qs = PerformanceObserver.supportedEntryTypes) && void 0 !== Qs && Qs.includes("first-input")) {
              const ss = new PerformanceObserver((Qs => {
                const [fs] = Qs.getEntries();
                ss.disconnect(), Ts(fs.name, fs.startTime, !0)
              }));
              return void ss.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const ws = new AbortController,
              Ds = ss => {
                ws.abort(), Ts(ss.type, ss.timeStamp, !1)
              };
            for (const Ks of iQ) window.addEventListener(Ks, Ds, {
              capture: !0,
              passive: !0,
              signal: ws.signal
            })
          }(((ss, Qs, fs) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ss],
              ["ms_since_page_load", Math.round(Qs)],
              ["buffered", fs]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ss, Qs) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ss],
          ["ms_since_playable", Math.round(performance.now() - Qs)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ss = performance.getEntriesByType("navigation")[0],
          Qs = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ss ? Math.round(ss.responseStart) : null,
          first_contentful_paint_ms: Qs ? Math.round(Qs.startTime) : null,
          dom_content_loaded_ms: ss ? Math.round(ss.domContentLoadedEventEnd) : null,
          load_ms: ss ? Math.round(ss.loadEventEnd) : null,
          transfer_kb: ss ? Math.round(ss.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        })
      }
    }
    class EQ {
      constructor(ss, Qs) {
        this.replay = ss, this.quitContext = Qs, this.settings = DQ.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        lQ.k.subscribe("purchaseStarted", (ss => {
          let {
            product: Qs
          } = ss;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Qs
          })
        })), lQ.k.subscribe("purchaseEnded", (ss => {
          let {
            outcome: Qs
          } = ss;
          this.replay.capture("purchase_ended", {
            outcome: Qs
          })
        })), lQ.k.subscribe("adRequested", (ss => {
          let {
            adKind: Qs,
            provider: fs
          } = ss;
          this.adRequest = {
            adKind: Qs,
            provider: fs,
            atMs: performance.now()
          }
        })), lQ.k.subscribe("appManagerUpdated|soundOnFromAd", (ss => {
          ss && null !== this.playingAd ? this.onAdFinished() : ss || null !== this.playingAd || this.onAdStarted()
        })), lQ.k.subscribe("appManagerUpdated|clientEscMenuOptions", (ss => {
          DQ.d.isApplyingDefaults ? this.settings = ss : this.onSettingsChanged(ss)
        }))
      }
      onAdStarted() {
        var ss, Qs;
        const fs = performance.now(),
          Ts = null !== this.adRequest && fs - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ss = null === Ts || void 0 === Ts ? void 0 : Ts.adKind) && void 0 !== ss ? ss : "unknown",
          provider: null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.provider) && void 0 !== Qs ? Qs : null,
          startedAtMs: fs
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, fs))
      }
      onAdFinished() {
        const ss = performance.now(),
          Qs = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ss), this.replay.capture("ad_finished", {
          ...this.adProperties(Qs, ss),
          ad_ms: Math.round(ss - Qs.startedAtMs)
        })
      }
      adProperties(ss, Qs) {
        return {
          ad_kind: ss.ad_kind,
          provider: ss.provider,
          minutes_since_page_load: Math.floor(Qs / 6e4),
          in_game: "inGame" === DQ.d.get("gameState")
        }
      }
      onSettingsChanged(ss) {
        Object.assign(this.pendingSettings, function(ss, Qs) {
          const fs = {};
          for (const Ts of Object.keys(Qs)) ss[Ts] !== Qs[Ts] && (fs[Ts] = Qs[Ts]);
          return fs
        }(this.settings, ss)), this.settings = ss, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function zQ(ss) {
      switch ((0, Ss.B)(ss)) {
        case sQ.d.DISCORD_GUILD:
          return "discord_guild";
        case sQ.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Ss.P)(ss) ? "public" : "private"
      }
    }
    class YQ {
      constructor(ss) {
        this.replay = ss, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new VQ(ss), this.leaves = new uQ({
          capture: (Qs, fs, Ts) => {
            void 0 === Ts ? ss.capture(Qs, fs) : ss.captureAt(Qs, fs, Ts)
          },
          captureOnExit: (Qs, fs, Ts) => {
            ss.captureOnExit(Qs, fs, Ts)
          },
          onGameQuit: ss => {
            let {
              reasons: Qs,
              properties: fs
            } = ss;
            const Ts = fs.game_name_with_variation;
            lQ.k.oU("sessionReplayGameQuit", {
              reasons: Qs,
              gameName: "string" === typeof Ts ? Ts : null
            })
          },
          isMenuOpen: aQ.j,
          isJoinAbandoned: HQ.g,
          now: () => performance.now()
        }), this.joinLoad = new mQ(ss, this.leaves.quitContext), this.flows = function(ss, Qs) {
          return new ZQ(ss, Qs, {
            now: () => performance.now(),
            isTouchScreen: () => DQ.d.get("isTouchScreen"),
            getInputDevice: () => DQ.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ss => {
              lQ.k.oU("sessionReplayStayProgress", ss)
            }
          })
        }(ss, this.leaves.quitContext), this.health = new yQ(ss, this.leaves.quitContext, this.flows)
      }
      start() {
        const ss = (0, BQ.b)(),
          Qs = new pQ(this.replay);
        null !== ss && Qs.start(ss), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const fs = DQ.d.get("gameState");
        "inGame" === fs ? this.joinConnectedGame() : "loadingScreen" !== fs && "findingLobby" !== fs || this.leaves.joinStarted(), this.subscribeToGameFlow(), new EQ(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, vQ.N)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.iN()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Qs.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ss = ss => {
          var Qs, fs;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ss.timeStamp), this.flows.input();
          const Ts = null !== (Qs = null === (fs = this.flows.stay) || void 0 === fs ? void 0 : fs.playableAtMs) && void 0 !== Qs ? Qs : null;
          this.pageEvents.firstInGameInputSent || null === Ts || this.pageEvents.onFirstInGameInput(ss.type, Ts)
        };
        for (const Qs of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Qs, ss, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        lQ.k.subscribe("joinedGame", (ss => {
          let {
            gameNameWithVariation: Qs,
            lobbyName: fs
          } = ss;
          (0, HQ.g)() || this.onJoinedGame(Qs, fs)
        })), lQ.k.subscribe("leaveGame", (() => {
          var ss, Qs;
          const fs = null !== (ss = null === (Qs = this.flows.stay) || void 0 === Qs ? void 0 : Qs.name) && void 0 !== ss ? ss : null;
          this.onLeftGame(), this.leaves.gameLeft(fs)
        })), lQ.k.subscribe("replayViewer|replayLoaded", (() => {
          const ss = this.flows.stay;
          null !== ss && (this.onLeftGame(), this.leaves.gameReplayOpened(ss.name))
        })), lQ.k.subscribe("matchmakeAndPlayStepCompleted", (ss => {
          let {
            step: Qs
          } = ss;
          this.joinLoad.stepCompleted(Qs)
        })), lQ.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), lQ.k.subscribe("joinFailed", (ss => {
          let {
            step: Qs,
            severity: fs
          } = ss;
          this.leaves.joinFailed({
            step: Qs,
            severity: fs,
            game_name_with_variation: (0, FQ.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), lQ.k.subscribe("kickedForAfk", (() => {
          var ss, Qs;
          this.leaves.kickedForAfk(null !== (ss = null === (Qs = this.flows.stay) || void 0 === Qs ? void 0 : Qs.name) && void 0 !== ss ? ss : null)
        })), lQ.k.subscribe("unwantedLeftGame", (ss => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ss.reason,
            can_reconnect: ss.canReconnect,
            automatically_reconnect: ss.automaticallyReconnect,
            requires_refresh: ss.requiresRefresh
          })
        })), lQ.k.subscribe("appManagerUpdated|gameState", (ss => {
          "loadingScreen" === ss ? this.leaves.joinStarted() : "findingLobby" === ss ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: DQ.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ss ? this.onPlayable() : "landingPage" === ss && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), lQ.k.subscribe("appManagerUpdated|gameEntrySource", (ss => {
          "autoReconnect" !== ss && "manualReconnect" !== ss || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ss
          })
        })), lQ.k.subscribe("sessionReplayPlayerKill", (ss => {
          let {
            killstreak: Qs
          } = ss;
          this.replay.capture("player_kill", {
            killstreak: Qs
          })
        }))
      }
      onPlayable() {
        (0, HQ.g)() || (0, FQ.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, FQ.f)()) return;
        const {
          gameNameWithVariation: ss,
          lobbyName: Qs
        } = (0, FQ.e)();
        null !== ss && null !== Qs ? this.onJoinedGame(ss, Qs) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ss, Qs) {
        this.replay.takeFullSnapshot();
        const fs = (0, Ss.P)(Qs),
          Ts = DQ.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ss, "autoReconnect" === Ts || "manualReconnect" === Ts), "inGame" === DQ.d.get("gameState") && this.flows.gamePlayable();
        const ws = UQ.clientSidePartyStateManager.getPartyInformation(),
          Ds = {
            game_name: (0, QQ.kc)(ss),
            game_name_with_variation: ss,
            game_number: this.gamesJoined,
            game_analytics_id: (0, fQ.d)(ss, fs),
            is_custom_game: (0, TQ.i)(ss),
            lobby_type: zQ(Qs),
            in_party: null !== ws,
            party_size: null === ws ? 0 : ws.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ss, Ds), this.replay.capture("game_joined", {
          ...Ds,
          entry_source: Ts
        }), this.replay.capture("$screen", {
          $screen_name: Ds.is_custom_game ? `custom: ${Ds.game_analytics_id}` : Ds.game_name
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
        let Qs = !0;
        this.unsubscribeDeaths = KQ.gameBridge.subscribe("localPlayerAliveSet", (fs => {
          const ws = Qs && !fs;
          if (Qs = fs, ws) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Qs, fs, ws] = KQ.gameBridge.lookup("localPos", null), Ds = {
              x: Math.round(Qs),
              y: Math.round(fs),
              z: Math.round(ws)
            }, Ks = this.flows.stay, ls = null === Ks ? {} : {
              death_number: ++Ks.deaths,
              seconds_since_join: Math.round((Date.now() - Ks.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Ds,
              game_name_with_variation: ss,
              ...ls
            }), this.replay.addReplayMarker(Ts.n.death, Ds)
          }
        }))
      }
      iN() {
        this.health.attachToRender();
        const ss = performance.now(),
          Qs = ss - this.lastTickMs,
          fs = Qs <= 5e3,
          ws = this.flows.stay;
        if (null !== ws && null !== ws.playableAtMs && !document.hidden && fs && ws.visiblePlayedMs < 6e4 && (ws.visiblePlayedMs += Qs, ws.visiblePlayedMs >= 6e4)) {
          const Qs = Math.round(ss);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: ws.name,
            ms_since_page_load: Qs,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Qs
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.kH();
        const Ds = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Ds && fs && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Qs : null);
        const Ks = Ds ? wQ.d.getLastColyseusPingMs() : null;
        null !== Ks && this.replay.addPingSample(Ks), this.framesThisTick = 0, this.lastTickMs = ss, this.ticks++, this.ticks % 2 === 0 && (Ds && this.inputSinceActiveMarker && this.replay.addReplayMarker(Ts.n.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue(this.ticks, 30)
      }
    }
    var gQ = fs(1284),
      bQ = fs(1272),
      WQ = fs(41847);

    function XQ(ss) {
      return ss.length + 64
    }
    async function RQ() {
      return new Response("{}")
    }

    function PQ(ss, Qs, fs) {
      return WQ.c.fetch(ss, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Qs,
        signal: (0, gQ.r)(3e4)
      }, fs)
    }
    class oQ {
      constructor(ss) {
        var Qs, fs, Ts;
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ss, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Qs = ws.url) && void 0 !== Qs ? Qs : `${bQ.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (fs = ws.post) && void 0 !== fs ? fs : PQ, this.isHidden = null !== (Ts = ws.isHidden) && void 0 !== Ts ? Ts : () => "hidden" === document.visibilityState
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
        const Qs = function(ss) {
            const Qs = {
              ...ss.properties
            };
            return void 0 !== ss.$set && (Qs.$set = {
              ...ss.properties.$set,
              ...ss.$set
            }), void 0 !== ss.$set_once && (Qs.$set_once = {
              ...ss.$set_once,
              ...ss.properties.$set_once
            }), void 0 !== ss.$unset && (Qs.$unset = ss.$unset), {
              uuid: ss.uuid,
              event: ss.event,
              timestampMs: ss.timestamp.getTime(),
              properties: JSON.stringify(Qs)
            }
          }(ss),
          fs = (0, WQ.d)(JSON.stringify(Qs));
        Qs.properties.length > 32768 || Qs.event.length > 64 || XQ(this.uploadToken) + fs > 102400 ? console.warn(`Session replay timeline event ${Qs.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Qs,
          bytes: fs,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ss, Qs) => ss.event.timestampMs - Qs.event.timestampMs)), this.retries = []), this.sendQueued()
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
        const Qs = Math.min(ss, this.retries.length);
        this.retries.splice(0, Qs), ss -= Qs, this.queue.splice(0, ss), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ss = this.queue.shift(),
          Qs = [ss];
        let fs = XQ(ss.uploadToken) + ss.bytes;
        for (; this.queue.length > 0 && Qs.length < 100 && this.queue[0].uploadToken === ss.uploadToken && fs + this.queue[0].bytes <= 32768;) {
          const ss = this.queue.shift();
          Qs.push(ss), fs += ss.bytes
        }
        return {
          uploadToken: ss.uploadToken,
          events: Qs
        }
      }
      async send(ss) {
        const Qs = await this.sendOnce(ss);
        if ("refused" === Qs && this.refusedTokens.add(ss.uploadToken), "retryLater" !== Qs) return;
        const fs = ss.events.filter((ss => ++ss.attempts < 3));
        fs.length < ss.events.length && console.error(`Session replay timeline: dropped ${ss.events.length-fs.length} events after 3 attempts.`), this.retries.push(...fs), this.trimToCap()
      }
      async sendOnce(ss) {
        const Qs = {
            uploadToken: ss.uploadToken,
            sentAtMs: Date.now(),
            events: ss.events.map((ss => ss.event))
          },
          fs = JSON.stringify(Qs);
        let Ts, ws = null;
        try {
          Ts = await this.post(this.url, fs, (0, WQ.d)(fs)), Ts.ok && (ws = await Ts.json())
        } catch (Ds) {
          return console.warn("Session replay timeline upload failed.", Ds), "retryLater"
        }
        return null === ws ? 408 === Ts.status || 429 === Ts.status || Ts.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${Ts.status}; dropped ${ss.events.length} events.`), "dropped") : "rejected" in ws ? ws.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${ws.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var SQ = fs(41867),
      sf = fs(5756),
      Qf = fs(1384);
    class ff {
      constructor(ss) {
        var Qs;
        this.tags = new os, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: fs
        } = ss;
        this.onDomBatch = ss.onDomBatch;
        const Ks = null !== ss.onDomBatch;
        Ks && this.patchRecorder(), this.timeline = new oQ(fs.uploadToken, ss.dryRun ? {
            post: RQ
          } : {}), this.timeline.start(),
          function(ss) {
            const Qs = {
                supportedCompression: [ws.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              fs = window;
            fs._POSTHOG_REMOTE_CONFIG = {
              ...fs._POSTHOG_REMOTE_CONFIG,
              [ss]: {
                config: Qs
              }
            }
          }(ss.posthog.projectApiKey), ws.e.init(ss.posthog.projectApiKey, ms({
            apiHost: ss.posthog.apiHost,
            recordingId: fs.recordingId,
            recordDom: Ks,
            ownOrigins: [window.location.origin, new URL(bQ.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: fs.anonymised,
            showsChat: (0, Ts.y)(fs),
            allowAutomatedBrowsers: (0, sf.e)((0, sf.k)(), !1),
            onTimelineEvent: ss => {
              this.timeline.add(ss), "$pageview" === ss.event && ss.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ss.properties.$current_url
              })
            },
            onDomBatch: ss => {
              this.takeDomBatch(ss)
            }
          })), Ks && ws.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = fs.recordingId, ws.e.onSessionId((ss => {
            ss !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ss} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ss, Qs) {
            const {
              recording: fs
            } = ss, Ts = {
              ...fs.tags,
              site_used: Es.siteUsed,
              subsite_used: null !== Es.subsiteUsed && void 0 !== Es.subsiteUsed ? Es.subsiteUsed : "",
              is_iframed: Es.isIframed,
              entry_path: location.pathname,
              ...zs(),
              ...gs(fs, Qs),
              client_build: Vs.d
            };
            ws.e.register(Ts), null !== ss.videoStatus && ws.e.register({
              replay_video_status: ss.videoStatus
            }), ws.e.setPersonProperties(Ts, {
              ...bs("initial_", Ts),
              ...Ys(fs)
            })
          }(ss, Ks), this.fpsMonitor = new Ds.c({
            onEpisodeStarted: ss => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ss)
              }), lQ.k.oU("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ss => {
              this.capture("low_fps_episode", {
                duration_ms: ss.durationMs,
                min_fps: ss.minFps,
                avg_fps: ss.avgFps
              }), lQ.k.oU("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Rs({
            dashboardHost: null !== (Qs = ss.posthog.dashboardHost) && void 0 !== Qs ? Qs : ss.posthog.apiHost,
            recordingId: fs.recordingId,
            getSessionId: () => ws.e.get_session_id(),
            domRecorded: Ks,
            captureError: (ss, Qs) => {
              this.captureClientError("logged", ss, Qs)
            }
          }), (0, Qf.annotateLoggedErrors)(((ss, Qs) => this.errorLogLink.annotate(ss, Qs))), new YQ(this).start()
      }
      capture(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        ws.e.capture(ss, Qs)
      }
      captureAt(ss, Qs, fs) {
        ws.e.capture(ss, Qs, {
          timestamp: new Date(fs)
        })
      }
      captureOnExit(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        ws.e.capture(ss, Qs, {
          timestamp: new Date(fs)
        })
      }
      captureClientError(ss, Qs, fs) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ss,
          message: es(Qs).slice(0, 300),
          source: null,
          error_name: null,
          ...fs
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ss = performance.now() + 1500,
          Qs = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ss) && clearInterval(Qs)
          }), 100)
      }
      setVideoStatus(ss, Qs) {
        ws.e.register({
          replay_video_status: ss
        });
        const fs = "stopped_cellular" === ss ? "cellular" : "stopped_error" === ss ? "error" : null;
        null !== fs && (this.capture("replay_video_stopped", {
          reason: fs,
          detail: null === Qs ? null : es(Qs).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: fs
        }))
      }
      stopDomRecording() {
        ws.e.stopSessionRecording(), ws.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), ws.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ss) {
        null !== this.onDomBatch ? this.onDomBatch(ss) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ss;
        return !(null === (ss = ws.e.sessionRecording) || void 0 === ss || !ss.started) && (is().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ss = is().rrwebPlugins,
            Qs = ss.getRecordConsolePlugin;
          ss.getRecordConsolePlugin = () => Qs({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ss = is().rrweb.record,
          Qs = ss.takeFullSnapshot;
        ss.takeFullSnapshot = ss => {
          Qs(ss), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Ts.n.clock, {
          epochMs: (0, SQ.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      markClockIfDue(ss, Qs) {
        this.clockMarked && ss % Qs !== 0 || this.markClock()
      }
      addReplayMarker(ss) {
        var Qs, fs;
        let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || ws.e.sessionRecordingStarted()) && null !== (Qs = null === (fs = ws.e.sessionRecording) || void 0 === fs ? void 0 : fs.tryAddCustomEvent(ss, Ts)) && void 0 !== Qs && Qs
      }
      gameJoined(ss, Qs) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Qs), ws.e.register(Qs), this.firstGameJoined || (this.firstGameJoined = !0, ws.e.setPersonProperties(void 0, {
          first_game_ever: Qs.game_name,
          first_game_ever_with_variation: Qs.game_name_with_variation,
          first_game_ever_analytics_id: Qs.game_analytics_id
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
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ws.e.register(ss), Qs && ws.e.setPersonProperties(ss)
      }
      addPingSample(ss) {
        this.tags.addPingSample(ss) && this.updateTags()
      }
      addFpsSample(ss) {
        this.fpsMonitor.addSample(ss, Date.now());
        const Qs = this.fpsMonitor.getTags();
        null !== Qs && (this.tags.setFpsTags(Qs), this.updateTags())
      }
      addUnboundKeyPresses(ss) {
        this.tags.addUnboundKeyPresses(ss), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ss = this.tags.toProperties(),
          Qs = JSON.stringify(ss);
        Qs !== this.lastTagsJson && (this.lastTagsJson = Qs, ws.e.register(ss), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, ws.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ss of this.gameContextKeys) ws.e.unregister(ss);
        this.gameContextKeys = []
      }
    }
  },
  41867: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    const Ts = 20;
    let ws = Date.now() - performance.now();

    function Ds() {
      const ss = performance.now(),
        Qs = Date.now();
      return Math.abs(Qs - (ss + ws)) > Ts && (ws = Qs - ss), ss + ws
    }
  },
  41847: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      c: () => Ds,
      d: () => ws
    });
    const Ts = 32768;

    function ws(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Ds = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, Qs, fs, Ts) {
        if (this.inFlightBytes + fs > 49152) return await fetch(ss, Qs);
        this.inFlightBytes += fs, this.countLabel(Ts, 1);
        const ws = () => {
          this.inFlightBytes -= fs, this.countLabel(Ts, -1)
        };
        let Ds;
        try {
          Ds = await fetch(ss, {
            ...Qs,
            keepalive: !0
          })
        } catch (ls) {
          var Ks;
          if (ws(), null !== (Ks = Qs.signal) && void 0 !== Ks && Ks.aborted) throw ls;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", ls), await fetch(ss, Qs)
        }
        return ws(), Ds
      }
      isInFlight(ss) {
        var Qs;
        return (null !== (Qs = this.inFlightLabels.get(ss)) && void 0 !== Qs ? Qs : 0) > 0
      }
      sendBeacon(ss, Qs) {
        const fs = ws(Qs);
        return !(this.inFlightBytes + fs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([Qs], {
          type: "text/plain"
        })), fs)
      }
      sendUploadBeacon(ss, Qs, fs) {
        return !(this.inFlightBytes + fs > 40960) && this.beaconSent(navigator.sendBeacon(ss, Qs), fs)
      }
      countLabel(ss, Qs) {
        var fs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (fs = this.inFlightLabels.get(ss)) && void 0 !== fs ? fs : 0) + Qs)
      }
      beaconSent(ss, Qs) {
        return ss && (this.inFlightBytes += Qs, setTimeout((() => {
          this.inFlightBytes -= Qs
        }), 1e4)), ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);