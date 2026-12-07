export const id = 68;
export const ids = [68];
export const modules = {
  43688: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ReplayPostHog: () => rQ
    });
    var Yb = Qb(4793),
      Vb = Qb(43697),
      Hb = Qb(43672);
    class Sb {
      constructor(bb) {
        this.replay = bb, this.unsent = []
      }
      add(bb, Lb) {
        this.unsent.push({
          tag: bb,
          payload: Lb
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const rb = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      fb = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      mb = "redacted",
      Ab = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Fb = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      wb = /\/play\//i,
      Xb = /lobby|party/i;

    function Gb(bb) {
      try {
        return decodeURIComponent(bb)
      } catch {
        return null
      }
    }

    function Tb(bb) {
      const Lb = bb.includes("%") ? Gb(bb) : null;
      if (null === Lb || Lb === bb) return bb;
      let Qb = kb(`?${Lb}`).slice(1);
      return Qb === Lb && (Qb = Tb(Lb)), Qb === Lb ? bb : encodeURIComponent(Qb)
    }

    function kb(bb) {
      return bb.includes("=") || wb.test(bb) ? bb.replace(Ab, ((bb, Lb, Qb, Yb) => {
        var Vb;
        const Hb = (null !== (Vb = Gb(Qb)) && void 0 !== Vb ? Vb : Qb).toLowerCase();
        if (rb.has(Hb)) return `${Lb}${Qb}=${mb}`;
        if (fb.has(Hb) && "" !== Yb) return `${Lb}${Qb}=<masked>`;
        const Sb = Tb(Yb);
        return Sb === Yb ? bb : `${Lb}${Qb}=${Sb}`
      })).replace(Fb, `$1${mb}`) : bb
    }
    const ib = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ab(bb, Lb) {
      return ib.has(bb.toLowerCase()) ? kb(Lb) : Lb
    }

    function lb(bb) {
      return Xb.test(bb) ? mb : kb(bb)
    }

    function Nb(bb) {
      if (bb)
        for (const [Lb, Qb] of Object.entries(bb)) "string" === typeof Qb && (bb[Lb] = kb(Qb))
    }

    function sb(bb) {
      var Lb;
      Array.isArray(bb.payload) && (bb.payload = (Lb = bb.payload).some((bb => "string" === typeof bb && Xb.test(bb))) ? [JSON.stringify(mb)] : Lb.map((bb => "string" === typeof bb ? kb(bb) : bb))), Array.isArray(bb.trace) && (bb.trace = bb.trace.map((bb => "string" === typeof bb ? kb(bb) : bb)))
    }

    function xb(bb) {
      if (null === bb) return null;
      const Lb = bb.properties.$snapshot_data;
      return Nb(bb.properties), Nb(bb.properties.$set), Nb(bb.properties.$set_once), Nb(bb.$set), Nb(bb.$set_once),
        function(bb) {
          if (Array.isArray(bb))
            for (const Lb of bb) {
              const bb = null === Lb || void 0 === Lb ? void 0 : Lb.data;
              if (!bb || "object" !== typeof bb) continue;
              "string" === typeof bb.href && (bb.href = kb(bb.href));
              const Qb = bb.payload;
              Qb && "object" === typeof Qb && (Lb.type === Yb.b.Plugin && "string" === typeof bb.plugin && bb.plugin.includes("console") ? sb(Qb) : Nb(Qb))
            }
        }(Lb), bb
    }
    const zb = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Pb = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      gb = new Set(["data-pad-key", "data-pad-repeat"]),
      Jb = new Set(["href", "src", "srcset", "xlink:href"]),
      eb = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Kb = "img, picture, video";

    function pb(bb, Lb, Qb) {
      const Yb = bb.toLowerCase();
      return "style" === Yb ? Lb.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Jb.has(Yb) && "A" !== Qb.tagName ? ab(bb, Lb) : zb.has(Yb) || Pb.has(Yb) || Yb.startsWith("data-pad-") && !gb.has(Yb) ? Lb : Lb.replace(/\S/g, "*")
    }

    function Mb(bb) {
      if (!/^(https?:\/\/|\/)/i.test(bb)) return bb;
      let Lb;
      try {
        Lb = new URL(bb, "https://bloxd.invalid")
      } catch {
        return bb
      }
      const [Qb = "", ...Yb] = Lb.pathname.split("/").slice(1), Vb = `/${Qb}${Yb.some((bb=>""!==bb))?"/*":""}`;
      return bb.startsWith("/") ? Vb : `${Lb.origin}${Vb}`
    }

    function ob(bb) {
      if (bb)
        for (const [Lb, Qb] of Object.entries(bb)) eb.has(Lb) ? delete bb[Lb] : "string" === typeof Qb && (bb[Lb] = Mb(Qb))
    }

    function jb(bb) {
      ! function(bb) {
        if (Array.isArray(bb))
          for (const Lb of bb) {
            const bb = null === Lb || void 0 === Lb ? void 0 : Lb.data;
            bb && "object" === typeof bb && ("string" === typeof bb.href && (bb.href = Mb(bb.href)), bb.payload && "object" === typeof bb.payload && ob(bb.payload))
          }
      }(bb.properties.$snapshot_data), ob(bb.properties), "$screen" === bb.event && String(bb.properties.$screen_name).startsWith("custom: ") && (bb.properties.$screen_name = `custom: ${String(bb.properties.game_analytics_id)}`), ob(bb.properties.$set), ob(bb.properties.$set_once), ob(bb.$set), ob(bb.$set_once)
    }
    const Ib = Yb.h.map((bb => `.${bb}`)).join(", "),
      Eb = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Ob = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Bb(bb, Lb) {
      return null !== Lb && void 0 !== Lb && Lb.closest(Ib) ? bb : bb.replace(/\S/g, "*")
    }

    function hb(bb) {
      const Lb = function(bb) {
        return bb.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Eb, Kb].join(", "),
            maskTextSelector: "*",
            maskTextFn: bb.showsChat ? Bb : null,
            maskAttributeFn: pb
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Eb, (Lb = bb.ownOrigins, `img[src^="http"]${Lb.map((bb=>`:not([src^="${bb}/"])`)).join("")}`)].join(", "),
            maskTextSelector: bb.showsChat ? Ob : `${Ob}, ${Ib}`,
            maskAttributeFn: ab
          }
        };
        var Lb
      }(bb);
      return {
        api_host: bb.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: bb.recordingId,
          isIdentifiedID: !1,
          sessionID: bb.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...fb],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: bb.allowAutomatedBrowsers,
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
        enable_recording_console_log: Lb.enable_recording_console_log,
        before_send: Lb => {
          const Qb = xb(Lb);
          return null === Qb || (bb.anonymised && jb(Qb), "$snapshot" === Qb.event ? function(bb, Lb) {
            const {
              $snapshot_data: Qb,
              $window_id: Yb
            } = bb.properties;
            try {
              Lb({
                windowId: Yb,
                events: Qb
              })
            } catch (Vb) {
              console.error("Session replay couldn't take a page recording batch.", Vb)
            }
          }(Qb, bb.onDomBatch) : bb.onTimelineEvent(Qb)), null
        },
        disable_session_recording: !bb.recordDom,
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
          ...Lb.session_recording
        }
      }
    }

    function tb() {
      return window.__PosthogExtensions__
    }
    var Cb = Qb(753),
      qb = Qb(810);

    function ub() {
      var bb;
      const Lb = navigator,
        Qb = new Date;
      return {
        local_hour: Qb.getHours(),
        local_weekday: Qb.getDay(),
        ...Lb.hardwareConcurrency ? {
          cpu_cores: Lb.hardwareConcurrency
        } : {},
        ...Lb.deviceMemory ? {
          device_memory_gb: Lb.deviceMemory
        } : {},
        ...null !== (bb = Lb.connection) && void 0 !== bb && bb.effectiveType ? {
          network_type: Lb.connection.effectiveType
        } : {}
      }
    }

    function cb(bb) {
      var Lb;
      const Qb = bb.tags;
      return {
        panel_entry_reason: null !== (Lb = Qb.recording_reason) && void 0 !== Lb ? Lb : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Qb.sample_rate ? {} : {
          panel_entry_sample_rate: Qb.sample_rate
        }
      }
    }

    function yb(bb, Lb) {
      return {
        recording_id: bb.recordingId,
        recording_scopes: bb.scopes.join(","),
        dom_recorded: Lb
      }
    }

    function Wb(bb, Lb) {
      const Qb = {};
      for (const [Yb, Vb] of Object.entries(Lb)) Qb[`${bb}${Yb}`] = Vb;
      return Qb
    }
    var Db = Qb(1066),
      Ub = Qb(6351);
    class Zb {
      constructor(bb) {
        this.options = bb, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(bb, Lb) {
        this.evictExpired(bb, Lb);
        let Qb = this.buckets.get(bb);
        var Yb, Vb;
        (void 0 === Qb || Lb - Qb.startMs >= this.options.windowMs) && (Qb = {
          startMs: Lb,
          count: 0,
          suppressed: null !== (Yb = null === (Vb = Qb) || void 0 === Vb ? void 0 : Vb.suppressed) && void 0 !== Yb ? Yb : 0
        }, this.buckets.set(bb, Qb));
        if (Qb.count >= this.options.maxPerWindow) return Qb.suppressed++, null;
        Qb.count++;
        const Hb = Qb.suppressed;
        return Qb.suppressed = 0, Hb
      }
      evictExpired(bb, Lb) {
        if (!(Lb - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Lb;
          for (const [Qb, Yb] of this.buckets) {
            const Vb = (Lb - Yb.startMs) / this.options.windowMs;
            Qb !== bb && Vb >= (0 === Yb.suppressed ? 1 : 10) && this.buckets.delete(Qb)
          }
        }
      }
    }

    function nb(bb, Lb, Qb) {
      const Yb = new URL(bb);
      return Yb.pathname = `${Yb.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Lb)}`, Yb.searchParams.set("timestamp", String(Math.round(Qb - 5e3))), Yb.toString()
    }
    class vb {
      constructor(bb) {
        this.options = bb, this.throttle = new Zb({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(bb, Lb) {
        const Qb = Date.now(),
          Yb = this.throttle.allow("logged", Qb);
        var Vb;
        null !== Yb && this.options.captureError(bb.message || bb.name, {
          error_name: bb.name || null,
          error_fingerprint: null !== (Vb = Lb.fingerprint) && void 0 !== Vb ? Vb : null,
          suppressed_since_last: Yb
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: nb(this.options.dashboardHost, this.options.getSessionId(), Qb)
          } : {}
        }
      }
    }

    function Rb(bb) {
      return bb < 50 ? "<50" : bb < 100 ? "50-100" : bb < 200 ? "100-200" : bb < 400 ? "200-400" : "400+"
    }
    class db {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(bb, Lb) {
        this.gamesJoined.includes(bb) || this.gamesJoined.push(bb), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Lb,
          leftAtMs: null
        })
      }
      gameLeft(bb) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = bb)
      }
      setFlag(bb) {
        return !this.flags.has(bb) && (this.flags.add(bb), !0)
      }
      setFpsTags(bb) {
        this.fpsTags = bb
      }
      addHitch(bb) {
        return !(bb <= this.maxHitchMs) && (this.maxHitchMs = bb, !0)
      }
      addPingSample(bb) {
        const Lb = this.pingTags();
        this.pingSumMs += bb, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, bb);
        const Qb = this.pingTags();
        return (null === Lb || void 0 === Lb ? void 0 : Lb.ping_avg_bucket) !== (null === Qb || void 0 === Qb ? void 0 : Qb.ping_avg_bucket) || (null === Lb || void 0 === Lb ? void 0 : Lb.ping_max_bucket) !== (null === Qb || void 0 === Qb ? void 0 : Qb.ping_max_bucket)
      }
      addUnboundKeyPresses(bb) {
        for (const [Qb, Yb] of bb) {
          var Lb;
          this.unboundKeyPresses.set(Qb, (null !== (Lb = this.unboundKeyPresses.get(Qb)) && void 0 !== Lb ? Lb : 0) + Yb)
        }
      }
      toProperties() {
        var bb;
        let Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (bb = this.gamesJoined[0]) && void 0 !== bb ? bb : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Lb),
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
        let bb = 0,
          Lb = "",
          Qb = 0;
        for (const [Yb, Vb] of this.unboundKeyPresses) bb += Vb, (Vb > Qb || Vb === Qb && Yb < Lb) && (Lb = Yb, Qb = Vb);
        return {
          unbound_key_presses: bb,
          top_unbound_key: Lb
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Rb(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Rb(this.maxPingMs)
        }
      }
      isQuickQuit(bb) {
        var Lb;
        if (null === this.firstGame) return !1;
        const Qb = null !== (Lb = this.firstGame.leftAtMs) && void 0 !== Lb ? Lb : bb;
        return null !== Qb && Qb - this.firstGame.joinedAtMs < Yb.m
      }
    }
    var bL = Qb(424),
      LL = Qb(765),
      QL = Qb(445),
      YL = Qb(1360),
      VL = Qb(760),
      HL = Qb(4819),
      SL = Qb(23),
      rL = Qb(2415),
      fL = Qb(30),
      mL = Qb(1676),
      AL = Qb(1589),
      FL = Qb(1875),
      wL = Qb(2742),
      XL = Qb(2025),
      GL = Qb(43662),
      TL = Qb(111),
      kL = Qb(43654),
      iL = Qb(1611);
    class aL {
      constructor(bb, Lb, Qb) {
        this.replay = bb, this.quitContext = Lb, this.flows = Qb, this.errorThrottle = new Zb({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Zb({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (bb => {
            const Lb = bb.error;
            this.captureError("error", bb.message, bb.filename ? `${bb.filename}:${bb.lineno}:${bb.colno}` : null, Lb instanceof Error ? Lb.name : null, (0, kL.c)(bb))
          })), window.addEventListener("unhandledrejection", (bb => {
            const Lb = bb.reason;
            this.captureError("unhandled_rejection", Lb instanceof Error ? Lb.message : String(Lb), null, Lb instanceof Error ? Lb.name : null, (0, kL.c)(bb))
          })), fL.i.subscribe("unrecoverableError", (bb => {
            this.captureError("unrecoverable", bb, null, null, !0)
          })),
          function(bb) {
            var Lb, Qb;
            if ("undefined" === typeof PerformanceObserver || null === (Lb = null === (Qb = PerformanceObserver.supportedEntryTypes) || void 0 === Qb ? void 0 : Qb.includes("long-animation-frame")) || void 0 === Lb || !Lb) return;
            let Yb = null;
            new PerformanceObserver((Lb => {
              for (const Hb of Lb.getEntries()) {
                var Qb, Vb;
                const Lb = Hb,
                  Sb = !(null !== Yb && Lb.startTime - Yb.endMs < 50) || Lb.duration >= 3 * (null !== (Qb = null === (Vb = Yb) || void 0 === Vb ? void 0 : Vb.durationMs) && void 0 !== Qb ? Qb : 0);
                Yb = {
                  endMs: Lb.startTime + Lb.duration,
                  durationMs: Lb.duration
                }, !document.hidden && Lb.duration >= 100 && Sb && bb({
                  frameMs: Lb.duration,
                  mainThreadMs: (0, iL.k)(Lb)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((bb => {
            this.onFrameHitch(bb)
          }))
      }
      attachToRender() {
        var bb;
        if (this.attachedToRender) return;
        const Lb = (0, AL.ib)().gameRender();
        if (null === Lb) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Lb.renderer],
          ["gpu_vendor", (0, TL.getGpuVendor)()]
        ]));
        const Qb = null !== (bb = Lb.contextEvents) && void 0 !== bb ? bb : Lb.canvas;
        Qb.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Qb.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(bb, Lb, Qb, Vb, Hb) {
        const Sb = lb(Lb).slice(0, 300);
        Hb && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const rb = this.errorThrottle.allow(`${bb}:${Sb}`, Date.now());
        null !== rb && (this.replay.captureClientError(bb, Sb, {
          source: Qb,
          error_name: Vb,
          suppressed_since_last: rb
        }), this.replay.addReplayMarker(Yb.l.error, {
          kind: bb,
          message: Sb
        }))
      }
      onFrameHitch(bb) {
        let {
          frameMs: Lb,
          mainThreadMs: Qb
        } = bb;
        const Yb = this.flows.stay;
        if (null === Yb || null === Yb.playableAtMs || performance.now() - Yb.playableAtMs < 2e3) return;
        (0, XL.o)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Lb));
        const Vb = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Vb && this.replay.capture("frame_hitch", {
          qr: Math.round(Lb),
          main_thread_ms: Math.round(Qb),
          game_name_with_variation: Yb.name,
          suppressed_since_last: Vb
        })
      }
    }
    var lL = Qb(8512),
      NL = Qb(430);
    class sL {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = bb, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Lb ? 1 / 0 : bb.indexOf(Lb)
      }
      reach(bb) {
        const Lb = this.steps.indexOf(bb);
        if (Lb > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Lb), null;
        const Qb = Lb === this.gateIndex ? Math.max(Lb, this.heldIndex) : Lb;
        return Qb <= this.furthestIndex ? null : (this.furthestIndex = Qb, Qb)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const xL = {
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
    class zL {
      constructor(bb) {
        this.threshold = bb, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(bb) {
        const {
          count: Lb,
          windowMs: Qb
        } = this.threshold;
        if (!this.armed && bb - this.lastAtMs >= Qb && (this.armed = !0), this.lastAtMs = bb, !this.armed) return !1;
        for (this.times.push(bb); this.times.length > 0 && bb - this.times[0] >= Qb;) this.times.shift();
        return !(this.times.length < Lb) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class PL {
      constructor(bb) {
        this.onSignal = bb, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Lb, Qb] of Object.entries(xL)) this.bursts.set(Lb, new zL(Qb))
      }
      note(bb, Lb) {
        if (this.bursts.get(bb).note(Lb)) {
          const {
            count: Lb,
            windowMs: Qb
          } = xL[bb];
          this.signal(bb, Lb, Qb)
        }
      }
      checkIdle(bb) {
        let {
          nowMs: Lb,
          lastInputAtMs: Qb,
          pointerLocked: Yb,
          playable: Vb,
          visible: Hb
        } = bb;
        Lb - (null !== Qb && void 0 !== Qb ? Qb : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Yb && Vb && Hb && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = bb && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (bb ? 1 : 0),
          frustration_signals: Lb.join(",")
        }
      }
      signal(bb, Lb, Qb) {
        this.signalCount++, this.seen.includes(bb) || this.seen.push(bb), this.onSignal(bb, Lb, Qb)
      }
    }
    const gL = lL.l.indexOf("first_input"),
      JL = lL.l.indexOf("first_move"),
      eL = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class KL {
      constructor(bb, Lb, Qb) {
        this.replay = bb, this.quitContext = Lb, this.deps = Qb, this.ladder = new sL(lL.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Zb({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Sb(bb), this.frustration = new PL(((bb, Lb, Qb) => {
          this.onFrustration(bb, Lb, Qb)
        })), Lb.setFlowProperties((bb => this.quitProperties(bb)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var bb;
        this.reachStep("page_loaded"), fL.i.subscribe("sessionReplayStayOpened", (bb => {
          this.resendStay(bb)
        })), fL.i.subscribe("pointerLockUpdate", (bb => {
          this.pointerLockChanged(bb)
        })), fL.i.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), fL.i.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), fL.i.subscribe("controlsTutorialShown", (bb => {
          this.controlsTutorialShown(bb)
        })), fL.i.subscribe("showShopTouchTutorial", (bb => {
          !1 !== bb && this.controlsTutorialShown("shop")
        })), fL.i.subscribe("appManagerUpdated|openInGameMenuName", (bb => {
          this.inGameMenuChanged(bb)
        })), fL.i.subscribe("appManagerUpdated|openEverythingMenuName", (bb => {
          this.everythingMenuChanged(bb)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (bb = (0, GL.e)()) || void 0 === bb || bb.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(bb, Lb, Qb) {
        const Yb = Qb && Lb === this.lastGameName;
        this.lastGameName = Lb, this.stopWatchingMoves();
        const Vb = {
          name: Lb,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new sL(lL.l, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Vb, this.reachStayStep("joined"), bb >= 2 && !Yb && this.reachStep("second_game"), Vb
      }
      gamePlayable() {
        const bb = this.currentStay;
        null !== bb && (bb.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const bb = this.currentStay;
        null === bb || null === bb.playableAtMs || bb.ladder.furthestStepIndex >= gL || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      pF() {
        var bb, Lb, Qb;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (bb = this.quitContext.getLastInputAtMs()) && void 0 !== bb ? bb : 0, null !== (Lb = null === (Qb = this.currentStay) || void 0 === Qb ? void 0 : Qb.playableAtMs) && void 0 !== Lb ? Lb : 0),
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
          input: eL[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(bb) {
        null !== bb && this.menuOpened(bb, "inventory" === bb ? "first_inventory_open" : null)
      }
      everythingMenuChanged(bb) {
        const Lb = null === this.everythingMenu;
        this.everythingMenu = bb, null !== bb && (this.menuOpened(bb, bb === NL.p.SETTINGS ? "first_settings_open" : null), bb === NL.p.SETTINGS && Lb && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(bb) {
        bb ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(bb) {
        const Lb = `controls_tutorial_${bb}`;
        this.activations.has(Lb) || (this.activations.add(Lb), this.replay.capture("controls_tutorial_shown", {
          tutorial: bb,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const bb = this.currentStay;
        null !== bb && bb.unboundKeyPresses < lL.m && (bb.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: bb.unboundKeyPresses
        }))
      }
      noteFrustration(bb) {
        this.frustration.note(bb, this.deps.now())
      }
      quitProperties(bb) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(bb),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var bb;
        return {
          furthest_step: null !== (bb = this.ladder.furthest) && void 0 !== bb ? bb : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(bb) {
        null !== this.ladder.reach(bb) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Yb.l.step, {
          step: lL.d.indexOf(bb)
        }))
      }
      resendStay(bb) {
        const Lb = this.currentStay;
        var Qb;
        null !== Lb && Lb.name === bb && this.deps.publishStayProgress({
          furthestStep: null !== (Qb = Lb.ladder.furthest) && void 0 !== Qb ? Qb : void 0,
          unboundKeyPresses: Lb.unboundKeyPresses
        })
      }
      reachStayStep(bb) {
        var Lb;
        const Qb = null === (Lb = this.currentStay) || void 0 === Lb ? void 0 : Lb.ladder;
        void 0 !== Qb && null !== Qb.reach(bb) && this.deps.publishStayProgress({
          furthestStep: Qb.furthest
        })
      }
      menuOpened(bb, Lb) {
        this.replay.capture("menu_opened", {
          menu: bb
        }), null !== Lb && this.activate(Lb)
      }
      activate(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(bb) || (this.activations.add(bb), this.replay.capture(bb, {
          ...Lb,
          ...this.timing()
        }))
      }
      timing() {
        var bb, Lb;
        const Qb = this.deps.now(),
          Yb = null !== (bb = null === (Lb = this.currentStay) || void 0 === Lb ? void 0 : Lb.playableAtMs) && void 0 !== bb ? bb : null;
        return {
          ms_since_page_load: Math.round(Qb),
          ms_since_playable: null === Yb ? null : Math.round(Qb - Yb)
        }
      }
      onFrustration(bb, Lb, Qb) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Yb.l.frustration, {
          signal: lL.h.indexOf(bb)
        });
        const Vb = this.frustrationThrottle.allow(bb, Date.now());
        null !== Vb && this.replay.capture("frustration_signal", {
          signal: bb,
          count: Lb,
          window_ms: Qb,
          suppressed_since_last: Vb
        })
      }
      watchMoves() {
        var bb, Lb;
        if (0 === this.moveSubscriptions.length && (null !== (bb = null === (Lb = this.currentStay) || void 0 === Lb ? void 0 : Lb.ladder.furthestStepIndex) && void 0 !== bb ? bb : 1 / 0) < JL) {
          const bb = () => {
            this.moved()
          };
          this.moveSubscriptions = [fL.i.subscribe("usedKeyboard", bb), fL.i.subscribe("stickMoved", bb)]
        }
      }
      stopWatchingMoves() {
        for (const bb of this.moveSubscriptions) fL.i.unsubscribe(bb);
        this.moveSubscriptions = []
      }
    }
    const pL = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      ML = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function oL(bb) {
      var Lb;
      return null !== (Lb = ML.find((Lb => bb.includes(Lb)))) && void 0 !== Lb ? Lb : "none"
    }

    function jL(bb, Lb, Qb) {
      return null !== bb && Lb - bb < Qb
    }
    class IL {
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
      setFlowProperties(bb) {
        this.flowProperties = bb
      }
      noteInput(bb) {
        this.history.lastInputAtMs = bb
      }
      noteHitch(bb) {
        this.history.lastHitchAtMs = bb
      }
      noteDeath(bb) {
        this.history.lastDeathAtMs = bb
      }
      noteError(bb) {
        this.history.lastErrorAtMs = bb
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
      noteAdFinished(bb) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = bb
      }
      noteLoadStep(bb) {
        this.lastLoadStep = bb
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(bb) {
        const Lb = function(bb, Lb) {
            var Qb, Yb;
            const Vb = [];
            return jL(Lb.lastHitchAtMs, bb.nowMs, 15e3) && Vb.push("quit_after_hitch"), jL(Lb.lastDeathAtMs, bb.nowMs, 15e3) && Vb.push("quit_after_death"), bb.loading ? Vb.push("quit_during_load") : "page" !== bb.quitFrom || bb.inGame && !bb.menuOpen || Vb.push("quit_in_menu"), jL(null !== (Qb = Lb.lastInputAtMs) && void 0 !== Qb ? Qb : 0, bb.nowMs, 6e4) || Vb.push("quit_idle"), (!0 === Lb.adPlaying || jL(null !== (Yb = Lb.lastAdFinishedAtMs) && void 0 !== Yb ? Yb : null, bb.nowMs, 3e4)) && Vb.push("quit_after_ad"), Vb
          }(bb, this.history),
          Qb = function(bb, Lb) {
            var Qb;
            return jL(Lb.lastDeathAtMs, bb, 1e4) || jL(null !== (Qb = Lb.lastErrorAtMs) && void 0 !== Qb ? Qb : null, bb, 1e4)
          }(bb.nowMs, this.history),
          Yb = {
            quit_from: bb.quitFrom,
            in_game: bb.inGame,
            quit_reasons: Lb.join(","),
            quit_reason: oL(Lb),
            rage_quit: Qb,
            ...this.flowProperties(Qb)
          };
        var Vb;
        Lb.includes("quit_during_load") && (Yb.last_load_step = null !== (Vb = this.lastLoadStep) && void 0 !== Vb ? Vb : "none");
        null !== bb.gameName && (Yb.game_name_with_variation = bb.gameName, Yb.game_name = (0, QL.dc)(bb.gameName));
        for (const Hb of pL) Yb[Hb] = Lb.includes(Hb);
        return {
          reasons: Lb,
          properties: Yb
        }
      }
    }
    class EL {
      constructor(bb) {
        this.deps = bb, this.quitContext = new IL, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(bb) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", bb)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(bb) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: bb
        })
      }
      gameLeft(bb) {
        const Lb = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Qb = this.switching,
          Yb = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === bb) return;
        if (Qb || (this.loading = !1), Lb) return void this.quitContext.forgetGame();
        const Vb = this.quitContext.quit({
          quitFrom: "game",
          gameName: bb,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Yb,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Qb ? this.captureSwitch(Vb) : this.startPendingQuit(Vb)
      }
      gameReplayOpened(bb) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(bb), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: bb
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
      pageHidden(bb) {
        if (this.exited) return;
        this.exited = !0;
        const Lb = this.pendingQuit;
        null !== Lb && (clearTimeout(Lb.timer), this.pendingQuit = null, this.deps.onGameQuit(Lb.quit), this.deps.captureOnExit("quit_context", Lb.quit.properties, Lb.atEpochMs));
        const Qb = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Yb = this.quitContext.quit(Qb);
        this.inGame && this.deps.onGameQuit(Yb), this.deps.captureOnExit("quit_context", {
          ...bb,
          ...Yb.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(bb) {
        this.resolvePendingQuitAsSwitch();
        const Lb = {
          quit: bb,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Lb && (this.pendingQuit = null, this.deps.onGameQuit(bb), this.deps.capture("quit_context", bb.properties, Lb.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Lb
      }
      resolvePendingQuitAsSwitch() {
        const bb = this.pendingQuit;
        null !== bb && (clearTimeout(bb.timer), this.pendingQuit = null, "string" === typeof bb.quit.properties.game_name_with_variation && this.captureSwitch(bb.quit))
      }
      captureSwitch(bb) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: bb.properties.game_name_with_variation,
          from_game_name: bb.properties.game_name,
          after_death: bb.reasons.includes("quit_after_death"),
          after_hitch: bb.reasons.includes("quit_after_hitch")
        })
      }
    }
    var OL = Qb(8518);
    class BL {
      constructor(bb) {
        this.replay = bb, this.pointerLockThrottle = new Zb({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(bb) {
        bb.onUnboundKey((bb => {
          this.onUnboundKey(bb)
        })), bb.onPointerLock((bb => {
          const Lb = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Lb && this.replay.capture("pointer_lock_changed", {
            locked: bb,
            in_game: "inGame" === SL.c.get("gameState"),
            menu_open: (0, XL.o)(),
            suppressed_since_last: Lb
          })
        })), fL.i.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(bb) {
        var Lb, Qb;
        const Yb = (0, mL.e)().gameNameWithVariation;
        Yb !== this.game && (this.flush(!1), this.game = Yb);
        const Vb = null !== (Lb = (0, OL.j)(bb)) && void 0 !== Lb ? Lb : bb;
        this.counts.set(Vb, (null !== (Qb = this.counts.get(Vb)) && void 0 !== Qb ? Qb : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(bb) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Lb = (Qb = this.counts, [...Qb].sort(((bb, Lb) => Lb[1] - bb[1] || (bb[0] < Lb[0] ? -1 : 1))));
        var Qb;
        let Yb = 0;
        for (const [, Hb] of Lb) Yb += Hb;
        const Vb = {
          key_counts: Object.fromEntries(Lb),
          keys: Lb.map((bb => {
            let [Lb] = bb;
            return Lb
          })).join(","),
          top_key: Lb[0][0],
          presses: Yb,
          game_name: null === this.game ? null : (0, QL.dc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), bb ? this.replay.captureOnExit("unbound_keys", Vb) : this.replay.capture("unbound_keys", Vb)
      }
    }
    var hL = Qb(725);

    function tL(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = hL.m[bb]) || void 0 === Qb ? void 0 : Qb.toLowerCase()) && void 0 !== Lb ? Lb : String(bb)
    }
    class CL {
      constructor(bb, Lb) {
        this.replay = bb, this.quitContext = Lb, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(bb) {
        if (this.steps.has(bb)) return;
        const Lb = performance.now();
        this.steps.set(bb, Lb);
        const Qb = tL(bb);
        this.quitContext.noteLoadStep(Qb), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Qb,
          step_number: bb,
          ms_since_page_load: Math.round(Lb),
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
        let bb = null,
          Lb = null;
        for (const [Yb, Vb] of [...this.steps].sort(((bb, Lb) => bb[1] - Lb[1]))) null !== Lb && (null === bb || Vb - Lb > bb.ms) && (bb = {
          step: Yb,
          ms: Vb - Lb
        }), Lb = Vb;
        const Qb = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Qb,
          slowest_load_step: null === bb ? null : tL(bb.step),
          slowest_load_step_ms: null === bb ? null : Math.round(bb.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const qL = ["keydown", "pointerdown", "touchstart"];

    function uL() {
      return performance.getEntriesByType("navigation")[0]
    }
    class cL {
      constructor(bb) {
        this.replay = bb, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(bb) {
            var Lb;
            let Qb = !1;
            const Yb = (Lb, Yb, Vb) => {
              Qb || (Qb = !0, bb(Lb, Yb, Vb))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Lb = PerformanceObserver.supportedEntryTypes) && void 0 !== Lb && Lb.includes("first-input")) {
              const bb = new PerformanceObserver((Lb => {
                const [Qb] = Lb.getEntries();
                bb.disconnect(), Yb(Qb.name, Qb.startTime, !0)
              }));
              return void bb.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Vb = new AbortController,
              Hb = bb => {
                Vb.abort(), Yb(bb.type, bb.timeStamp, !1)
              };
            for (const Sb of qL) window.addEventListener(Sb, Hb, {
              capture: !0,
              passive: !0,
              signal: Vb.signal
            })
          }(((bb, Lb, Qb) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", bb],
              ["ms_since_page_load", Math.round(Lb)],
              ["buffered", Qb]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(bb, Lb) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", bb],
          ["ms_since_playable", Math.round(performance.now() - Lb)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const bb = uL(),
          Lb = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: bb ? Math.round(bb.responseStart) : null,
          first_contentful_paint_ms: Lb ? Math.round(Lb.startTime) : null,
          dom_content_loaded_ms: null !== bb && void 0 !== bb && bb.domContentLoadedEventEnd ? Math.round(bb.domContentLoadedEventEnd) : null,
          transfer_kb: bb ? Math.round(bb.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Qb = () => {
          var bb, Lb;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (bb = null === (Lb = uL()) || void 0 === Lb ? void 0 : Lb.loadEventStart) && void 0 !== bb ? bb : performance.now())
          })
        };
        "complete" === document.readyState ? Qb() : window.addEventListener("load", Qb, {
          once: !0
        })
      }
    }
    class yL {
      constructor(bb, Lb) {
        this.replay = bb, this.quitContext = Lb, this.settings = SL.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        fL.i.subscribe("purchaseStarted", (bb => {
          let {
            product: Lb
          } = bb;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Lb
          })
        })), fL.i.subscribe("purchaseEnded", (bb => {
          let {
            outcome: Lb
          } = bb;
          this.replay.capture("purchase_ended", {
            outcome: Lb
          })
        })), fL.i.subscribe("adRequested", (bb => {
          let {
            adKind: Lb,
            provider: Qb
          } = bb;
          this.adRequest = {
            adKind: Lb,
            provider: Qb,
            atMs: performance.now()
          }
        })), fL.i.subscribe("appManagerUpdated|soundOnFromAd", (bb => {
          bb && null !== this.playingAd ? this.onAdFinished() : bb || null !== this.playingAd || this.onAdStarted()
        })), fL.i.subscribe("appManagerUpdated|clientEscMenuOptions", (bb => {
          SL.c.isApplyingDefaults ? this.settings = bb : this.onSettingsChanged(bb)
        }))
      }
      onAdStarted() {
        var bb, Lb;
        const Qb = performance.now(),
          Yb = null !== this.adRequest && Qb - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.adKind) && void 0 !== bb ? bb : "unknown",
          provider: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.provider) && void 0 !== Lb ? Lb : null,
          startedAtMs: Qb
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Qb))
      }
      onAdFinished() {
        const bb = performance.now(),
          Lb = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(bb), this.replay.capture("ad_finished", {
          ...this.adProperties(Lb, bb),
          ad_ms: Math.round(bb - Lb.startedAtMs)
        })
      }
      adProperties(bb, Lb) {
        return {
          ad_kind: bb.ad_kind,
          provider: bb.provider,
          minutes_since_page_load: Math.floor(Lb / 6e4),
          in_game: "inGame" === SL.c.get("gameState")
        }
      }
      onSettingsChanged(bb) {
        Object.assign(this.pendingSettings, function(bb, Lb) {
          const Qb = {};
          for (const Yb of Object.keys(Lb)) bb[Yb] !== Lb[Yb] && (Qb[Yb] = Lb[Yb]);
          return Qb
        }(this.settings, bb)), this.settings = bb, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function WL(bb) {
      switch ((0, bL.p)(bb)) {
        case LL.b.DISCORD_GUILD:
          return "discord_guild";
        case LL.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, bL.F)(bb) ? "public" : "private"
      }
    }
    class DL {
      constructor(bb) {
        this.replay = bb, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new cL(bb), this.leaves = new EL({
          capture: (Lb, Qb, Yb) => {
            void 0 === Yb ? bb.capture(Lb, Qb) : bb.captureAt(Lb, Qb, Yb)
          },
          captureOnExit: (Lb, Qb, Yb) => {
            bb.captureOnExit(Lb, Qb, Yb)
          },
          onGameQuit: bb => {
            let {
              reasons: Lb,
              properties: Qb
            } = bb;
            const Yb = Qb.game_name_with_variation;
            fL.i.YF("sessionReplayGameQuit", {
              reasons: Lb,
              gameName: "string" === typeof Yb ? Yb : null
            })
          },
          isMenuOpen: XL.o,
          isJoinAbandoned: wL.f,
          now: () => performance.now()
        }), this.joinLoad = new CL(bb, this.leaves.quitContext), this.flows = function(bb, Lb) {
          return new KL(bb, Lb, {
            now: () => performance.now(),
            isTouchScreen: () => SL.c.get("isTouchScreen"),
            getInputDevice: () => SL.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: bb => {
              fL.i.YF("sessionReplayStayProgress", bb)
            }
          })
        }(bb, this.leaves.quitContext), this.health = new aL(bb, this.leaves.quitContext, this.flows)
      }
      start() {
        const bb = (0, GL.e)(),
          Lb = new BL(this.replay);
        null !== bb && Lb.start(bb), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Qb = SL.c.get("gameState");
        "inGame" === Qb ? this.joinConnectedGame() : "loadingScreen" !== Qb && "findingLobby" !== Qb || this.leaves.joinStarted(), this.subscribeToGameFlow(), new yL(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, AL._)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.PJ()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Lb.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (bb => {
          bb.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const bb = bb => {
          var Lb, Qb;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(bb.timeStamp), this.flows.input();
          const Yb = null !== (Lb = null === (Qb = this.flows.stay) || void 0 === Qb ? void 0 : Qb.playableAtMs) && void 0 !== Lb ? Lb : null;
          this.pageEvents.firstInGameInputSent || null === Yb || this.pageEvents.onFirstInGameInput(bb.type, Yb)
        };
        for (const Lb of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Lb, bb, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        fL.i.subscribe("joinedGame", (bb => {
          let {
            gameNameWithVariation: Lb,
            lobbyName: Qb
          } = bb;
          (0, wL.f)() || this.onJoinedGame(Lb, Qb)
        })), fL.i.subscribe("leaveGame", (() => {
          var bb, Lb;
          const Qb = null !== (bb = null === (Lb = this.flows.stay) || void 0 === Lb ? void 0 : Lb.name) && void 0 !== bb ? bb : null;
          this.onLeftGame(), this.leaves.gameLeft(Qb)
        })), fL.i.subscribe("replayViewer|replayLoaded", (() => {
          const bb = this.flows.stay;
          null !== bb && (this.onLeftGame(), this.leaves.gameReplayOpened(bb.name))
        })), fL.i.subscribe("matchmakeAndPlayStepCompleted", (bb => {
          let {
            step: Lb
          } = bb;
          this.joinLoad.stepCompleted(Lb)
        })), fL.i.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), fL.i.subscribe("joinFailed", (bb => {
          let {
            step: Lb,
            severity: Qb
          } = bb;
          this.leaves.joinFailed({
            step: Lb,
            severity: Qb,
            game_name_with_variation: (0, mL.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), fL.i.subscribe("kickedForAfk", (() => {
          var bb, Lb;
          this.leaves.kickedForAfk(null !== (bb = null === (Lb = this.flows.stay) || void 0 === Lb ? void 0 : Lb.name) && void 0 !== bb ? bb : null)
        })), fL.i.subscribe("unwantedLeftGame", (bb => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: bb.reason,
            can_reconnect: bb.canReconnect,
            automatically_reconnect: bb.automaticallyReconnect,
            requires_refresh: bb.requiresRefresh
          })
        })), fL.i.subscribe("appManagerUpdated|gameState", (bb => {
          "loadingScreen" === bb ? this.leaves.joinStarted() : "findingLobby" === bb ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: SL.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === bb ? this.onPlayable() : "landingPage" === bb && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), fL.i.subscribe("appManagerUpdated|gameEntrySource", (bb => {
          "autoReconnect" !== bb && "manualReconnect" !== bb || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === bb
          })
        })), fL.i.subscribe("sessionReplayPlayerKill", (bb => {
          let {
            killstreak: Lb
          } = bb;
          this.replay.capture("player_kill", {
            killstreak: Lb
          })
        }))
      }
      onPlayable() {
        (0, wL.f)() || (0, mL.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, mL.f)()) return;
        const {
          gameNameWithVariation: bb,
          lobbyName: Lb
        } = (0, mL.e)();
        null !== bb && null !== Lb ? this.onJoinedGame(bb, Lb) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(bb, Lb) {
        this.replay.takeFullSnapshot();
        const Qb = (0, bL.F)(Lb),
          Yb = SL.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, bb, "autoReconnect" === Yb || "manualReconnect" === Yb), "inGame" === SL.c.get("gameState") && this.flows.gamePlayable();
        const Vb = FL.clientSidePartyStateManager.getPartyInformation(),
          Hb = {
            game_name: (0, QL.dc)(bb),
            game_name_with_variation: bb,
            game_number: this.gamesJoined,
            game_analytics_id: (0, YL.e)(bb, Qb),
            is_custom_game: (0, VL.l)(bb),
            lobby_type: WL(Lb),
            in_party: null !== Vb,
            party_size: null === Vb ? 0 : Vb.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(bb, Hb), this.replay.capture("game_joined", {
          ...Hb,
          entry_source: Yb
        }), this.replay.capture("$screen", {
          $screen_name: Hb.is_custom_game ? `custom: ${Hb.game_analytics_id}` : Hb.game_name
        }), this.subscribeToDeaths(bb)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const bb = this.flows.stay;
        null !== bb && (this.replay.capture("game_left", {
          game_name_with_variation: bb.name,
          duration_ms: Date.now() - bb.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(bb) {
        this.unsubscribeDeaths();
        let Lb = !0;
        this.unsubscribeDeaths = rL.gameBridge.subscribe("localPlayerAliveSet", (Qb => {
          const Vb = Lb && !Qb;
          if (Lb = Qb, Vb) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Lb, Qb, Vb] = rL.gameBridge.lookup("localPos", null), Hb = {
              x: Math.round(Lb),
              y: Math.round(Qb),
              z: Math.round(Vb)
            }, Sb = this.flows.stay, rb = null === Sb ? {} : {
              death_number: ++Sb.deaths,
              seconds_since_join: Math.round((Date.now() - Sb.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Hb,
              game_name_with_variation: bb,
              ...rb
            }), this.replay.addReplayMarker(Yb.l.death, Hb)
          }
        }))
      }
      PJ() {
        this.health.attachToRender();
        const bb = performance.now(),
          Lb = bb - this.lastTickMs,
          Qb = Lb <= 5e3,
          Vb = this.flows.stay;
        if (null !== Vb && null !== Vb.playableAtMs && !document.hidden && Qb && Vb.visiblePlayedMs < 6e4 && (Vb.visiblePlayedMs += Lb, Vb.visiblePlayedMs >= 6e4)) {
          const Lb = Math.round(bb);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Vb.name,
            ms_since_page_load: Lb,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Lb
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.pF();
        const Hb = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Hb && Qb && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Lb : null);
        const Sb = Hb ? HL.b.getLastColyseusPingMs() : null;
        var rb;
        (null !== Sb && this.replay.addPingSample(Sb), this.framesThisTick = 0, this.lastTickMs = bb, this.ticks++, this.ticks % 2 === 0) && (Hb && (this.inputSinceActiveMarker || !0 === (null === (rb = (0, GL.e)()) || void 0 === rb ? void 0 : rb.isHeld())) && this.replay.addReplayMarker(Yb.l.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var UL = Qb(43606),
      ZL = Qb(1497),
      nL = Qb(1484),
      vL = Qb(43608),
      RL = Qb(43706);

    function dL(bb) {
      return bb.map((bb => {
        let {
          event: Lb
        } = bb;
        return Lb.uuid
      }))
    }

    function bQ(bb) {
      return bb.length + 64
    }
    async function LQ() {
      return new Response("{}")
    }

    function QQ(bb, Lb, Qb, Yb) {
      return vL.i.fetch(bb, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Lb,
        signal: (0, ZL.w)(3e4)
      }, Qb, void 0, Yb)
    }
    class YQ {
      constructor(bb) {
        var Lb, Qb, Yb, Vb;
        let Hb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = bb, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Lb = Hb.url) && void 0 !== Lb ? Lb : `${nL.clientSideServerUrls.indexUrl}${UL.n}`, this.post = null !== (Qb = Hb.post) && void 0 !== Qb ? Qb : QQ, this.isHidden = null !== (Yb = Hb.isHidden) && void 0 !== Yb ? Yb : () => "hidden" === document.visibilityState, this.journal = null !== (Vb = Hb.journal) && void 0 !== Vb ? Vb : null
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
      add(bb) {
        var Lb;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Qb = function(bb) {
            const Lb = {
              ...bb.properties
            };
            return void 0 !== bb.$set && (Lb.$set = {
              ...bb.properties.$set,
              ...bb.$set
            }), void 0 !== bb.$set_once && (Lb.$set_once = {
              ...bb.$set_once,
              ...bb.properties.$set_once
            }), void 0 !== bb.$unset && (Lb.$unset = bb.$unset), {
              uuid: bb.uuid,
              event: bb.event,
              timestampMs: bb.timestamp.getTime(),
              properties: JSON.stringify(Lb)
            }
          }(bb),
          Yb = (0, vL.k)(JSON.stringify(Qb));
        Qb.properties.length > UL.k || Qb.event.length > UL.j || bQ(this.uploadToken) + Yb > UL.d ? console.warn(`Session replay timeline event ${Qb.event.slice(0,UL.j)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Qb,
          bytes: Yb,
          attempts: 0
        }), null === (Lb = this.journal) || void 0 === Lb || Lb.timelineQueued(Qb), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((bb, Lb) => bb.event.timestampMs - Lb.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const bb = this.takeBatch();
          this.refusedTokens.has(bb.uploadToken) ? this.settle(bb, bb.events) : this.send(bb, this.unloading || this.isHidden())
        }
      }
      settle(bb, Lb) {
        var Qb;
        bb.journalled && Lb.length > 0 && (null === (Qb = this.journal) || void 0 === Qb || Qb.timelineSettled(dL(Lb)))
      }
      rejournal(bb, Lb) {
        if (!bb.journalled) {
          bb.journalled = !0;
          for (const {
              event: bb
            }
            of Lb) {
            var Qb;
            null === (Qb = this.journal) || void 0 === Qb || Qb.timelineQueued(bb)
          }
        }
      }
      trimToCap() {
        var bb;
        let Lb = this.retries.length + this.queue.length - 1e3;
        if (Lb <= 0) return void(this.overflowWarned = !1);
        const Qb = Math.min(Lb, this.retries.length),
          Yb = this.retries.splice(0, Qb);
        Lb -= Qb, Yb.push(...this.queue.splice(0, Lb)), null === (bb = this.journal) || void 0 === bb || bb.timelineSettled(dL(Yb)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const bb = this.queue.shift(),
          Lb = [bb];
        let Qb = bQ(bb.uploadToken) + bb.bytes;
        for (; this.queue.length > 0 && Lb.length < UL.h && this.queue[0].uploadToken === bb.uploadToken && Qb + this.queue[0].bytes <= 32768;) {
          const bb = this.queue.shift();
          Lb.push(bb), Qb += bb.bytes
        }
        return {
          uploadToken: bb.uploadToken,
          events: Lb,
          journalled: !0
        }
      }
      async send(bb, Lb) {
        const Qb = await this.sendOnce(bb, Lb ? Lb => {
          Lb ? (this.settle(bb, bb.events), bb.journalled = !1) : this.rejournal(bb, bb.events)
        } : void 0);
        if ("refused" === Qb && this.refusedTokens.add(bb.uploadToken), "retryLater" !== Qb) return void this.settle(bb, bb.events);
        const Yb = [],
          Vb = [];
        for (const Hb of bb.events)(++Hb.attempts < 3 ? Yb : Vb).push(Hb);
        Vb.length > 0 && (this.settle(bb, Vb), console.error(`Session replay timeline: dropped ${Vb.length} events after 3 attempts.`)), this.rejournal(bb, Yb), this.retries.push(...Yb), this.trimToCap()
      }
      async sendOnce(bb, Lb) {
        const Qb = {
            uploadToken: bb.uploadToken,
            sentAtMs: Date.now(),
            events: bb.events.map((bb => bb.event))
          },
          Yb = JSON.stringify(Qb);
        let Vb, Hb;
        try {
          Vb = await this.post(this.url, Yb, (0, vL.k)(Yb), Lb), Hb = await (0, RL.f)(Vb)
        } catch (Sb) {
          return console.warn("Session replay timeline upload failed.", Sb), "retryLater"
        }
        return "dropped" === Hb.outcome ? console.error(`Session replay timeline upload failed with ${Vb.status}; dropped ${bb.events.length} events.`) : "refused" === Hb.outcome && console.warn(`Session replay timeline refused: ${Hb.reason}; dropping this recording's events.`), Hb.outcome
      }
    }
    var VQ = Qb(43589),
      HQ = Qb(6322),
      SQ = Qb(1594);
    class rQ {
      constructor(bb) {
        var Lb;
        this.tags = new db, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Sb(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Qb
        } = bb;
        this.onDomBatch = bb.onDomBatch;
        const rb = null !== bb.onDomBatch;
        rb && this.patchRecorder(), this.timeline = new YQ(Qb.uploadToken, bb.dryRun ? {
            post: LQ
          } : {
            journal: bb.timelineJournal
          }), this.timeline.start(),
          function(bb) {
            const Lb = {
                supportedCompression: [Vb.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Qb = window;
            Qb._POSTHOG_REMOTE_CONFIG = {
              ...Qb._POSTHOG_REMOTE_CONFIG,
              [bb]: {
                config: Lb
              }
            }
          }(bb.posthog.projectApiKey), Vb.f.init(bb.posthog.projectApiKey, hb({
            apiHost: bb.posthog.apiHost,
            recordingId: Qb.recordingId,
            recordDom: rb,
            ownOrigins: [window.location.origin, new URL(nL.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Qb.anonymised,
            showsChat: (0, Yb.u)(Qb),
            allowAutomatedBrowsers: (0, HQ.b)((0, HQ.h)(), !1),
            onTimelineEvent: bb => {
              this.timeline.add(bb), "$pageview" === bb.event && bb.properties.$current_url && this.addReplayMarker("$pageview", {
                href: bb.properties.$current_url
              })
            },
            onDomBatch: bb => {
              this.takeDomBatch(bb)
            }
          })), rb && Vb.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Qb.recordingId, Vb.f.onSessionId((bb => {
            bb !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${bb} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(bb, Lb) {
            const {
              recording: Qb
            } = bb, Yb = {
              ...Qb.tags,
              site_used: qb.siteUsed,
              subsite_used: null !== qb.subsiteUsed && void 0 !== qb.subsiteUsed ? qb.subsiteUsed : "",
              is_iframed: qb.isIframed,
              entry_path: location.pathname,
              ...ub(),
              ...yb(Qb, Lb),
              client_build: Cb.e
            };
            Vb.f.register(Yb), null !== bb.videoStatus && Vb.f.register({
              replay_video_status: bb.videoStatus
            }), Vb.f.setPersonProperties(Yb, {
              ...Wb("initial_", Yb),
              ...cb(Qb)
            })
          }(bb, rb),
          function(bb) {
            if (bb) return;
            const Lb = bb => {
                Vb.f.register({
                  replay_visit_key: (0, Ub.d)(bb)
                })
              },
              Qb = (0, Db.peekVisitSessionId)();
            null !== Qb && Lb(Qb), (0, Db.onVisitStarted)(Lb)
          }(Qb.anonymised), this.fpsMonitor = new Hb.b({
            onEpisodeStarted: bb => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(bb)
              }), fL.i.YF("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: bb => {
              this.capture("low_fps_episode", {
                duration_ms: bb.durationMs,
                min_fps: bb.minFps,
                avg_fps: bb.avgFps
              }), fL.i.YF("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new vb({
            dashboardHost: null !== (Lb = bb.posthog.dashboardHost) && void 0 !== Lb ? Lb : bb.posthog.apiHost,
            recordingId: Qb.recordingId,
            getSessionId: () => Vb.f.get_session_id(),
            domRecorded: rb,
            captureError: (bb, Lb) => {
              this.captureClientError("logged", bb, Lb)
            }
          }), (0, SQ.annotateLoggedErrors)(((bb, Lb) => this.errorLogLink.annotate(bb, Lb))), new DL(this).start()
      }
      capture(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Vb.f.capture(bb, Lb)
      }
      captureAt(bb, Lb, Qb) {
        Vb.f.capture(bb, Lb, {
          timestamp: new Date(Qb)
        })
      }
      captureOnExit(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Vb.f.capture(bb, Lb, {
          timestamp: new Date(Qb)
        })
      }
      captureClientError(bb, Lb, Qb) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: bb,
          message: lb(Lb).slice(0, 300),
          source: null,
          error_name: null,
          ...Qb
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const bb = performance.now() + 1500,
          Lb = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= bb) && clearInterval(Lb)
          }), 100)
      }
      setVideoStatus(bb, Lb) {
        Vb.f.register({
          replay_video_status: bb
        });
        const Qb = "stopped_cellular" === bb ? "cellular" : "stopped_error" === bb ? "error" : null;
        null !== Qb && (this.capture("replay_video_stopped", {
          reason: Qb,
          detail: null === Lb ? null : lb(Lb).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Qb
        }))
      }
      setVideoPaused(bb, Lb) {
        this.heldMarkers.add(Yb.l.videoPaused, {
          paused: bb,
          grabMs: Math.round(10 * Lb) / 10
        })
      }
      stopDomRecording() {
        Vb.f.stopSessionRecording(), Vb.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Vb.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(bb) {
        null !== this.onDomBatch ? this.onDomBatch(bb) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var bb;
        return !(null === (bb = Vb.f.sessionRecording) || void 0 === bb || !bb.started) && (tb().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const bb = tb().rrwebPlugins,
            Lb = bb.getRecordConsolePlugin;
          bb.getRecordConsolePlugin = () => Lb({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const bb = tb().rrweb.record,
          Lb = bb.takeFullSnapshot;
        bb.takeFullSnapshot = bb => {
          Lb(bb), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Yb.l.clock, {
          epochMs: (0, VQ.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(bb, Lb) {
        this.clockMarked && bb % Lb !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(bb) {
        var Lb, Qb;
        let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Vb.f.sessionRecordingStarted()) && null !== (Lb = null === (Qb = Vb.f.sessionRecording) || void 0 === Qb ? void 0 : Qb.tryAddCustomEvent(bb, Yb)) && void 0 !== Lb && Lb
      }
      gameJoined(bb, Lb) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Lb), Vb.f.register(Lb), this.firstGameJoined || (this.firstGameJoined = !0, Vb.f.setPersonProperties(void 0, {
          first_game_ever: Lb.game_name,
          first_game_ever_with_variation: Lb.game_name_with_variation,
          first_game_ever_analytics_id: Lb.game_analytics_id
        })), this.tags.gameJoined(bb, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(bb) {
        this.tags.setFlag(bb) && this.updateTags()
      }
      addHitch(bb) {
        this.tags.addHitch(bb) && this.updateTags()
      }
      setSessionProperties(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Vb.f.register(bb), Lb && Vb.f.setPersonProperties(bb)
      }
      addPingSample(bb) {
        this.tags.addPingSample(bb) && this.updateTags()
      }
      addFpsSample(bb) {
        this.fpsMonitor.addSample(bb, Date.now());
        const Lb = this.fpsMonitor.getTags();
        null !== Lb && (this.tags.setFpsTags(Lb), this.updateTags())
      }
      addUnboundKeyPresses(bb) {
        this.tags.addUnboundKeyPresses(bb), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const bb = this.tags.toProperties(),
          Lb = JSON.stringify(bb);
        Lb !== this.lastTagsJson && (this.lastTagsJson = Lb, Vb.f.register(bb), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Vb.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const bb of this.gameContextKeys) Vb.f.unregister(bb);
        this.gameContextKeys = []
      }
    }
  },
  43589: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    const Yb = 20;
    let Vb = Date.now() - performance.now();

    function Hb() {
      const bb = performance.now(),
        Lb = Date.now();
      return Math.abs(Lb - (bb + Vb)) > Yb && (Vb = Lb - bb), bb + Vb
    }
  },
  43608: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Sb,
      k: () => Hb
    });
    var Yb = Qb(2067);
    const Vb = 32768;

    function Hb(bb) {
      return (new TextEncoder).encode(bb).byteLength
    }
    const Sb = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(bb, Lb, Qb, Vb, Hb) {
        if (this.inFlightBytes + Qb > 49152) return await fetch(bb, Lb);
        this.inFlightBytes += Qb, this.countLabel(Vb, 1), null === Hb || void 0 === Hb || Hb(!0);
        const Sb = () => {
          this.inFlightBytes -= Qb, this.countLabel(Vb, -1)
        };
        let rb;
        try {
          rb = await fetch(bb, {
            ...Lb,
            keepalive: !0
          })
        } catch (mb) {
          var fb;
          if (Sb(), null !== (fb = Lb.signal) && void 0 !== fb && fb.aborted || (0, Yb.d)()) throw mb;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", mb), null === Hb || void 0 === Hb || Hb(!1), await fetch(bb, Lb)
        }
        return Sb(), rb
      }
      isInFlight(bb) {
        var Lb;
        return (null !== (Lb = this.inFlightLabels.get(bb)) && void 0 !== Lb ? Lb : 0) > 0
      }
      sendBeacon(bb, Lb) {
        const Qb = Hb(Lb);
        return !(this.inFlightBytes + Qb > 57344) && this.beaconSent(navigator.sendBeacon(bb, new Blob([Lb], {
          type: "text/plain"
        })), Qb)
      }
      sendUploadBeacon(bb, Lb, Qb) {
        return !(this.inFlightBytes + Qb > 40960) && this.beaconSent(navigator.sendBeacon(bb, Lb), Qb)
      }
      countLabel(bb, Lb) {
        var Qb;
        void 0 !== bb && this.inFlightLabels.set(bb, (null !== (Qb = this.inFlightLabels.get(bb)) && void 0 !== Qb ? Qb : 0) + Lb)
      }
      beaconSent(bb, Lb) {
        return bb && (this.inFlightBytes += Lb, setTimeout((() => {
          this.inFlightBytes -= Lb
        }), 1e4)), bb
      }
    }
  },
  43706: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => rb,
      j: () => Sb
    });
    var Yb = Qb(43608),
      Vb = Qb(1497);
    const Hb = 3e4;

    function Sb(bb, Lb, Qb, Vb) {
      const Hb = (0, Yb.k)(JSON.stringify({
          uploadToken: bb,
          sentAtMs: Vb,
          events: []
        })),
        Sb = [];
      let rb = [],
        fb = Hb;
      for (const mb of Lb) {
        const Lb = (0, Yb.k)(JSON.stringify(mb)) + 1;
        rb.length > 0 && (rb.length >= Qb.maxEvents || fb + Lb > Qb.maxBodyBytes) && (Sb.push({
          uploadToken: bb,
          sentAtMs: Vb,
          events: rb
        }), rb = [], fb = Hb), rb.push(mb), fb += Lb
      }
      return rb.length > 0 && Sb.push({
        uploadToken: bb,
        sentAtMs: Vb,
        events: rb
      }), Sb
    }
    async function rb(bb) {
      if (!bb.ok) return {
        outcome: 408 === bb.status || 429 === bb.status || bb.status >= 500 ? "retryLater" : "dropped"
      };
      const Lb = await bb.json();
      return "rejected" in Lb ? {
        outcome: Lb.retryable ? "retryLater" : "refused",
        reason: Lb.reason
      } : {
        outcome: "sent"
      }
    }
    async function fb(bb, Lb, Qb) {
      const Yb = (0, Vb.w)(Hb);
      try {
        const Hb = await fetch(bb, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Lb),
            signal: void 0 === Qb ? Yb : (0, Vb.n)([Yb, Qb])
          }),
          {
            outcome: Sb,
            reason: fb
          } = await rb(Hb);
        return "refused" === Sb || "dropped" === Sb ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fb&&void 0!==fb?fb:Hb.status}`), Sb) : "sent" === Sb ? "uploaded" : "retryLater"
      } catch (Sb) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Sb), "retryLater"
      }
    }
  },
  43606: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      j: () => Sb,
      k: () => rb,
      n: () => Yb
    });
    const Yb = "/index/replay/timeline",
      Vb = 102400,
      Hb = 100,
      Sb = 64,
      rb = 32768
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);