export const id = 69;
export const ids = [69];
export const modules = {
  40946: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      ReplayPostHog: () => zI
    });
    var bf = If(5114),
      ef = If(40949),
      Lf = If(40933);
    class nf {
      constructor(ff) {
        this.replay = ff, this.unsent = []
      }
      add(ff, tf) {
        this.unsent.push({
          tag: ff,
          payload: tf
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Ef = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      af = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      df = "redacted",
      sf = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Df = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      zf = /\/play\//i,
      uf = /lobby|party/i;

    function Xf(ff) {
      try {
        return decodeURIComponent(ff)
      } catch {
        return null
      }
    }

    function of(ff) {
      const tf = ff.includes("%") ? Xf(ff) : null;
      if (null === tf || tf === ff) return ff;
      let If = Cf(`?${tf}`).slice(1);
      return If === tf && (If = of(tf)), If === tf ? ff : encodeURIComponent(If)
    }

    function Cf(ff) {
      return ff.includes("=") || zf.test(ff) ? ff.replace(sf, ((ff, tf, If, bf) => {
        var ef;
        const Lf = (null !== (ef = Xf(If)) && void 0 !== ef ? ef : If).toLowerCase();
        if (Ef.has(Lf)) return `${tf}${If}=${df}`;
        if (af.has(Lf) && "" !== bf) return `${tf}${If}=<masked>`;
        const nf = of(bf);
        return nf === bf ? ff : `${tf}${If}=${nf}`
      })).replace(Df, `$1${df}`) : ff
    }
    const wf = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Uf(ff, tf) {
      return wf.has(ff.toLowerCase()) ? Cf(tf) : tf
    }

    function Jf(ff) {
      return uf.test(ff) ? df : Cf(ff)
    }

    function rf(ff) {
      if (ff)
        for (const [tf, If] of Object.entries(ff)) "string" === typeof If && (ff[tf] = Cf(If))
    }

    function Tf(ff) {
      var tf;
      Array.isArray(ff.payload) && (ff.payload = (tf = ff.payload).some((ff => "string" === typeof ff && uf.test(ff))) ? [JSON.stringify(df)] : tf.map((ff => "string" === typeof ff ? Cf(ff) : ff))), Array.isArray(ff.trace) && (ff.trace = ff.trace.map((ff => "string" === typeof ff ? Cf(ff) : ff)))
    }

    function Of(ff) {
      if (null === ff) return null;
      const tf = ff.properties.$snapshot_data;
      return rf(ff.properties), rf(ff.properties.$set), rf(ff.properties.$set_once), rf(ff.$set), rf(ff.$set_once),
        function(ff) {
          if (Array.isArray(ff))
            for (const tf of ff) {
              const ff = null === tf || void 0 === tf ? void 0 : tf.data;
              if (!ff || "object" !== typeof ff) continue;
              "string" === typeof ff.href && (ff.href = Cf(ff.href));
              const If = ff.payload;
              If && "object" === typeof If && (tf.type === bf.b.Plugin && "string" === typeof ff.plugin && ff.plugin.includes("console") ? Tf(If) : rf(If))
            }
        }(tf), ff
    }
    const kf = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Kf = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      lf = new Set(["data-pad-key", "data-pad-repeat"]),
      Bf = new Set(["href", "src", "srcset", "xlink:href"]),
      Qf = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Yf = "img, picture, video";

    function Af(ff, tf, If) {
      const bf = ff.toLowerCase();
      return "style" === bf ? tf.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Bf.has(bf) && "A" !== If.tagName ? Uf(ff, tf) : kf.has(bf) || Kf.has(bf) || bf.startsWith("data-pad-") && !lf.has(bf) ? tf : tf.replace(/\S/g, "*")
    }

    function Sf(ff) {
      if (!/^(https?:\/\/|\/)/i.test(ff)) return ff;
      let tf;
      try {
        tf = new URL(ff, "https://bloxd.invalid")
      } catch {
        return ff
      }
      const [If = "", ...bf] = tf.pathname.split("/").slice(1), ef = `/${If}${bf.some((ff=>""!==ff))?"/*":""}`;
      return ff.startsWith("/") ? ef : `${tf.origin}${ef}`
    }

    function Vf(ff) {
      if (ff)
        for (const [tf, If] of Object.entries(ff)) Qf.has(tf) ? delete ff[tf] : "string" === typeof If && (ff[tf] = Sf(If))
    }

    function jf(ff) {
      ! function(ff) {
        if (Array.isArray(ff))
          for (const tf of ff) {
            const ff = null === tf || void 0 === tf ? void 0 : tf.data;
            ff && "object" === typeof ff && ("string" === typeof ff.href && (ff.href = Sf(ff.href)), ff.payload && "object" === typeof ff.payload && Vf(ff.payload))
          }
      }(ff.properties.$snapshot_data), Vf(ff.properties), "$screen" === ff.event && String(ff.properties.$screen_name).startsWith("custom: ") && (ff.properties.$screen_name = `custom: ${String(ff.properties.game_analytics_id)}`), Vf(ff.properties.$set), Vf(ff.properties.$set_once), Vf(ff.$set), Vf(ff.$set_once)
    }
    const Rf = bf.j.map((ff => `.${ff}`)).join(", "),
      Pf = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      yf = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function mf(ff, tf) {
      return null !== tf && void 0 !== tf && tf.closest(Rf) ? ff : ff.replace(/\S/g, "*")
    }

    function hf(ff) {
      const tf = function(ff) {
        return ff.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Pf, Yf].join(", "),
            maskTextSelector: "*",
            maskTextFn: ff.showsChat ? mf : null,
            maskAttributeFn: Af
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Pf, (tf = ff.ownOrigins, `img[src^="http"]${tf.map((ff=>`:not([src^="${ff}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ff.showsChat ? yf : `${yf}, ${Rf}`,
            maskAttributeFn: Uf
          }
        };
        var tf
      }(ff);
      return {
        api_host: ff.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ff.recordingId,
          isIdentifiedID: !1,
          sessionID: ff.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...af],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ff.allowAutomatedBrowsers,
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
        enable_recording_console_log: tf.enable_recording_console_log,
        before_send: tf => {
          const If = Of(tf);
          return null === If || (ff.anonymised && jf(If), "$snapshot" === If.event ? function(ff, tf) {
            const {
              $snapshot_data: If,
              $window_id: bf
            } = ff.properties;
            try {
              tf({
                windowId: bf,
                events: If
              })
            } catch (ef) {
              console.error("Session replay couldn't take a page recording batch.", ef)
            }
          }(If, ff.onDomBatch) : ff.onTimelineEvent(If)), null
        },
        disable_session_recording: !ff.recordDom,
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
          ...tf.session_recording
        }
      }
    }

    function vf() {
      return window.__PosthogExtensions__
    }
    var Nf = If(736),
      Gf = If(799);

    function Zf() {
      var ff;
      const tf = navigator,
        If = new Date;
      return {
        local_hour: If.getHours(),
        local_weekday: If.getDay(),
        ...tf.hardwareConcurrency ? {
          cpu_cores: tf.hardwareConcurrency
        } : {},
        ...tf.deviceMemory ? {
          device_memory_gb: tf.deviceMemory
        } : {},
        ...null !== (ff = tf.connection) && void 0 !== ff && ff.effectiveType ? {
          network_type: tf.connection.effectiveType
        } : {}
      }
    }

    function xf(ff) {
      var tf;
      const If = ff.tags;
      return {
        panel_entry_reason: null !== (tf = If.recording_reason) && void 0 !== tf ? tf : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === If.sample_rate ? {} : {
          panel_entry_sample_rate: If.sample_rate
        }
      }
    }

    function Mf(ff, tf) {
      return {
        recording_id: ff.recordingId,
        recording_scopes: ff.scopes.join(","),
        dom_recorded: tf
      }
    }

    function Wf(ff, tf) {
      const If = {};
      for (const [bf, ef] of Object.entries(tf)) If[`${ff}${bf}`] = ef;
      return If
    }
    var qf = If(1198),
      gf = If(6544);
    class pf {
      constructor(ff) {
        this.options = ff, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ff, tf) {
        this.evictExpired(ff, tf);
        let If = this.buckets.get(ff);
        var bf, ef;
        (void 0 === If || tf - If.startMs >= this.options.windowMs) && (If = {
          startMs: tf,
          count: 0,
          suppressed: null !== (bf = null === (ef = If) || void 0 === ef ? void 0 : ef.suppressed) && void 0 !== bf ? bf : 0
        }, this.buckets.set(ff, If));
        if (If.count >= this.options.maxPerWindow) return If.suppressed++, null;
        If.count++;
        const Lf = If.suppressed;
        return If.suppressed = 0, Lf
      }
      evictExpired(ff, tf) {
        if (!(tf - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = tf;
          for (const [If, bf] of this.buckets) {
            const ef = (tf - bf.startMs) / this.options.windowMs;
            If !== ff && ef >= (0 === bf.suppressed ? 1 : 10) && this.buckets.delete(If)
          }
        }
      }
    }

    function Ff(ff, tf, If) {
      const bf = new URL(ff);
      return bf.pathname = `${bf.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(tf)}`, bf.searchParams.set("timestamp", String(Math.round(If - 5e3))), bf.toString()
    }
    class Hf {
      constructor(ff) {
        this.options = ff, this.throttle = new pf({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ff, tf) {
        const If = Date.now(),
          bf = this.throttle.allow("logged", If);
        var ef;
        null !== bf && this.options.captureError(ff.message || ff.name, {
          error_name: ff.name || null,
          error_fingerprint: null !== (ef = tf.fingerprint) && void 0 !== ef ? ef : null,
          suppressed_since_last: bf
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Ff(this.options.dashboardHost, this.options.getSessionId(), If)
          } : {}
        }
      }
    }

    function ft(ff) {
      return ff < 50 ? "<50" : ff < 100 ? "50-100" : ff < 200 ? "100-200" : ff < 400 ? "200-400" : "400+"
    }
    class tt {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ff, tf) {
        this.gamesJoined.includes(ff) || this.gamesJoined.push(ff), null === this.firstGame && (this.firstGame = {
          joinedAtMs: tf,
          leftAtMs: null
        })
      }
      gameLeft(ff) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ff)
      }
      setFlag(ff) {
        return !this.flags.has(ff) && (this.flags.add(ff), !0)
      }
      setFpsTags(ff) {
        this.fpsTags = ff
      }
      addHitch(ff) {
        return !(ff <= this.maxHitchMs) && (this.maxHitchMs = ff, !0)
      }
      addPingSample(ff) {
        const tf = this.pingTags();
        this.pingSumMs += ff, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ff);
        const If = this.pingTags();
        return (null === tf || void 0 === tf ? void 0 : tf.ping_avg_bucket) !== (null === If || void 0 === If ? void 0 : If.ping_avg_bucket) || (null === tf || void 0 === tf ? void 0 : tf.ping_max_bucket) !== (null === If || void 0 === If ? void 0 : If.ping_max_bucket)
      }
      addUnboundKeyPresses(ff) {
        for (const [If, bf] of ff) {
          var tf;
          this.unboundKeyPresses.set(If, (null !== (tf = this.unboundKeyPresses.get(If)) && void 0 !== tf ? tf : 0) + bf)
        }
      }
      setPointerDevice(ff) {
        const tf = ff !== this.pointerDevice;
        return this.pointerDevice = ff, tf
      }
      toProperties() {
        var ff;
        let tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ff = this.gamesJoined[0]) && void 0 !== ff ? ff : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(tf),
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
        let ff = 0,
          tf = "",
          If = 0;
        for (const [bf, ef] of this.unboundKeyPresses) ff += ef, (ef > If || ef === If && bf < tf) && (tf = bf, If = ef);
        return {
          unbound_key_presses: ff,
          top_unbound_key: tf
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: ft(this.pingSumMs / this.pingSamples),
          ping_max_bucket: ft(this.maxPingMs)
        }
      }
      isQuickQuit(ff) {
        var tf;
        if (null === this.firstGame) return !1;
        const If = null !== (tf = this.firstGame.leftAtMs) && void 0 !== tf ? tf : ff;
        return null !== If && If - this.firstGame.joinedAtMs < bf.w
      }
    }
    var It = If(429),
      bt = If(750),
      et = If(452),
      Lt = If(1273),
      nt = If(743),
      Et = If(5143),
      dt = If(22),
      ct = If(2412),
      st = If(28),
      Dt = If(1628),
      zt = If(1490),
      ut = If(1835),
      Xt = If(2761),
      ot = If(1975),
      Ct = If(40912),
      wt = If(99),
      Ut = If(40910),
      Jt = If(1550);
    class rt {
      constructor(ff, tf, If) {
        this.replay = ff, this.quitContext = tf, this.flows = If, this.errorThrottle = new pf({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new pf({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ff => {
            const tf = ff.error;
            this.captureError("error", ff.message, ff.filename ? `${ff.filename}:${ff.lineno}:${ff.colno}` : null, tf instanceof Error ? tf.name : null, (0, Ut.c)(ff))
          })), window.addEventListener("unhandledrejection", (ff => {
            const tf = ff.reason;
            this.captureError("unhandled_rejection", tf instanceof Error ? tf.message : String(tf), null, tf instanceof Error ? tf.name : null, (0, Ut.c)(ff))
          })), st.f.subscribe("unrecoverableError", (ff => {
            this.captureError("unrecoverable", ff, null, null, !0)
          })),
          function(ff) {
            var tf, If;
            if ("undefined" === typeof PerformanceObserver || null === (tf = null === (If = PerformanceObserver.supportedEntryTypes) || void 0 === If ? void 0 : If.includes("long-animation-frame")) || void 0 === tf || !tf) return;
            let bf = null;
            new PerformanceObserver((tf => {
              for (const Lf of tf.getEntries()) {
                var If, ef;
                const tf = Lf,
                  nf = !(null !== bf && tf.startTime - bf.endMs < 50) || tf.duration >= 3 * (null !== (If = null === (ef = bf) || void 0 === ef ? void 0 : ef.durationMs) && void 0 !== If ? If : 0);
                bf = {
                  endMs: tf.startTime + tf.duration,
                  durationMs: tf.duration
                }, !document.hidden && tf.duration >= 100 && nf && ff({
                  frameMs: tf.duration,
                  mainThreadMs: (0, Jt.p)(tf)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ff => {
            this.onFrameHitch(ff)
          }))
      }
      attachToRender() {
        var ff;
        if (this.attachedToRender) return;
        const tf = (0, zt.R)().gameRender();
        if (null === tf) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", tf.renderer],
          ["gpu_vendor", (0, wt.getGpuVendor)()]
        ]));
        const If = null !== (ff = tf.contextEvents) && void 0 !== ff ? ff : tf.canvas;
        If.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), If.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ff, tf, If, ef, Lf) {
        const nf = Jf(tf).slice(0, 300);
        Lf && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Ef = this.errorThrottle.allow(`${ff}:${nf}`, Date.now());
        null !== Ef && (this.replay.captureClientError(ff, nf, {
          source: If,
          error_name: ef,
          suppressed_since_last: Ef
        }), this.replay.addReplayMarker(bf.s.error, {
          kind: ff,
          message: nf
        }))
      }
      onFrameHitch(ff) {
        let {
          frameMs: tf,
          mainThreadMs: If
        } = ff;
        const bf = this.flows.stay;
        if (null === bf || null === bf.playableAtMs || performance.now() - bf.playableAtMs < 2e3) return;
        (0, ot.l)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(tf));
        const ef = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== ef && this.replay.capture("frame_hitch", {
          bE: Math.round(tf),
          main_thread_ms: Math.round(If),
          game_name_with_variation: bf.name,
          suppressed_since_last: ef
        })
      }
    }
    var Tt = If(8626),
      Ot = If(440);
    class kt {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ff, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === tf ? 1 / 0 : ff.indexOf(tf)
      }
      reach(ff) {
        const tf = this.steps.indexOf(ff);
        if (tf > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, tf), null;
        const If = tf === this.gateIndex ? Math.max(tf, this.heldIndex) : tf;
        return If <= this.furthestIndex ? null : (this.furthestIndex = If, If)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Kt = {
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
    class lt {
      constructor(ff) {
        this.threshold = ff, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ff) {
        const {
          count: tf,
          windowMs: If
        } = this.threshold;
        if (!this.armed && ff - this.lastAtMs >= If && (this.armed = !0), this.lastAtMs = ff, !this.armed) return !1;
        for (this.times.push(ff); this.times.length > 0 && ff - this.times[0] >= If;) this.times.shift();
        return !(this.times.length < tf) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Bt {
      constructor(ff) {
        this.onSignal = ff, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [tf, If] of Object.entries(Kt)) this.bursts.set(tf, new lt(If))
      }
      note(ff, tf) {
        if (this.bursts.get(ff).note(tf)) {
          const {
            count: tf,
            windowMs: If
          } = Kt[ff];
          this.signal(ff, tf, If)
        }
      }
      checkIdle(ff) {
        let {
          nowMs: tf,
          lastInputAtMs: If,
          pointerLocked: bf,
          playable: ef,
          visible: Lf
        } = ff;
        tf - (null !== If && void 0 !== If ? If : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && bf && ef && Lf && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const tf = ff && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ff ? 1 : 0),
          frustration_signals: tf.join(",")
        }
      }
      signal(ff, tf, If) {
        this.signalCount++, this.seen.includes(ff) || this.seen.push(ff), this.onSignal(ff, tf, If)
      }
    }
    const Qt = Tt.k.indexOf("first_input"),
      Yt = Tt.k.indexOf("first_move"),
      At = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class St {
      constructor(ff, tf, If) {
        this.replay = ff, this.quitContext = tf, this.deps = If, this.ladder = new kt(Tt.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new pf({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new nf(ff), this.frustration = new Bt(((ff, tf, If) => {
          this.onFrustration(ff, tf, If)
        })), tf.setFlowProperties((ff => this.quitProperties(ff)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ff;
        this.reachStep("page_loaded"), st.f.subscribe("sessionReplayStayOpened", (ff => {
          this.resendStay(ff)
        })), st.f.subscribe("pointerLockUpdate", (ff => {
          this.pointerLockChanged(ff)
        })), st.f.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), st.f.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), st.f.subscribe("controlsTutorialShown", (ff => {
          this.controlsTutorialShown(ff)
        })), st.f.subscribe("showShopTouchTutorial", (ff => {
          !1 !== ff && this.controlsTutorialShown("shop")
        })), st.f.subscribe("appManagerUpdated|openInGameMenuName", (ff => {
          this.inGameMenuChanged(ff)
        })), st.f.subscribe("appManagerUpdated|openEverythingMenuName", (ff => {
          this.everythingMenuChanged(ff)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ff = (0, Ct.c)()) || void 0 === ff || ff.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ff, tf, If) {
        const bf = If && tf === this.lastGameName;
        this.lastGameName = tf, this.stopWatchingMoves();
        const ef = {
          name: tf,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new kt(Tt.k, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = ef, this.reachStayStep("joined"), ff >= 2 && !bf && this.reachStep("second_game"), ef
      }
      gamePlayable() {
        const ff = this.currentStay;
        null !== ff && (ff.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ff = this.currentStay;
        null === ff || null === ff.playableAtMs || ff.ladder.furthestStepIndex >= Qt || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      tD() {
        var ff, tf, If;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ff = this.quitContext.getLastInputAtMs()) && void 0 !== ff ? ff : 0, null !== (tf = null === (If = this.currentStay) || void 0 === If ? void 0 : If.playableAtMs) && void 0 !== tf ? tf : 0),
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
          input: At[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ff) {
        null !== ff && this.menuOpened(ff, "inventory" === ff ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ff) {
        const tf = null === this.everythingMenu;
        this.everythingMenu = ff, null !== ff && (this.menuOpened(ff, ff === Ot.r.SETTINGS ? "first_settings_open" : null), ff === Ot.r.SETTINGS && tf && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ff) {
        ff ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ff) {
        const tf = `controls_tutorial_${ff}`;
        this.activations.has(tf) || (this.activations.add(tf), this.replay.capture("controls_tutorial_shown", {
          tutorial: ff,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ff = this.currentStay;
        null !== ff && ff.unboundKeyPresses < Tt.l && (ff.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ff.unboundKeyPresses
        }))
      }
      noteFrustration(ff) {
        this.frustration.note(ff, this.deps.now())
      }
      quitProperties(ff) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ff),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ff;
        return {
          furthest_step: null !== (ff = this.ladder.furthest) && void 0 !== ff ? ff : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ff) {
        null !== this.ladder.reach(ff) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(bf.s.step, {
          step: Tt.d.indexOf(ff)
        }))
      }
      resendStay(ff) {
        const tf = this.currentStay;
        var If;
        null !== tf && tf.name === ff && this.deps.publishStayProgress({
          furthestStep: null !== (If = tf.ladder.furthest) && void 0 !== If ? If : void 0,
          unboundKeyPresses: tf.unboundKeyPresses
        })
      }
      reachStayStep(ff) {
        var tf;
        const If = null === (tf = this.currentStay) || void 0 === tf ? void 0 : tf.ladder;
        void 0 !== If && null !== If.reach(ff) && this.deps.publishStayProgress({
          furthestStep: If.furthest
        })
      }
      menuOpened(ff, tf) {
        this.replay.capture("menu_opened", {
          menu: ff
        }), null !== tf && this.activate(tf)
      }
      activate(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ff) || (this.activations.add(ff), this.replay.capture(ff, {
          ...tf,
          ...this.timing()
        }))
      }
      timing() {
        var ff, tf;
        const If = this.deps.now(),
          bf = null !== (ff = null === (tf = this.currentStay) || void 0 === tf ? void 0 : tf.playableAtMs) && void 0 !== ff ? ff : null;
        return {
          ms_since_page_load: Math.round(If),
          ms_since_playable: null === bf ? null : Math.round(If - bf)
        }
      }
      onFrustration(ff, tf, If) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(bf.s.frustration, {
          signal: Tt.g.indexOf(ff)
        });
        const ef = this.frustrationThrottle.allow(ff, Date.now());
        null !== ef && this.replay.capture("frustration_signal", {
          signal: ff,
          count: tf,
          window_ms: If,
          suppressed_since_last: ef
        })
      }
      watchMoves() {
        var ff, tf;
        if (0 === this.moveSubscriptions.length && (null !== (ff = null === (tf = this.currentStay) || void 0 === tf ? void 0 : tf.ladder.furthestStepIndex) && void 0 !== ff ? ff : 1 / 0) < Yt) {
          const ff = () => {
            this.moved()
          };
          this.moveSubscriptions = [st.f.subscribe("usedKeyboard", ff), st.f.subscribe("stickMoved", ff)]
        }
      }
      stopWatchingMoves() {
        for (const ff of this.moveSubscriptions) st.f.unsubscribe(ff);
        this.moveSubscriptions = []
      }
    }
    const Vt = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      jt = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Rt(ff) {
      var tf;
      return null !== (tf = jt.find((tf => ff.includes(tf)))) && void 0 !== tf ? tf : "none"
    }

    function Pt(ff, tf, If) {
      return null !== ff && tf - ff < If
    }
    class yt {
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
      setFlowProperties(ff) {
        this.flowProperties = ff
      }
      noteInput(ff) {
        this.history.lastInputAtMs = ff
      }
      noteHitch(ff) {
        this.history.lastHitchAtMs = ff
      }
      noteDeath(ff) {
        this.history.lastDeathAtMs = ff
      }
      noteError(ff) {
        this.history.lastErrorAtMs = ff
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
      noteAdFinished(ff) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ff
      }
      noteLoadStep(ff) {
        this.lastLoadStep = ff
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ff) {
        const tf = function(ff, tf) {
            var If, bf;
            const ef = [];
            return Pt(tf.lastHitchAtMs, ff.nowMs, 15e3) && ef.push("quit_after_hitch"), Pt(tf.lastDeathAtMs, ff.nowMs, 15e3) && ef.push("quit_after_death"), ff.loading ? ef.push("quit_during_load") : "page" !== ff.quitFrom || ff.inGame && !ff.menuOpen || ef.push("quit_in_menu"), Pt(null !== (If = tf.lastInputAtMs) && void 0 !== If ? If : 0, ff.nowMs, 6e4) || ef.push("quit_idle"), (!0 === tf.adPlaying || Pt(null !== (bf = tf.lastAdFinishedAtMs) && void 0 !== bf ? bf : null, ff.nowMs, 3e4)) && ef.push("quit_after_ad"), ef
          }(ff, this.history),
          If = function(ff, tf) {
            var If;
            return Pt(tf.lastDeathAtMs, ff, 1e4) || Pt(null !== (If = tf.lastErrorAtMs) && void 0 !== If ? If : null, ff, 1e4)
          }(ff.nowMs, this.history),
          bf = {
            quit_from: ff.quitFrom,
            in_game: ff.inGame,
            quit_reasons: tf.join(","),
            quit_reason: Rt(tf),
            rage_quit: If,
            ...this.flowProperties(If)
          };
        var ef;
        tf.includes("quit_during_load") && (bf.last_load_step = null !== (ef = this.lastLoadStep) && void 0 !== ef ? ef : "none");
        null !== ff.gameName && (bf.game_name_with_variation = ff.gameName, bf.game_name = (0, et.Tb)(ff.gameName));
        for (const Lf of Vt) bf[Lf] = tf.includes(Lf);
        return {
          reasons: tf,
          properties: bf
        }
      }
    }
    class mt {
      constructor(ff) {
        this.deps = ff, this.quitContext = new yt, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(ff) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ff)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ff) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ff
        })
      }
      gameLeft(ff) {
        const tf = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          If = this.switching,
          bf = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ff) return;
        if (If || (this.loading = !1), tf) return void this.quitContext.forgetGame();
        const ef = this.quitContext.quit({
          quitFrom: "game",
          gameName: ff,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: bf,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), If ? this.captureSwitch(ef) : this.startPendingQuit(ef)
      }
      gameReplayOpened(ff) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ff), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ff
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
      pageHidden(ff) {
        if (this.exited) return;
        this.exited = !0;
        const tf = this.pendingQuit;
        null !== tf && (clearTimeout(tf.timer), this.pendingQuit = null, this.deps.onGameQuit(tf.quit), this.deps.captureOnExit("quit_context", tf.quit.properties, tf.atEpochMs));
        const If = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          bf = this.quitContext.quit(If);
        this.inGame && this.deps.onGameQuit(bf), this.deps.captureOnExit("quit_context", {
          ...ff,
          ...bf.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ff) {
        this.resolvePendingQuitAsSwitch();
        const tf = {
          quit: ff,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === tf && (this.pendingQuit = null, this.deps.onGameQuit(ff), this.deps.capture("quit_context", ff.properties, tf.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = tf
      }
      resolvePendingQuitAsSwitch() {
        const ff = this.pendingQuit;
        null !== ff && (clearTimeout(ff.timer), this.pendingQuit = null, "string" === typeof ff.quit.properties.game_name_with_variation && this.captureSwitch(ff.quit))
      }
      captureSwitch(ff) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ff.properties.game_name_with_variation,
          from_game_name: ff.properties.game_name,
          after_death: ff.reasons.includes("quit_after_death"),
          after_hitch: ff.reasons.includes("quit_after_hitch")
        })
      }
    }
    var ht = If(8642);
    class vt {
      constructor(ff) {
        this.replay = ff, this.pointerLockThrottle = new pf({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ff) {
        ff.onUnboundKey((ff => {
          this.onUnboundKey(ff)
        })), ff.onPointerLock((ff => {
          const tf = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== tf && this.replay.capture("pointer_lock_changed", {
            locked: ff,
            in_game: "inGame" === dt.c.get("gameState"),
            menu_open: (0, ot.l)(),
            suppressed_since_last: tf
          })
        })), st.f.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ff) {
        var tf, If;
        const bf = (0, Dt.c)().gameNameWithVariation;
        bf !== this.game && (this.flush(!1), this.game = bf);
        const ef = null !== (tf = (0, ht.j)(ff)) && void 0 !== tf ? tf : ff;
        this.counts.set(ef, (null !== (If = this.counts.get(ef)) && void 0 !== If ? If : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ff) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const tf = (If = this.counts, [...If].sort(((ff, tf) => tf[1] - ff[1] || (ff[0] < tf[0] ? -1 : 1))));
        var If;
        let bf = 0;
        for (const [, Lf] of tf) bf += Lf;
        const ef = {
          key_counts: Object.fromEntries(tf),
          keys: tf.map((ff => {
            let [tf] = ff;
            return tf
          })).join(","),
          top_key: tf[0][0],
          presses: bf,
          game_name: null === this.game ? null : (0, et.Tb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ff ? this.replay.captureOnExit("unbound_keys", ef) : this.replay.capture("unbound_keys", ef)
      }
    }
    var Nt = If(723);

    function Gt(ff) {
      var tf, If;
      return null !== (tf = null === (If = Nt.o[ff]) || void 0 === If ? void 0 : If.toLowerCase()) && void 0 !== tf ? tf : String(ff)
    }
    class Zt {
      constructor(ff, tf) {
        this.replay = ff, this.quitContext = tf, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ff) {
        if (this.steps.has(ff)) return;
        const tf = performance.now();
        this.steps.set(ff, tf);
        const If = Gt(ff);
        this.quitContext.noteLoadStep(If), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: If,
          step_number: ff,
          ms_since_page_load: Math.round(tf),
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
        let ff = null,
          tf = null;
        for (const [bf, ef] of [...this.steps].sort(((ff, tf) => ff[1] - tf[1]))) null !== tf && (null === ff || ef - tf > ff.ms) && (ff = {
          step: bf,
          ms: ef - tf
        }), tf = ef;
        const If = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: If,
          slowest_load_step: null === ff ? null : Gt(ff.step),
          slowest_load_step_ms: null === ff ? null : Math.round(ff.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var xt = If(766);
    class it {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ff) {
        if (this.events++, 0 !== ff.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: tf,
            deltaY: If
          } = ff;
          0 === tf || 0 === If || ff.shiftKey || this.diagonals++, 0 !== If && this.addPixelStep(Math.abs(If))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ff) {
        this.pixelEvents++, 0 === this.notch && ff >= 10 && (this.notch = ff), (ff >= 2 && ff === this.previousDelta || this.isWholeNotches(ff)) && this.mouseLikeEvents++, this.previousDelta = ff
      }
      isWholeNotches(ff) {
        if (0 === this.notch || ff < 10) return !1;
        const tf = ff > this.notch ? ff / this.notch : this.notch / ff;
        return Math.abs(tf - Math.round(tf)) < .02
      }
      decide() {
        const ff = this.pixelEvents >= 20,
          tf = this.sawPinchGesture || this.diagonals > 0,
          If = this.sawPinchGesture || this.diagonals >= 3 || ff && this.mouseLikeEvents <= .3 * this.pixelEvents,
          bf = this.lineEvents >= 3 || ff && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return If && this.lineEvents > 0 || bf && tf ? "unknown" : If ? "touchpad" : bf ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Mt {
      constructor(ff) {
        this.replay = ff, this.classifier = new it, this.listening = new AbortController
      }
      start() {
        const ff = (0, xt.e)();
        if ("touchOnly" === ff) return;
        const tf = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ff => {
          this.settle(this.classifier.addWheel(ff))
        }), tf), "mouseOnly" === ff && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), tf)
      }
      settle(ff) {
        null !== ff && (this.listening.abort(), this.replay.setPointerDevice(ff))
      }
    }
    const Wt = ["keydown", "pointerdown", "touchstart"];

    function qt() {
      return performance.getEntriesByType("navigation")[0]
    }
    class gt {
      constructor(ff) {
        this.replay = ff, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ff) {
            var tf;
            let If = !1;
            const bf = (tf, bf, ef) => {
              If || (If = !0, ff(tf, bf, ef))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (tf = PerformanceObserver.supportedEntryTypes) && void 0 !== tf && tf.includes("first-input")) {
              const ff = new PerformanceObserver((tf => {
                const [If] = tf.getEntries();
                ff.disconnect(), bf(If.name, If.startTime, !0)
              }));
              return void ff.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const ef = new AbortController,
              Lf = ff => {
                ef.abort(), bf(ff.type, ff.timeStamp, !1)
              };
            for (const nf of Wt) window.addEventListener(nf, Lf, {
              capture: !0,
              passive: !0,
              signal: ef.signal
            })
          }(((ff, tf, If) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ff],
              ["ms_since_page_load", Math.round(tf)],
              ["buffered", If]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ff, tf) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ff],
          ["ms_since_playable", Math.round(performance.now() - tf)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ff = qt(),
          tf = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ff ? Math.round(ff.responseStart) : null,
          first_contentful_paint_ms: tf ? Math.round(tf.startTime) : null,
          dom_content_loaded_ms: null !== ff && void 0 !== ff && ff.domContentLoadedEventEnd ? Math.round(ff.domContentLoadedEventEnd) : null,
          transfer_kb: ff ? Math.round(ff.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const If = () => {
          var ff, tf;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ff = null === (tf = qt()) || void 0 === tf ? void 0 : tf.loadEventStart) && void 0 !== ff ? ff : performance.now())
          })
        };
        "complete" === document.readyState ? If() : window.addEventListener("load", If, {
          once: !0
        })
      }
    }
    class pt {
      constructor(ff, tf) {
        this.replay = ff, this.quitContext = tf, this.settings = dt.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        st.f.subscribe("purchaseStarted", (ff => {
          let {
            product: tf
          } = ff;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: tf
          })
        })), st.f.subscribe("purchaseEnded", (ff => {
          let {
            outcome: tf
          } = ff;
          this.replay.capture("purchase_ended", {
            outcome: tf
          })
        })), st.f.subscribe("adRequested", (ff => {
          let {
            adKind: tf,
            provider: If
          } = ff;
          this.adRequest = {
            adKind: tf,
            provider: If,
            atMs: performance.now()
          }
        })), st.f.subscribe("appManagerUpdated|soundOnFromAd", (ff => {
          ff && null !== this.playingAd ? this.onAdFinished() : ff || null !== this.playingAd || this.onAdStarted()
        })), st.f.subscribe("appManagerUpdated|clientEscMenuOptions", (ff => {
          dt.c.isApplyingDefaults ? this.settings = ff : this.onSettingsChanged(ff)
        }))
      }
      onAdStarted() {
        var ff, tf;
        const If = performance.now(),
          bf = null !== this.adRequest && If - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ff = null === bf || void 0 === bf ? void 0 : bf.adKind) && void 0 !== ff ? ff : "unknown",
          provider: null !== (tf = null === bf || void 0 === bf ? void 0 : bf.provider) && void 0 !== tf ? tf : null,
          startedAtMs: If
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, If))
      }
      onAdFinished() {
        const ff = performance.now(),
          tf = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ff), this.replay.capture("ad_finished", {
          ...this.adProperties(tf, ff),
          ad_ms: Math.round(ff - tf.startedAtMs)
        })
      }
      adProperties(ff, tf) {
        return {
          ad_kind: ff.ad_kind,
          provider: ff.provider,
          minutes_since_page_load: Math.floor(tf / 6e4),
          in_game: "inGame" === dt.c.get("gameState")
        }
      }
      onSettingsChanged(ff) {
        Object.assign(this.pendingSettings, function(ff, tf) {
          const If = {};
          for (const bf of Object.keys(tf)) ff[bf] !== tf[bf] && (If[bf] = tf[bf]);
          return If
        }(this.settings, ff)), this.settings = ff, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Ft(ff) {
      switch ((0, It.l)(ff)) {
        case bt.b.DISCORD_GUILD:
          return "discord_guild";
        case bt.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, It.w)(ff) ? "public" : "private"
      }
    }
    class Ht {
      constructor(ff) {
        this.replay = ff, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new gt(ff), this.leaves = new mt({
          capture: (tf, If, bf) => {
            void 0 === bf ? ff.capture(tf, If) : ff.captureAt(tf, If, bf)
          },
          captureOnExit: (tf, If, bf) => {
            ff.captureOnExit(tf, If, bf)
          },
          onGameQuit: ff => {
            let {
              reasons: tf,
              properties: If
            } = ff;
            const bf = If.game_name_with_variation;
            st.f.Os("sessionReplayGameQuit", {
              reasons: tf,
              gameName: "string" === typeof bf ? bf : null
            })
          },
          isMenuOpen: ot.l,
          isJoinAbandoned: Xt.c,
          now: () => performance.now()
        }), this.joinLoad = new Zt(ff, this.leaves.quitContext), this.flows = function(ff, tf) {
          return new St(ff, tf, {
            now: () => performance.now(),
            isTouchScreen: () => dt.c.get("isTouchScreen"),
            getInputDevice: () => dt.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ff => {
              st.f.Os("sessionReplayStayProgress", ff)
            }
          })
        }(ff, this.leaves.quitContext), this.health = new rt(ff, this.leaves.quitContext, this.flows)
      }
      start() {
        const ff = (0, Ct.c)(),
          tf = new vt(this.replay);
        null !== ff && tf.start(ff), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const If = dt.c.get("gameState");
        "inGame" === If ? this.joinConnectedGame() : "loadingScreen" !== If && "findingLobby" !== If || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pt(this.replay, this.leaves.quitContext).start(), new Mt(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, zt.I)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.aU()
        }), 1e3), window.addEventListener("pagehide", (() => {
          tf.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ff => {
          ff.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ff = ff => {
          var tf, If;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ff.timeStamp), this.flows.input();
          const bf = null !== (tf = null === (If = this.flows.stay) || void 0 === If ? void 0 : If.playableAtMs) && void 0 !== tf ? tf : null;
          this.pageEvents.firstInGameInputSent || null === bf || this.pageEvents.onFirstInGameInput(ff.type, bf)
        };
        for (const tf of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(tf, ff, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        st.f.subscribe("joinedGame", (ff => {
          let {
            gameNameWithVariation: tf,
            lobbyName: If
          } = ff;
          (0, Xt.c)() || this.onJoinedGame(tf, If)
        })), st.f.subscribe("leaveGame", (() => {
          var ff, tf;
          const If = null !== (ff = null === (tf = this.flows.stay) || void 0 === tf ? void 0 : tf.name) && void 0 !== ff ? ff : null;
          this.onLeftGame(), this.leaves.gameLeft(If)
        })), st.f.subscribe("replayViewer|replayLoaded", (() => {
          const ff = this.flows.stay;
          null !== ff && (this.onLeftGame(), this.leaves.gameReplayOpened(ff.name))
        })), st.f.subscribe("matchmakeAndPlayStepCompleted", (ff => {
          let {
            step: tf
          } = ff;
          this.joinLoad.stepCompleted(tf)
        })), st.f.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), st.f.subscribe("joinFailed", (ff => {
          let {
            step: tf,
            severity: If
          } = ff;
          this.leaves.joinFailed({
            step: tf,
            severity: If,
            game_name_with_variation: (0, Dt.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), st.f.subscribe("kickedForAfk", (() => {
          var ff, tf;
          this.leaves.kickedForAfk(null !== (ff = null === (tf = this.flows.stay) || void 0 === tf ? void 0 : tf.name) && void 0 !== ff ? ff : null)
        })), st.f.subscribe("unwantedLeftGame", (ff => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ff.reason,
            can_reconnect: ff.canReconnect,
            automatically_reconnect: ff.automaticallyReconnect,
            requires_refresh: ff.requiresRefresh
          })
        })), st.f.subscribe("appManagerUpdated|gameState", (ff => {
          "loadingScreen" === ff ? this.leaves.joinStarted() : "findingLobby" === ff ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: dt.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ff ? this.onPlayable() : "landingPage" === ff && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), st.f.subscribe("appManagerUpdated|gameEntrySource", (ff => {
          "autoReconnect" !== ff && "manualReconnect" !== ff || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ff
          })
        })), st.f.subscribe("sessionReplayPlayerKill", (ff => {
          let {
            killstreak: tf
          } = ff;
          this.replay.capture("player_kill", {
            killstreak: tf
          })
        }))
      }
      onPlayable() {
        (0, Xt.c)() || (0, Dt.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Dt.g)()) return;
        const {
          gameNameWithVariation: ff,
          lobbyName: tf
        } = (0, Dt.c)();
        null !== ff && null !== tf ? this.onJoinedGame(ff, tf) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ff, tf) {
        this.replay.takeFullSnapshot();
        const If = (0, It.w)(tf),
          bf = dt.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ff, "autoReconnect" === bf || "manualReconnect" === bf), "inGame" === dt.c.get("gameState") && this.flows.gamePlayable();
        const ef = ut.clientSidePartyStateManager.getPartyInformation(),
          Lf = {
            game_name: (0, et.Tb)(ff),
            game_name_with_variation: ff,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Lt.h)(ff, If),
            is_custom_game: (0, nt.l)(ff),
            lobby_type: Ft(tf),
            in_party: null !== ef,
            party_size: null === ef ? 0 : ef.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ff, Lf), this.replay.capture("game_joined", {
          ...Lf,
          entry_source: bf
        }), this.replay.capture("$screen", {
          $screen_name: Lf.is_custom_game ? `custom: ${Lf.game_analytics_id}` : Lf.game_name
        }), this.subscribeToDeaths(ff)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ff = this.flows.stay;
        null !== ff && (this.replay.capture("game_left", {
          game_name_with_variation: ff.name,
          duration_ms: Date.now() - ff.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ff) {
        this.unsubscribeDeaths();
        let tf = !0;
        this.unsubscribeDeaths = ct.gameBridge.subscribe("localPlayerAliveSet", (If => {
          const ef = tf && !If;
          if (tf = If, ef) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [tf, If, ef] = ct.gameBridge.lookup("localPos", null), Lf = {
              x: Math.round(tf),
              y: Math.round(If),
              z: Math.round(ef)
            }, nf = this.flows.stay, Ef = null === nf ? {} : {
              death_number: ++nf.deaths,
              seconds_since_join: Math.round((Date.now() - nf.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Lf,
              game_name_with_variation: ff,
              ...Ef
            }), this.replay.addReplayMarker(bf.s.death, Lf)
          }
        }))
      }
      aU() {
        this.health.attachToRender();
        const ff = performance.now(),
          tf = ff - this.lastTickMs,
          If = tf <= 5e3,
          ef = this.flows.stay;
        if (null !== ef && null !== ef.playableAtMs && !document.hidden && If && ef.visiblePlayedMs < 6e4 && (ef.visiblePlayedMs += tf, ef.visiblePlayedMs >= 6e4)) {
          const tf = Math.round(ff);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: ef.name,
            ms_since_page_load: tf,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: tf
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.tD();
        const Lf = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Lf && If && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / tf : null);
        const nf = Lf ? Et.b.getLastColyseusPingMs() : null;
        var Ef;
        (null !== nf && this.replay.addPingSample(nf), this.framesThisTick = 0, this.lastTickMs = ff, this.ticks++, this.ticks % 2 === 0) && (Lf && (this.inputSinceActiveMarker || !0 === (null === (Ef = (0, Ct.c)()) || void 0 === Ef ? void 0 : Ef.isHeld())) && this.replay.addReplayMarker(bf.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var fI = If(40864),
      tI = If(1404),
      II = If(1387),
      bI = If(40868),
      eI = If(40956);

    function LI(ff) {
      return ff.map((ff => {
        let {
          event: tf
        } = ff;
        return tf.uuid
      }))
    }

    function nI(ff) {
      return ff.length + 64
    }
    async function EI() {
      return new Response("{}")
    }

    function aI(ff, tf, If, bf) {
      return bI.i.fetch(ff, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: tf,
        signal: (0, tI.t)(3e4)
      }, If, void 0, bf)
    }
    class dI {
      constructor(ff) {
        var tf, If, bf, ef;
        let Lf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ff, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (tf = Lf.url) && void 0 !== tf ? tf : `${II.clientSideServerUrls.indexUrl}${fI.o}`, this.post = null !== (If = Lf.post) && void 0 !== If ? If : aI, this.isHidden = null !== (bf = Lf.isHidden) && void 0 !== bf ? bf : () => "hidden" === document.visibilityState, this.journal = null !== (ef = Lf.journal) && void 0 !== ef ? ef : null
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
      add(ff) {
        var tf;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const If = function(ff) {
            const tf = {
              ...ff.properties
            };
            return void 0 !== ff.$set && (tf.$set = {
              ...ff.properties.$set,
              ...ff.$set
            }), void 0 !== ff.$set_once && (tf.$set_once = {
              ...ff.$set_once,
              ...ff.properties.$set_once
            }), void 0 !== ff.$unset && (tf.$unset = ff.$unset), {
              uuid: ff.uuid,
              event: ff.event,
              timestampMs: ff.timestamp.getTime(),
              properties: JSON.stringify(tf)
            }
          }(ff),
          bf = (0, bI.m)(JSON.stringify(If));
        If.properties.length > fI.n || If.event.length > fI.j || nI(this.uploadToken) + bf > fI.e ? console.warn(`Session replay timeline event ${If.event.slice(0,fI.j)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: If,
          bytes: bf,
          attempts: 0
        }), null === (tf = this.journal) || void 0 === tf || tf.timelineQueued(If), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ff, tf) => ff.event.timestampMs - tf.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ff = this.takeBatch();
          this.refusedTokens.has(ff.uploadToken) ? this.settle(ff, ff.events) : this.send(ff, this.unloading || this.isHidden())
        }
      }
      settle(ff, tf) {
        var If;
        ff.journalled && tf.length > 0 && (null === (If = this.journal) || void 0 === If || If.timelineSettled(LI(tf)))
      }
      rejournal(ff, tf) {
        if (!ff.journalled) {
          ff.journalled = !0;
          for (const {
              event: ff
            }
            of tf) {
            var If;
            null === (If = this.journal) || void 0 === If || If.timelineQueued(ff)
          }
        }
      }
      trimToCap() {
        var ff;
        let tf = this.retries.length + this.queue.length - 1e3;
        if (tf <= 0) return void(this.overflowWarned = !1);
        const If = Math.min(tf, this.retries.length),
          bf = this.retries.splice(0, If);
        tf -= If, bf.push(...this.queue.splice(0, tf)), null === (ff = this.journal) || void 0 === ff || ff.timelineSettled(LI(bf)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ff = this.queue.shift(),
          tf = [ff];
        let If = nI(ff.uploadToken) + ff.bytes;
        for (; this.queue.length > 0 && tf.length < fI.f && this.queue[0].uploadToken === ff.uploadToken && If + this.queue[0].bytes <= 32768;) {
          const ff = this.queue.shift();
          tf.push(ff), If += ff.bytes
        }
        return {
          uploadToken: ff.uploadToken,
          events: tf,
          journalled: !0
        }
      }
      async send(ff, tf) {
        const If = await this.sendOnce(ff, tf ? tf => {
          tf ? (this.settle(ff, ff.events), ff.journalled = !1) : this.rejournal(ff, ff.events)
        } : void 0);
        if ("refused" === If && this.refusedTokens.add(ff.uploadToken), "retryLater" !== If) return void this.settle(ff, ff.events);
        const bf = [],
          ef = [];
        for (const Lf of ff.events)(++Lf.attempts < 3 ? bf : ef).push(Lf);
        ef.length > 0 && (this.settle(ff, ef), console.error(`Session replay timeline: dropped ${ef.length} events after 3 attempts.`)), this.rejournal(ff, bf), this.retries.push(...bf), this.trimToCap()
      }
      async sendOnce(ff, tf) {
        const If = {
            uploadToken: ff.uploadToken,
            sentAtMs: Date.now(),
            events: ff.events.map((ff => ff.event))
          },
          bf = JSON.stringify(If);
        let ef, Lf;
        try {
          ef = await this.post(this.url, bf, (0, bI.m)(bf), tf), Lf = await (0, eI.e)(ef)
        } catch (nf) {
          return console.warn("Session replay timeline upload failed.", nf), "retryLater"
        }
        return "dropped" === Lf.outcome ? console.error(`Session replay timeline upload failed with ${ef.status}; dropped ${ff.events.length} events.`) : "refused" === Lf.outcome && console.warn(`Session replay timeline refused: ${Lf.reason}; dropping this recording's events.`), Lf.outcome
      }
    }
    var cI = If(40850),
      sI = If(6513),
      DI = If(1494);
    class zI {
      constructor(ff) {
        var tf;
        this.tags = new tt, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new nf(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: If
        } = ff;
        this.onDomBatch = ff.onDomBatch;
        const Ef = null !== ff.onDomBatch;
        Ef && this.patchRecorder(), this.timeline = new dI(If.uploadToken, ff.dryRun ? {
            post: EI
          } : {
            journal: ff.timelineJournal
          }), this.timeline.start(),
          function(ff) {
            const tf = {
                supportedCompression: [ef.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              If = window;
            If._POSTHOG_REMOTE_CONFIG = {
              ...If._POSTHOG_REMOTE_CONFIG,
              [ff]: {
                config: tf
              }
            }
          }(ff.posthog.projectApiKey), ef.g.init(ff.posthog.projectApiKey, hf({
            apiHost: ff.posthog.apiHost,
            recordingId: If.recordingId,
            recordDom: Ef,
            ownOrigins: [window.location.origin, new URL(II.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: If.anonymised,
            showsChat: (0, bf.H)(If),
            allowAutomatedBrowsers: (0, sI.e)((0, sI.l)(), !1),
            onTimelineEvent: ff => {
              this.timeline.add(ff), "$pageview" === ff.event && ff.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ff.properties.$current_url
              })
            },
            onDomBatch: ff => {
              this.takeDomBatch(ff)
            }
          })), Ef && ef.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = If.recordingId, ef.g.onSessionId((ff => {
            ff !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ff} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ff, tf) {
            const {
              recording: If
            } = ff, bf = {
              ...If.tags,
              site_used: Gf.siteUsed,
              subsite_used: null !== Gf.subsiteUsed && void 0 !== Gf.subsiteUsed ? Gf.subsiteUsed : "",
              is_iframed: Gf.isIframed,
              entry_path: location.pathname,
              ...Zf(),
              ...Mf(If, tf),
              client_build: Nf.e
            };
            ef.g.register(bf), null !== ff.videoStatus && ef.g.register({
              replay_video_status: ff.videoStatus
            }), ef.g.setPersonProperties(bf, {
              ...Wf("initial_", bf),
              ...xf(If)
            })
          }(ff, Ef),
          function(ff) {
            if (ff) return;
            const tf = ff => {
                ef.g.register({
                  replay_visit_key: (0, gf.f)(ff)
                })
              },
              If = (0, qf.peekVisitSessionId)();
            null !== If && tf(If), (0, qf.onVisitStarted)(tf)
          }(If.anonymised), this.fpsMonitor = new Lf.d({
            onEpisodeStarted: ff => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ff)
              }), st.f.Os("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ff => {
              this.capture("low_fps_episode", {
                duration_ms: ff.durationMs,
                min_fps: ff.minFps,
                avg_fps: ff.avgFps
              }), st.f.Os("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Hf({
            dashboardHost: null !== (tf = ff.posthog.dashboardHost) && void 0 !== tf ? tf : ff.posthog.apiHost,
            recordingId: If.recordingId,
            getSessionId: () => ef.g.get_session_id(),
            domRecorded: Ef,
            captureError: (ff, tf) => {
              this.captureClientError("logged", ff, tf)
            }
          }), (0, DI.annotateLoggedErrors)(((ff, tf) => this.errorLogLink.annotate(ff, tf))), new Ht(this).start()
      }
      capture(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        ef.g.capture(ff, tf)
      }
      captureAt(ff, tf, If) {
        ef.g.capture(ff, tf, {
          timestamp: new Date(If)
        })
      }
      captureOnExit(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        ef.g.capture(ff, tf, {
          timestamp: new Date(If)
        })
      }
      captureClientError(ff, tf, If) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ff,
          message: Jf(tf).slice(0, 300),
          source: null,
          error_name: null,
          ...If
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ff = performance.now() + 1500,
          tf = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ff) && clearInterval(tf)
          }), 100)
      }
      setVideoStatus(ff, tf) {
        ef.g.register({
          replay_video_status: ff
        });
        const If = "stopped_cellular" === ff ? "cellular" : "stopped_error" === ff ? "error" : null;
        null !== If ? (this.capture("replay_video_stopped", {
          reason: If,
          detail: null === tf ? null : Jf(tf).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: If
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ff, tf) {
        this.heldMarkers.add(bf.s.videoPaused, {
          paused: ff,
          grabMs: Math.round(10 * tf) / 10
        })
      }
      stopDomRecording() {
        ef.g.stopSessionRecording(), ef.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), ef.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ff) {
        null !== this.onDomBatch ? this.onDomBatch(ff) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ff;
        return !(null === (ff = ef.g.sessionRecording) || void 0 === ff || !ff.started) && (vf().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ff = vf().rrwebPlugins,
            tf = ff.getRecordConsolePlugin;
          ff.getRecordConsolePlugin = () => tf({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ff = vf().rrweb.record,
          tf = ff.takeFullSnapshot;
        ff.takeFullSnapshot = ff => {
          tf(ff), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(bf.s.clock, {
          epochMs: (0, cI.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ff, tf) {
        this.clockMarked && ff % tf !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ff) {
        var tf, If;
        let bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || ef.g.sessionRecordingStarted()) && null !== (tf = null === (If = ef.g.sessionRecording) || void 0 === If ? void 0 : If.tryAddCustomEvent(ff, bf)) && void 0 !== tf && tf
      }
      gameJoined(ff, tf) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(tf), ef.g.register(tf), this.firstGameJoined || (this.firstGameJoined = !0, ef.g.setPersonProperties(void 0, {
          first_game_ever: tf.game_name,
          first_game_ever_with_variation: tf.game_name_with_variation,
          first_game_ever_analytics_id: tf.game_analytics_id
        })), this.tags.gameJoined(ff, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ff) {
        this.tags.setFlag(ff) && this.updateTags()
      }
      addHitch(ff) {
        this.tags.addHitch(ff) && this.updateTags()
      }
      setSessionProperties(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ef.g.register(ff), tf && ef.g.setPersonProperties(ff)
      }
      addPingSample(ff) {
        this.tags.addPingSample(ff) && this.updateTags()
      }
      addFpsSample(ff) {
        this.fpsMonitor.addSample(ff, Date.now());
        const tf = this.fpsMonitor.getTags();
        null !== tf && (this.tags.setFpsTags(tf), this.updateTags())
      }
      addUnboundKeyPresses(ff) {
        this.tags.addUnboundKeyPresses(ff), this.updateTags()
      }
      setPointerDevice(ff) {
        this.tags.setPointerDevice(ff) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ff = this.tags.toProperties(),
          tf = JSON.stringify(ff);
        tf !== this.lastTagsJson && (this.lastTagsJson = tf, ef.g.register(ff), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, ef.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ff of this.gameContextKeys) ef.g.unregister(ff);
        this.gameContextKeys = []
      }
    }
  },
  40850: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf
    });
    const bf = 20;
    let ef = Date.now() - performance.now();

    function Lf() {
      const ff = performance.now(),
        tf = Date.now();
      return Math.abs(tf - (ff + ef)) > bf && (ef = tf - ff), ff + ef
    }
  },
  40868: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      i: () => nf,
      m: () => Lf
    });
    var bf = If(2029);
    const ef = 32768;

    function Lf(ff) {
      return (new TextEncoder).encode(ff).byteLength
    }
    const nf = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ff, tf, If, ef, Lf) {
        if (this.inFlightBytes + If > 49152) return await fetch(ff, tf);
        this.inFlightBytes += If, this.countLabel(ef, 1), null === Lf || void 0 === Lf || Lf(!0);
        const nf = () => {
          this.inFlightBytes -= If, this.countLabel(ef, -1)
        };
        let Ef;
        try {
          Ef = await fetch(ff, {
            ...tf,
            keepalive: !0
          })
        } catch (df) {
          var af;
          if (nf(), null !== (af = tf.signal) && void 0 !== af && af.aborted || (0, bf.c)()) throw df;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", df), null === Lf || void 0 === Lf || Lf(!1), await fetch(ff, tf)
        }
        return nf(), Ef
      }
      isInFlight(ff) {
        var tf;
        return (null !== (tf = this.inFlightLabels.get(ff)) && void 0 !== tf ? tf : 0) > 0
      }
      sendBeacon(ff, tf) {
        const If = Lf(tf);
        return !(this.inFlightBytes + If > 57344) && this.beaconSent(navigator.sendBeacon(ff, new Blob([tf], {
          type: "text/plain"
        })), If)
      }
      sendUploadBeacon(ff, tf, If) {
        return !(this.inFlightBytes + If > 40960) && this.beaconSent(navigator.sendBeacon(ff, tf), If)
      }
      countLabel(ff, tf) {
        var If;
        void 0 !== ff && this.inFlightLabels.set(ff, (null !== (If = this.inFlightLabels.get(ff)) && void 0 !== If ? If : 0) + tf)
      }
      beaconSent(ff, tf) {
        return ff && (this.inFlightBytes += tf, setTimeout((() => {
          this.inFlightBytes -= tf
        }), 1e4)), ff
      }
    }
  },
  40956: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => Ef,
      h: () => nf
    });
    var bf = If(40868),
      ef = If(1404);
    const Lf = 3e4;

    function nf(ff, tf, If, ef) {
      const Lf = (0, bf.m)(JSON.stringify({
          uploadToken: ff,
          sentAtMs: ef,
          events: []
        })),
        nf = [];
      let Ef = [],
        af = Lf;
      for (const df of tf) {
        const tf = (0, bf.m)(JSON.stringify(df)) + 1;
        Ef.length > 0 && (Ef.length >= If.maxEvents || af + tf > If.maxBodyBytes) && (nf.push({
          uploadToken: ff,
          sentAtMs: ef,
          events: Ef
        }), Ef = [], af = Lf), Ef.push(df), af += tf
      }
      return Ef.length > 0 && nf.push({
        uploadToken: ff,
        sentAtMs: ef,
        events: Ef
      }), nf
    }
    async function Ef(ff) {
      if (!ff.ok) return {
        outcome: 408 === ff.status || 429 === ff.status || ff.status >= 500 ? "retryLater" : "dropped"
      };
      const tf = await ff.json();
      return "rejected" in tf ? {
        outcome: tf.retryable ? "retryLater" : "refused",
        reason: tf.reason
      } : {
        outcome: "sent"
      }
    }
    async function af(ff, tf, If) {
      const bf = (0, ef.t)(Lf);
      try {
        const Lf = await fetch(ff, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(tf),
            signal: void 0 === If ? bf : (0, ef.m)([bf, If])
          }),
          {
            outcome: nf,
            reason: af
          } = await Ef(Lf);
        return "refused" === nf || "dropped" === nf ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==af&&void 0!==af?af:Lf.status}`), nf) : "sent" === nf ? "uploaded" : "retryLater"
      } catch (nf) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", nf), "retryLater"
      }
    }
  },
  40864: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      f: () => Lf,
      j: () => nf,
      n: () => Ef,
      o: () => bf
    });
    const bf = "/index/replay/timeline",
      ef = 102400,
      Lf = 100,
      nf = 64,
      Ef = 32768
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);