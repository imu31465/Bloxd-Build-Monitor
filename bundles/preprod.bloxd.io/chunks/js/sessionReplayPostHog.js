export const id = 68;
export const ids = [68];
export const modules = {
  44367: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ReplayPostHog: () => Th
    });
    var Lt = ht(5120),
      Rt = ht(44371),
      At = ht(44353);
    class bt {
      constructor(tt) {
        this.replay = tt, this.unsent = []
      }
      add(tt, pt) {
        this.unsent.push({
          tag: tt,
          payload: pt
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Ut = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Gt = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      et = "redacted",
      kt = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      mt = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Tt = /\/play\//i,
      Ot = /lobby|party/i;

    function rt(tt) {
      try {
        return decodeURIComponent(tt)
      } catch {
        return null
      }
    }

    function ft(tt) {
      const pt = tt.includes("%") ? rt(tt) : null;
      if (null === pt || pt === tt) return tt;
      let ht = Kt(`?${pt}`).slice(1);
      return ht === pt && (ht = ft(pt)), ht === pt ? tt : encodeURIComponent(ht)
    }

    function Kt(tt) {
      return tt.includes("=") || Tt.test(tt) ? tt.replace(kt, ((tt, pt, ht, Lt) => {
        var Rt;
        const At = (null !== (Rt = rt(ht)) && void 0 !== Rt ? Rt : ht).toLowerCase();
        if (Ut.has(At)) return `${pt}${ht}=${et}`;
        if (Gt.has(At) && "" !== Lt) return `${pt}${ht}=<masked>`;
        const bt = ft(Lt);
        return bt === Lt ? tt : `${pt}${ht}=${bt}`
      })).replace(mt, `$1${et}`) : tt
    }
    const it = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function qt(tt, pt) {
      return it.has(tt.toLowerCase()) ? Kt(pt) : pt
    }

    function ot(tt) {
      return Ot.test(tt) ? et : Kt(tt)
    }

    function It(tt) {
      if (tt)
        for (const [pt, ht] of Object.entries(tt)) "string" === typeof ht && (tt[pt] = Kt(ht))
    }

    function Qt(tt) {
      var pt;
      Array.isArray(tt.payload) && (tt.payload = (pt = tt.payload).some((tt => "string" === typeof tt && Ot.test(tt))) ? [JSON.stringify(et)] : pt.map((tt => "string" === typeof tt ? Kt(tt) : tt))), Array.isArray(tt.trace) && (tt.trace = tt.trace.map((tt => "string" === typeof tt ? Kt(tt) : tt)))
    }

    function Yt(tt) {
      if (null === tt) return null;
      const pt = tt.properties.$snapshot_data;
      return It(tt.properties), It(tt.properties.$set), It(tt.properties.$set_once), It(tt.$set), It(tt.$set_once),
        function(tt) {
          if (Array.isArray(tt))
            for (const pt of tt) {
              const tt = null === pt || void 0 === pt ? void 0 : pt.data;
              if (!tt || "object" !== typeof tt) continue;
              "string" === typeof tt.href && (tt.href = Kt(tt.href));
              const ht = tt.payload;
              ht && "object" === typeof ht && (pt.type === Lt.d.Plugin && "string" === typeof tt.plugin && tt.plugin.includes("console") ? Qt(ht) : It(ht))
            }
        }(pt), tt
    }
    const Bt = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Dt = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Mt = new Set(["data-pad-key", "data-pad-repeat"]),
      Ct = new Set(["href", "src", "srcset", "xlink:href"]),
      jt = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      lt = "img, picture, video";

    function Xt(tt, pt, ht) {
      const Lt = tt.toLowerCase();
      return "style" === Lt ? pt.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Ct.has(Lt) && "A" !== ht.tagName ? qt(tt, pt) : Bt.has(Lt) || Dt.has(Lt) || Lt.startsWith("data-pad-") && !Mt.has(Lt) ? pt : pt.replace(/\S/g, "*")
    }

    function st(tt) {
      if (!/^(https?:\/\/|\/)/i.test(tt)) return tt;
      let pt;
      try {
        pt = new URL(tt, "https://bloxd.invalid")
      } catch {
        return tt
      }
      const [ht = "", ...Lt] = pt.pathname.split("/").slice(1), Rt = `/${ht}${Lt.some((tt=>""!==tt))?"/*":""}`;
      return tt.startsWith("/") ? Rt : `${pt.origin}${Rt}`
    }

    function dt(tt) {
      if (tt)
        for (const [pt, ht] of Object.entries(tt)) jt.has(pt) ? delete tt[pt] : "string" === typeof ht && (tt[pt] = st(ht))
    }

    function Wt(tt) {
      ! function(tt) {
        if (Array.isArray(tt))
          for (const pt of tt) {
            const tt = null === pt || void 0 === pt ? void 0 : pt.data;
            tt && "object" === typeof tt && ("string" === typeof tt.href && (tt.href = st(tt.href)), tt.payload && "object" === typeof tt.payload && dt(tt.payload))
          }
      }(tt.properties.$snapshot_data), dt(tt.properties), "$screen" === tt.event && String(tt.properties.$screen_name).startsWith("custom: ") && (tt.properties.$screen_name = `custom: ${String(tt.properties.game_analytics_id)}`), dt(tt.properties.$set), dt(tt.properties.$set_once), dt(tt.$set), dt(tt.$set_once)
    }
    const ut = Lt.g.map((tt => `.${tt}`)).join(", "),
      Pt = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      gt = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Ft(tt, pt) {
      return null !== pt && void 0 !== pt && pt.closest(ut) ? tt : tt.replace(/\S/g, "*")
    }

    function nt(tt) {
      const pt = function(tt) {
        return tt.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Pt, lt].join(", "),
            maskTextSelector: "*",
            maskTextFn: tt.showsChat ? Ft : null,
            maskAttributeFn: Xt
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Pt, (pt = tt.ownOrigins, `img[src^="http"]${pt.map((tt=>`:not([src^="${tt}/"])`)).join("")}`)].join(", "),
            maskTextSelector: tt.showsChat ? gt : `${gt}, ${ut}`,
            maskAttributeFn: qt
          }
        };
        var pt
      }(tt);
      return {
        api_host: tt.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: tt.recordingId,
          isIdentifiedID: !1,
          sessionID: tt.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Gt],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: tt.allowAutomatedBrowsers,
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
        enable_recording_console_log: pt.enable_recording_console_log,
        before_send: pt => {
          const ht = Yt(pt);
          return null === ht || (tt.anonymised && Wt(ht), "$snapshot" === ht.event ? function(tt, pt) {
            const {
              $snapshot_data: ht,
              $window_id: Lt
            } = tt.properties;
            try {
              pt({
                windowId: Lt,
                events: ht
              })
            } catch (Rt) {
              console.error("Session replay couldn't take a page recording batch.", Rt)
            }
          }(ht, tt.onDomBatch) : tt.onTimelineEvent(ht)), null
        },
        disable_session_recording: !tt.recordDom,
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
          ...pt.session_recording
        }
      }
    }

    function vt() {
      return window.__PosthogExtensions__
    }
    var Zt = ht(732),
      yt = ht(781);

    function Nt() {
      var tt;
      const pt = navigator,
        ht = new Date;
      return {
        local_hour: ht.getHours(),
        local_weekday: ht.getDay(),
        ...pt.hardwareConcurrency ? {
          cpu_cores: pt.hardwareConcurrency
        } : {},
        ...pt.deviceMemory ? {
          device_memory_gb: pt.deviceMemory
        } : {},
        ...null !== (tt = pt.connection) && void 0 !== tt && tt.effectiveType ? {
          network_type: pt.connection.effectiveType
        } : {}
      }
    }

    function wt(tt) {
      var pt;
      const ht = tt.tags;
      return {
        panel_entry_reason: null !== (pt = ht.recording_reason) && void 0 !== pt ? pt : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === ht.sample_rate ? {} : {
          panel_entry_sample_rate: ht.sample_rate
        }
      }
    }

    function xt(tt, pt) {
      return {
        recording_id: tt.recordingId,
        recording_scopes: tt.scopes.join(","),
        dom_recorded: pt
      }
    }

    function Ht(tt, pt) {
      const ht = {};
      for (const [Lt, Rt] of Object.entries(pt)) ht[`${tt}${Lt}`] = Rt;
      return ht
    }
    var Vt = ht(1036),
      ct = ht(6696);
    class zt {
      constructor(tt) {
        this.options = tt, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(tt, pt) {
        this.evictExpired(tt, pt);
        let ht = this.buckets.get(tt);
        var Lt, Rt;
        (void 0 === ht || pt - ht.startMs >= this.options.windowMs) && (ht = {
          startMs: pt,
          count: 0,
          suppressed: null !== (Lt = null === (Rt = ht) || void 0 === Rt ? void 0 : Rt.suppressed) && void 0 !== Lt ? Lt : 0
        }, this.buckets.set(tt, ht));
        if (ht.count >= this.options.maxPerWindow) return ht.suppressed++, null;
        ht.count++;
        const At = ht.suppressed;
        return ht.suppressed = 0, At
      }
      evictExpired(tt, pt) {
        if (!(pt - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = pt;
          for (const [ht, Lt] of this.buckets) {
            const Rt = (pt - Lt.startMs) / this.options.windowMs;
            ht !== tt && Rt >= (0 === Lt.suppressed ? 1 : 10) && this.buckets.delete(ht)
          }
        }
      }
    }

    function Et(tt, pt, ht) {
      const Lt = new URL(tt);
      return Lt.pathname = `${Lt.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(pt)}`, Lt.searchParams.set("timestamp", String(Math.round(ht - 5e3))), Lt.toString()
    }
    class St {
      constructor(tt) {
        this.options = tt, this.throttle = new zt({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(tt, pt) {
        const ht = Date.now(),
          Lt = this.throttle.allow("logged", ht);
        var Rt;
        null !== Lt && this.options.captureError(tt.message || tt.name, {
          error_name: tt.name || null,
          error_fingerprint: null !== (Rt = pt.fingerprint) && void 0 !== Rt ? Rt : null,
          suppressed_since_last: Lt
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Et(this.options.dashboardHost, this.options.getSessionId(), ht)
          } : {}
        }
      }
    }

    function Jt(tt) {
      return tt < 50 ? "<50" : tt < 100 ? "50-100" : tt < 200 ? "100-200" : tt < 400 ? "200-400" : "400+"
    }
    class tp {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(tt, pt) {
        this.gamesJoined.includes(tt) || this.gamesJoined.push(tt), null === this.firstGame && (this.firstGame = {
          joinedAtMs: pt,
          leftAtMs: null
        })
      }
      gameLeft(tt) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = tt)
      }
      setFlag(tt) {
        return !this.flags.has(tt) && (this.flags.add(tt), !0)
      }
      setFpsTags(tt) {
        this.fpsTags = tt
      }
      addHitch(tt) {
        return !(tt <= this.maxHitchMs) && (this.maxHitchMs = tt, !0)
      }
      addPingSample(tt) {
        const pt = this.pingTags();
        this.pingSumMs += tt, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, tt);
        const ht = this.pingTags();
        return (null === pt || void 0 === pt ? void 0 : pt.ping_avg_bucket) !== (null === ht || void 0 === ht ? void 0 : ht.ping_avg_bucket) || (null === pt || void 0 === pt ? void 0 : pt.ping_max_bucket) !== (null === ht || void 0 === ht ? void 0 : ht.ping_max_bucket)
      }
      addUnboundKeyPresses(tt) {
        for (const [ht, Lt] of tt) {
          var pt;
          this.unboundKeyPresses.set(ht, (null !== (pt = this.unboundKeyPresses.get(ht)) && void 0 !== pt ? pt : 0) + Lt)
        }
      }
      setPointerDevice(tt) {
        const pt = tt !== this.pointerDevice;
        return this.pointerDevice = tt, pt
      }
      toProperties() {
        var tt;
        let pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (tt = this.gamesJoined[0]) && void 0 !== tt ? tt : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(pt),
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
        let tt = 0,
          pt = "",
          ht = 0;
        for (const [Lt, Rt] of this.unboundKeyPresses) tt += Rt, (Rt > ht || Rt === ht && Lt < pt) && (pt = Lt, ht = Rt);
        return {
          unbound_key_presses: tt,
          top_unbound_key: pt
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Jt(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Jt(this.maxPingMs)
        }
      }
      isQuickQuit(tt) {
        var pt;
        if (null === this.firstGame) return !1;
        const ht = null !== (pt = this.firstGame.leftAtMs) && void 0 !== pt ? pt : tt;
        return null !== ht && ht - this.firstGame.joinedAtMs < Lt.r
      }
    }
    var pp = ht(417),
      hp = ht(743),
      Lp = ht(432),
      Rp = ht(1300),
      Ap = ht(741),
      bp = ht(5164),
      Up = ht(22),
      Gp = ht(2391),
      ep = ht(26),
      kp = ht(1613),
      mp = ht(1526),
      Tp = ht(1832),
      Op = ht(2714),
      rp = ht(1982),
      fp = ht(44336),
      Kp = ht(97),
      ip = ht(44333),
      qp = ht(1542);
    class op {
      constructor(tt, pt, ht) {
        this.replay = tt, this.quitContext = pt, this.flows = ht, this.errorThrottle = new zt({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new zt({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (tt => {
            const pt = tt.error;
            this.captureError("error", tt.message, tt.filename ? `${tt.filename}:${tt.lineno}:${tt.colno}` : null, pt instanceof Error ? pt.name : null, (0, ip.e)(tt))
          })), window.addEventListener("unhandledrejection", (tt => {
            const pt = tt.reason;
            this.captureError("unhandled_rejection", pt instanceof Error ? pt.message : String(pt), null, pt instanceof Error ? pt.name : null, (0, ip.e)(tt))
          })), ep.m.subscribe("unrecoverableError", (tt => {
            this.captureError("unrecoverable", tt, null, null, !0)
          })),
          function(tt) {
            var pt, ht;
            if ("undefined" === typeof PerformanceObserver || null === (pt = null === (ht = PerformanceObserver.supportedEntryTypes) || void 0 === ht ? void 0 : ht.includes("long-animation-frame")) || void 0 === pt || !pt) return;
            let Lt = null;
            new PerformanceObserver((pt => {
              for (const At of pt.getEntries()) {
                var ht, Rt;
                const pt = At,
                  bt = !(null !== Lt && pt.startTime - Lt.endMs < 50) || pt.duration >= 3 * (null !== (ht = null === (Rt = Lt) || void 0 === Rt ? void 0 : Rt.durationMs) && void 0 !== ht ? ht : 0);
                Lt = {
                  endMs: pt.startTime + pt.duration,
                  durationMs: pt.duration
                }, !document.hidden && pt.duration >= 100 && bt && tt({
                  frameMs: pt.duration,
                  mainThreadMs: (0, qp.r)(pt)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((tt => {
            this.onFrameHitch(tt)
          }))
      }
      attachToRender() {
        var tt;
        if (this.attachedToRender) return;
        const pt = (0, mp.O)().gameRender();
        if (null === pt) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", pt.renderer],
          ["gpu_vendor", (0, Kp.getGpuVendor)()]
        ]));
        const ht = null !== (tt = pt.contextEvents) && void 0 !== tt ? tt : pt.canvas;
        ht.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), ht.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(tt, pt, ht, Rt, At) {
        const bt = ot(pt).slice(0, 300);
        At && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Ut = this.errorThrottle.allow(`${tt}:${bt}`, Date.now());
        null !== Ut && (this.replay.captureClientError(tt, bt, {
          source: ht,
          error_name: Rt,
          suppressed_since_last: Ut
        }), this.replay.addReplayMarker(Lt.n.error, {
          kind: tt,
          message: bt
        }))
      }
      onFrameHitch(tt) {
        let {
          frameMs: pt,
          mainThreadMs: ht
        } = tt;
        const Lt = this.flows.stay;
        if (null === Lt || null === Lt.playableAtMs || performance.now() - Lt.playableAtMs < 2e3) return;
        (0, rp.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(pt));
        const Rt = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Rt && this.replay.capture("frame_hitch", {
          Jb: Math.round(pt),
          main_thread_ms: Math.round(ht),
          game_name_with_variation: Lt.name,
          suppressed_since_last: Rt
        })
      }
    }
    var Ip = ht(8889),
      Qp = ht(424);
    class Yp {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = tt, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === pt ? 1 / 0 : tt.indexOf(pt)
      }
      reach(tt) {
        const pt = this.steps.indexOf(tt);
        if (pt > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, pt), null;
        const ht = pt === this.gateIndex ? Math.max(pt, this.heldIndex) : pt;
        return ht <= this.furthestIndex ? null : (this.furthestIndex = ht, ht)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Bp = {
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
    class Dp {
      constructor(tt) {
        this.threshold = tt, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(tt) {
        const {
          count: pt,
          windowMs: ht
        } = this.threshold;
        if (!this.armed && tt - this.lastAtMs >= ht && (this.armed = !0), this.lastAtMs = tt, !this.armed) return !1;
        for (this.times.push(tt); this.times.length > 0 && tt - this.times[0] >= ht;) this.times.shift();
        return !(this.times.length < pt) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Mp {
      constructor(tt) {
        this.onSignal = tt, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [pt, ht] of Object.entries(Bp)) this.bursts.set(pt, new Dp(ht))
      }
      note(tt, pt) {
        if (this.bursts.get(tt).note(pt)) {
          const {
            count: pt,
            windowMs: ht
          } = Bp[tt];
          this.signal(tt, pt, ht)
        }
      }
      checkIdle(tt) {
        let {
          nowMs: pt,
          lastInputAtMs: ht,
          pointerLocked: Lt,
          playable: Rt,
          visible: At
        } = tt;
        pt - (null !== ht && void 0 !== ht ? ht : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Lt && Rt && At && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = tt && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (tt ? 1 : 0),
          frustration_signals: pt.join(",")
        }
      }
      signal(tt, pt, ht) {
        this.signalCount++, this.seen.includes(tt) || this.seen.push(tt), this.onSignal(tt, pt, ht)
      }
    }
    const Cp = Ip.g.indexOf("first_input"),
      jp = Ip.g.indexOf("first_move"),
      lp = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Xp {
      constructor(tt, pt, ht) {
        this.replay = tt, this.quitContext = pt, this.deps = ht, this.ladder = new Yp(Ip.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new zt({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new bt(tt), this.frustration = new Mp(((tt, pt, ht) => {
          this.onFrustration(tt, pt, ht)
        })), pt.setFlowProperties((tt => this.quitProperties(tt)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var tt;
        this.reachStep("page_loaded"), ep.m.subscribe("sessionReplayStayOpened", (tt => {
          this.resendStay(tt)
        })), ep.m.subscribe("pointerLockUpdate", (tt => {
          this.pointerLockChanged(tt)
        })), ep.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), ep.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), ep.m.subscribe("controlsTutorialShown", (tt => {
          this.controlsTutorialShown(tt)
        })), ep.m.subscribe("showShopTouchTutorial", (tt => {
          !1 !== tt && this.controlsTutorialShown("shop")
        })), ep.m.subscribe("appManagerUpdated|openInGameMenuName", (tt => {
          this.inGameMenuChanged(tt)
        })), ep.m.subscribe("appManagerUpdated|openEverythingMenuName", (tt => {
          this.everythingMenuChanged(tt)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (tt = (0, fp.b)()) || void 0 === tt || tt.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(tt, pt, ht) {
        const Lt = ht && pt === this.lastGameName;
        this.lastGameName = pt, this.stopWatchingMoves();
        const Rt = {
          name: pt,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Yp(Ip.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Rt, this.reachStayStep("joined"), tt >= 2 && !Lt && this.reachStep("second_game"), Rt
      }
      gamePlayable() {
        const tt = this.currentStay;
        null !== tt && (tt.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const tt = this.currentStay;
        null === tt || null === tt.playableAtMs || tt.ladder.furthestStepIndex >= Cp || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Pm() {
        var tt, pt, ht;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (tt = this.quitContext.getLastInputAtMs()) && void 0 !== tt ? tt : 0, null !== (pt = null === (ht = this.currentStay) || void 0 === ht ? void 0 : ht.playableAtMs) && void 0 !== pt ? pt : 0),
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
          input: lp[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(tt) {
        null !== tt && this.menuOpened(tt, "inventory" === tt ? "first_inventory_open" : null)
      }
      everythingMenuChanged(tt) {
        const pt = null === this.everythingMenu;
        this.everythingMenu = tt, null !== tt && (this.menuOpened(tt, tt === Qp.q.SETTINGS ? "first_settings_open" : null), tt === Qp.q.SETTINGS && pt && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(tt) {
        tt ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(tt) {
        const pt = `controls_tutorial_${tt}`;
        this.activations.has(pt) || (this.activations.add(pt), this.replay.capture("controls_tutorial_shown", {
          tutorial: tt,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const tt = this.currentStay;
        null !== tt && tt.unboundKeyPresses < Ip.i && (tt.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: tt.unboundKeyPresses
        }))
      }
      noteFrustration(tt) {
        this.frustration.note(tt, this.deps.now())
      }
      quitProperties(tt) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(tt),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var tt;
        return {
          furthest_step: null !== (tt = this.ladder.furthest) && void 0 !== tt ? tt : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(tt) {
        null !== this.ladder.reach(tt) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Lt.n.step, {
          step: Ip.c.indexOf(tt)
        }))
      }
      resendStay(tt) {
        const pt = this.currentStay;
        var ht;
        null !== pt && pt.name === tt && this.deps.publishStayProgress({
          furthestStep: null !== (ht = pt.ladder.furthest) && void 0 !== ht ? ht : void 0,
          unboundKeyPresses: pt.unboundKeyPresses
        })
      }
      reachStayStep(tt) {
        var pt;
        const ht = null === (pt = this.currentStay) || void 0 === pt ? void 0 : pt.ladder;
        void 0 !== ht && null !== ht.reach(tt) && this.deps.publishStayProgress({
          furthestStep: ht.furthest
        })
      }
      menuOpened(tt, pt) {
        this.replay.capture("menu_opened", {
          menu: tt
        }), null !== pt && this.activate(pt)
      }
      activate(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(tt) || (this.activations.add(tt), this.replay.capture(tt, {
          ...pt,
          ...this.timing()
        }))
      }
      timing() {
        var tt, pt;
        const ht = this.deps.now(),
          Lt = null !== (tt = null === (pt = this.currentStay) || void 0 === pt ? void 0 : pt.playableAtMs) && void 0 !== tt ? tt : null;
        return {
          ms_since_page_load: Math.round(ht),
          ms_since_playable: null === Lt ? null : Math.round(ht - Lt)
        }
      }
      onFrustration(tt, pt, ht) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Lt.n.frustration, {
          signal: Ip.d.indexOf(tt)
        });
        const Rt = this.frustrationThrottle.allow(tt, Date.now());
        null !== Rt && this.replay.capture("frustration_signal", {
          signal: tt,
          count: pt,
          window_ms: ht,
          suppressed_since_last: Rt
        })
      }
      watchMoves() {
        var tt, pt;
        if (0 === this.moveSubscriptions.length && (null !== (tt = null === (pt = this.currentStay) || void 0 === pt ? void 0 : pt.ladder.furthestStepIndex) && void 0 !== tt ? tt : 1 / 0) < jp) {
          const tt = () => {
            this.moved()
          };
          this.moveSubscriptions = [ep.m.subscribe("usedKeyboard", tt), ep.m.subscribe("stickMoved", tt)]
        }
      }
      stopWatchingMoves() {
        for (const tt of this.moveSubscriptions) ep.m.unsubscribe(tt);
        this.moveSubscriptions = []
      }
    }
    const sp = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      dp = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Wp(tt) {
      var pt;
      return null !== (pt = dp.find((pt => tt.includes(pt)))) && void 0 !== pt ? pt : "none"
    }

    function Pp(tt, pt, ht) {
      return null !== tt && pt - tt < ht
    }
    class gp {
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
      setFlowProperties(tt) {
        this.flowProperties = tt
      }
      noteInput(tt) {
        this.history.lastInputAtMs = tt
      }
      noteHitch(tt) {
        this.history.lastHitchAtMs = tt
      }
      noteDeath(tt) {
        this.history.lastDeathAtMs = tt
      }
      noteError(tt) {
        this.history.lastErrorAtMs = tt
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
      noteAdFinished(tt) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = tt
      }
      noteLoadStep(tt) {
        this.lastLoadStep = tt
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(tt) {
        const pt = function(tt, pt) {
            var ht, Lt;
            const Rt = [];
            return Pp(pt.lastHitchAtMs, tt.nowMs, 15e3) && Rt.push("quit_after_hitch"), Pp(pt.lastDeathAtMs, tt.nowMs, 15e3) && Rt.push("quit_after_death"), tt.loading ? Rt.push("quit_during_load") : "page" !== tt.quitFrom || tt.inGame && !tt.menuOpen || Rt.push("quit_in_menu"), Pp(null !== (ht = pt.lastInputAtMs) && void 0 !== ht ? ht : 0, tt.nowMs, 6e4) || Rt.push("quit_idle"), (!0 === pt.adPlaying || Pp(null !== (Lt = pt.lastAdFinishedAtMs) && void 0 !== Lt ? Lt : null, tt.nowMs, 3e4)) && Rt.push("quit_after_ad"), Rt
          }(tt, this.history),
          ht = function(tt, pt) {
            var ht;
            return Pp(pt.lastDeathAtMs, tt, 1e4) || Pp(null !== (ht = pt.lastErrorAtMs) && void 0 !== ht ? ht : null, tt, 1e4)
          }(tt.nowMs, this.history),
          Lt = {
            quit_from: tt.quitFrom,
            in_game: tt.inGame,
            quit_reasons: pt.join(","),
            quit_reason: Wp(pt),
            rage_quit: ht,
            ...this.flowProperties(ht)
          };
        var Rt;
        pt.includes("quit_during_load") && (Lt.last_load_step = null !== (Rt = this.lastLoadStep) && void 0 !== Rt ? Rt : "none");
        null !== tt.gameName && (Lt.game_name_with_variation = tt.gameName, Lt.game_name = (0, Lp.gc)(tt.gameName));
        for (const At of sp) Lt[At] = pt.includes(At);
        return {
          reasons: pt,
          properties: Lt
        }
      }
    }
    class Fp {
      constructor(tt) {
        this.deps = tt, this.quitContext = new gp, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(tt) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", tt)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(tt) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: tt
        })
      }
      gameLeft(tt) {
        const pt = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          ht = this.switching,
          Lt = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === tt) return;
        if (ht || (this.loading = !1), pt) return void this.quitContext.forgetGame();
        const Rt = this.quitContext.quit({
          quitFrom: "game",
          gameName: tt,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Lt,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), ht ? this.captureSwitch(Rt) : this.startPendingQuit(Rt)
      }
      gameReplayOpened(tt) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(tt), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: tt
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
      pageHidden(tt) {
        if (this.exited) return;
        this.exited = !0;
        const pt = this.pendingQuit;
        null !== pt && (clearTimeout(pt.timer), this.pendingQuit = null, this.deps.onGameQuit(pt.quit), this.deps.captureOnExit("quit_context", pt.quit.properties, pt.atEpochMs));
        const ht = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Lt = this.quitContext.quit(ht);
        this.inGame && this.deps.onGameQuit(Lt), this.deps.captureOnExit("quit_context", {
          ...tt,
          ...Lt.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(tt) {
        this.resolvePendingQuitAsSwitch();
        const pt = {
          quit: tt,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === pt && (this.pendingQuit = null, this.deps.onGameQuit(tt), this.deps.capture("quit_context", tt.properties, pt.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = pt
      }
      resolvePendingQuitAsSwitch() {
        const tt = this.pendingQuit;
        null !== tt && (clearTimeout(tt.timer), this.pendingQuit = null, "string" === typeof tt.quit.properties.game_name_with_variation && this.captureSwitch(tt.quit))
      }
      captureSwitch(tt) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: tt.properties.game_name_with_variation,
          from_game_name: tt.properties.game_name,
          after_death: tt.reasons.includes("quit_after_death"),
          after_hitch: tt.reasons.includes("quit_after_hitch")
        })
      }
    }
    var np = ht(8896);
    class vp {
      constructor(tt) {
        this.replay = tt, this.pointerLockThrottle = new zt({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(tt) {
        tt.onUnboundKey((tt => {
          this.onUnboundKey(tt)
        })), tt.onPointerLock((tt => {
          const pt = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== pt && this.replay.capture("pointer_lock_changed", {
            locked: tt,
            in_game: "inGame" === Up.b.get("gameState"),
            menu_open: (0, rp.q)(),
            suppressed_since_last: pt
          })
        })), ep.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(tt) {
        var pt, ht;
        const Lt = (0, kp.d)().gameNameWithVariation;
        Lt !== this.game && (this.flush(!1), this.game = Lt);
        const Rt = null !== (pt = (0, np.h)(tt)) && void 0 !== pt ? pt : tt;
        this.counts.set(Rt, (null !== (ht = this.counts.get(Rt)) && void 0 !== ht ? ht : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(tt) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const pt = (ht = this.counts, [...ht].sort(((tt, pt) => pt[1] - tt[1] || (tt[0] < pt[0] ? -1 : 1))));
        var ht;
        let Lt = 0;
        for (const [, At] of pt) Lt += At;
        const Rt = {
          key_counts: Object.fromEntries(pt),
          keys: pt.map((tt => {
            let [pt] = tt;
            return pt
          })).join(","),
          top_key: pt[0][0],
          presses: Lt,
          game_name: null === this.game ? null : (0, Lp.gc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), tt ? this.replay.captureOnExit("unbound_keys", Rt) : this.replay.capture("unbound_keys", Rt)
      }
    }
    var Zp = ht(707);

    function yp(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Zp.k[tt]) || void 0 === ht ? void 0 : ht.toLowerCase()) && void 0 !== pt ? pt : String(tt)
    }
    class Np {
      constructor(tt, pt) {
        this.replay = tt, this.quitContext = pt, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(tt) {
        if (this.steps.has(tt)) return;
        const pt = performance.now();
        this.steps.set(tt, pt);
        const ht = yp(tt);
        this.quitContext.noteLoadStep(ht), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: ht,
          step_number: tt,
          ms_since_page_load: Math.round(pt),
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
        let tt = null,
          pt = null;
        for (const [Lt, Rt] of [...this.steps].sort(((tt, pt) => tt[1] - pt[1]))) null !== pt && (null === tt || Rt - pt > tt.ms) && (tt = {
          step: Lt,
          ms: Rt - pt
        }), pt = Rt;
        const ht = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: ht,
          slowest_load_step: null === tt ? null : yp(tt.step),
          slowest_load_step_ms: null === tt ? null : Math.round(tt.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var wp = ht(764);
    class xp {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(tt) {
        if (this.events++, 0 !== tt.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: pt,
            deltaY: ht
          } = tt;
          0 === pt || 0 === ht || tt.shiftKey || this.diagonals++, 0 !== ht && this.addPixelStep(Math.abs(ht))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(tt) {
        this.pixelEvents++, 0 === this.notch && tt >= 10 && (this.notch = tt), (tt >= 2 && tt === this.previousDelta || this.isWholeNotches(tt)) && this.mouseLikeEvents++, this.previousDelta = tt
      }
      isWholeNotches(tt) {
        if (0 === this.notch || tt < 10) return !1;
        const pt = tt > this.notch ? tt / this.notch : this.notch / tt;
        return Math.abs(pt - Math.round(pt)) < .02
      }
      decide() {
        const tt = this.pixelEvents >= 20,
          pt = this.sawPinchGesture || this.diagonals > 0,
          ht = this.sawPinchGesture || this.diagonals >= 3 || tt && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Lt = this.lineEvents >= 3 || tt && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return ht && this.lineEvents > 0 || Lt && pt ? "unknown" : ht ? "touchpad" : Lt ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Hp {
      constructor(tt) {
        this.replay = tt, this.classifier = new xp, this.listening = new AbortController
      }
      start() {
        const tt = (0, wp.d)();
        if ("touchOnly" === tt) return;
        const pt = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (tt => {
          this.settle(this.classifier.addWheel(tt))
        }), pt), "mouseOnly" === tt && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), pt)
      }
      settle(tt) {
        null !== tt && (this.listening.abort(), this.replay.setPointerDevice(tt))
      }
    }
    const Vp = ["keydown", "pointerdown", "touchstart"];

    function cp() {
      return performance.getEntriesByType("navigation")[0]
    }
    class zp {
      constructor(tt) {
        this.replay = tt, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(tt) {
            var pt;
            let ht = !1;
            const Lt = (pt, Lt, Rt) => {
              ht || (ht = !0, tt(pt, Lt, Rt))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (pt = PerformanceObserver.supportedEntryTypes) && void 0 !== pt && pt.includes("first-input")) {
              const tt = new PerformanceObserver((pt => {
                const [ht] = pt.getEntries();
                tt.disconnect(), Lt(ht.name, ht.startTime, !0)
              }));
              return void tt.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Rt = new AbortController,
              At = tt => {
                Rt.abort(), Lt(tt.type, tt.timeStamp, !1)
              };
            for (const bt of Vp) window.addEventListener(bt, At, {
              capture: !0,
              passive: !0,
              signal: Rt.signal
            })
          }(((tt, pt, ht) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", tt],
              ["ms_since_page_load", Math.round(pt)],
              ["buffered", ht]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(tt, pt) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", tt],
          ["ms_since_playable", Math.round(performance.now() - pt)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const tt = cp(),
          pt = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: tt ? Math.round(tt.responseStart) : null,
          first_contentful_paint_ms: pt ? Math.round(pt.startTime) : null,
          dom_content_loaded_ms: null !== tt && void 0 !== tt && tt.domContentLoadedEventEnd ? Math.round(tt.domContentLoadedEventEnd) : null,
          transfer_kb: tt ? Math.round(tt.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const ht = () => {
          var tt, pt;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (tt = null === (pt = cp()) || void 0 === pt ? void 0 : pt.loadEventStart) && void 0 !== tt ? tt : performance.now())
          })
        };
        "complete" === document.readyState ? ht() : window.addEventListener("load", ht, {
          once: !0
        })
      }
    }
    class ap {
      constructor(tt, pt) {
        this.replay = tt, this.quitContext = pt, this.settings = Up.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        ep.m.subscribe("purchaseStarted", (tt => {
          let {
            product: pt
          } = tt;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: pt
          })
        })), ep.m.subscribe("purchaseEnded", (tt => {
          let {
            outcome: pt
          } = tt;
          this.replay.capture("purchase_ended", {
            outcome: pt
          })
        })), ep.m.subscribe("adRequested", (tt => {
          let {
            adKind: pt,
            provider: ht
          } = tt;
          this.adRequest = {
            adKind: pt,
            provider: ht,
            atMs: performance.now()
          }
        })), ep.m.subscribe("appManagerUpdated|soundOnFromAd", (tt => {
          tt && null !== this.playingAd ? this.onAdFinished() : tt || null !== this.playingAd || this.onAdStarted()
        })), ep.m.subscribe("appManagerUpdated|clientEscMenuOptions", (tt => {
          Up.b.isApplyingDefaults ? this.settings = tt : this.onSettingsChanged(tt)
        }))
      }
      onAdStarted() {
        var tt, pt;
        const ht = performance.now(),
          Lt = null !== this.adRequest && ht - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.adKind) && void 0 !== tt ? tt : "unknown",
          provider: null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.provider) && void 0 !== pt ? pt : null,
          startedAtMs: ht
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, ht))
      }
      onAdFinished() {
        const tt = performance.now(),
          pt = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(tt), this.replay.capture("ad_finished", {
          ...this.adProperties(pt, tt),
          ad_ms: Math.round(tt - pt.startedAtMs)
        })
      }
      adProperties(tt, pt) {
        return {
          ad_kind: tt.ad_kind,
          provider: tt.provider,
          minutes_since_page_load: Math.floor(pt / 6e4),
          in_game: "inGame" === Up.b.get("gameState")
        }
      }
      onSettingsChanged(tt) {
        Object.assign(this.pendingSettings, function(tt, pt) {
          const ht = {};
          for (const Lt of Object.keys(pt)) tt[Lt] !== pt[Lt] && (ht[Lt] = pt[Lt]);
          return ht
        }(this.settings, tt)), this.settings = tt, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Ep(tt) {
      switch ((0, pp.w)(tt)) {
        case hp.b.DISCORD_GUILD:
          return "discord_guild";
        case hp.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, pp.H)(tt) ? "public" : "private"
      }
    }
    class Sp {
      constructor(tt) {
        this.replay = tt, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new zp(tt), this.leaves = new Fp({
          capture: (pt, ht, Lt) => {
            void 0 === Lt ? tt.capture(pt, ht) : tt.captureAt(pt, ht, Lt)
          },
          captureOnExit: (pt, ht, Lt) => {
            tt.captureOnExit(pt, ht, Lt)
          },
          onGameQuit: tt => {
            let {
              reasons: pt,
              properties: ht
            } = tt;
            const Lt = ht.game_name_with_variation;
            ep.m.bm("sessionReplayGameQuit", {
              reasons: pt,
              gameName: "string" === typeof Lt ? Lt : null
            })
          },
          isMenuOpen: rp.q,
          isJoinAbandoned: Op.g,
          now: () => performance.now()
        }), this.joinLoad = new Np(tt, this.leaves.quitContext), this.flows = function(tt, pt) {
          return new Xp(tt, pt, {
            now: () => performance.now(),
            isTouchScreen: () => Up.b.get("isTouchScreen"),
            getInputDevice: () => Up.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: tt => {
              ep.m.bm("sessionReplayStayProgress", tt)
            }
          })
        }(tt, this.leaves.quitContext), this.health = new op(tt, this.leaves.quitContext, this.flows)
      }
      start() {
        const tt = (0, fp.b)(),
          pt = new vp(this.replay);
        null !== tt && pt.start(tt), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const ht = Up.b.get("gameState");
        "inGame" === ht ? this.joinConnectedGame() : "loadingScreen" !== ht && "findingLobby" !== ht || this.leaves.joinStarted(), this.subscribeToGameFlow(), new ap(this.replay, this.leaves.quitContext).start(), new Hp(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, mp.F)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.ZY()
        }), 1e3), window.addEventListener("pagehide", (() => {
          pt.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (tt => {
          tt.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const tt = tt => {
          var pt, ht;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(tt.timeStamp), this.flows.input();
          const Lt = null !== (pt = null === (ht = this.flows.stay) || void 0 === ht ? void 0 : ht.playableAtMs) && void 0 !== pt ? pt : null;
          this.pageEvents.firstInGameInputSent || null === Lt || this.pageEvents.onFirstInGameInput(tt.type, Lt)
        };
        for (const pt of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(pt, tt, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        ep.m.subscribe("joinedGame", (tt => {
          let {
            gameNameWithVariation: pt,
            lobbyName: ht
          } = tt;
          (0, Op.g)() || this.onJoinedGame(pt, ht)
        })), ep.m.subscribe("leaveGame", (() => {
          var tt, pt;
          const ht = null !== (tt = null === (pt = this.flows.stay) || void 0 === pt ? void 0 : pt.name) && void 0 !== tt ? tt : null;
          this.onLeftGame(), this.leaves.gameLeft(ht)
        })), ep.m.subscribe("replayViewer|replayLoaded", (() => {
          const tt = this.flows.stay;
          null !== tt && (this.onLeftGame(), this.leaves.gameReplayOpened(tt.name))
        })), ep.m.subscribe("matchmakeAndPlayStepCompleted", (tt => {
          let {
            step: pt
          } = tt;
          this.joinLoad.stepCompleted(pt)
        })), ep.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), ep.m.subscribe("joinFailed", (tt => {
          let {
            step: pt,
            severity: ht
          } = tt;
          this.leaves.joinFailed({
            step: pt,
            severity: ht,
            game_name_with_variation: (0, kp.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), ep.m.subscribe("kickedForAfk", (() => {
          var tt, pt;
          this.leaves.kickedForAfk(null !== (tt = null === (pt = this.flows.stay) || void 0 === pt ? void 0 : pt.name) && void 0 !== tt ? tt : null)
        })), ep.m.subscribe("unwantedLeftGame", (tt => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: tt.reason,
            can_reconnect: tt.canReconnect,
            automatically_reconnect: tt.automaticallyReconnect,
            requires_refresh: tt.requiresRefresh
          })
        })), ep.m.subscribe("appManagerUpdated|gameState", (tt => {
          "loadingScreen" === tt ? this.leaves.joinStarted() : "findingLobby" === tt ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Up.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === tt ? this.onPlayable() : "landingPage" === tt && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), ep.m.subscribe("appManagerUpdated|gameEntrySource", (tt => {
          "autoReconnect" !== tt && "manualReconnect" !== tt || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === tt
          })
        })), ep.m.subscribe("sessionReplayPlayerKill", (tt => {
          let {
            killstreak: pt
          } = tt;
          this.replay.capture("player_kill", {
            killstreak: pt
          })
        }))
      }
      onPlayable() {
        (0, Op.g)() || (0, kp.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, kp.e)()) return;
        const {
          gameNameWithVariation: tt,
          lobbyName: pt
        } = (0, kp.d)();
        null !== tt && null !== pt ? this.onJoinedGame(tt, pt) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(tt, pt) {
        this.replay.takeFullSnapshot();
        const ht = (0, pp.H)(pt),
          Lt = Up.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, tt, "autoReconnect" === Lt || "manualReconnect" === Lt), "inGame" === Up.b.get("gameState") && this.flows.gamePlayable();
        const Rt = Tp.clientSidePartyStateManager.getPartyInformation(),
          At = {
            game_name: (0, Lp.gc)(tt),
            game_name_with_variation: tt,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Rp.e)(tt, ht),
            is_custom_game: (0, Ap.j)(tt),
            lobby_type: Ep(pt),
            in_party: null !== Rt,
            party_size: null === Rt ? 0 : Rt.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(tt, At), this.replay.capture("game_joined", {
          ...At,
          entry_source: Lt
        }), this.replay.capture("$screen", {
          $screen_name: At.is_custom_game ? `custom: ${At.game_analytics_id}` : At.game_name
        }), this.subscribeToDeaths(tt)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const tt = this.flows.stay;
        null !== tt && (this.replay.capture("game_left", {
          game_name_with_variation: tt.name,
          duration_ms: Date.now() - tt.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(tt) {
        this.unsubscribeDeaths();
        let pt = !0;
        this.unsubscribeDeaths = Gp.gameBridge.subscribe("localPlayerAliveSet", (ht => {
          const Rt = pt && !ht;
          if (pt = ht, Rt) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [pt, ht, Rt] = Gp.gameBridge.lookup("localPos", null), At = {
              x: Math.round(pt),
              y: Math.round(ht),
              z: Math.round(Rt)
            }, bt = this.flows.stay, Ut = null === bt ? {} : {
              death_number: ++bt.deaths,
              seconds_since_join: Math.round((Date.now() - bt.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...At,
              game_name_with_variation: tt,
              ...Ut
            }), this.replay.addReplayMarker(Lt.n.death, At)
          }
        }))
      }
      ZY() {
        this.health.attachToRender();
        const tt = performance.now(),
          pt = tt - this.lastTickMs,
          ht = pt <= 5e3,
          Rt = this.flows.stay;
        if (null !== Rt && null !== Rt.playableAtMs && !document.hidden && ht && Rt.visiblePlayedMs < 6e4 && (Rt.visiblePlayedMs += pt, Rt.visiblePlayedMs >= 6e4)) {
          const pt = Math.round(tt);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Rt.name,
            ms_since_page_load: pt,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: pt
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Pm();
        const At = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(At && ht && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / pt : null);
        const bt = At ? bp.e.getLastColyseusPingMs() : null;
        var Ut;
        (null !== bt && this.replay.addPingSample(bt), this.framesThisTick = 0, this.lastTickMs = tt, this.ticks++, this.ticks % 2 === 0) && (At && (this.inputSinceActiveMarker || !0 === (null === (Ut = (0, fp.b)()) || void 0 === Ut ? void 0 : Ut.isHeld())) && this.replay.addReplayMarker(Lt.n.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Jp = ht(44293),
      th = ht(1434),
      ph = ht(1429),
      hh = ht(44301),
      Lh = ht(44373);

    function Rh(tt) {
      return tt.map((tt => {
        let {
          event: pt
        } = tt;
        return pt.uuid
      }))
    }

    function Ah(tt) {
      return tt.length + 64
    }
    async function bh() {
      return new Response("{}")
    }

    function Uh(tt, pt, ht, Lt) {
      return hh.e.fetch(tt, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: pt,
        signal: (0, th.t)(3e4)
      }, ht, void 0, Lt)
    }
    class Gh {
      constructor(tt) {
        var pt, ht, Lt, Rt;
        let At = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = tt, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (pt = At.url) && void 0 !== pt ? pt : `${ph.clientSideServerUrls.indexUrl}${Jp.m}`, this.post = null !== (ht = At.post) && void 0 !== ht ? ht : Uh, this.isHidden = null !== (Lt = At.isHidden) && void 0 !== Lt ? Lt : () => "hidden" === document.visibilityState, this.journal = null !== (Rt = At.journal) && void 0 !== Rt ? Rt : null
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
      add(tt) {
        var pt;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const ht = function(tt) {
            const pt = {
              ...tt.properties
            };
            return void 0 !== tt.$set && (pt.$set = {
              ...tt.properties.$set,
              ...tt.$set
            }), void 0 !== tt.$set_once && (pt.$set_once = {
              ...tt.$set_once,
              ...tt.properties.$set_once
            }), void 0 !== tt.$unset && (pt.$unset = tt.$unset), {
              uuid: tt.uuid,
              event: tt.event,
              timestampMs: tt.timestamp.getTime(),
              properties: JSON.stringify(pt)
            }
          }(tt),
          Lt = (0, hh.i)(JSON.stringify(ht));
        ht.properties.length > Jp.k || ht.event.length > Jp.j || Ah(this.uploadToken) + Lt > Jp.d ? console.warn(`Session replay timeline event ${ht.event.slice(0,Jp.j)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: ht,
          bytes: Lt,
          attempts: 0
        }), null === (pt = this.journal) || void 0 === pt || pt.timelineQueued(ht), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((tt, pt) => tt.event.timestampMs - pt.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const tt = this.takeBatch();
          this.refusedTokens.has(tt.uploadToken) ? this.settle(tt, tt.events) : this.send(tt, this.unloading || this.isHidden())
        }
      }
      settle(tt, pt) {
        var ht;
        tt.journalled && pt.length > 0 && (null === (ht = this.journal) || void 0 === ht || ht.timelineSettled(Rh(pt)))
      }
      rejournal(tt, pt) {
        if (!tt.journalled) {
          tt.journalled = !0;
          for (const {
              event: tt
            }
            of pt) {
            var ht;
            null === (ht = this.journal) || void 0 === ht || ht.timelineQueued(tt)
          }
        }
      }
      trimToCap() {
        var tt;
        let pt = this.retries.length + this.queue.length - 1e3;
        if (pt <= 0) return void(this.overflowWarned = !1);
        const ht = Math.min(pt, this.retries.length),
          Lt = this.retries.splice(0, ht);
        pt -= ht, Lt.push(...this.queue.splice(0, pt)), null === (tt = this.journal) || void 0 === tt || tt.timelineSettled(Rh(Lt)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const tt = this.queue.shift(),
          pt = [tt];
        let ht = Ah(tt.uploadToken) + tt.bytes;
        for (; this.queue.length > 0 && pt.length < Jp.h && this.queue[0].uploadToken === tt.uploadToken && ht + this.queue[0].bytes <= 32768;) {
          const tt = this.queue.shift();
          pt.push(tt), ht += tt.bytes
        }
        return {
          uploadToken: tt.uploadToken,
          events: pt,
          journalled: !0
        }
      }
      async send(tt, pt) {
        const ht = await this.sendOnce(tt, pt ? pt => {
          pt ? (this.settle(tt, tt.events), tt.journalled = !1) : this.rejournal(tt, tt.events)
        } : void 0);
        if ("refused" === ht && this.refusedTokens.add(tt.uploadToken), "retryLater" !== ht) return void this.settle(tt, tt.events);
        const Lt = [],
          Rt = [];
        for (const At of tt.events)(++At.attempts < 3 ? Lt : Rt).push(At);
        Rt.length > 0 && (this.settle(tt, Rt), console.error(`Session replay timeline: dropped ${Rt.length} events after 3 attempts.`)), this.rejournal(tt, Lt), this.retries.push(...Lt), this.trimToCap()
      }
      async sendOnce(tt, pt) {
        const ht = {
            uploadToken: tt.uploadToken,
            sentAtMs: Date.now(),
            events: tt.events.map((tt => tt.event))
          },
          Lt = JSON.stringify(ht);
        let Rt, At;
        try {
          Rt = await this.post(this.url, Lt, (0, hh.i)(Lt), pt), At = await (0, Lh.e)(Rt)
        } catch (bt) {
          return console.warn("Session replay timeline upload failed.", bt), "retryLater"
        }
        return "dropped" === At.outcome ? console.error(`Session replay timeline upload failed with ${Rt.status}; dropped ${tt.events.length} events.`) : "refused" === At.outcome && console.warn(`Session replay timeline refused: ${At.reason}; dropping this recording's events.`), At.outcome
      }
    }
    var eh = ht(44270),
      kh = ht(6677),
      mh = ht(1532);
    class Th {
      constructor(tt) {
        var pt;
        this.tags = new tp, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new bt(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: ht
        } = tt;
        this.onDomBatch = tt.onDomBatch;
        const Ut = null !== tt.onDomBatch;
        Ut && this.patchRecorder(), this.timeline = new Gh(ht.uploadToken, tt.dryRun ? {
            post: bh
          } : {
            journal: tt.timelineJournal
          }), this.timeline.start(),
          function(tt) {
            const pt = {
                supportedCompression: [Rt.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              ht = window;
            ht._POSTHOG_REMOTE_CONFIG = {
              ...ht._POSTHOG_REMOTE_CONFIG,
              [tt]: {
                config: pt
              }
            }
          }(tt.posthog.projectApiKey), Rt.f.init(tt.posthog.projectApiKey, nt({
            apiHost: tt.posthog.apiHost,
            recordingId: ht.recordingId,
            recordDom: Ut,
            ownOrigins: [window.location.origin, new URL(ph.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: ht.anonymised,
            showsChat: (0, Lt.E)(ht),
            allowAutomatedBrowsers: (0, kh.e)((0, kh.i)(), !1),
            onTimelineEvent: tt => {
              this.timeline.add(tt), "$pageview" === tt.event && tt.properties.$current_url && this.addReplayMarker("$pageview", {
                href: tt.properties.$current_url
              })
            },
            onDomBatch: tt => {
              this.takeDomBatch(tt)
            }
          })), Ut && Rt.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = ht.recordingId, Rt.f.onSessionId((tt => {
            tt !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${tt} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(tt, pt) {
            const {
              recording: ht
            } = tt, Lt = {
              ...ht.tags,
              site_used: yt.siteUsed,
              subsite_used: null !== yt.subsiteUsed && void 0 !== yt.subsiteUsed ? yt.subsiteUsed : "",
              is_iframed: yt.isIframed,
              entry_path: location.pathname,
              ...Nt(),
              ...xt(ht, pt),
              client_build: Zt.b
            };
            Rt.f.register(Lt), null !== tt.videoStatus && Rt.f.register({
              replay_video_status: tt.videoStatus
            }), Rt.f.setPersonProperties(Lt, {
              ...Ht("initial_", Lt),
              ...wt(ht)
            })
          }(tt, Ut),
          function(tt) {
            if (tt) return;
            const pt = tt => {
                Rt.f.register({
                  replay_visit_key: (0, ct.g)(tt)
                })
              },
              ht = (0, Vt.peekVisitSessionId)();
            null !== ht && pt(ht), (0, Vt.onVisitStarted)(pt)
          }(ht.anonymised), this.fpsMonitor = new At.d({
            onEpisodeStarted: tt => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(tt)
              }), ep.m.bm("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: tt => {
              this.capture("low_fps_episode", {
                duration_ms: tt.durationMs,
                min_fps: tt.minFps,
                avg_fps: tt.avgFps
              }), ep.m.bm("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new St({
            dashboardHost: null !== (pt = tt.posthog.dashboardHost) && void 0 !== pt ? pt : tt.posthog.apiHost,
            recordingId: ht.recordingId,
            getSessionId: () => Rt.f.get_session_id(),
            domRecorded: Ut,
            captureError: (tt, pt) => {
              this.captureClientError("logged", tt, pt)
            }
          }), (0, mh.annotateLoggedErrors)(((tt, pt) => this.errorLogLink.annotate(tt, pt))), new Sp(this).start()
      }
      capture(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Rt.f.capture(tt, pt)
      }
      captureAt(tt, pt, ht) {
        Rt.f.capture(tt, pt, {
          timestamp: new Date(ht)
        })
      }
      captureOnExit(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Rt.f.capture(tt, pt, {
          timestamp: new Date(ht)
        })
      }
      captureClientError(tt, pt, ht) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: tt,
          message: ot(pt).slice(0, 300),
          source: null,
          error_name: null,
          ...ht
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const tt = performance.now() + 1500,
          pt = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= tt) && clearInterval(pt)
          }), 100)
      }
      setVideoStatus(tt, pt) {
        Rt.f.register({
          replay_video_status: tt
        });
        const ht = "stopped_cellular" === tt ? "cellular" : "stopped_error" === tt ? "error" : null;
        null !== ht ? (this.capture("replay_video_stopped", {
          reason: ht,
          detail: null === pt ? null : ot(pt).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: ht
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(tt, pt) {
        this.heldMarkers.add(Lt.n.videoPaused, {
          paused: tt,
          grabMs: Math.round(10 * pt) / 10
        })
      }
      stopDomRecording() {
        Rt.f.stopSessionRecording(), Rt.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Rt.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(tt) {
        null !== this.onDomBatch ? this.onDomBatch(tt) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var tt;
        return !(null === (tt = Rt.f.sessionRecording) || void 0 === tt || !tt.started) && (vt().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const tt = vt().rrwebPlugins,
            pt = tt.getRecordConsolePlugin;
          tt.getRecordConsolePlugin = () => pt({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const tt = vt().rrweb.record,
          pt = tt.takeFullSnapshot;
        tt.takeFullSnapshot = tt => {
          pt(tt), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Lt.n.clock, {
          epochMs: (0, eh.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(tt, pt) {
        this.clockMarked && tt % pt !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(tt) {
        var pt, ht;
        let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Rt.f.sessionRecordingStarted()) && null !== (pt = null === (ht = Rt.f.sessionRecording) || void 0 === ht ? void 0 : ht.tryAddCustomEvent(tt, Lt)) && void 0 !== pt && pt
      }
      gameJoined(tt, pt) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(pt), Rt.f.register(pt), this.firstGameJoined || (this.firstGameJoined = !0, Rt.f.setPersonProperties(void 0, {
          first_game_ever: pt.game_name,
          first_game_ever_with_variation: pt.game_name_with_variation,
          first_game_ever_analytics_id: pt.game_analytics_id
        })), this.tags.gameJoined(tt, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(tt) {
        this.tags.setFlag(tt) && this.updateTags()
      }
      addHitch(tt) {
        this.tags.addHitch(tt) && this.updateTags()
      }
      setSessionProperties(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Rt.f.register(tt), pt && Rt.f.setPersonProperties(tt)
      }
      addPingSample(tt) {
        this.tags.addPingSample(tt) && this.updateTags()
      }
      addFpsSample(tt) {
        this.fpsMonitor.addSample(tt, Date.now());
        const pt = this.fpsMonitor.getTags();
        null !== pt && (this.tags.setFpsTags(pt), this.updateTags())
      }
      addUnboundKeyPresses(tt) {
        this.tags.addUnboundKeyPresses(tt), this.updateTags()
      }
      setPointerDevice(tt) {
        this.tags.setPointerDevice(tt) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const tt = this.tags.toProperties(),
          pt = JSON.stringify(tt);
        pt !== this.lastTagsJson && (this.lastTagsJson = pt, Rt.f.register(tt), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Rt.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const tt of this.gameContextKeys) Rt.f.unregister(tt);
        this.gameContextKeys = []
      }
    }
  },
  44270: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    const Lt = 20;
    let Rt = Date.now() - performance.now();

    function At() {
      const tt = performance.now(),
        pt = Date.now();
      return Math.abs(pt - (tt + Rt)) > Lt && (Rt = pt - tt), tt + Rt
    }
  },
  44301: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      e: () => bt,
      i: () => At
    });
    var Lt = ht(2052);
    const Rt = 32768;

    function At(tt) {
      return (new TextEncoder).encode(tt).byteLength
    }
    const bt = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(tt, pt, ht, Rt, At) {
        if (this.inFlightBytes + ht > 49152) return await fetch(tt, pt);
        this.inFlightBytes += ht, this.countLabel(Rt, 1), null === At || void 0 === At || At(!0);
        const bt = () => {
          this.inFlightBytes -= ht, this.countLabel(Rt, -1)
        };
        let Ut;
        try {
          Ut = await fetch(tt, {
            ...pt,
            keepalive: !0
          })
        } catch (et) {
          var Gt;
          if (bt(), null !== (Gt = pt.signal) && void 0 !== Gt && Gt.aborted || (0, Lt.c)()) throw et;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", et), null === At || void 0 === At || At(!1), await fetch(tt, pt)
        }
        return bt(), Ut
      }
      isInFlight(tt) {
        var pt;
        return (null !== (pt = this.inFlightLabels.get(tt)) && void 0 !== pt ? pt : 0) > 0
      }
      sendBeacon(tt, pt) {
        const ht = At(pt);
        return !(this.inFlightBytes + ht > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([pt], {
          type: "text/plain"
        })), ht)
      }
      sendUploadBeacon(tt, pt, ht) {
        return !(this.inFlightBytes + ht > 40960) && this.beaconSent(navigator.sendBeacon(tt, pt), ht)
      }
      countLabel(tt, pt) {
        var ht;
        void 0 !== tt && this.inFlightLabels.set(tt, (null !== (ht = this.inFlightLabels.get(tt)) && void 0 !== ht ? ht : 0) + pt)
      }
      beaconSent(tt, pt) {
        return tt && (this.inFlightBytes += pt, setTimeout((() => {
          this.inFlightBytes -= pt
        }), 1e4)), tt
      }
    }
  },
  44373: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      e: () => Ut,
      f: () => bt
    });
    var Lt = ht(44301),
      Rt = ht(1434);
    const At = 3e4;

    function bt(tt, pt, ht, Rt) {
      const At = (0, Lt.i)(JSON.stringify({
          uploadToken: tt,
          sentAtMs: Rt,
          events: []
        })),
        bt = [];
      let Ut = [],
        Gt = At;
      for (const et of pt) {
        const pt = (0, Lt.i)(JSON.stringify(et)) + 1;
        Ut.length > 0 && (Ut.length >= ht.maxEvents || Gt + pt > ht.maxBodyBytes) && (bt.push({
          uploadToken: tt,
          sentAtMs: Rt,
          events: Ut
        }), Ut = [], Gt = At), Ut.push(et), Gt += pt
      }
      return Ut.length > 0 && bt.push({
        uploadToken: tt,
        sentAtMs: Rt,
        events: Ut
      }), bt
    }
    async function Ut(tt) {
      if (!tt.ok) return {
        outcome: 408 === tt.status || 429 === tt.status || tt.status >= 500 ? "retryLater" : "dropped"
      };
      const pt = await tt.json();
      return "rejected" in pt ? {
        outcome: pt.retryable ? "retryLater" : "refused",
        reason: pt.reason
      } : {
        outcome: "sent"
      }
    }
    async function Gt(tt, pt, ht) {
      const Lt = (0, Rt.t)(At);
      try {
        const At = await fetch(tt, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(pt),
            signal: void 0 === ht ? Lt : (0, Rt.j)([Lt, ht])
          }),
          {
            outcome: bt,
            reason: Gt
          } = await Ut(At);
        return "refused" === bt || "dropped" === bt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gt&&void 0!==Gt?Gt:At.status}`), bt) : "sent" === bt ? "uploaded" : "retryLater"
      } catch (bt) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", bt), "retryLater"
      }
    }
  },
  44293: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At,
      j: () => bt,
      k: () => Ut,
      m: () => Lt
    });
    const Lt = "/index/replay/timeline",
      Rt = 102400,
      At = 100,
      bt = 64,
      Ut = 32768
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);