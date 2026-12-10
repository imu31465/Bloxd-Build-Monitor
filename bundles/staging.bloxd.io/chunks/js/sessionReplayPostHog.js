export const id = 68;
export const ids = [68];
export const modules = {
  44049: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ReplayPostHog: () => UG
    });
    var us = Gs(5088),
      ns = Gs(44055),
      cs = Gs(44034);
    class Es {
      constructor(ss) {
        this.replay = ss, this.unsent = []
      }
      add(ss, ws) {
        this.unsent.push({
          tag: ss,
          payload: ws
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Ks = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      bs = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      os = "redacted",
      Zs = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Us = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Ps = /\/play\//i,
      xs = /lobby|party/i;

    function qs(ss) {
      try {
        return decodeURIComponent(ss)
      } catch {
        return null
      }
    }

    function ks(ss) {
      const ws = ss.includes("%") ? qs(ss) : null;
      if (null === ws || ws === ss) return ss;
      let Gs = Qs(`?${ws}`).slice(1);
      return Gs === ws && (Gs = ks(ws)), Gs === ws ? ss : encodeURIComponent(Gs)
    }

    function Qs(ss) {
      return ss.includes("=") || Ps.test(ss) ? ss.replace(Zs, ((ss, ws, Gs, us) => {
        var ns;
        const cs = (null !== (ns = qs(Gs)) && void 0 !== ns ? ns : Gs).toLowerCase();
        if (Ks.has(cs)) return `${ws}${Gs}=${os}`;
        if (bs.has(cs) && "" !== us) return `${ws}${Gs}=<masked>`;
        const Es = ks(us);
        return Es === us ? ss : `${ws}${Gs}=${Es}`
      })).replace(Us, `$1${os}`) : ss
    }
    const Ms = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ls(ss, ws) {
      return Ms.has(ss.toLowerCase()) ? Qs(ws) : ws
    }

    function Cs(ss) {
      return xs.test(ss) ? os : Qs(ss)
    }

    function ms(ss) {
      if (ss)
        for (const [ws, Gs] of Object.entries(ss)) "string" === typeof Gs && (ss[ws] = Qs(Gs))
    }

    function gs(ss) {
      var ws;
      Array.isArray(ss.payload) && (ss.payload = (ws = ss.payload).some((ss => "string" === typeof ss && xs.test(ss))) ? [JSON.stringify(os)] : ws.map((ss => "string" === typeof ss ? Qs(ss) : ss))), Array.isArray(ss.trace) && (ss.trace = ss.trace.map((ss => "string" === typeof ss ? Qs(ss) : ss)))
    }

    function rs(ss) {
      if (null === ss) return null;
      const ws = ss.properties.$snapshot_data;
      return ms(ss.properties), ms(ss.properties.$set), ms(ss.properties.$set_once), ms(ss.$set), ms(ss.$set_once),
        function(ss) {
          if (Array.isArray(ss))
            for (const ws of ss) {
              const ss = null === ws || void 0 === ws ? void 0 : ws.data;
              if (!ss || "object" !== typeof ss) continue;
              "string" === typeof ss.href && (ss.href = Qs(ss.href));
              const Gs = ss.payload;
              Gs && "object" === typeof Gs && (ws.type === us.c.Plugin && "string" === typeof ss.plugin && ss.plugin.includes("console") ? gs(Gs) : ms(Gs))
            }
        }(ws), ss
    }
    const Ds = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      ys = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Fs = new Set(["data-pad-key", "data-pad-repeat"]),
      zs = new Set(["href", "src", "srcset", "xlink:href"]),
      Os = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Is = "img, picture, video";

    function es(ss, ws, Gs) {
      const us = ss.toLowerCase();
      return "style" === us ? ws.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : zs.has(us) && "A" !== Gs.tagName ? ls(ss, ws) : Ds.has(us) || ys.has(us) || us.startsWith("data-pad-") && !Fs.has(us) ? ws : ws.replace(/\S/g, "*")
    }

    function Bs(ss) {
      if (!/^(https?:\/\/|\/)/i.test(ss)) return ss;
      let ws;
      try {
        ws = new URL(ss, "https://bloxd.invalid")
      } catch {
        return ss
      }
      const [Gs = "", ...us] = ws.pathname.split("/").slice(1), ns = `/${Gs}${us.some((ss=>""!==ss))?"/*":""}`;
      return ss.startsWith("/") ? ns : `${ws.origin}${ns}`
    }

    function Hs(ss) {
      if (ss)
        for (const [ws, Gs] of Object.entries(ss)) Os.has(ws) ? delete ss[ws] : "string" === typeof Gs && (ss[ws] = Bs(Gs))
    }

    function Ts(ss) {
      ! function(ss) {
        if (Array.isArray(ss))
          for (const ws of ss) {
            const ss = null === ws || void 0 === ws ? void 0 : ws.data;
            ss && "object" === typeof ss && ("string" === typeof ss.href && (ss.href = Bs(ss.href)), ss.payload && "object" === typeof ss.payload && Hs(ss.payload))
          }
      }(ss.properties.$snapshot_data), Hs(ss.properties), "$screen" === ss.event && String(ss.properties.$screen_name).startsWith("custom: ") && (ss.properties.$screen_name = `custom: ${String(ss.properties.game_analytics_id)}`), Hs(ss.properties.$set), Hs(ss.properties.$set_once), Hs(ss.$set), Hs(ss.$set_once)
    }
    const hs = us.g.map((ss => `.${ss}`)).join(", "),
      Ss = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      ts = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Rs(ss, ws) {
      return null !== ws && void 0 !== ws && ws.closest(hs) ? ss : ss.replace(/\S/g, "*")
    }

    function Ws(ss) {
      const ws = function(ss) {
        return ss.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Ss, Is].join(", "),
            maskTextSelector: "*",
            maskTextFn: ss.showsChat ? Rs : null,
            maskAttributeFn: es
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Ss, (ws = ss.ownOrigins, `img[src^="http"]${ws.map((ss=>`:not([src^="${ss}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ss.showsChat ? ts : `${ts}, ${hs}`,
            maskAttributeFn: ls
          }
        };
        var ws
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
        custom_personal_data_properties: [...bs],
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
        enable_recording_console_log: ws.enable_recording_console_log,
        before_send: ws => {
          const Gs = rs(ws);
          return null === Gs || (ss.anonymised && Ts(Gs), "$snapshot" === Gs.event ? function(ss, ws) {
            const {
              $snapshot_data: Gs,
              $window_id: us
            } = ss.properties;
            try {
              ws({
                windowId: us,
                events: Gs
              })
            } catch (ns) {
              console.error("Session replay couldn't take a page recording batch.", ns)
            }
          }(Gs, ss.onDomBatch) : ss.onTimelineEvent(Gs)), null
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
          ...ws.session_recording
        }
      }
    }

    function Vs() {
      return window.__PosthogExtensions__
    }
    var Ls = Gs(710),
      ps = Gs(763);

    function vs() {
      var ss;
      const ws = navigator,
        Gs = new Date;
      return {
        local_hour: Gs.getHours(),
        local_weekday: Gs.getDay(),
        ...ws.hardwareConcurrency ? {
          cpu_cores: ws.hardwareConcurrency
        } : {},
        ...ws.deviceMemory ? {
          device_memory_gb: ws.deviceMemory
        } : {},
        ...null !== (ss = ws.connection) && void 0 !== ss && ss.effectiveType ? {
          network_type: ws.connection.effectiveType
        } : {}
      }
    }

    function Ys(ss) {
      var ws;
      const Gs = ss.tags;
      return {
        panel_entry_reason: null !== (ws = Gs.recording_reason) && void 0 !== ws ? ws : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Gs.sample_rate ? {} : {
          panel_entry_sample_rate: Gs.sample_rate
        }
      }
    }

    function as(ss, ws) {
      return {
        recording_id: ss.recordingId,
        recording_scopes: ss.scopes.join(","),
        dom_recorded: ws
      }
    }

    function fs(ss, ws) {
      const Gs = {};
      for (const [us, ns] of Object.entries(ws)) Gs[`${ss}${us}`] = ns;
      return Gs
    }
    var Ns = Gs(1005),
      Xs = Gs(6597);
    class As {
      constructor(ss) {
        this.options = ss, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ss, ws) {
        this.evictExpired(ss, ws);
        let Gs = this.buckets.get(ss);
        var us, ns;
        (void 0 === Gs || ws - Gs.startMs >= this.options.windowMs) && (Gs = {
          startMs: ws,
          count: 0,
          suppressed: null !== (us = null === (ns = Gs) || void 0 === ns ? void 0 : ns.suppressed) && void 0 !== us ? us : 0
        }, this.buckets.set(ss, Gs));
        if (Gs.count >= this.options.maxPerWindow) return Gs.suppressed++, null;
        Gs.count++;
        const cs = Gs.suppressed;
        return Gs.suppressed = 0, cs
      }
      evictExpired(ss, ws) {
        if (!(ws - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = ws;
          for (const [Gs, us] of this.buckets) {
            const ns = (ws - us.startMs) / this.options.windowMs;
            Gs !== ss && ns >= (0 === us.suppressed ? 1 : 10) && this.buckets.delete(Gs)
          }
        }
      }
    }

    function ds(ss, ws, Gs) {
      const us = new URL(ss);
      return us.pathname = `${us.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ws)}`, us.searchParams.set("timestamp", String(Math.round(Gs - 5e3))), us.toString()
    }
    class is {
      constructor(ss) {
        this.options = ss, this.throttle = new As({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ss, ws) {
        const Gs = Date.now(),
          us = this.throttle.allow("logged", Gs);
        var ns;
        null !== us && this.options.captureError(ss.message || ss.name, {
          error_name: ss.name || null,
          error_fingerprint: null !== (ns = ws.fingerprint) && void 0 !== ns ? ns : null,
          suppressed_since_last: us
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: ds(this.options.dashboardHost, this.options.getSessionId(), Gs)
          } : {}
        }
      }
    }

    function sw(ss) {
      return ss < 50 ? "<50" : ss < 100 ? "50-100" : ss < 200 ? "100-200" : ss < 400 ? "200-400" : "400+"
    }
    class ww {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ss, ws) {
        this.gamesJoined.includes(ss) || this.gamesJoined.push(ss), null === this.firstGame && (this.firstGame = {
          joinedAtMs: ws,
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
        const ws = this.pingTags();
        this.pingSumMs += ss, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ss);
        const Gs = this.pingTags();
        return (null === ws || void 0 === ws ? void 0 : ws.ping_avg_bucket) !== (null === Gs || void 0 === Gs ? void 0 : Gs.ping_avg_bucket) || (null === ws || void 0 === ws ? void 0 : ws.ping_max_bucket) !== (null === Gs || void 0 === Gs ? void 0 : Gs.ping_max_bucket)
      }
      addUnboundKeyPresses(ss) {
        for (const [Gs, us] of ss) {
          var ws;
          this.unboundKeyPresses.set(Gs, (null !== (ws = this.unboundKeyPresses.get(Gs)) && void 0 !== ws ? ws : 0) + us)
        }
      }
      setPointerDevice(ss) {
        const ws = ss !== this.pointerDevice;
        return this.pointerDevice = ss, ws
      }
      toProperties() {
        var ss;
        let ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ss = this.gamesJoined[0]) && void 0 !== ss ? ss : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(ws),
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
        let ss = 0,
          ws = "",
          Gs = 0;
        for (const [us, ns] of this.unboundKeyPresses) ss += ns, (ns > Gs || ns === Gs && us < ws) && (ws = us, Gs = ns);
        return {
          unbound_key_presses: ss,
          top_unbound_key: ws
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: sw(this.pingSumMs / this.pingSamples),
          ping_max_bucket: sw(this.maxPingMs)
        }
      }
      isQuickQuit(ss) {
        var ws;
        if (null === this.firstGame) return !1;
        const Gs = null !== (ws = this.firstGame.leftAtMs) && void 0 !== ws ? ws : ss;
        return null !== Gs && Gs - this.firstGame.joinedAtMs < us.r
      }
    }
    var Gw = Gs(394),
      uw = Gs(725),
      nw = Gs(418),
      Ew = Gs(1277),
      Jw = Gs(716),
      Kw = Gs(5123),
      jw = Gs(22),
      bw = Gs(2309),
      ow = Gs(25),
      Zw = Gs(1593),
      Uw = Gs(1505),
      Pw = Gs(1804),
      xw = Gs(2669),
      qw = Gs(1935),
      kw = Gs(44017),
      Qw = Gs(100),
      Mw = Gs(44009),
      lw = Gs(1525);
    class Cw {
      constructor(ss, ws, Gs) {
        this.replay = ss, this.quitContext = ws, this.flows = Gs, this.errorThrottle = new As({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new As({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ss => {
            const ws = ss.error;
            this.captureError("error", ss.message, ss.filename ? `${ss.filename}:${ss.lineno}:${ss.colno}` : null, ws instanceof Error ? ws.name : null, (0, Mw.e)(ss))
          })), window.addEventListener("unhandledrejection", (ss => {
            const ws = ss.reason;
            this.captureError("unhandled_rejection", ws instanceof Error ? ws.message : String(ws), null, ws instanceof Error ? ws.name : null, (0, Mw.e)(ss))
          })), ow.j.subscribe("unrecoverableError", (ss => {
            this.captureError("unrecoverable", ss, null, null, !0)
          })),
          function(ss) {
            var ws, Gs;
            if ("undefined" === typeof PerformanceObserver || null === (ws = null === (Gs = PerformanceObserver.supportedEntryTypes) || void 0 === Gs ? void 0 : Gs.includes("long-animation-frame")) || void 0 === ws || !ws) return;
            let us = null;
            new PerformanceObserver((ws => {
              for (const cs of ws.getEntries()) {
                var Gs, ns;
                const ws = cs,
                  Es = !(null !== us && ws.startTime - us.endMs < 50) || ws.duration >= 3 * (null !== (Gs = null === (ns = us) || void 0 === ns ? void 0 : ns.durationMs) && void 0 !== Gs ? Gs : 0);
                us = {
                  endMs: ws.startTime + ws.duration,
                  durationMs: ws.duration
                }, !document.hidden && ws.duration >= 100 && Es && ss({
                  frameMs: ws.duration,
                  mainThreadMs: (0, lw.j)(ws)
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
        const ws = (0, Uw.cb)().gameRender();
        if (null === ws) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", ws.renderer],
          ["gpu_vendor", (0, Qw.getGpuVendor)()]
        ]));
        const Gs = null !== (ss = ws.contextEvents) && void 0 !== ss ? ss : ws.canvas;
        Gs.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Gs.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ss, ws, Gs, ns, cs) {
        const Es = Cs(ws).slice(0, 300);
        cs && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Ks = this.errorThrottle.allow(`${ss}:${Es}`, Date.now());
        null !== Ks && (this.replay.captureClientError(ss, Es, {
          source: Gs,
          error_name: ns,
          suppressed_since_last: Ks
        }), this.replay.addReplayMarker(us.n.error, {
          kind: ss,
          message: Es
        }))
      }
      onFrameHitch(ss) {
        let {
          frameMs: ws,
          mainThreadMs: Gs
        } = ss;
        const us = this.flows.stay;
        if (null === us || null === us.playableAtMs || performance.now() - us.playableAtMs < 2e3) return;
        (0, qw.j)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ws));
        const ns = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== ns && this.replay.capture("frame_hitch", {
          jJ: Math.round(ws),
          main_thread_ms: Math.round(Gs),
          game_name_with_variation: us.name,
          suppressed_since_last: ns
        })
      }
    }
    var mw = Gs(8754),
      gw = Gs(405);
    class rw {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ss, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === ws ? 1 / 0 : ss.indexOf(ws)
      }
      reach(ss) {
        const ws = this.steps.indexOf(ss);
        if (ws > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, ws), null;
        const Gs = ws === this.gateIndex ? Math.max(ws, this.heldIndex) : ws;
        return Gs <= this.furthestIndex ? null : (this.furthestIndex = Gs, Gs)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Dw = {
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
    class yw {
      constructor(ss) {
        this.threshold = ss, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ss) {
        const {
          count: ws,
          windowMs: Gs
        } = this.threshold;
        if (!this.armed && ss - this.lastAtMs >= Gs && (this.armed = !0), this.lastAtMs = ss, !this.armed) return !1;
        for (this.times.push(ss); this.times.length > 0 && ss - this.times[0] >= Gs;) this.times.shift();
        return !(this.times.length < ws) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Fw {
      constructor(ss) {
        this.onSignal = ss, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [ws, Gs] of Object.entries(Dw)) this.bursts.set(ws, new yw(Gs))
      }
      note(ss, ws) {
        if (this.bursts.get(ss).note(ws)) {
          const {
            count: ws,
            windowMs: Gs
          } = Dw[ss];
          this.signal(ss, ws, Gs)
        }
      }
      checkIdle(ss) {
        let {
          nowMs: ws,
          lastInputAtMs: Gs,
          pointerLocked: us,
          playable: ns,
          visible: cs
        } = ss;
        ws - (null !== Gs && void 0 !== Gs ? Gs : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && us && ns && cs && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = ss && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ss ? 1 : 0),
          frustration_signals: ws.join(",")
        }
      }
      signal(ss, ws, Gs) {
        this.signalCount++, this.seen.includes(ss) || this.seen.push(ss), this.onSignal(ss, ws, Gs)
      }
    }
    const zw = mw.i.indexOf("first_input"),
      Ow = mw.i.indexOf("first_move"),
      Iw = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class ew {
      constructor(ss, ws, Gs) {
        this.replay = ss, this.quitContext = ws, this.deps = Gs, this.ladder = new rw(mw.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new As({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Es(ss), this.frustration = new Fw(((ss, ws, Gs) => {
          this.onFrustration(ss, ws, Gs)
        })), ws.setFlowProperties((ss => this.quitProperties(ss)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ss;
        this.reachStep("page_loaded"), ow.j.subscribe("sessionReplayStayOpened", (ss => {
          this.resendStay(ss)
        })), ow.j.subscribe("pointerLockUpdate", (ss => {
          this.pointerLockChanged(ss)
        })), ow.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), ow.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), ow.j.subscribe("controlsTutorialShown", (ss => {
          this.controlsTutorialShown(ss)
        })), ow.j.subscribe("showShopTouchTutorial", (ss => {
          !1 !== ss && this.controlsTutorialShown("shop")
        })), ow.j.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
          this.inGameMenuChanged(ss)
        })), ow.j.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
          this.everythingMenuChanged(ss)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ss = (0, kw.c)()) || void 0 === ss || ss.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ss, ws, Gs) {
        const us = Gs && ws === this.lastGameName;
        this.lastGameName = ws, this.stopWatchingMoves();
        const ns = {
          name: ws,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new rw(mw.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = ns, this.reachStayStep("joined"), ss >= 2 && !us && this.reachStep("second_game"), ns
      }
      gamePlayable() {
        const ss = this.currentStay;
        null !== ss && (ss.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ss = this.currentStay;
        null === ss || null === ss.playableAtMs || ss.ladder.furthestStepIndex >= zw || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      vo() {
        var ss, ws, Gs;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ss = this.quitContext.getLastInputAtMs()) && void 0 !== ss ? ss : 0, null !== (ws = null === (Gs = this.currentStay) || void 0 === Gs ? void 0 : Gs.playableAtMs) && void 0 !== ws ? ws : 0),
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
          input: Iw[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ss) {
        null !== ss && this.menuOpened(ss, "inventory" === ss ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ss) {
        const ws = null === this.everythingMenu;
        this.everythingMenu = ss, null !== ss && (this.menuOpened(ss, ss === gw.u.SETTINGS ? "first_settings_open" : null), ss === gw.u.SETTINGS && ws && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ss) {
        ss ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ss) {
        const ws = `controls_tutorial_${ss}`;
        this.activations.has(ws) || (this.activations.add(ws), this.replay.capture("controls_tutorial_shown", {
          tutorial: ss,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ss = this.currentStay;
        null !== ss && ss.unboundKeyPresses < mw.j && (ss.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(ss) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(us.n.step, {
          step: mw.c.indexOf(ss)
        }))
      }
      resendStay(ss) {
        const ws = this.currentStay;
        var Gs;
        null !== ws && ws.name === ss && this.deps.publishStayProgress({
          furthestStep: null !== (Gs = ws.ladder.furthest) && void 0 !== Gs ? Gs : void 0,
          unboundKeyPresses: ws.unboundKeyPresses
        })
      }
      reachStayStep(ss) {
        var ws;
        const Gs = null === (ws = this.currentStay) || void 0 === ws ? void 0 : ws.ladder;
        void 0 !== Gs && null !== Gs.reach(ss) && this.deps.publishStayProgress({
          furthestStep: Gs.furthest
        })
      }
      menuOpened(ss, ws) {
        this.replay.capture("menu_opened", {
          menu: ss
        }), null !== ws && this.activate(ws)
      }
      activate(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ss) || (this.activations.add(ss), this.replay.capture(ss, {
          ...ws,
          ...this.timing()
        }))
      }
      timing() {
        var ss, ws;
        const Gs = this.deps.now(),
          us = null !== (ss = null === (ws = this.currentStay) || void 0 === ws ? void 0 : ws.playableAtMs) && void 0 !== ss ? ss : null;
        return {
          ms_since_page_load: Math.round(Gs),
          ms_since_playable: null === us ? null : Math.round(Gs - us)
        }
      }
      onFrustration(ss, ws, Gs) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(us.n.frustration, {
          signal: mw.f.indexOf(ss)
        });
        const ns = this.frustrationThrottle.allow(ss, Date.now());
        null !== ns && this.replay.capture("frustration_signal", {
          signal: ss,
          count: ws,
          window_ms: Gs,
          suppressed_since_last: ns
        })
      }
      watchMoves() {
        var ss, ws;
        if (0 === this.moveSubscriptions.length && (null !== (ss = null === (ws = this.currentStay) || void 0 === ws ? void 0 : ws.ladder.furthestStepIndex) && void 0 !== ss ? ss : 1 / 0) < Ow) {
          const ss = () => {
            this.moved()
          };
          this.moveSubscriptions = [ow.j.subscribe("usedKeyboard", ss), ow.j.subscribe("stickMoved", ss)]
        }
      }
      stopWatchingMoves() {
        for (const ss of this.moveSubscriptions) ow.j.unsubscribe(ss);
        this.moveSubscriptions = []
      }
    }
    const Bw = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Hw = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Tw(ss) {
      var ws;
      return null !== (ws = Hw.find((ws => ss.includes(ws)))) && void 0 !== ws ? ws : "none"
    }

    function hw(ss, ws, Gs) {
      return null !== ss && ws - ss < Gs
    }
    class Sw {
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
        const ws = function(ss, ws) {
            var Gs, us;
            const ns = [];
            return hw(ws.lastHitchAtMs, ss.nowMs, 15e3) && ns.push("quit_after_hitch"), hw(ws.lastDeathAtMs, ss.nowMs, 15e3) && ns.push("quit_after_death"), ss.loading ? ns.push("quit_during_load") : "page" !== ss.quitFrom || ss.inGame && !ss.menuOpen || ns.push("quit_in_menu"), hw(null !== (Gs = ws.lastInputAtMs) && void 0 !== Gs ? Gs : 0, ss.nowMs, 6e4) || ns.push("quit_idle"), (!0 === ws.adPlaying || hw(null !== (us = ws.lastAdFinishedAtMs) && void 0 !== us ? us : null, ss.nowMs, 3e4)) && ns.push("quit_after_ad"), ns
          }(ss, this.history),
          Gs = function(ss, ws) {
            var Gs;
            return hw(ws.lastDeathAtMs, ss, 1e4) || hw(null !== (Gs = ws.lastErrorAtMs) && void 0 !== Gs ? Gs : null, ss, 1e4)
          }(ss.nowMs, this.history),
          us = {
            quit_from: ss.quitFrom,
            in_game: ss.inGame,
            quit_reasons: ws.join(","),
            quit_reason: Tw(ws),
            rage_quit: Gs,
            ...this.flowProperties(Gs)
          };
        var ns;
        ws.includes("quit_during_load") && (us.last_load_step = null !== (ns = this.lastLoadStep) && void 0 !== ns ? ns : "none");
        null !== ss.gameName && (us.game_name_with_variation = ss.gameName, us.game_name = (0, nw.ac)(ss.gameName));
        for (const cs of Bw) us[cs] = ws.includes(cs);
        return {
          reasons: ws,
          properties: us
        }
      }
    }
    class tw {
      constructor(ss) {
        this.deps = ss, this.quitContext = new Sw, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const ws = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Gs = this.switching,
          us = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ss) return;
        if (Gs || (this.loading = !1), ws) return void this.quitContext.forgetGame();
        const ns = this.quitContext.quit({
          quitFrom: "game",
          gameName: ss,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: us,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Gs ? this.captureSwitch(ns) : this.startPendingQuit(ns)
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
        const ws = this.pendingQuit;
        null !== ws && (clearTimeout(ws.timer), this.pendingQuit = null, this.deps.onGameQuit(ws.quit), this.deps.captureOnExit("quit_context", ws.quit.properties, ws.atEpochMs));
        const Gs = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          us = this.quitContext.quit(Gs);
        this.inGame && this.deps.onGameQuit(us), this.deps.captureOnExit("quit_context", {
          ...ss,
          ...us.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ss) {
        this.resolvePendingQuitAsSwitch();
        const ws = {
          quit: ss,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === ws && (this.pendingQuit = null, this.deps.onGameQuit(ss), this.deps.capture("quit_context", ss.properties, ws.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = ws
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
    var Rw = Gs(8762);
    class Ww {
      constructor(ss) {
        this.replay = ss, this.pointerLockThrottle = new As({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ss) {
        ss.onUnboundKey((ss => {
          this.onUnboundKey(ss)
        })), ss.onPointerLock((ss => {
          const ws = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== ws && this.replay.capture("pointer_lock_changed", {
            locked: ss,
            in_game: "inGame" === jw.e.get("gameState"),
            menu_open: (0, qw.j)(),
            suppressed_since_last: ws
          })
        })), ow.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ss) {
        var ws, Gs;
        const us = (0, Zw.b)().gameNameWithVariation;
        us !== this.game && (this.flush(!1), this.game = us);
        const ns = null !== (ws = (0, Rw.g)(ss)) && void 0 !== ws ? ws : ss;
        this.counts.set(ns, (null !== (Gs = this.counts.get(ns)) && void 0 !== Gs ? Gs : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ss) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const ws = (Gs = this.counts, [...Gs].sort(((ss, ws) => ws[1] - ss[1] || (ss[0] < ws[0] ? -1 : 1))));
        var Gs;
        let us = 0;
        for (const [, cs] of ws) us += cs;
        const ns = {
          key_counts: Object.fromEntries(ws),
          keys: ws.map((ss => {
            let [ws] = ss;
            return ws
          })).join(","),
          top_key: ws[0][0],
          presses: us,
          game_name: null === this.game ? null : (0, nw.ac)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ss ? this.replay.captureOnExit("unbound_keys", ns) : this.replay.capture("unbound_keys", ns)
      }
    }
    var Vw = Gs(676);

    function Lw(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = Vw.p[ss]) || void 0 === Gs ? void 0 : Gs.toLowerCase()) && void 0 !== ws ? ws : String(ss)
    }
    class pw {
      constructor(ss, ws) {
        this.replay = ss, this.quitContext = ws, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ss) {
        if (this.steps.has(ss)) return;
        const ws = performance.now();
        this.steps.set(ss, ws);
        const Gs = Lw(ss);
        this.quitContext.noteLoadStep(Gs), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Gs,
          step_number: ss,
          ms_since_page_load: Math.round(ws),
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
          ws = null;
        for (const [us, ns] of [...this.steps].sort(((ss, ws) => ss[1] - ws[1]))) null !== ws && (null === ss || ns - ws > ss.ms) && (ss = {
          step: us,
          ms: ns - ws
        }), ws = ns;
        const Gs = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Gs,
          slowest_load_step: null === ss ? null : Lw(ss.step),
          slowest_load_step_ms: null === ss ? null : Math.round(ss.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var vw = Gs(750);
    class Yw {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ss) {
        if (this.events++, 0 !== ss.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: ws,
            deltaY: Gs
          } = ss;
          0 === ws || 0 === Gs || ss.shiftKey || this.diagonals++, 0 !== Gs && this.addPixelStep(Math.abs(Gs))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ss) {
        this.pixelEvents++, 0 === this.notch && ss >= 10 && (this.notch = ss), (ss >= 2 && ss === this.previousDelta || this.isWholeNotches(ss)) && this.mouseLikeEvents++, this.previousDelta = ss
      }
      isWholeNotches(ss) {
        if (0 === this.notch || ss < 10) return !1;
        const ws = ss > this.notch ? ss / this.notch : this.notch / ss;
        return Math.abs(ws - Math.round(ws)) < .02
      }
      decide() {
        const ss = this.pixelEvents >= 20,
          ws = this.sawPinchGesture || this.diagonals > 0,
          Gs = this.sawPinchGesture || this.diagonals >= 3 || ss && this.mouseLikeEvents <= .3 * this.pixelEvents,
          us = this.lineEvents >= 3 || ss && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Gs && this.lineEvents > 0 || us && ws ? "unknown" : Gs ? "touchpad" : us ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class aw {
      constructor(ss) {
        this.replay = ss, this.classifier = new Yw, this.listening = new AbortController
      }
      start() {
        const ss = (0, vw.b)();
        if ("touchOnly" === ss) return;
        const ws = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ss => {
          this.settle(this.classifier.addWheel(ss))
        }), ws), "mouseOnly" === ss && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), ws)
      }
      settle(ss) {
        null !== ss && (this.listening.abort(), this.replay.setPointerDevice(ss))
      }
    }
    const fw = ["keydown", "pointerdown", "touchstart"];

    function Nw() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Xw {
      constructor(ss) {
        this.replay = ss, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ss) {
            var ws;
            let Gs = !1;
            const us = (ws, us, ns) => {
              Gs || (Gs = !0, ss(ws, us, ns))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (ws = PerformanceObserver.supportedEntryTypes) && void 0 !== ws && ws.includes("first-input")) {
              const ss = new PerformanceObserver((ws => {
                const [Gs] = ws.getEntries();
                ss.disconnect(), us(Gs.name, Gs.startTime, !0)
              }));
              return void ss.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const ns = new AbortController,
              cs = ss => {
                ns.abort(), us(ss.type, ss.timeStamp, !1)
              };
            for (const Es of fw) window.addEventListener(Es, cs, {
              capture: !0,
              passive: !0,
              signal: ns.signal
            })
          }(((ss, ws, Gs) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ss],
              ["ms_since_page_load", Math.round(ws)],
              ["buffered", Gs]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ss, ws) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ss],
          ["ms_since_playable", Math.round(performance.now() - ws)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ss = Nw(),
          ws = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ss ? Math.round(ss.responseStart) : null,
          first_contentful_paint_ms: ws ? Math.round(ws.startTime) : null,
          dom_content_loaded_ms: null !== ss && void 0 !== ss && ss.domContentLoadedEventEnd ? Math.round(ss.domContentLoadedEventEnd) : null,
          transfer_kb: ss ? Math.round(ss.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Gs = () => {
          var ss, ws;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ss = null === (ws = Nw()) || void 0 === ws ? void 0 : ws.loadEventStart) && void 0 !== ss ? ss : performance.now())
          })
        };
        "complete" === document.readyState ? Gs() : window.addEventListener("load", Gs, {
          once: !0
        })
      }
    }
    class Aw {
      constructor(ss, ws) {
        this.replay = ss, this.quitContext = ws, this.settings = jw.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        ow.j.subscribe("purchaseStarted", (ss => {
          let {
            product: ws
          } = ss;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: ws
          })
        })), ow.j.subscribe("purchaseEnded", (ss => {
          let {
            outcome: ws
          } = ss;
          this.replay.capture("purchase_ended", {
            outcome: ws
          })
        })), ow.j.subscribe("adRequested", (ss => {
          let {
            adKind: ws,
            provider: Gs
          } = ss;
          this.adRequest = {
            adKind: ws,
            provider: Gs,
            atMs: performance.now()
          }
        })), ow.j.subscribe("appManagerUpdated|soundOnFromAd", (ss => {
          ss && null !== this.playingAd ? this.onAdFinished() : ss || null !== this.playingAd || this.onAdStarted()
        })), ow.j.subscribe("appManagerUpdated|clientEscMenuOptions", (ss => {
          jw.e.isApplyingDefaults ? this.settings = ss : this.onSettingsChanged(ss)
        }))
      }
      onAdStarted() {
        var ss, ws;
        const Gs = performance.now(),
          us = null !== this.adRequest && Gs - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ss = null === us || void 0 === us ? void 0 : us.adKind) && void 0 !== ss ? ss : "unknown",
          provider: null !== (ws = null === us || void 0 === us ? void 0 : us.provider) && void 0 !== ws ? ws : null,
          startedAtMs: Gs
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Gs))
      }
      onAdFinished() {
        const ss = performance.now(),
          ws = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ss), this.replay.capture("ad_finished", {
          ...this.adProperties(ws, ss),
          ad_ms: Math.round(ss - ws.startedAtMs)
        })
      }
      adProperties(ss, ws) {
        return {
          ad_kind: ss.ad_kind,
          provider: ss.provider,
          minutes_since_page_load: Math.floor(ws / 6e4),
          in_game: "inGame" === jw.e.get("gameState")
        }
      }
      onSettingsChanged(ss) {
        Object.assign(this.pendingSettings, function(ss, ws) {
          const Gs = {};
          for (const us of Object.keys(ws)) ss[us] !== ws[us] && (Gs[us] = ws[us]);
          return Gs
        }(this.settings, ss)), this.settings = ss, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function dw(ss) {
      switch ((0, Gw.p)(ss)) {
        case uw.c.DISCORD_GUILD:
          return "discord_guild";
        case uw.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Gw.C)(ss) ? "public" : "private"
      }
    }
    class iw {
      constructor(ss) {
        this.replay = ss, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Xw(ss), this.leaves = new tw({
          capture: (ws, Gs, us) => {
            void 0 === us ? ss.capture(ws, Gs) : ss.captureAt(ws, Gs, us)
          },
          captureOnExit: (ws, Gs, us) => {
            ss.captureOnExit(ws, Gs, us)
          },
          onGameQuit: ss => {
            let {
              reasons: ws,
              properties: Gs
            } = ss;
            const us = Gs.game_name_with_variation;
            ow.j.bo("sessionReplayGameQuit", {
              reasons: ws,
              gameName: "string" === typeof us ? us : null
            })
          },
          isMenuOpen: qw.j,
          isJoinAbandoned: xw.f,
          now: () => performance.now()
        }), this.joinLoad = new pw(ss, this.leaves.quitContext), this.flows = function(ss, ws) {
          return new ew(ss, ws, {
            now: () => performance.now(),
            isTouchScreen: () => jw.e.get("isTouchScreen"),
            getInputDevice: () => jw.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ss => {
              ow.j.bo("sessionReplayStayProgress", ss)
            }
          })
        }(ss, this.leaves.quitContext), this.health = new Cw(ss, this.leaves.quitContext, this.flows)
      }
      start() {
        const ss = (0, kw.c)(),
          ws = new Ww(this.replay);
        null !== ss && ws.start(ss), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Gs = jw.e.get("gameState");
        "inGame" === Gs ? this.joinConnectedGame() : "loadingScreen" !== Gs && "findingLobby" !== Gs || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Aw(this.replay, this.leaves.quitContext).start(), new aw(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Uw.W)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.mC()
        }), 1e3), window.addEventListener("pagehide", (() => {
          ws.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ss = ss => {
          var ws, Gs;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ss.timeStamp), this.flows.input();
          const us = null !== (ws = null === (Gs = this.flows.stay) || void 0 === Gs ? void 0 : Gs.playableAtMs) && void 0 !== ws ? ws : null;
          this.pageEvents.firstInGameInputSent || null === us || this.pageEvents.onFirstInGameInput(ss.type, us)
        };
        for (const ws of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(ws, ss, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        ow.j.subscribe("joinedGame", (ss => {
          let {
            gameNameWithVariation: ws,
            lobbyName: Gs
          } = ss;
          (0, xw.f)() || this.onJoinedGame(ws, Gs)
        })), ow.j.subscribe("leaveGame", (() => {
          var ss, ws;
          const Gs = null !== (ss = null === (ws = this.flows.stay) || void 0 === ws ? void 0 : ws.name) && void 0 !== ss ? ss : null;
          this.onLeftGame(), this.leaves.gameLeft(Gs)
        })), ow.j.subscribe("replayViewer|replayLoaded", (() => {
          const ss = this.flows.stay;
          null !== ss && (this.onLeftGame(), this.leaves.gameReplayOpened(ss.name))
        })), ow.j.subscribe("matchmakeAndPlayStepCompleted", (ss => {
          let {
            step: ws
          } = ss;
          this.joinLoad.stepCompleted(ws)
        })), ow.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), ow.j.subscribe("joinFailed", (ss => {
          let {
            step: ws,
            severity: Gs
          } = ss;
          this.leaves.joinFailed({
            step: ws,
            severity: Gs,
            game_name_with_variation: (0, Zw.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), ow.j.subscribe("kickedForAfk", (() => {
          var ss, ws;
          this.leaves.kickedForAfk(null !== (ss = null === (ws = this.flows.stay) || void 0 === ws ? void 0 : ws.name) && void 0 !== ss ? ss : null)
        })), ow.j.subscribe("unwantedLeftGame", (ss => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ss.reason,
            can_reconnect: ss.canReconnect,
            automatically_reconnect: ss.automaticallyReconnect,
            requires_refresh: ss.requiresRefresh
          })
        })), ow.j.subscribe("appManagerUpdated|gameState", (ss => {
          "loadingScreen" === ss ? this.leaves.joinStarted() : "findingLobby" === ss ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: jw.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ss ? this.onPlayable() : "landingPage" === ss && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), ow.j.subscribe("appManagerUpdated|gameEntrySource", (ss => {
          "autoReconnect" !== ss && "manualReconnect" !== ss || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ss
          })
        })), ow.j.subscribe("sessionReplayPlayerKill", (ss => {
          let {
            killstreak: ws
          } = ss;
          this.replay.capture("player_kill", {
            killstreak: ws
          })
        }))
      }
      onPlayable() {
        (0, xw.f)() || (0, Zw.c)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Zw.c)()) return;
        const {
          gameNameWithVariation: ss,
          lobbyName: ws
        } = (0, Zw.b)();
        null !== ss && null !== ws ? this.onJoinedGame(ss, ws) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ss, ws) {
        this.replay.takeFullSnapshot();
        const Gs = (0, Gw.C)(ws),
          us = jw.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ss, "autoReconnect" === us || "manualReconnect" === us), "inGame" === jw.e.get("gameState") && this.flows.gamePlayable();
        const ns = Pw.clientSidePartyStateManager.getPartyInformation(),
          cs = {
            game_name: (0, nw.ac)(ss),
            game_name_with_variation: ss,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Ew.g)(ss, Gs),
            is_custom_game: (0, Jw.l)(ss),
            lobby_type: dw(ws),
            in_party: null !== ns,
            party_size: null === ns ? 0 : ns.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ss, cs), this.replay.capture("game_joined", {
          ...cs,
          entry_source: us
        }), this.replay.capture("$screen", {
          $screen_name: cs.is_custom_game ? `custom: ${cs.game_analytics_id}` : cs.game_name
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
        let ws = !0;
        this.unsubscribeDeaths = bw.gameBridge.subscribe("localPlayerAliveSet", (Gs => {
          const ns = ws && !Gs;
          if (ws = Gs, ns) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [ws, Gs, ns] = bw.gameBridge.lookup("localPos", null), cs = {
              x: Math.round(ws),
              y: Math.round(Gs),
              z: Math.round(ns)
            }, Es = this.flows.stay, Ks = null === Es ? {} : {
              death_number: ++Es.deaths,
              seconds_since_join: Math.round((Date.now() - Es.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...cs,
              game_name_with_variation: ss,
              ...Ks
            }), this.replay.addReplayMarker(us.n.death, cs)
          }
        }))
      }
      mC() {
        this.health.attachToRender();
        const ss = performance.now(),
          ws = ss - this.lastTickMs,
          Gs = ws <= 5e3,
          ns = this.flows.stay;
        if (null !== ns && null !== ns.playableAtMs && !document.hidden && Gs && ns.visiblePlayedMs < 6e4 && (ns.visiblePlayedMs += ws, ns.visiblePlayedMs >= 6e4)) {
          const ws = Math.round(ss);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: ns.name,
            ms_since_page_load: ws,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: ws
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.vo();
        const cs = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(cs && Gs && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ws : null);
        const Es = cs ? Kw.d.getLastColyseusPingMs() : null;
        var Ks;
        (null !== Es && this.replay.addPingSample(Es), this.framesThisTick = 0, this.lastTickMs = ss, this.ticks++, this.ticks % 2 === 0) && (cs && (this.inputSinceActiveMarker || !0 === (null === (Ks = (0, kw.c)()) || void 0 === Ks ? void 0 : Ks.isHeld())) && this.replay.addReplayMarker(us.n.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var sG = Gs(43963),
      wG = Gs(1412),
      GG = Gs(1396),
      uG = Gs(43970),
      nG = Gs(44064);

    function cG(ss) {
      return ss.map((ss => {
        let {
          event: ws
        } = ss;
        return ws.uuid
      }))
    }

    function EG(ss) {
      return ss.length + 64
    }
    async function JG() {
      return new Response("{}")
    }

    function KG(ss, ws, Gs, us) {
      return uG.d.fetch(ss, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: ws,
        signal: (0, wG.x)(3e4)
      }, Gs, void 0, us)
    }
    class jG {
      constructor(ss) {
        var ws, Gs, us, ns;
        let cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ss, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ws = cs.url) && void 0 !== ws ? ws : `${GG.clientSideServerUrls.indexUrl}${sG.j}`, this.post = null !== (Gs = cs.post) && void 0 !== Gs ? Gs : KG, this.isHidden = null !== (us = cs.isHidden) && void 0 !== us ? us : () => "hidden" === document.visibilityState, this.journal = null !== (ns = cs.journal) && void 0 !== ns ? ns : null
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
        var ws;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Gs = function(ss) {
            const ws = {
              ...ss.properties
            };
            return void 0 !== ss.$set && (ws.$set = {
              ...ss.properties.$set,
              ...ss.$set
            }), void 0 !== ss.$set_once && (ws.$set_once = {
              ...ss.$set_once,
              ...ss.properties.$set_once
            }), void 0 !== ss.$unset && (ws.$unset = ss.$unset), {
              uuid: ss.uuid,
              event: ss.event,
              timestampMs: ss.timestamp.getTime(),
              properties: JSON.stringify(ws)
            }
          }(ss),
          us = (0, uG.e)(JSON.stringify(Gs));
        Gs.properties.length > sG.g || Gs.event.length > sG.f || EG(this.uploadToken) + us > sG.b ? console.warn(`Session replay timeline event ${Gs.event.slice(0,sG.f)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Gs,
          bytes: us,
          attempts: 0
        }), null === (ws = this.journal) || void 0 === ws || ws.timelineQueued(Gs), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ss, ws) => ss.event.timestampMs - ws.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ss = this.takeBatch();
          this.refusedTokens.has(ss.uploadToken) ? this.settle(ss, ss.events) : this.send(ss, this.unloading || this.isHidden())
        }
      }
      settle(ss, ws) {
        var Gs;
        ss.journalled && ws.length > 0 && (null === (Gs = this.journal) || void 0 === Gs || Gs.timelineSettled(cG(ws)))
      }
      rejournal(ss, ws) {
        if (!ss.journalled) {
          ss.journalled = !0;
          for (const {
              event: ss
            }
            of ws) {
            var Gs;
            null === (Gs = this.journal) || void 0 === Gs || Gs.timelineQueued(ss)
          }
        }
      }
      trimToCap() {
        var ss;
        let ws = this.retries.length + this.queue.length - 1e3;
        if (ws <= 0) return void(this.overflowWarned = !1);
        const Gs = Math.min(ws, this.retries.length),
          us = this.retries.splice(0, Gs);
        ws -= Gs, us.push(...this.queue.splice(0, ws)), null === (ss = this.journal) || void 0 === ss || ss.timelineSettled(cG(us)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ss = this.queue.shift(),
          ws = [ss];
        let Gs = EG(ss.uploadToken) + ss.bytes;
        for (; this.queue.length > 0 && ws.length < sG.c && this.queue[0].uploadToken === ss.uploadToken && Gs + this.queue[0].bytes <= 32768;) {
          const ss = this.queue.shift();
          ws.push(ss), Gs += ss.bytes
        }
        return {
          uploadToken: ss.uploadToken,
          events: ws,
          journalled: !0
        }
      }
      async send(ss, ws) {
        const Gs = await this.sendOnce(ss, ws ? ws => {
          ws ? (this.settle(ss, ss.events), ss.journalled = !1) : this.rejournal(ss, ss.events)
        } : void 0);
        if ("refused" === Gs && this.refusedTokens.add(ss.uploadToken), "retryLater" !== Gs) return void this.settle(ss, ss.events);
        const us = [],
          ns = [];
        for (const cs of ss.events)(++cs.attempts < 3 ? us : ns).push(cs);
        ns.length > 0 && (this.settle(ss, ns), console.error(`Session replay timeline: dropped ${ns.length} events after 3 attempts.`)), this.rejournal(ss, us), this.retries.push(...us), this.trimToCap()
      }
      async sendOnce(ss, ws) {
        const Gs = {
            uploadToken: ss.uploadToken,
            sentAtMs: Date.now(),
            events: ss.events.map((ss => ss.event))
          },
          us = JSON.stringify(Gs);
        let ns, cs;
        try {
          ns = await this.post(this.url, us, (0, uG.e)(us), ws), cs = await (0, nG.e)(ns)
        } catch (Es) {
          return console.warn("Session replay timeline upload failed.", Es), "retryLater"
        }
        return "dropped" === cs.outcome ? console.error(`Session replay timeline upload failed with ${ns.status}; dropped ${ss.events.length} events.`) : "refused" === cs.outcome && console.warn(`Session replay timeline refused: ${cs.reason}; dropping this recording's events.`), cs.outcome
      }
    }
    var bG = Gs(43947),
      oG = Gs(6561),
      ZG = Gs(1510);
    class UG {
      constructor(ss) {
        var ws;
        this.tags = new ww, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Es(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Gs
        } = ss;
        this.onDomBatch = ss.onDomBatch;
        const Ks = null !== ss.onDomBatch;
        Ks && this.patchRecorder(), this.timeline = new jG(Gs.uploadToken, ss.dryRun ? {
            post: JG
          } : {
            journal: ss.timelineJournal
          }), this.timeline.start(),
          function(ss) {
            const ws = {
                supportedCompression: [ns.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Gs = window;
            Gs._POSTHOG_REMOTE_CONFIG = {
              ...Gs._POSTHOG_REMOTE_CONFIG,
              [ss]: {
                config: ws
              }
            }
          }(ss.posthog.projectApiKey), ns.e.init(ss.posthog.projectApiKey, Ws({
            apiHost: ss.posthog.apiHost,
            recordingId: Gs.recordingId,
            recordDom: Ks,
            ownOrigins: [window.location.origin, new URL(GG.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Gs.anonymised,
            showsChat: (0, us.E)(Gs),
            allowAutomatedBrowsers: (0, oG.b)((0, oG.j)(), !1),
            onTimelineEvent: ss => {
              this.timeline.add(ss), "$pageview" === ss.event && ss.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ss.properties.$current_url
              })
            },
            onDomBatch: ss => {
              this.takeDomBatch(ss)
            }
          })), Ks && ns.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Gs.recordingId, ns.e.onSessionId((ss => {
            ss !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ss} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ss, ws) {
            const {
              recording: Gs
            } = ss, us = {
              ...Gs.tags,
              site_used: ps.siteUsed,
              subsite_used: null !== ps.subsiteUsed && void 0 !== ps.subsiteUsed ? ps.subsiteUsed : "",
              is_iframed: ps.isIframed,
              entry_path: location.pathname,
              ...vs(),
              ...as(Gs, ws),
              client_build: Ls.e
            };
            ns.e.register(us), null !== ss.videoStatus && ns.e.register({
              replay_video_status: ss.videoStatus
            }), ns.e.setPersonProperties(us, {
              ...fs("initial_", us),
              ...Ys(Gs)
            })
          }(ss, Ks),
          function(ss) {
            if (ss) return;
            const ws = ss => {
                ns.e.register({
                  replay_visit_key: (0, Xs.h)(ss)
                })
              },
              Gs = (0, Ns.peekVisitSessionId)();
            null !== Gs && ws(Gs), (0, Ns.onVisitStarted)(ws)
          }(Gs.anonymised), this.fpsMonitor = new cs.b({
            onEpisodeStarted: ss => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ss)
              }), ow.j.bo("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ss => {
              this.capture("low_fps_episode", {
                duration_ms: ss.durationMs,
                min_fps: ss.minFps,
                avg_fps: ss.avgFps
              }), ow.j.bo("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new is({
            dashboardHost: null !== (ws = ss.posthog.dashboardHost) && void 0 !== ws ? ws : ss.posthog.apiHost,
            recordingId: Gs.recordingId,
            getSessionId: () => ns.e.get_session_id(),
            domRecorded: Ks,
            captureError: (ss, ws) => {
              this.captureClientError("logged", ss, ws)
            }
          }), (0, ZG.annotateLoggedErrors)(((ss, ws) => this.errorLogLink.annotate(ss, ws))), new iw(this).start()
      }
      capture(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        ns.e.capture(ss, ws)
      }
      captureAt(ss, ws, Gs) {
        ns.e.capture(ss, ws, {
          timestamp: new Date(Gs)
        })
      }
      captureOnExit(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        ns.e.capture(ss, ws, {
          timestamp: new Date(Gs)
        })
      }
      captureClientError(ss, ws, Gs) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ss,
          message: Cs(ws).slice(0, 300),
          source: null,
          error_name: null,
          ...Gs
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ss = performance.now() + 1500,
          ws = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ss) && clearInterval(ws)
          }), 100)
      }
      setVideoStatus(ss, ws) {
        ns.e.register({
          replay_video_status: ss
        });
        const Gs = "stopped_cellular" === ss ? "cellular" : "stopped_error" === ss ? "error" : null;
        null !== Gs ? (this.capture("replay_video_stopped", {
          reason: Gs,
          detail: null === ws ? null : Cs(ws).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Gs
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ss, ws) {
        this.heldMarkers.add(us.n.videoPaused, {
          paused: ss,
          grabMs: Math.round(10 * ws) / 10
        })
      }
      stopDomRecording() {
        ns.e.stopSessionRecording(), ns.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), ns.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ss) {
        null !== this.onDomBatch ? this.onDomBatch(ss) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ss;
        return !(null === (ss = ns.e.sessionRecording) || void 0 === ss || !ss.started) && (Vs().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ss = Vs().rrwebPlugins,
            ws = ss.getRecordConsolePlugin;
          ss.getRecordConsolePlugin = () => ws({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ss = Vs().rrweb.record,
          ws = ss.takeFullSnapshot;
        ss.takeFullSnapshot = ss => {
          ws(ss), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(us.n.clock, {
          epochMs: (0, bG.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ss, ws) {
        this.clockMarked && ss % ws !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ss) {
        var ws, Gs;
        let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || ns.e.sessionRecordingStarted()) && null !== (ws = null === (Gs = ns.e.sessionRecording) || void 0 === Gs ? void 0 : Gs.tryAddCustomEvent(ss, us)) && void 0 !== ws && ws
      }
      gameJoined(ss, ws) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(ws), ns.e.register(ws), this.firstGameJoined || (this.firstGameJoined = !0, ns.e.setPersonProperties(void 0, {
          first_game_ever: ws.game_name,
          first_game_ever_with_variation: ws.game_name_with_variation,
          first_game_ever_analytics_id: ws.game_analytics_id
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
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ns.e.register(ss), ws && ns.e.setPersonProperties(ss)
      }
      addPingSample(ss) {
        this.tags.addPingSample(ss) && this.updateTags()
      }
      addFpsSample(ss) {
        this.fpsMonitor.addSample(ss, Date.now());
        const ws = this.fpsMonitor.getTags();
        null !== ws && (this.tags.setFpsTags(ws), this.updateTags())
      }
      addUnboundKeyPresses(ss) {
        this.tags.addUnboundKeyPresses(ss), this.updateTags()
      }
      setPointerDevice(ss) {
        this.tags.setPointerDevice(ss) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ss = this.tags.toProperties(),
          ws = JSON.stringify(ss);
        ws !== this.lastTagsJson && (this.lastTagsJson = ws, ns.e.register(ss), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, ns.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ss of this.gameContextKeys) ns.e.unregister(ss);
        this.gameContextKeys = []
      }
    }
  },
  43947: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    const us = 20;
    let ns = Date.now() - performance.now();

    function cs() {
      const ss = performance.now(),
        ws = Date.now();
      return Math.abs(ws - (ss + ns)) > us && (ns = ws - ss), ss + ns
    }
  },
  43970: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => Es,
      e: () => cs
    });
    var us = Gs(1995);
    const ns = 32768;

    function cs(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Es = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, ws, Gs, ns, cs) {
        if (this.inFlightBytes + Gs > 49152) return await fetch(ss, ws);
        this.inFlightBytes += Gs, this.countLabel(ns, 1), null === cs || void 0 === cs || cs(!0);
        const Es = () => {
          this.inFlightBytes -= Gs, this.countLabel(ns, -1)
        };
        let Ks;
        try {
          Ks = await fetch(ss, {
            ...ws,
            keepalive: !0
          })
        } catch (os) {
          var bs;
          if (Es(), null !== (bs = ws.signal) && void 0 !== bs && bs.aborted || (0, us.c)()) throw os;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", os), null === cs || void 0 === cs || cs(!1), await fetch(ss, ws)
        }
        return Es(), Ks
      }
      isInFlight(ss) {
        var ws;
        return (null !== (ws = this.inFlightLabels.get(ss)) && void 0 !== ws ? ws : 0) > 0
      }
      sendBeacon(ss, ws) {
        const Gs = cs(ws);
        return !(this.inFlightBytes + Gs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([ws], {
          type: "text/plain"
        })), Gs)
      }
      sendUploadBeacon(ss, ws, Gs) {
        return !(this.inFlightBytes + Gs > 40960) && this.beaconSent(navigator.sendBeacon(ss, ws), Gs)
      }
      countLabel(ss, ws) {
        var Gs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (Gs = this.inFlightLabels.get(ss)) && void 0 !== Gs ? Gs : 0) + ws)
      }
      beaconSent(ss, ws) {
        return ss && (this.inFlightBytes += ws, setTimeout((() => {
          this.inFlightBytes -= ws
        }), 1e4)), ss
      }
    }
  },
  44064: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      e: () => Ks,
      h: () => Es
    });
    var us = Gs(43970),
      ns = Gs(1412);
    const cs = 3e4;

    function Es(ss, ws, Gs, ns) {
      const cs = (0, us.e)(JSON.stringify({
          uploadToken: ss,
          sentAtMs: ns,
          events: []
        })),
        Es = [];
      let Ks = [],
        bs = cs;
      for (const os of ws) {
        const ws = (0, us.e)(JSON.stringify(os)) + 1;
        Ks.length > 0 && (Ks.length >= Gs.maxEvents || bs + ws > Gs.maxBodyBytes) && (Es.push({
          uploadToken: ss,
          sentAtMs: ns,
          events: Ks
        }), Ks = [], bs = cs), Ks.push(os), bs += ws
      }
      return Ks.length > 0 && Es.push({
        uploadToken: ss,
        sentAtMs: ns,
        events: Ks
      }), Es
    }
    async function Ks(ss) {
      if (!ss.ok) return {
        outcome: 408 === ss.status || 429 === ss.status || ss.status >= 500 ? "retryLater" : "dropped"
      };
      const ws = await ss.json();
      return "rejected" in ws ? {
        outcome: ws.retryable ? "retryLater" : "refused",
        reason: ws.reason
      } : {
        outcome: "sent"
      }
    }
    async function bs(ss, ws, Gs) {
      const us = (0, ns.x)(cs);
      try {
        const cs = await fetch(ss, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ws),
            signal: void 0 === Gs ? us : (0, ns.q)([us, Gs])
          }),
          {
            outcome: Es,
            reason: bs
          } = await Ks(cs);
        return "refused" === Es || "dropped" === Es ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==bs&&void 0!==bs?bs:cs.status}`), Es) : "sent" === Es ? "uploaded" : "retryLater"
      } catch (Es) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Es), "retryLater"
      }
    }
  },
  43963: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      c: () => cs,
      f: () => Es,
      g: () => Ks,
      j: () => us
    });
    const us = "/index/replay/timeline",
      ns = 102400,
      cs = 100,
      Es = 64,
      Ks = 32768
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);