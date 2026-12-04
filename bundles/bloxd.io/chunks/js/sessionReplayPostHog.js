export const id = 68;
export const ids = [68];
export const modules = {
  43270: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ReplayPostHog: () => Bd
    });
    var fs = xs(4434),
      Bs = xs(43276),
      Gs = xs(43263);
    class Ys {
      constructor(ss) {
        this.replay = ss, this.unsent = []
      }
      add(ss, ds) {
        this.unsent.push({
          tag: ss,
          payload: ds
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Xs = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      rs = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Es = "redacted",
      qs = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Ns = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Ks = /\/play\//i,
      ws = /lobby|party/i;

    function Ls(ss) {
      try {
        return decodeURIComponent(ss)
      } catch {
        return null
      }
    }

    function Vs(ss) {
      const ds = ss.includes("%") ? Ls(ss) : null;
      if (null === ds || ds === ss) return ss;
      let xs = Fs(`?${ds}`).slice(1);
      return xs === ds && (xs = Vs(ds)), xs === ds ? ss : encodeURIComponent(xs)
    }

    function Fs(ss) {
      return ss.includes("=") || Ks.test(ss) ? ss.replace(qs, ((ss, ds, xs, fs) => {
        var Bs;
        const Gs = (null !== (Bs = Ls(xs)) && void 0 !== Bs ? Bs : xs).toLowerCase();
        if (Xs.has(Gs)) return `${ds}${xs}=${Es}`;
        if (rs.has(Gs) && "" !== fs) return `${ds}${xs}=<masked>`;
        const Ys = Vs(fs);
        return Ys === fs ? ss : `${ds}${xs}=${Ys}`
      })).replace(Ns, `$1${Es}`) : ss
    }
    const is = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Os(ss, ds) {
      return is.has(ss.toLowerCase()) ? Fs(ds) : ds
    }

    function ps(ss) {
      return ws.test(ss) ? Es : Fs(ss)
    }

    function us(ss) {
      if (ss)
        for (const [ds, xs] of Object.entries(ss)) "string" === typeof xs && (ss[ds] = Fs(xs))
    }

    function gs(ss) {
      var ds;
      Array.isArray(ss.payload) && (ss.payload = (ds = ss.payload).some((ss => "string" === typeof ss && ws.test(ss))) ? [JSON.stringify(Es)] : ds.map((ss => "string" === typeof ss ? Fs(ss) : ss))), Array.isArray(ss.trace) && (ss.trace = ss.trace.map((ss => "string" === typeof ss ? Fs(ss) : ss)))
    }

    function es(ss) {
      if (null === ss) return null;
      const ds = ss.properties.$snapshot_data;
      return us(ss.properties), us(ss.properties.$set), us(ss.properties.$set_once), us(ss.$set), us(ss.$set_once),
        function(ss) {
          if (Array.isArray(ss))
            for (const ds of ss) {
              const ss = null === ds || void 0 === ds ? void 0 : ds.data;
              if (!ss || "object" !== typeof ss) continue;
              "string" === typeof ss.href && (ss.href = Fs(ss.href));
              const xs = ss.payload;
              xs && "object" === typeof xs && (ds.type === fs.e.Plugin && "string" === typeof ss.plugin && ss.plugin.includes("console") ? gs(xs) : us(xs))
            }
        }(ds), ss
    }
    const Rs = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Ss = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      bs = new Set(["data-pad-key", "data-pad-repeat"]),
      Ws = new Set(["href", "src", "srcset", "xlink:href"]),
      cs = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Hs = "img, picture, video";

    function vs(ss, ds, xs) {
      const fs = ss.toLowerCase();
      return "style" === fs ? ds.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Ws.has(fs) && "A" !== xs.tagName ? Os(ss, ds) : Rs.has(fs) || Ss.has(fs) || fs.startsWith("data-pad-") && !bs.has(fs) ? ds : ds.replace(/\S/g, "*")
    }

    function Us(ss) {
      if (!/^(https?:\/\/|\/)/i.test(ss)) return ss;
      let ds;
      try {
        ds = new URL(ss, "https://bloxd.invalid")
      } catch {
        return ss
      }
      const [xs = "", ...fs] = ds.pathname.split("/").slice(1), Bs = `/${xs}${fs.some((ss=>""!==ss))?"/*":""}`;
      return ss.startsWith("/") ? Bs : `${ds.origin}${Bs}`
    }

    function Ts(ss) {
      if (ss)
        for (const [ds, xs] of Object.entries(ss)) cs.has(ds) ? delete ss[ds] : "string" === typeof xs && (ss[ds] = Us(xs))
    }

    function ys(ss) {
      ! function(ss) {
        if (Array.isArray(ss))
          for (const ds of ss) {
            const ss = null === ds || void 0 === ds ? void 0 : ds.data;
            ss && "object" === typeof ss && ("string" === typeof ss.href && (ss.href = Us(ss.href)), ss.payload && "object" === typeof ss.payload && Ts(ss.payload))
          }
      }(ss.properties.$snapshot_data), Ts(ss.properties), "$screen" === ss.event && String(ss.properties.$screen_name).startsWith("custom: ") && (ss.properties.$screen_name = `custom: ${String(ss.properties.game_analytics_id)}`), Ts(ss.properties.$set), Ts(ss.properties.$set_once), Ts(ss.$set), Ts(ss.$set_once)
    }
    const Zs = fs.h.map((ss => `.${ss}`)).join(", "),
      Cs = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      As = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function zs(ss, ds) {
      return null !== ds && void 0 !== ds && ds.closest(Zs) ? ss : ss.replace(/\S/g, "*")
    }

    function as(ss) {
      const ds = function(ss) {
        return ss.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Cs, Hs].join(", "),
            maskTextSelector: "*",
            maskTextFn: ss.showsChat ? zs : null,
            maskAttributeFn: vs
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Cs, (ds = ss.ownOrigins, `img[src^="http"]${ds.map((ss=>`:not([src^="${ss}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ss.showsChat ? As : `${As}, ${Zs}`,
            maskAttributeFn: Os
          }
        };
        var ds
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
        custom_personal_data_properties: [...rs],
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
        enable_recording_console_log: ds.enable_recording_console_log,
        before_send: ds => {
          const xs = es(ds);
          return null === xs || (ss.anonymised && ys(xs), "$snapshot" === xs.event ? function(ss, ds) {
            const {
              $snapshot_data: xs,
              $window_id: fs
            } = ss.properties;
            try {
              ds({
                windowId: fs,
                events: xs
              })
            } catch (Bs) {
              console.error("Session replay couldn't take a page recording batch.", Bs)
            }
          }(xs, ss.onDomBatch) : ss.onTimelineEvent(xs)), null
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
          ...ds.session_recording
        }
      }
    }

    function ls() {
      return window.__PosthogExtensions__
    }
    var os = xs(750),
      ms = xs(803);

    function Is() {
      var ss;
      const ds = navigator,
        xs = new Date;
      return {
        local_hour: xs.getHours(),
        local_weekday: xs.getDay(),
        ...ds.hardwareConcurrency ? {
          cpu_cores: ds.hardwareConcurrency
        } : {},
        ...ds.deviceMemory ? {
          device_memory_gb: ds.deviceMemory
        } : {},
        ...null !== (ss = ds.connection) && void 0 !== ss && ss.effectiveType ? {
          network_type: ds.connection.effectiveType
        } : {}
      }
    }

    function Qs(ss) {
      var ds;
      const xs = ss.tags;
      return {
        panel_entry_reason: null !== (ds = xs.recording_reason) && void 0 !== ds ? ds : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === xs.sample_rate ? {} : {
          panel_entry_sample_rate: xs.sample_rate
        }
      }
    }

    function ks(ss, ds) {
      return {
        recording_id: ss.recordingId,
        recording_scopes: ss.scopes.join(","),
        dom_recorded: ds
      }
    }

    function Ps(ss, ds) {
      const xs = {};
      for (const [fs, Bs] of Object.entries(ds)) xs[`${ss}${fs}`] = Bs;
      return xs
    }
    var ns = xs(1034),
      Ms = xs(6168);
    class ts {
      constructor(ss) {
        this.options = ss, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ss, ds) {
        this.evictExpired(ss, ds);
        let xs = this.buckets.get(ss);
        var fs, Bs;
        (void 0 === xs || ds - xs.startMs >= this.options.windowMs) && (xs = {
          startMs: ds,
          count: 0,
          suppressed: null !== (fs = null === (Bs = xs) || void 0 === Bs ? void 0 : Bs.suppressed) && void 0 !== fs ? fs : 0
        }, this.buckets.set(ss, xs));
        if (xs.count >= this.options.maxPerWindow) return xs.suppressed++, null;
        xs.count++;
        const Gs = xs.suppressed;
        return xs.suppressed = 0, Gs
      }
      evictExpired(ss, ds) {
        if (!(ds - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = ds;
          for (const [xs, fs] of this.buckets) {
            const Bs = (ds - fs.startMs) / this.options.windowMs;
            xs !== ss && Bs >= (0 === fs.suppressed ? 1 : 10) && this.buckets.delete(xs)
          }
        }
      }
    }

    function hs(ss, ds, xs) {
      const fs = new URL(ss);
      return fs.pathname = `${fs.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ds)}`, fs.searchParams.set("timestamp", String(Math.round(xs - 5e3))), fs.toString()
    }
    class Ds {
      constructor(ss) {
        this.options = ss, this.throttle = new ts({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ss, ds) {
        const xs = Date.now(),
          fs = this.throttle.allow("logged", xs);
        var Bs;
        null !== fs && this.options.captureError(ss.message || ss.name, {
          error_name: ss.name || null,
          error_fingerprint: null !== (Bs = ds.fingerprint) && void 0 !== Bs ? Bs : null,
          suppressed_since_last: fs
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: hs(this.options.dashboardHost, this.options.getSessionId(), xs)
          } : {}
        }
      }
    }

    function sj(ss) {
      return ss < 50 ? "<50" : ss < 100 ? "50-100" : ss < 200 ? "100-200" : ss < 400 ? "200-400" : "400+"
    }
    class jj {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(ss, ds) {
        this.gamesJoined.includes(ss) || this.gamesJoined.push(ss), null === this.firstGame && (this.firstGame = {
          joinedAtMs: ds,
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
        const ds = this.pingTags();
        this.pingSumMs += ss, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ss);
        const xs = this.pingTags();
        return (null === ds || void 0 === ds ? void 0 : ds.ping_avg_bucket) !== (null === xs || void 0 === xs ? void 0 : xs.ping_avg_bucket) || (null === ds || void 0 === ds ? void 0 : ds.ping_max_bucket) !== (null === xs || void 0 === xs ? void 0 : xs.ping_max_bucket)
      }
      addUnboundKeyPresses(ss) {
        for (const [xs, fs] of ss) {
          var ds;
          this.unboundKeyPresses.set(xs, (null !== (ds = this.unboundKeyPresses.get(xs)) && void 0 !== ds ? ds : 0) + fs)
        }
      }
      toProperties() {
        var ss;
        let ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ss = this.gamesJoined[0]) && void 0 !== ss ? ss : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(ds),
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
          ds = "",
          xs = 0;
        for (const [fs, Bs] of this.unboundKeyPresses) ss += Bs, (Bs > xs || Bs === xs && fs < ds) && (ds = fs, xs = Bs);
        return {
          unbound_key_presses: ss,
          top_unbound_key: ds
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: sj(this.pingSumMs / this.pingSamples),
          ping_max_bucket: sj(this.maxPingMs)
        }
      }
      isQuickQuit(ss) {
        var ds;
        if (null === this.firstGame) return !1;
        const xs = null !== (ds = this.firstGame.leftAtMs) && void 0 !== ds ? ds : ss;
        return null !== xs && xs - this.firstGame.joinedAtMs < fs.r
      }
    }
    var dj = xs(439),
      xj = xs(763),
      fj = xs(456),
      Jj = xs(1294),
      Bj = xs(755),
      Gj = xs(4470),
      Yj = xs(16),
      Xj = xs(2367),
      rj = xs(19),
      Ej = xs(1621),
      qj = xs(1536),
      Nj = xs(1840),
      Kj = xs(2737),
      wj = xs(1956),
      Lj = xs(43259),
      Vj = xs(117),
      Fj = xs(43251),
      ij = xs(1552);
    class Oj {
      constructor(ss, ds, xs) {
        this.replay = ss, this.quitContext = ds, this.flows = xs, this.errorThrottle = new ts({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ts({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ss => {
            const ds = ss.error;
            this.captureError("error", ss.message, ss.filename ? `${ss.filename}:${ss.lineno}:${ss.colno}` : null, ds instanceof Error ? ds.name : null, (0, Fj.c)(ss))
          })), window.addEventListener("unhandledrejection", (ss => {
            const ds = ss.reason;
            this.captureError("unhandled_rejection", ds instanceof Error ? ds.message : String(ds), null, ds instanceof Error ? ds.name : null, (0, Fj.c)(ss))
          })), rj.k.subscribe("unrecoverableError", (ss => {
            this.captureError("unrecoverable", ss, null, null, !0)
          })),
          function(ss) {
            var ds, xs;
            if ("undefined" === typeof PerformanceObserver || null === (ds = null === (xs = PerformanceObserver.supportedEntryTypes) || void 0 === xs ? void 0 : xs.includes("long-animation-frame")) || void 0 === ds || !ds) return;
            let fs = null;
            new PerformanceObserver((ds => {
              for (const Gs of ds.getEntries()) {
                var xs, Bs;
                const ds = Gs,
                  Ys = !(null !== fs && ds.startTime - fs.endMs < 50) || ds.duration >= 3 * (null !== (xs = null === (Bs = fs) || void 0 === Bs ? void 0 : Bs.durationMs) && void 0 !== xs ? xs : 0);
                fs = {
                  endMs: ds.startTime + ds.duration,
                  durationMs: ds.duration
                }, !document.hidden && ds.duration >= 100 && Ys && ss({
                  frameMs: ds.duration,
                  mainThreadMs: (0, ij.k)(ds)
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
        const ds = (0, qj.bb)().gameRender();
        if (null === ds) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", ds.renderer],
          ["gpu_vendor", (0, Vj.getGpuVendor)()]
        ]));
        const xs = null !== (ss = ds.contextEvents) && void 0 !== ss ? ss : ds.canvas;
        xs.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), xs.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ss, ds, xs, Bs, Gs) {
        const Ys = ps(ds).slice(0, 300);
        Gs && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Xs = this.errorThrottle.allow(`${ss}:${Ys}`, Date.now());
        null !== Xs && (this.replay.captureClientError(ss, Ys, {
          source: xs,
          error_name: Bs,
          suppressed_since_last: Xs
        }), this.replay.addReplayMarker(fs.p.error, {
          kind: ss,
          message: Ys
        }))
      }
      onFrameHitch(ss) {
        let {
          frameMs: ds,
          mainThreadMs: xs
        } = ss;
        const fs = this.flows.stay;
        if (null === fs || null === fs.playableAtMs || performance.now() - fs.playableAtMs < 2e3) return;
        (0, wj.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ds));
        const Bs = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Bs && this.replay.capture("frame_hitch", {
          GG: Math.round(ds),
          main_thread_ms: Math.round(xs),
          game_name_with_variation: fs.name,
          suppressed_since_last: Bs
        })
      }
    }
    var pj = xs(8272),
      uj = xs(447);
    class gj {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ss, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === ds ? 1 / 0 : ss.indexOf(ds)
      }
      reach(ss) {
        const ds = this.steps.indexOf(ss);
        if (ds > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, ds), null;
        const xs = ds === this.gateIndex ? Math.max(ds, this.heldIndex) : ds;
        return xs <= this.furthestIndex ? null : (this.furthestIndex = xs, xs)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const ej = {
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
    class Rj {
      constructor(ss) {
        this.threshold = ss, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ss) {
        const {
          count: ds,
          windowMs: xs
        } = this.threshold;
        if (!this.armed && ss - this.lastAtMs >= xs && (this.armed = !0), this.lastAtMs = ss, !this.armed) return !1;
        for (this.times.push(ss); this.times.length > 0 && ss - this.times[0] >= xs;) this.times.shift();
        return !(this.times.length < ds) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Sj {
      constructor(ss) {
        this.onSignal = ss, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [ds, xs] of Object.entries(ej)) this.bursts.set(ds, new Rj(xs))
      }
      note(ss, ds) {
        if (this.bursts.get(ss).note(ds)) {
          const {
            count: ds,
            windowMs: xs
          } = ej[ss];
          this.signal(ss, ds, xs)
        }
      }
      checkIdle(ss) {
        let {
          nowMs: ds,
          lastInputAtMs: xs,
          pointerLocked: fs,
          playable: Bs,
          visible: Gs
        } = ss;
        ds - (null !== xs && void 0 !== xs ? xs : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && fs && Bs && Gs && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = ss && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ss ? 1 : 0),
          frustration_signals: ds.join(",")
        }
      }
      signal(ss, ds, xs) {
        this.signalCount++, this.seen.includes(ss) || this.seen.push(ss), this.onSignal(ss, ds, xs)
      }
    }
    const bj = pj.f.indexOf("first_input"),
      Wj = pj.f.indexOf("first_move"),
      cj = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Hj {
      constructor(ss, ds, xs) {
        this.replay = ss, this.quitContext = ds, this.deps = xs, this.ladder = new gj(pj.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ts({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Ys(ss), this.frustration = new Sj(((ss, ds, xs) => {
          this.onFrustration(ss, ds, xs)
        })), ds.setFlowProperties((ss => this.quitProperties(ss)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ss;
        this.reachStep("page_loaded"), rj.k.subscribe("sessionReplayStayOpened", (ss => {
          this.resendStay(ss)
        })), rj.k.subscribe("pointerLockUpdate", (ss => {
          this.pointerLockChanged(ss)
        })), rj.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), rj.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), rj.k.subscribe("controlsTutorialShown", (ss => {
          this.controlsTutorialShown(ss)
        })), rj.k.subscribe("showShopTouchTutorial", (ss => {
          !1 !== ss && this.controlsTutorialShown("shop")
        })), rj.k.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
          this.inGameMenuChanged(ss)
        })), rj.k.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
          this.everythingMenuChanged(ss)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ss = (0, Lj.e)()) || void 0 === ss || ss.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ss, ds, xs) {
        const fs = xs && ds === this.lastGameName;
        this.lastGameName = ds, this.stopWatchingMoves();
        const Bs = {
          name: ds,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new gj(pj.f, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Bs, this.reachStayStep("joined"), ss >= 2 && !fs && this.reachStep("second_game"), Bs
      }
      gamePlayable() {
        const ss = this.currentStay;
        null !== ss && (ss.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ss = this.currentStay;
        null === ss || null === ss.playableAtMs || ss.ladder.furthestStepIndex >= bj || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      zE() {
        var ss, ds, xs;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ss = this.quitContext.getLastInputAtMs()) && void 0 !== ss ? ss : 0, null !== (ds = null === (xs = this.currentStay) || void 0 === xs ? void 0 : xs.playableAtMs) && void 0 !== ds ? ds : 0),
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
          input: cj[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ss) {
        null !== ss && this.menuOpened(ss, "inventory" === ss ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ss) {
        const ds = null === this.everythingMenu;
        this.everythingMenu = ss, null !== ss && (this.menuOpened(ss, ss === uj.u.SETTINGS ? "first_settings_open" : null), ss === uj.u.SETTINGS && ds && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ss) {
        ss ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ss) {
        const ds = `controls_tutorial_${ss}`;
        this.activations.has(ds) || (this.activations.add(ds), this.replay.capture("controls_tutorial_shown", {
          tutorial: ss,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ss = this.currentStay;
        null !== ss && ss.unboundKeyPresses < pj.i && (ss.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(ss) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(fs.p.step, {
          step: pj.c.indexOf(ss)
        }))
      }
      resendStay(ss) {
        const ds = this.currentStay;
        var xs;
        null !== ds && ds.name === ss && this.deps.publishStayProgress({
          furthestStep: null !== (xs = ds.ladder.furthest) && void 0 !== xs ? xs : void 0,
          unboundKeyPresses: ds.unboundKeyPresses
        })
      }
      reachStayStep(ss) {
        var ds;
        const xs = null === (ds = this.currentStay) || void 0 === ds ? void 0 : ds.ladder;
        void 0 !== xs && null !== xs.reach(ss) && this.deps.publishStayProgress({
          furthestStep: xs.furthest
        })
      }
      menuOpened(ss, ds) {
        this.replay.capture("menu_opened", {
          menu: ss
        }), null !== ds && this.activate(ds)
      }
      activate(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ss) || (this.activations.add(ss), this.replay.capture(ss, {
          ...ds,
          ...this.timing()
        }))
      }
      timing() {
        var ss, ds;
        const xs = this.deps.now(),
          fs = null !== (ss = null === (ds = this.currentStay) || void 0 === ds ? void 0 : ds.playableAtMs) && void 0 !== ss ? ss : null;
        return {
          ms_since_page_load: Math.round(xs),
          ms_since_playable: null === fs ? null : Math.round(xs - fs)
        }
      }
      onFrustration(ss, ds, xs) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(fs.p.frustration, {
          signal: pj.e.indexOf(ss)
        });
        const Bs = this.frustrationThrottle.allow(ss, Date.now());
        null !== Bs && this.replay.capture("frustration_signal", {
          signal: ss,
          count: ds,
          window_ms: xs,
          suppressed_since_last: Bs
        })
      }
      watchMoves() {
        var ss, ds;
        if (0 === this.moveSubscriptions.length && (null !== (ss = null === (ds = this.currentStay) || void 0 === ds ? void 0 : ds.ladder.furthestStepIndex) && void 0 !== ss ? ss : 1 / 0) < Wj) {
          const ss = () => {
            this.moved()
          };
          this.moveSubscriptions = [rj.k.subscribe("usedKeyboard", ss), rj.k.subscribe("stickMoved", ss)]
        }
      }
      stopWatchingMoves() {
        for (const ss of this.moveSubscriptions) rj.k.unsubscribe(ss);
        this.moveSubscriptions = []
      }
    }
    const vj = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Uj = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Tj(ss) {
      var ds;
      return null !== (ds = Uj.find((ds => ss.includes(ds)))) && void 0 !== ds ? ds : "none"
    }

    function yj(ss, ds, xs) {
      return null !== ss && ds - ss < xs
    }
    class Zj {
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
        const ds = function(ss, ds) {
            var xs, fs;
            const Bs = [];
            return yj(ds.lastHitchAtMs, ss.nowMs, 15e3) && Bs.push("quit_after_hitch"), yj(ds.lastDeathAtMs, ss.nowMs, 15e3) && Bs.push("quit_after_death"), ss.loading ? Bs.push("quit_during_load") : "page" !== ss.quitFrom || ss.inGame && !ss.menuOpen || Bs.push("quit_in_menu"), yj(null !== (xs = ds.lastInputAtMs) && void 0 !== xs ? xs : 0, ss.nowMs, 6e4) || Bs.push("quit_idle"), (!0 === ds.adPlaying || yj(null !== (fs = ds.lastAdFinishedAtMs) && void 0 !== fs ? fs : null, ss.nowMs, 3e4)) && Bs.push("quit_after_ad"), Bs
          }(ss, this.history),
          xs = function(ss, ds) {
            var xs;
            return yj(ds.lastDeathAtMs, ss, 1e4) || yj(null !== (xs = ds.lastErrorAtMs) && void 0 !== xs ? xs : null, ss, 1e4)
          }(ss.nowMs, this.history),
          fs = {
            quit_from: ss.quitFrom,
            in_game: ss.inGame,
            quit_reasons: ds.join(","),
            quit_reason: Tj(ds),
            rage_quit: xs,
            ...this.flowProperties(xs)
          };
        var Bs;
        ds.includes("quit_during_load") && (fs.last_load_step = null !== (Bs = this.lastLoadStep) && void 0 !== Bs ? Bs : "none");
        null !== ss.gameName && (fs.game_name_with_variation = ss.gameName, fs.game_name = (0, fj.rc)(ss.gameName));
        for (const Gs of vj) fs[Gs] = ds.includes(Gs);
        return {
          reasons: ds,
          properties: fs
        }
      }
    }
    class Cj {
      constructor(ss) {
        this.deps = ss, this.quitContext = new Zj, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const ds = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          xs = this.switching,
          fs = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ss) return;
        if (xs || (this.loading = !1), ds) return void this.quitContext.forgetGame();
        const Bs = this.quitContext.quit({
          quitFrom: "game",
          gameName: ss,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: fs,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), xs ? this.captureSwitch(Bs) : this.startPendingQuit(Bs)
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
        const ds = this.pendingQuit;
        null !== ds && (clearTimeout(ds.timer), this.pendingQuit = null, this.deps.onGameQuit(ds.quit), this.deps.captureOnExit("quit_context", ds.quit.properties, ds.atEpochMs));
        const xs = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          fs = this.quitContext.quit(xs);
        this.inGame && this.deps.onGameQuit(fs), this.deps.captureOnExit("quit_context", {
          ...ss,
          ...fs.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ss) {
        this.resolvePendingQuitAsSwitch();
        const ds = {
          quit: ss,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === ds && (this.pendingQuit = null, this.deps.onGameQuit(ss), this.deps.capture("quit_context", ss.properties, ds.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = ds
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
    var Aj = xs(8283);
    class zj {
      constructor(ss) {
        this.replay = ss, this.pointerLockThrottle = new ts({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ss) {
        ss.onUnboundKey((ss => {
          this.onUnboundKey(ss)
        })), ss.onPointerLock((ss => {
          const ds = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== ds && this.replay.capture("pointer_lock_changed", {
            locked: ss,
            in_game: "inGame" === Yj.c.get("gameState"),
            menu_open: (0, wj.s)(),
            suppressed_since_last: ds
          })
        })), rj.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ss) {
        var ds, xs;
        const fs = (0, Ej.d)().gameNameWithVariation;
        fs !== this.game && (this.flush(!1), this.game = fs);
        const Bs = null !== (ds = (0, Aj.k)(ss)) && void 0 !== ds ? ds : ss;
        this.counts.set(Bs, (null !== (xs = this.counts.get(Bs)) && void 0 !== xs ? xs : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ss) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const ds = (xs = this.counts, [...xs].sort(((ss, ds) => ds[1] - ss[1] || (ss[0] < ds[0] ? -1 : 1))));
        var xs;
        let fs = 0;
        for (const [, Gs] of ds) fs += Gs;
        const Bs = {
          key_counts: Object.fromEntries(ds),
          keys: ds.map((ss => {
            let [ds] = ss;
            return ds
          })).join(","),
          top_key: ds[0][0],
          presses: fs,
          game_name: null === this.game ? null : (0, fj.rc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ss ? this.replay.captureOnExit("unbound_keys", Bs) : this.replay.capture("unbound_keys", Bs)
      }
    }
    var aj = xs(724);

    function lj(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = aj.i[ss]) || void 0 === xs ? void 0 : xs.toLowerCase()) && void 0 !== ds ? ds : String(ss)
    }
    class oj {
      constructor(ss, ds) {
        this.replay = ss, this.quitContext = ds, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ss) {
        if (this.steps.has(ss)) return;
        const ds = performance.now();
        this.steps.set(ss, ds);
        const xs = lj(ss);
        this.quitContext.noteLoadStep(xs), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: xs,
          step_number: ss,
          ms_since_page_load: Math.round(ds),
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
          ds = null;
        for (const [fs, Bs] of [...this.steps].sort(((ss, ds) => ss[1] - ds[1]))) null !== ds && (null === ss || Bs - ds > ss.ms) && (ss = {
          step: fs,
          ms: Bs - ds
        }), ds = Bs;
        const xs = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: xs,
          slowest_load_step: null === ss ? null : lj(ss.step),
          slowest_load_step_ms: null === ss ? null : Math.round(ss.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const mj = ["keydown", "pointerdown", "touchstart"];

    function Ij() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Qj {
      constructor(ss) {
        this.replay = ss, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ss) {
            var ds;
            let xs = !1;
            const fs = (ds, fs, Bs) => {
              xs || (xs = !0, ss(ds, fs, Bs))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (ds = PerformanceObserver.supportedEntryTypes) && void 0 !== ds && ds.includes("first-input")) {
              const ss = new PerformanceObserver((ds => {
                const [xs] = ds.getEntries();
                ss.disconnect(), fs(xs.name, xs.startTime, !0)
              }));
              return void ss.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Bs = new AbortController,
              Gs = ss => {
                Bs.abort(), fs(ss.type, ss.timeStamp, !1)
              };
            for (const Ys of mj) window.addEventListener(Ys, Gs, {
              capture: !0,
              passive: !0,
              signal: Bs.signal
            })
          }(((ss, ds, xs) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ss],
              ["ms_since_page_load", Math.round(ds)],
              ["buffered", xs]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ss, ds) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ss],
          ["ms_since_playable", Math.round(performance.now() - ds)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ss = Ij(),
          ds = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ss ? Math.round(ss.responseStart) : null,
          first_contentful_paint_ms: ds ? Math.round(ds.startTime) : null,
          dom_content_loaded_ms: null !== ss && void 0 !== ss && ss.domContentLoadedEventEnd ? Math.round(ss.domContentLoadedEventEnd) : null,
          transfer_kb: ss ? Math.round(ss.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const xs = () => {
          var ss, ds;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ss = null === (ds = Ij()) || void 0 === ds ? void 0 : ds.loadEventStart) && void 0 !== ss ? ss : performance.now())
          })
        };
        "complete" === document.readyState ? xs() : window.addEventListener("load", xs, {
          once: !0
        })
      }
    }
    class kj {
      constructor(ss, ds) {
        this.replay = ss, this.quitContext = ds, this.settings = Yj.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        rj.k.subscribe("purchaseStarted", (ss => {
          let {
            product: ds
          } = ss;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: ds
          })
        })), rj.k.subscribe("purchaseEnded", (ss => {
          let {
            outcome: ds
          } = ss;
          this.replay.capture("purchase_ended", {
            outcome: ds
          })
        })), rj.k.subscribe("adRequested", (ss => {
          let {
            adKind: ds,
            provider: xs
          } = ss;
          this.adRequest = {
            adKind: ds,
            provider: xs,
            atMs: performance.now()
          }
        })), rj.k.subscribe("appManagerUpdated|soundOnFromAd", (ss => {
          ss && null !== this.playingAd ? this.onAdFinished() : ss || null !== this.playingAd || this.onAdStarted()
        })), rj.k.subscribe("appManagerUpdated|clientEscMenuOptions", (ss => {
          Yj.c.isApplyingDefaults ? this.settings = ss : this.onSettingsChanged(ss)
        }))
      }
      onAdStarted() {
        var ss, ds;
        const xs = performance.now(),
          fs = null !== this.adRequest && xs - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ss = null === fs || void 0 === fs ? void 0 : fs.adKind) && void 0 !== ss ? ss : "unknown",
          provider: null !== (ds = null === fs || void 0 === fs ? void 0 : fs.provider) && void 0 !== ds ? ds : null,
          startedAtMs: xs
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, xs))
      }
      onAdFinished() {
        const ss = performance.now(),
          ds = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ss), this.replay.capture("ad_finished", {
          ...this.adProperties(ds, ss),
          ad_ms: Math.round(ss - ds.startedAtMs)
        })
      }
      adProperties(ss, ds) {
        return {
          ad_kind: ss.ad_kind,
          provider: ss.provider,
          minutes_since_page_load: Math.floor(ds / 6e4),
          in_game: "inGame" === Yj.c.get("gameState")
        }
      }
      onSettingsChanged(ss) {
        Object.assign(this.pendingSettings, function(ss, ds) {
          const xs = {};
          for (const fs of Object.keys(ds)) ss[fs] !== ds[fs] && (xs[fs] = ds[fs]);
          return xs
        }(this.settings, ss)), this.settings = ss, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Pj(ss) {
      switch ((0, dj.q)(ss)) {
        case xj.b.DISCORD_GUILD:
          return "discord_guild";
        case xj.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, dj.G)(ss) ? "public" : "private"
      }
    }
    class nj {
      constructor(ss) {
        this.replay = ss, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Qj(ss), this.leaves = new Cj({
          capture: (ds, xs, fs) => {
            void 0 === fs ? ss.capture(ds, xs) : ss.captureAt(ds, xs, fs)
          },
          captureOnExit: (ds, xs, fs) => {
            ss.captureOnExit(ds, xs, fs)
          },
          onGameQuit: ss => {
            let {
              reasons: ds,
              properties: xs
            } = ss;
            const fs = xs.game_name_with_variation;
            rj.k.EE("sessionReplayGameQuit", {
              reasons: ds,
              gameName: "string" === typeof fs ? fs : null
            })
          },
          isMenuOpen: wj.s,
          isJoinAbandoned: Kj.h,
          now: () => performance.now()
        }), this.joinLoad = new oj(ss, this.leaves.quitContext), this.flows = function(ss, ds) {
          return new Hj(ss, ds, {
            now: () => performance.now(),
            isTouchScreen: () => Yj.c.get("isTouchScreen"),
            getInputDevice: () => Yj.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ss => {
              rj.k.EE("sessionReplayStayProgress", ss)
            }
          })
        }(ss, this.leaves.quitContext), this.health = new Oj(ss, this.leaves.quitContext, this.flows)
      }
      start() {
        const ss = (0, Lj.e)(),
          ds = new zj(this.replay);
        null !== ss && ds.start(ss), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const xs = Yj.c.get("gameState");
        "inGame" === xs ? this.joinConnectedGame() : "loadingScreen" !== xs && "findingLobby" !== xs || this.leaves.joinStarted(), this.subscribeToGameFlow(), new kj(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, qj.R)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.jR()
        }), 1e3), window.addEventListener("pagehide", (() => {
          ds.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ss = ss => {
          var ds, xs;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ss.timeStamp), this.flows.input();
          const fs = null !== (ds = null === (xs = this.flows.stay) || void 0 === xs ? void 0 : xs.playableAtMs) && void 0 !== ds ? ds : null;
          this.pageEvents.firstInGameInputSent || null === fs || this.pageEvents.onFirstInGameInput(ss.type, fs)
        };
        for (const ds of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(ds, ss, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        rj.k.subscribe("joinedGame", (ss => {
          let {
            gameNameWithVariation: ds,
            lobbyName: xs
          } = ss;
          (0, Kj.h)() || this.onJoinedGame(ds, xs)
        })), rj.k.subscribe("leaveGame", (() => {
          var ss, ds;
          const xs = null !== (ss = null === (ds = this.flows.stay) || void 0 === ds ? void 0 : ds.name) && void 0 !== ss ? ss : null;
          this.onLeftGame(), this.leaves.gameLeft(xs)
        })), rj.k.subscribe("replayViewer|replayLoaded", (() => {
          const ss = this.flows.stay;
          null !== ss && (this.onLeftGame(), this.leaves.gameReplayOpened(ss.name))
        })), rj.k.subscribe("matchmakeAndPlayStepCompleted", (ss => {
          let {
            step: ds
          } = ss;
          this.joinLoad.stepCompleted(ds)
        })), rj.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), rj.k.subscribe("joinFailed", (ss => {
          let {
            step: ds,
            severity: xs
          } = ss;
          this.leaves.joinFailed({
            step: ds,
            severity: xs,
            game_name_with_variation: (0, Ej.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), rj.k.subscribe("kickedForAfk", (() => {
          var ss, ds;
          this.leaves.kickedForAfk(null !== (ss = null === (ds = this.flows.stay) || void 0 === ds ? void 0 : ds.name) && void 0 !== ss ? ss : null)
        })), rj.k.subscribe("unwantedLeftGame", (ss => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ss.reason,
            can_reconnect: ss.canReconnect,
            automatically_reconnect: ss.automaticallyReconnect,
            requires_refresh: ss.requiresRefresh
          })
        })), rj.k.subscribe("appManagerUpdated|gameState", (ss => {
          "loadingScreen" === ss ? this.leaves.joinStarted() : "findingLobby" === ss ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Yj.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ss ? this.onPlayable() : "landingPage" === ss && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), rj.k.subscribe("appManagerUpdated|gameEntrySource", (ss => {
          "autoReconnect" !== ss && "manualReconnect" !== ss || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ss
          })
        })), rj.k.subscribe("sessionReplayPlayerKill", (ss => {
          let {
            killstreak: ds
          } = ss;
          this.replay.capture("player_kill", {
            killstreak: ds
          })
        }))
      }
      onPlayable() {
        (0, Kj.h)() || (0, Ej.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Ej.e)()) return;
        const {
          gameNameWithVariation: ss,
          lobbyName: ds
        } = (0, Ej.d)();
        null !== ss && null !== ds ? this.onJoinedGame(ss, ds) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ss, ds) {
        this.replay.takeFullSnapshot();
        const xs = (0, dj.G)(ds),
          fs = Yj.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ss, "autoReconnect" === fs || "manualReconnect" === fs), "inGame" === Yj.c.get("gameState") && this.flows.gamePlayable();
        const Bs = Nj.clientSidePartyStateManager.getPartyInformation(),
          Gs = {
            game_name: (0, fj.rc)(ss),
            game_name_with_variation: ss,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Jj.g)(ss, xs),
            is_custom_game: (0, Bj.l)(ss),
            lobby_type: Pj(ds),
            in_party: null !== Bs,
            party_size: null === Bs ? 0 : Bs.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ss, Gs), this.replay.capture("game_joined", {
          ...Gs,
          entry_source: fs
        }), this.replay.capture("$screen", {
          $screen_name: Gs.is_custom_game ? `custom: ${Gs.game_analytics_id}` : Gs.game_name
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
        let ds = !0;
        this.unsubscribeDeaths = Xj.gameBridge.subscribe("localPlayerAliveSet", (xs => {
          const Bs = ds && !xs;
          if (ds = xs, Bs) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [ds, xs, Bs] = Xj.gameBridge.lookup("localPos", null), Gs = {
              x: Math.round(ds),
              y: Math.round(xs),
              z: Math.round(Bs)
            }, Ys = this.flows.stay, Xs = null === Ys ? {} : {
              death_number: ++Ys.deaths,
              seconds_since_join: Math.round((Date.now() - Ys.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Gs,
              game_name_with_variation: ss,
              ...Xs
            }), this.replay.addReplayMarker(fs.p.death, Gs)
          }
        }))
      }
      jR() {
        this.health.attachToRender();
        const ss = performance.now(),
          ds = ss - this.lastTickMs,
          xs = ds <= 5e3,
          Bs = this.flows.stay;
        if (null !== Bs && null !== Bs.playableAtMs && !document.hidden && xs && Bs.visiblePlayedMs < 6e4 && (Bs.visiblePlayedMs += ds, Bs.visiblePlayedMs >= 6e4)) {
          const ds = Math.round(ss);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Bs.name,
            ms_since_page_load: ds,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: ds
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.zE();
        const Gs = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Gs && xs && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ds : null);
        const Ys = Gs ? Gj.e.getLastColyseusPingMs() : null;
        var Xs;
        (null !== Ys && this.replay.addPingSample(Ys), this.framesThisTick = 0, this.lastTickMs = ss, this.ticks++, this.ticks % 2 === 0) && (Gs && (this.inputSinceActiveMarker || !0 === (null === (Xs = (0, Lj.e)()) || void 0 === Xs ? void 0 : Xs.isHeld())) && this.replay.addReplayMarker(fs.p.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Mj = xs(1446),
      tj = xs(1429),
      hj = xs(43222);

    function Dj(ss) {
      return ss.length + 64
    }
    async function sd() {
      return new Response("{}")
    }

    function jd(ss, ds, xs) {
      return hj.f.fetch(ss, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: ds,
        signal: (0, Mj.v)(3e4)
      }, xs)
    }
    class dd {
      constructor(ss) {
        var ds, xs, fs;
        let Bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ss, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ds = Bs.url) && void 0 !== ds ? ds : `${tj.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (xs = Bs.post) && void 0 !== xs ? xs : jd, this.isHidden = null !== (fs = Bs.isHidden) && void 0 !== fs ? fs : () => "hidden" === document.visibilityState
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
        const ds = function(ss) {
            const ds = {
              ...ss.properties
            };
            return void 0 !== ss.$set && (ds.$set = {
              ...ss.properties.$set,
              ...ss.$set
            }), void 0 !== ss.$set_once && (ds.$set_once = {
              ...ss.$set_once,
              ...ss.properties.$set_once
            }), void 0 !== ss.$unset && (ds.$unset = ss.$unset), {
              uuid: ss.uuid,
              event: ss.event,
              timestampMs: ss.timestamp.getTime(),
              properties: JSON.stringify(ds)
            }
          }(ss),
          xs = (0, hj.h)(JSON.stringify(ds));
        ds.properties.length > 32768 || ds.event.length > 64 || Dj(this.uploadToken) + xs > 102400 ? console.warn(`Session replay timeline event ${ds.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: ds,
          bytes: xs,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ss, ds) => ss.event.timestampMs - ds.event.timestampMs)), this.retries = []), this.sendQueued()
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
        const ds = Math.min(ss, this.retries.length);
        this.retries.splice(0, ds), ss -= ds, this.queue.splice(0, ss), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ss = this.queue.shift(),
          ds = [ss];
        let xs = Dj(ss.uploadToken) + ss.bytes;
        for (; this.queue.length > 0 && ds.length < 100 && this.queue[0].uploadToken === ss.uploadToken && xs + this.queue[0].bytes <= 32768;) {
          const ss = this.queue.shift();
          ds.push(ss), xs += ss.bytes
        }
        return {
          uploadToken: ss.uploadToken,
          events: ds
        }
      }
      async send(ss) {
        const ds = await this.sendOnce(ss);
        if ("refused" === ds && this.refusedTokens.add(ss.uploadToken), "retryLater" !== ds) return;
        const xs = ss.events.filter((ss => ++ss.attempts < 3));
        xs.length < ss.events.length && console.error(`Session replay timeline: dropped ${ss.events.length-xs.length} events after 3 attempts.`), this.retries.push(...xs), this.trimToCap()
      }
      async sendOnce(ss) {
        const ds = {
            uploadToken: ss.uploadToken,
            sentAtMs: Date.now(),
            events: ss.events.map((ss => ss.event))
          },
          xs = JSON.stringify(ds);
        let fs, Bs = null;
        try {
          fs = await this.post(this.url, xs, (0, hj.h)(xs)), fs.ok && (Bs = await fs.json())
        } catch (Gs) {
          return console.warn("Session replay timeline upload failed.", Gs), "retryLater"
        }
        return null === Bs ? 408 === fs.status || 429 === fs.status || fs.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${fs.status}; dropped ${ss.events.length} events.`), "dropped") : "rejected" in Bs ? Bs.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${Bs.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var xd = xs(43206),
      fd = xs(6137),
      Jd = xs(1538);
    class Bd {
      constructor(ss) {
        var ds;
        this.tags = new jj, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Ys(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: xs
        } = ss;
        this.onDomBatch = ss.onDomBatch;
        const Xs = null !== ss.onDomBatch;
        Xs && this.patchRecorder(), this.timeline = new dd(xs.uploadToken, ss.dryRun ? {
            post: sd
          } : {}), this.timeline.start(),
          function(ss) {
            const ds = {
                supportedCompression: [Bs.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              xs = window;
            xs._POSTHOG_REMOTE_CONFIG = {
              ...xs._POSTHOG_REMOTE_CONFIG,
              [ss]: {
                config: ds
              }
            }
          }(ss.posthog.projectApiKey), Bs.h.init(ss.posthog.projectApiKey, as({
            apiHost: ss.posthog.apiHost,
            recordingId: xs.recordingId,
            recordDom: Xs,
            ownOrigins: [window.location.origin, new URL(tj.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: xs.anonymised,
            showsChat: (0, fs.G)(xs),
            allowAutomatedBrowsers: (0, fd.e)((0, fd.k)(), !1),
            onTimelineEvent: ss => {
              this.timeline.add(ss), "$pageview" === ss.event && ss.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ss.properties.$current_url
              })
            },
            onDomBatch: ss => {
              this.takeDomBatch(ss)
            }
          })), Xs && Bs.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = xs.recordingId, Bs.h.onSessionId((ss => {
            ss !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ss} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ss, ds) {
            const {
              recording: xs
            } = ss, fs = {
              ...xs.tags,
              site_used: ms.siteUsed,
              subsite_used: null !== ms.subsiteUsed && void 0 !== ms.subsiteUsed ? ms.subsiteUsed : "",
              is_iframed: ms.isIframed,
              entry_path: location.pathname,
              ...Is(),
              ...ks(xs, ds),
              client_build: os.b
            };
            Bs.h.register(fs), null !== ss.videoStatus && Bs.h.register({
              replay_video_status: ss.videoStatus
            }), Bs.h.setPersonProperties(fs, {
              ...Ps("initial_", fs),
              ...Qs(xs)
            })
          }(ss, Xs),
          function(ss) {
            if (ss) return;
            const ds = ss => {
                Bs.h.register({
                  replay_visit_key: (0, Ms.e)(ss)
                })
              },
              xs = (0, ns.peekVisitSessionId)();
            null !== xs && ds(xs), (0, ns.onVisitStarted)(ds)
          }(xs.anonymised), this.fpsMonitor = new Gs.c({
            onEpisodeStarted: ss => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ss)
              }), rj.k.EE("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ss => {
              this.capture("low_fps_episode", {
                duration_ms: ss.durationMs,
                min_fps: ss.minFps,
                avg_fps: ss.avgFps
              }), rj.k.EE("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Ds({
            dashboardHost: null !== (ds = ss.posthog.dashboardHost) && void 0 !== ds ? ds : ss.posthog.apiHost,
            recordingId: xs.recordingId,
            getSessionId: () => Bs.h.get_session_id(),
            domRecorded: Xs,
            captureError: (ss, ds) => {
              this.captureClientError("logged", ss, ds)
            }
          }), (0, Jd.annotateLoggedErrors)(((ss, ds) => this.errorLogLink.annotate(ss, ds))), new nj(this).start()
      }
      capture(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Bs.h.capture(ss, ds)
      }
      captureAt(ss, ds, xs) {
        Bs.h.capture(ss, ds, {
          timestamp: new Date(xs)
        })
      }
      captureOnExit(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Bs.h.capture(ss, ds, {
          timestamp: new Date(xs)
        })
      }
      captureClientError(ss, ds, xs) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ss,
          message: ps(ds).slice(0, 300),
          source: null,
          error_name: null,
          ...xs
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ss = performance.now() + 1500,
          ds = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ss) && clearInterval(ds)
          }), 100)
      }
      setVideoStatus(ss, ds) {
        Bs.h.register({
          replay_video_status: ss
        });
        const xs = "stopped_cellular" === ss ? "cellular" : "stopped_error" === ss ? "error" : null;
        null !== xs && (this.capture("replay_video_stopped", {
          reason: xs,
          detail: null === ds ? null : ps(ds).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: xs
        }))
      }
      setVideoPaused(ss, ds) {
        this.heldMarkers.add(fs.p.videoPaused, {
          paused: ss,
          grabMs: Math.round(10 * ds) / 10
        })
      }
      stopDomRecording() {
        Bs.h.stopSessionRecording(), Bs.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Bs.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ss) {
        null !== this.onDomBatch ? this.onDomBatch(ss) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ss;
        return !(null === (ss = Bs.h.sessionRecording) || void 0 === ss || !ss.started) && (ls().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ss = ls().rrwebPlugins,
            ds = ss.getRecordConsolePlugin;
          ss.getRecordConsolePlugin = () => ds({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ss = ls().rrweb.record,
          ds = ss.takeFullSnapshot;
        ss.takeFullSnapshot = ss => {
          ds(ss), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(fs.p.clock, {
          epochMs: (0, xd.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ss, ds) {
        this.clockMarked && ss % ds !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ss) {
        var ds, xs;
        let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Bs.h.sessionRecordingStarted()) && null !== (ds = null === (xs = Bs.h.sessionRecording) || void 0 === xs ? void 0 : xs.tryAddCustomEvent(ss, fs)) && void 0 !== ds && ds
      }
      gameJoined(ss, ds) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(ds), Bs.h.register(ds), this.firstGameJoined || (this.firstGameJoined = !0, Bs.h.setPersonProperties(void 0, {
          first_game_ever: ds.game_name,
          first_game_ever_with_variation: ds.game_name_with_variation,
          first_game_ever_analytics_id: ds.game_analytics_id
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
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Bs.h.register(ss), ds && Bs.h.setPersonProperties(ss)
      }
      addPingSample(ss) {
        this.tags.addPingSample(ss) && this.updateTags()
      }
      addFpsSample(ss) {
        this.fpsMonitor.addSample(ss, Date.now());
        const ds = this.fpsMonitor.getTags();
        null !== ds && (this.tags.setFpsTags(ds), this.updateTags())
      }
      addUnboundKeyPresses(ss) {
        this.tags.addUnboundKeyPresses(ss), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ss = this.tags.toProperties(),
          ds = JSON.stringify(ss);
        ds !== this.lastTagsJson && (this.lastTagsJson = ds, Bs.h.register(ss), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Bs.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ss of this.gameContextKeys) Bs.h.unregister(ss);
        this.gameContextKeys = []
      }
    }
  },
  43206: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    const fs = 20;
    let Bs = Date.now() - performance.now();

    function Gs() {
      const ss = performance.now(),
        ds = Date.now();
      return Math.abs(ds - (ss + Bs)) > fs && (Bs = ds - ss), ss + Bs
    }
  },
  43222: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Ys,
      h: () => Gs
    });
    var fs = xs(1998);
    const Bs = 32768;

    function Gs(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Ys = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, ds, xs, Bs) {
        if (this.inFlightBytes + xs > 49152) return await fetch(ss, ds);
        this.inFlightBytes += xs, this.countLabel(Bs, 1);
        const Gs = () => {
          this.inFlightBytes -= xs, this.countLabel(Bs, -1)
        };
        let Ys;
        try {
          Ys = await fetch(ss, {
            ...ds,
            keepalive: !0
          })
        } catch (rs) {
          var Xs;
          if (Gs(), null !== (Xs = ds.signal) && void 0 !== Xs && Xs.aborted || (0, fs.e)()) throw rs;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", rs), await fetch(ss, ds)
        }
        return Gs(), Ys
      }
      isInFlight(ss) {
        var ds;
        return (null !== (ds = this.inFlightLabels.get(ss)) && void 0 !== ds ? ds : 0) > 0
      }
      sendBeacon(ss, ds) {
        const xs = Gs(ds);
        return !(this.inFlightBytes + xs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([ds], {
          type: "text/plain"
        })), xs)
      }
      sendUploadBeacon(ss, ds, xs) {
        return !(this.inFlightBytes + xs > 40960) && this.beaconSent(navigator.sendBeacon(ss, ds), xs)
      }
      countLabel(ss, ds) {
        var xs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (xs = this.inFlightLabels.get(ss)) && void 0 !== xs ? xs : 0) + ds)
      }
      beaconSent(ss, ds) {
        return ss && (this.inFlightBytes += ds, setTimeout((() => {
          this.inFlightBytes -= ds
        }), 1e4)), ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);