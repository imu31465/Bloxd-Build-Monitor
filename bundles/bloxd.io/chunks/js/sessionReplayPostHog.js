export const id = 65;
export const ids = [65];
export const modules = {
  42323: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ReplayPostHog: () => st
    });
    var pr = tr(4959),
      sr = tr(42332),
      Kr = tr(42314);
    class Cr {
      constructor(rr) {
        this.replay = rr, this.unsent = []
      }
      add(rr, Lr) {
        this.unsent.push({
          tag: rr,
          payload: Lr
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const br = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      kr = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Sr = "redacted",
      Rr = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Nr = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      yr = /\/play\//i,
      qr = /lobby|party/i;

    function Br(rr) {
      try {
        return decodeURIComponent(rr)
      } catch {
        return null
      }
    }

    function ar(rr) {
      const Lr = rr.includes("%") ? Br(rr) : null;
      if (null === Lr || Lr === rr) return rr;
      let tr = er(`?${Lr}`).slice(1);
      return tr === Lr && (tr = ar(Lr)), tr === Lr ? rr : encodeURIComponent(tr)
    }

    function er(rr) {
      return rr.includes("=") || yr.test(rr) ? rr.replace(Rr, ((rr, Lr, tr, pr) => {
        var sr;
        const Kr = (null !== (sr = Br(tr)) && void 0 !== sr ? sr : tr).toLowerCase();
        if (br.has(Kr)) return `${Lr}${tr}=${Sr}`;
        if (kr.has(Kr) && "" !== pr) return `${Lr}${tr}=<masked>`;
        const Cr = ar(pr);
        return Cr === pr ? rr : `${Lr}${tr}=${Cr}`
      })).replace(Nr, `$1${Sr}`) : rr
    }
    const Zr = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function vr(rr, Lr) {
      return Zr.has(rr.toLowerCase()) ? er(Lr) : Lr
    }

    function wr(rr) {
      return qr.test(rr) ? Sr : er(rr)
    }

    function xr(rr) {
      if (rr)
        for (const [Lr, tr] of Object.entries(rr)) "string" === typeof tr && (rr[Lr] = er(tr))
    }

    function jr(rr) {
      var Lr;
      Array.isArray(rr.payload) && (rr.payload = (Lr = rr.payload).some((rr => "string" === typeof rr && qr.test(rr))) ? [JSON.stringify(Sr)] : Lr.map((rr => "string" === typeof rr ? er(rr) : rr))), Array.isArray(rr.trace) && (rr.trace = rr.trace.map((rr => "string" === typeof rr ? er(rr) : rr)))
    }

    function gr(rr) {
      if (null === rr) return null;
      const Lr = rr.properties.$snapshot_data;
      return xr(rr.properties), xr(rr.properties.$set), xr(rr.properties.$set_once), xr(rr.$set), xr(rr.$set_once),
        function(rr) {
          if (Array.isArray(rr))
            for (const Lr of rr) {
              const rr = null === Lr || void 0 === Lr ? void 0 : Lr.data;
              if (!rr || "object" !== typeof rr) continue;
              "string" === typeof rr.href && (rr.href = er(rr.href));
              const tr = rr.payload;
              tr && "object" === typeof tr && (Lr.type === pr.d.Plugin && "string" === typeof rr.plugin && rr.plugin.includes("console") ? jr(tr) : xr(tr))
            }
        }(Lr), rr
    }
    const cr = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      lr = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      fr = new Set(["data-pad-key", "data-pad-repeat"]),
      ur = new Set(["href", "src", "srcset", "xlink:href"]),
      Hr = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Er = "img, picture, video";

    function Yr(rr, Lr, tr) {
      const pr = rr.toLowerCase();
      return "style" === pr ? Lr.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ur.has(pr) && "A" !== tr.tagName ? vr(rr, Lr) : cr.has(pr) || lr.has(pr) || pr.startsWith("data-pad-") && !fr.has(pr) ? Lr : Lr.replace(/\S/g, "*")
    }

    function Fr(rr) {
      if (!/^(https?:\/\/|\/)/i.test(rr)) return rr;
      let Lr;
      try {
        Lr = new URL(rr, "https://bloxd.invalid")
      } catch {
        return rr
      }
      const [tr = "", ...pr] = Lr.pathname.split("/").slice(1), sr = `/${tr}${pr.some((rr=>""!==rr))?"/*":""}`;
      return rr.startsWith("/") ? sr : `${Lr.origin}${sr}`
    }

    function ir(rr) {
      if (rr)
        for (const [Lr, tr] of Object.entries(rr)) Hr.has(Lr) ? delete rr[Lr] : "string" === typeof tr && (rr[Lr] = Fr(tr))
    }

    function nr(rr) {
      ! function(rr) {
        if (Array.isArray(rr))
          for (const Lr of rr) {
            const rr = null === Lr || void 0 === Lr ? void 0 : Lr.data;
            rr && "object" === typeof rr && ("string" === typeof rr.href && (rr.href = Fr(rr.href)), rr.payload && "object" === typeof rr.payload && ir(rr.payload))
          }
      }(rr.properties.$snapshot_data), ir(rr.properties), "$screen" === rr.event && String(rr.properties.$screen_name).startsWith("custom: ") && (rr.properties.$screen_name = `custom: ${String(rr.properties.game_analytics_id)}`), ir(rr.properties.$set), ir(rr.properties.$set_once), ir(rr.$set), ir(rr.$set_once)
    }
    const Dr = pr.f.map((rr => `.${rr}`)).join(", "),
      Tr = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Jr = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Wr(rr, Lr) {
      return null !== Lr && void 0 !== Lr && Lr.closest(Dr) ? rr : rr.replace(/\S/g, "*")
    }

    function Pr(rr) {
      const Lr = function(rr) {
        return rr.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Tr, Er].join(", "),
            maskTextSelector: "*",
            maskTextFn: rr.showsChat ? Wr : null,
            maskAttributeFn: Yr
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Tr, (Lr = rr.ownOrigins, `img[src^="http"]${Lr.map((rr=>`:not([src^="${rr}/"])`)).join("")}`)].join(", "),
            maskTextSelector: rr.showsChat ? Jr : `${Jr}, ${Dr}`,
            maskAttributeFn: vr
          }
        };
        var Lr
      }(rr);
      return {
        api_host: rr.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: rr.recordingId,
          isIdentifiedID: !1,
          sessionID: rr.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...kr],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: rr.allowAutomatedBrowsers,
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
        enable_recording_console_log: Lr.enable_recording_console_log,
        before_send: Lr => {
          const tr = gr(Lr);
          return null === tr || (rr.anonymised && nr(tr), "$snapshot" === tr.event ? function(rr, Lr) {
            const {
              $snapshot_data: tr,
              $window_id: pr
            } = rr.properties;
            try {
              Lr({
                windowId: pr,
                events: tr
              })
            } catch (sr) {
              console.error("Session replay couldn't take a page recording batch.", sr)
            }
          }(tr, rr.onDomBatch) : rr.onTimelineEvent(tr)), null
        },
        disable_session_recording: !rr.recordDom,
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
          ...Lr.session_recording
        }
      }
    }

    function or() {
      return window.__PosthogExtensions__
    }
    var Or = tr(677),
      Ar = tr(144);

    function dr() {
      var rr;
      const Lr = navigator,
        tr = new Date;
      return {
        local_hour: tr.getHours(),
        local_weekday: tr.getDay(),
        ...Lr.hardwareConcurrency ? {
          cpu_cores: Lr.hardwareConcurrency
        } : {},
        ...Lr.deviceMemory ? {
          device_memory_gb: Lr.deviceMemory
        } : {},
        ...null !== (rr = Lr.connection) && void 0 !== rr && rr.effectiveType ? {
          network_type: Lr.connection.effectiveType
        } : {}
      }
    }

    function Ir(rr) {
      var Lr;
      const tr = rr.tags;
      return {
        panel_entry_reason: null !== (Lr = tr.recording_reason) && void 0 !== Lr ? Lr : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === tr.sample_rate ? {} : {
          panel_entry_sample_rate: tr.sample_rate
        }
      }
    }

    function Xr(rr, Lr) {
      return {
        recording_id: rr.recordingId,
        recording_scopes: rr.scopes.join(","),
        dom_recorded: Lr
      }
    }

    function Mr(rr, Lr) {
      const tr = {};
      for (const [pr, sr] of Object.entries(Lr)) tr[`${rr}${pr}`] = sr;
      return tr
    }
    var hr = tr(713),
      mr = tr(5910);
    class Gr {
      constructor(rr) {
        this.options = rr, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(rr, Lr) {
        this.evictExpired(rr, Lr);
        let tr = this.buckets.get(rr);
        var pr, sr;
        (void 0 === tr || Lr - tr.startMs >= this.options.windowMs) && (tr = {
          startMs: Lr,
          count: 0,
          suppressed: null !== (pr = null === (sr = tr) || void 0 === sr ? void 0 : sr.suppressed) && void 0 !== pr ? pr : 0
        }, this.buckets.set(rr, tr));
        if (tr.count >= this.options.maxPerWindow) return tr.suppressed++, null;
        tr.count++;
        const Kr = tr.suppressed;
        return tr.suppressed = 0, Kr
      }
      evictExpired(rr, Lr) {
        if (!(Lr - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Lr;
          for (const [tr, pr] of this.buckets) {
            const sr = (Lr - pr.startMs) / this.options.windowMs;
            tr !== rr && sr >= (0 === pr.suppressed ? 1 : 10) && this.buckets.delete(tr)
          }
        }
      }
    }

    function Qr(rr, Lr, tr) {
      const pr = new URL(rr);
      return pr.pathname = `${pr.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Lr)}`, pr.searchParams.set("timestamp", String(Math.round(tr - 5e3))), pr.toString()
    }
    class Vr {
      constructor(rr) {
        this.options = rr, this.throttle = new Gr({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(rr, Lr) {
        const tr = Date.now(),
          pr = this.throttle.allow("logged", tr);
        var sr;
        null !== pr && this.options.captureError(rr.message || rr.name, {
          error_name: rr.name || null,
          error_fingerprint: null !== (sr = Lr.fingerprint) && void 0 !== sr ? sr : null,
          suppressed_since_last: pr
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Qr(this.options.dashboardHost, this.options.getSessionId(), tr)
          } : {}
        }
      }
    }

    function zr(rr) {
      return rr < 50 ? "<50" : rr < 100 ? "50-100" : rr < 200 ? "100-200" : rr < 400 ? "200-400" : "400+"
    }
    class Ur {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(rr, Lr) {
        this.gamesJoined.includes(rr) || this.gamesJoined.push(rr), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Lr,
          leftAtMs: null
        })
      }
      gameLeft(rr) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = rr)
      }
      setFlag(rr) {
        return !this.flags.has(rr) && (this.flags.add(rr), !0)
      }
      setFpsTags(rr) {
        this.fpsTags = rr
      }
      addHitch(rr) {
        return !(rr <= this.maxHitchMs) && (this.maxHitchMs = rr, !0)
      }
      addPingSample(rr) {
        const Lr = this.pingTags();
        this.pingSumMs += rr, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, rr);
        const tr = this.pingTags();
        return (null === Lr || void 0 === Lr ? void 0 : Lr.ping_avg_bucket) !== (null === tr || void 0 === tr ? void 0 : tr.ping_avg_bucket) || (null === Lr || void 0 === Lr ? void 0 : Lr.ping_max_bucket) !== (null === tr || void 0 === tr ? void 0 : tr.ping_max_bucket)
      }
      addUnboundKeyPresses(rr) {
        for (const [tr, pr] of rr) {
          var Lr;
          this.unboundKeyPresses.set(tr, (null !== (Lr = this.unboundKeyPresses.get(tr)) && void 0 !== Lr ? Lr : 0) + pr)
        }
      }
      toProperties() {
        var rr;
        let Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (rr = this.gamesJoined[0]) && void 0 !== rr ? rr : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Lr),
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
        let rr = 0,
          Lr = "",
          tr = 0;
        for (const [pr, sr] of this.unboundKeyPresses) rr += sr, (sr > tr || sr === tr && pr < Lr) && (Lr = pr, tr = sr);
        return {
          unbound_key_presses: rr,
          top_unbound_key: Lr
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: zr(this.pingSumMs / this.pingSamples),
          ping_max_bucket: zr(this.maxPingMs)
        }
      }
      isQuickQuit(rr) {
        var Lr;
        if (null === this.firstGame) return !1;
        const tr = null !== (Lr = this.firstGame.leftAtMs) && void 0 !== Lr ? Lr : rr;
        return null !== tr && tr - this.firstGame.joinedAtMs < pr.q
      }
    }
    var rL = tr(1362),
      LL = tr(1194),
      tL = tr(388),
      pL = tr(1201),
      sL = tr(1190),
      KL = tr(4133),
      CL = tr(26),
      bL = tr(2237),
      kL = tr(33),
      SL = tr(1516),
      RL = tr(1437),
      NL = tr(1723),
      yL = tr(2537),
      qL = tr(1864),
      BL = tr(42303),
      aL = tr(107),
      eL = tr(42300),
      ZL = tr(1466);
    class vL {
      constructor(rr, Lr, tr) {
        this.replay = rr, this.quitContext = Lr, this.flows = tr, this.errorThrottle = new Gr({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Gr({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (rr => {
            const Lr = rr.error;
            this.captureError("error", rr.message, rr.filename ? `${rr.filename}:${rr.lineno}:${rr.colno}` : null, Lr instanceof Error ? Lr.name : null, (0, eL.d)(rr))
          })), window.addEventListener("unhandledrejection", (rr => {
            const Lr = rr.reason;
            this.captureError("unhandled_rejection", Lr instanceof Error ? Lr.message : String(Lr), null, Lr instanceof Error ? Lr.name : null, (0, eL.d)(rr))
          })), kL.l.subscribe("unrecoverableError", (rr => {
            this.captureError("unrecoverable", rr, null, null, !0)
          })),
          function(rr) {
            var Lr, tr;
            if ("undefined" === typeof PerformanceObserver || null === (Lr = null === (tr = PerformanceObserver.supportedEntryTypes) || void 0 === tr ? void 0 : tr.includes("long-animation-frame")) || void 0 === Lr || !Lr) return;
            let pr = null;
            new PerformanceObserver((Lr => {
              for (const Kr of Lr.getEntries()) {
                var tr, sr;
                const Lr = Kr,
                  Cr = !(null !== pr && Lr.startTime - pr.endMs < 50) || Lr.duration >= 3 * (null !== (tr = null === (sr = pr) || void 0 === sr ? void 0 : sr.durationMs) && void 0 !== tr ? tr : 0);
                pr = {
                  endMs: Lr.startTime + Lr.duration,
                  durationMs: Lr.duration
                }, !document.hidden && Lr.duration >= 100 && Cr && rr({
                  frameMs: Lr.duration,
                  mainThreadMs: (0, ZL.r)(Lr)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((rr => {
            this.onFrameHitch(rr)
          }))
      }
      attachToRender() {
        var rr;
        if (this.attachedToRender) return;
        const Lr = (0, RL.U)().gameRender();
        if (null === Lr) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Lr.renderer],
          ["gpu_vendor", (0, aL.getGpuVendor)()]
        ]));
        const tr = null !== (rr = Lr.contextEvents) && void 0 !== rr ? rr : Lr.canvas;
        tr.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), tr.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(rr, Lr, tr, sr, Kr) {
        const Cr = wr(Lr).slice(0, 300);
        Kr && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const br = this.errorThrottle.allow(`${rr}:${Cr}`, Date.now());
        null !== br && (this.replay.captureClientError(rr, Cr, {
          source: tr,
          error_name: sr,
          suppressed_since_last: br
        }), this.replay.addReplayMarker(pr.m.error, {
          kind: rr,
          message: Cr
        }))
      }
      onFrameHitch(rr) {
        let {
          frameMs: Lr,
          mainThreadMs: tr
        } = rr;
        const pr = this.flows.stay;
        if (null === pr || null === pr.playableAtMs || performance.now() - pr.playableAtMs < 2e3) return;
        (0, qL.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Lr));
        const sr = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== sr && this.replay.capture("frame_hitch", {
          qk: Math.round(Lr),
          main_thread_ms: Math.round(tr),
          game_name_with_variation: pr.name,
          suppressed_since_last: sr
        })
      }
    }
    var wL = tr(7772),
      xL = tr(375);
    class jL {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = rr, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Lr ? 1 / 0 : rr.indexOf(Lr)
      }
      reach(rr) {
        const Lr = this.steps.indexOf(rr);
        if (Lr > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Lr), null;
        const tr = Lr === this.gateIndex ? Math.max(Lr, this.heldIndex) : Lr;
        return tr <= this.furthestIndex ? null : (this.furthestIndex = tr, tr)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const gL = {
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
    class cL {
      constructor(rr) {
        this.threshold = rr, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(rr) {
        const {
          count: Lr,
          windowMs: tr
        } = this.threshold;
        if (!this.armed && rr - this.lastAtMs >= tr && (this.armed = !0), this.lastAtMs = rr, !this.armed) return !1;
        for (this.times.push(rr); this.times.length > 0 && rr - this.times[0] >= tr;) this.times.shift();
        return !(this.times.length < Lr) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class lL {
      constructor(rr) {
        this.onSignal = rr, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Lr, tr] of Object.entries(gL)) this.bursts.set(Lr, new cL(tr))
      }
      note(rr, Lr) {
        if (this.bursts.get(rr).note(Lr)) {
          const {
            count: Lr,
            windowMs: tr
          } = gL[rr];
          this.signal(rr, Lr, tr)
        }
      }
      checkIdle(rr) {
        let {
          nowMs: Lr,
          lastInputAtMs: tr,
          pointerLocked: pr,
          playable: sr,
          visible: Kr
        } = rr;
        Lr - (null !== tr && void 0 !== tr ? tr : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && pr && sr && Kr && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = rr && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (rr ? 1 : 0),
          frustration_signals: Lr.join(",")
        }
      }
      signal(rr, Lr, tr) {
        this.signalCount++, this.seen.includes(rr) || this.seen.push(rr), this.onSignal(rr, Lr, tr)
      }
    }
    const fL = wL.i.indexOf("first_input"),
      uL = wL.i.indexOf("first_move"),
      HL = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class EL {
      constructor(rr, Lr, tr) {
        this.replay = rr, this.quitContext = Lr, this.deps = tr, this.ladder = new jL(wL.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Gr({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Cr(rr), this.frustration = new lL(((rr, Lr, tr) => {
          this.onFrustration(rr, Lr, tr)
        })), Lr.setFlowProperties((rr => this.quitProperties(rr)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var rr;
        this.reachStep("page_loaded"), kL.l.subscribe("sessionReplayStayOpened", (rr => {
          this.resendStay(rr)
        })), kL.l.subscribe("pointerLockUpdate", (rr => {
          this.pointerLockChanged(rr)
        })), kL.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), kL.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), kL.l.subscribe("controlsTutorialShown", (rr => {
          this.controlsTutorialShown(rr)
        })), kL.l.subscribe("showShopTouchTutorial", (rr => {
          !1 !== rr && this.controlsTutorialShown("shop")
        })), kL.l.subscribe("appManagerUpdated|openInGameMenuName", (rr => {
          this.inGameMenuChanged(rr)
        })), kL.l.subscribe("appManagerUpdated|openEverythingMenuName", (rr => {
          this.everythingMenuChanged(rr)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (rr = (0, BL.e)()) || void 0 === rr || rr.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(rr, Lr, tr) {
        const pr = tr && Lr === this.lastGameName;
        this.lastGameName = Lr, this.stopWatchingMoves();
        const sr = {
          name: Lr,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new jL(wL.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = sr, this.reachStayStep("joined"), rr >= 2 && !pr && this.reachStep("second_game"), sr
      }
      gamePlayable() {
        const rr = this.currentStay;
        null !== rr && (rr.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const rr = this.currentStay;
        null === rr || null === rr.playableAtMs || rr.ladder.furthestStepIndex >= fL || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      ON() {
        var rr, Lr, tr;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (rr = this.quitContext.getLastInputAtMs()) && void 0 !== rr ? rr : 0, null !== (Lr = null === (tr = this.currentStay) || void 0 === tr ? void 0 : tr.playableAtMs) && void 0 !== Lr ? Lr : 0),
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
          input: HL[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(rr) {
        null !== rr && this.menuOpened(rr, "inventory" === rr ? "first_inventory_open" : null)
      }
      everythingMenuChanged(rr) {
        const Lr = null === this.everythingMenu;
        this.everythingMenu = rr, null !== rr && (this.menuOpened(rr, rr === xL.o.SETTINGS ? "first_settings_open" : null), rr === xL.o.SETTINGS && Lr && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(rr) {
        rr ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(rr) {
        const Lr = `controls_tutorial_${rr}`;
        this.activations.has(Lr) || (this.activations.add(Lr), this.replay.capture("controls_tutorial_shown", {
          tutorial: rr,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const rr = this.currentStay;
        null !== rr && rr.unboundKeyPresses < wL.l && (rr.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: rr.unboundKeyPresses
        }))
      }
      noteFrustration(rr) {
        this.frustration.note(rr, this.deps.now())
      }
      quitProperties(rr) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(rr),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var rr;
        return {
          furthest_step: null !== (rr = this.ladder.furthest) && void 0 !== rr ? rr : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(rr) {
        null !== this.ladder.reach(rr) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(pr.m.step, {
          step: wL.d.indexOf(rr)
        }))
      }
      resendStay(rr) {
        const Lr = this.currentStay;
        var tr;
        null !== Lr && Lr.name === rr && this.deps.publishStayProgress({
          furthestStep: null !== (tr = Lr.ladder.furthest) && void 0 !== tr ? tr : void 0,
          unboundKeyPresses: Lr.unboundKeyPresses
        })
      }
      reachStayStep(rr) {
        var Lr;
        const tr = null === (Lr = this.currentStay) || void 0 === Lr ? void 0 : Lr.ladder;
        void 0 !== tr && null !== tr.reach(rr) && this.deps.publishStayProgress({
          furthestStep: tr.furthest
        })
      }
      menuOpened(rr, Lr) {
        this.replay.capture("menu_opened", {
          menu: rr
        }), null !== Lr && this.activate(Lr)
      }
      activate(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(rr) || (this.activations.add(rr), this.replay.capture(rr, {
          ...Lr,
          ...this.timing()
        }))
      }
      timing() {
        var rr, Lr;
        const tr = this.deps.now(),
          pr = null !== (rr = null === (Lr = this.currentStay) || void 0 === Lr ? void 0 : Lr.playableAtMs) && void 0 !== rr ? rr : null;
        return {
          ms_since_page_load: Math.round(tr),
          ms_since_playable: null === pr ? null : Math.round(tr - pr)
        }
      }
      onFrustration(rr, Lr, tr) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(pr.m.frustration, {
          signal: wL.e.indexOf(rr)
        });
        const sr = this.frustrationThrottle.allow(rr, Date.now());
        null !== sr && this.replay.capture("frustration_signal", {
          signal: rr,
          count: Lr,
          window_ms: tr,
          suppressed_since_last: sr
        })
      }
      watchMoves() {
        var rr, Lr;
        if (0 === this.moveSubscriptions.length && (null !== (rr = null === (Lr = this.currentStay) || void 0 === Lr ? void 0 : Lr.ladder.furthestStepIndex) && void 0 !== rr ? rr : 1 / 0) < uL) {
          const rr = () => {
            this.moved()
          };
          this.moveSubscriptions = [kL.l.subscribe("usedKeyboard", rr), kL.l.subscribe("stickMoved", rr)]
        }
      }
      stopWatchingMoves() {
        for (const rr of this.moveSubscriptions) kL.l.unsubscribe(rr);
        this.moveSubscriptions = []
      }
    }
    const YL = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      FL = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function iL(rr) {
      var Lr;
      return null !== (Lr = FL.find((Lr => rr.includes(Lr)))) && void 0 !== Lr ? Lr : "none"
    }

    function nL(rr, Lr, tr) {
      return null !== rr && Lr - rr < tr
    }
    class DL {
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
      setFlowProperties(rr) {
        this.flowProperties = rr
      }
      noteInput(rr) {
        this.history.lastInputAtMs = rr
      }
      noteHitch(rr) {
        this.history.lastHitchAtMs = rr
      }
      noteDeath(rr) {
        this.history.lastDeathAtMs = rr
      }
      noteError(rr) {
        this.history.lastErrorAtMs = rr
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
      noteAdFinished(rr) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = rr
      }
      noteLoadStep(rr) {
        this.lastLoadStep = rr
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(rr) {
        const Lr = function(rr, Lr) {
            var tr, pr;
            const sr = [];
            return nL(Lr.lastHitchAtMs, rr.nowMs, 15e3) && sr.push("quit_after_hitch"), nL(Lr.lastDeathAtMs, rr.nowMs, 15e3) && sr.push("quit_after_death"), rr.loading ? sr.push("quit_during_load") : "page" !== rr.quitFrom || rr.inGame && !rr.menuOpen || sr.push("quit_in_menu"), nL(null !== (tr = Lr.lastInputAtMs) && void 0 !== tr ? tr : 0, rr.nowMs, 6e4) || sr.push("quit_idle"), (!0 === Lr.adPlaying || nL(null !== (pr = Lr.lastAdFinishedAtMs) && void 0 !== pr ? pr : null, rr.nowMs, 3e4)) && sr.push("quit_after_ad"), sr
          }(rr, this.history),
          tr = function(rr, Lr) {
            var tr;
            return nL(Lr.lastDeathAtMs, rr, 1e4) || nL(null !== (tr = Lr.lastErrorAtMs) && void 0 !== tr ? tr : null, rr, 1e4)
          }(rr.nowMs, this.history),
          pr = {
            quit_from: rr.quitFrom,
            in_game: rr.inGame,
            quit_reasons: Lr.join(","),
            quit_reason: iL(Lr),
            rage_quit: tr,
            ...this.flowProperties(tr)
          };
        var sr;
        Lr.includes("quit_during_load") && (pr.last_load_step = null !== (sr = this.lastLoadStep) && void 0 !== sr ? sr : "none");
        null !== rr.gameName && (pr.game_name_with_variation = rr.gameName, pr.game_name = (0, tL.ic)(rr.gameName));
        for (const Kr of YL) pr[Kr] = Lr.includes(Kr);
        return {
          reasons: Lr,
          properties: pr
        }
      }
    }
    class TL {
      constructor(rr) {
        this.deps = rr, this.quitContext = new DL, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(rr) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", rr)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(rr) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: rr
        })
      }
      gameLeft(rr) {
        const Lr = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          tr = this.switching,
          pr = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === rr) return;
        if (tr || (this.loading = !1), Lr) return void this.quitContext.forgetGame();
        const sr = this.quitContext.quit({
          quitFrom: "game",
          gameName: rr,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: pr,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), tr ? this.captureSwitch(sr) : this.startPendingQuit(sr)
      }
      gameReplayOpened(rr) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(rr), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: rr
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
      pageHidden(rr) {
        if (this.exited) return;
        this.exited = !0;
        const Lr = this.pendingQuit;
        null !== Lr && (clearTimeout(Lr.timer), this.pendingQuit = null, this.deps.onGameQuit(Lr.quit), this.deps.captureOnExit("quit_context", Lr.quit.properties, Lr.atEpochMs));
        const tr = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          pr = this.quitContext.quit(tr);
        this.inGame && this.deps.onGameQuit(pr), this.deps.captureOnExit("quit_context", {
          ...rr,
          ...pr.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(rr) {
        this.resolvePendingQuitAsSwitch();
        const Lr = {
          quit: rr,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Lr && (this.pendingQuit = null, this.deps.onGameQuit(rr), this.deps.capture("quit_context", rr.properties, Lr.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Lr
      }
      resolvePendingQuitAsSwitch() {
        const rr = this.pendingQuit;
        null !== rr && (clearTimeout(rr.timer), this.pendingQuit = null, "string" === typeof rr.quit.properties.game_name_with_variation && this.captureSwitch(rr.quit))
      }
      captureSwitch(rr) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: rr.properties.game_name_with_variation,
          from_game_name: rr.properties.game_name,
          after_death: rr.reasons.includes("quit_after_death"),
          after_hitch: rr.reasons.includes("quit_after_hitch")
        })
      }
    }
    var JL = tr(7779);
    class WL {
      constructor(rr) {
        this.replay = rr, this.pointerLockThrottle = new Gr({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(rr) {
        rr.onUnboundKey((rr => {
          this.onUnboundKey(rr)
        })), rr.onPointerLock((rr => {
          const Lr = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Lr && this.replay.capture("pointer_lock_changed", {
            locked: rr,
            in_game: "inGame" === CL.d.get("gameState"),
            menu_open: (0, qL.s)(),
            suppressed_since_last: Lr
          })
        })), kL.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(rr) {
        var Lr, tr;
        const pr = (0, SL.b)().gameNameWithVariation;
        pr !== this.game && (this.flush(!1), this.game = pr);
        const sr = null !== (Lr = (0, JL.k)(rr)) && void 0 !== Lr ? Lr : rr;
        this.counts.set(sr, (null !== (tr = this.counts.get(sr)) && void 0 !== tr ? tr : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(rr) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Lr = (tr = this.counts, [...tr].sort(((rr, Lr) => Lr[1] - rr[1] || (rr[0] < Lr[0] ? -1 : 1))));
        var tr;
        let pr = 0;
        for (const [, Kr] of Lr) pr += Kr;
        const sr = {
          key_counts: Object.fromEntries(Lr),
          keys: Lr.map((rr => {
            let [Lr] = rr;
            return Lr
          })).join(","),
          top_key: Lr[0][0],
          presses: pr,
          game_name: null === this.game ? null : (0, tL.ic)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), rr ? this.replay.captureOnExit("unbound_keys", sr) : this.replay.capture("unbound_keys", sr)
      }
    }
    var PL = tr(160);

    function oL(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = PL.n[rr]) || void 0 === tr ? void 0 : tr.toLowerCase()) && void 0 !== Lr ? Lr : String(rr)
    }
    class OL {
      constructor(rr, Lr) {
        this.replay = rr, this.quitContext = Lr, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(rr) {
        if (this.steps.has(rr)) return;
        const Lr = performance.now();
        this.steps.set(rr, Lr);
        const tr = oL(rr);
        this.quitContext.noteLoadStep(tr), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: tr,
          step_number: rr,
          ms_since_page_load: Math.round(Lr),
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
        let rr = null,
          Lr = null;
        for (const [pr, sr] of [...this.steps].sort(((rr, Lr) => rr[1] - Lr[1]))) null !== Lr && (null === rr || sr - Lr > rr.ms) && (rr = {
          step: pr,
          ms: sr - Lr
        }), Lr = sr;
        const tr = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: tr,
          slowest_load_step: null === rr ? null : oL(rr.step),
          slowest_load_step_ms: null === rr ? null : Math.round(rr.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const AL = ["keydown", "pointerdown", "touchstart"];

    function dL() {
      return performance.getEntriesByType("navigation")[0]
    }
    class IL {
      constructor(rr) {
        this.replay = rr, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(rr) {
            var Lr;
            let tr = !1;
            const pr = (Lr, pr, sr) => {
              tr || (tr = !0, rr(Lr, pr, sr))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Lr = PerformanceObserver.supportedEntryTypes) && void 0 !== Lr && Lr.includes("first-input")) {
              const rr = new PerformanceObserver((Lr => {
                const [tr] = Lr.getEntries();
                rr.disconnect(), pr(tr.name, tr.startTime, !0)
              }));
              return void rr.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const sr = new AbortController,
              Kr = rr => {
                sr.abort(), pr(rr.type, rr.timeStamp, !1)
              };
            for (const Cr of AL) window.addEventListener(Cr, Kr, {
              capture: !0,
              passive: !0,
              signal: sr.signal
            })
          }(((rr, Lr, tr) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", rr],
              ["ms_since_page_load", Math.round(Lr)],
              ["buffered", tr]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(rr, Lr) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", rr],
          ["ms_since_playable", Math.round(performance.now() - Lr)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const rr = dL(),
          Lr = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: rr ? Math.round(rr.responseStart) : null,
          first_contentful_paint_ms: Lr ? Math.round(Lr.startTime) : null,
          dom_content_loaded_ms: null !== rr && void 0 !== rr && rr.domContentLoadedEventEnd ? Math.round(rr.domContentLoadedEventEnd) : null,
          transfer_kb: rr ? Math.round(rr.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const tr = () => {
          var rr, Lr;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (rr = null === (Lr = dL()) || void 0 === Lr ? void 0 : Lr.loadEventStart) && void 0 !== rr ? rr : performance.now())
          })
        };
        "complete" === document.readyState ? tr() : window.addEventListener("load", tr, {
          once: !0
        })
      }
    }
    class XL {
      constructor(rr, Lr) {
        this.replay = rr, this.quitContext = Lr, this.settings = CL.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        kL.l.subscribe("purchaseStarted", (rr => {
          let {
            product: Lr
          } = rr;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Lr
          })
        })), kL.l.subscribe("purchaseEnded", (rr => {
          let {
            outcome: Lr
          } = rr;
          this.replay.capture("purchase_ended", {
            outcome: Lr
          })
        })), kL.l.subscribe("adRequested", (rr => {
          let {
            adKind: Lr,
            provider: tr
          } = rr;
          this.adRequest = {
            adKind: Lr,
            provider: tr,
            atMs: performance.now()
          }
        })), kL.l.subscribe("appManagerUpdated|soundOnFromAd", (rr => {
          rr && null !== this.playingAd ? this.onAdFinished() : rr || null !== this.playingAd || this.onAdStarted()
        })), kL.l.subscribe("appManagerUpdated|clientEscMenuOptions", (rr => {
          CL.d.isApplyingDefaults ? this.settings = rr : this.onSettingsChanged(rr)
        }))
      }
      onAdStarted() {
        var rr, Lr;
        const tr = performance.now(),
          pr = null !== this.adRequest && tr - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (rr = null === pr || void 0 === pr ? void 0 : pr.adKind) && void 0 !== rr ? rr : "unknown",
          provider: null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.provider) && void 0 !== Lr ? Lr : null,
          startedAtMs: tr
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, tr))
      }
      onAdFinished() {
        const rr = performance.now(),
          Lr = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(rr), this.replay.capture("ad_finished", {
          ...this.adProperties(Lr, rr),
          ad_ms: Math.round(rr - Lr.startedAtMs)
        })
      }
      adProperties(rr, Lr) {
        return {
          ad_kind: rr.ad_kind,
          provider: rr.provider,
          minutes_since_page_load: Math.floor(Lr / 6e4),
          in_game: "inGame" === CL.d.get("gameState")
        }
      }
      onSettingsChanged(rr) {
        Object.assign(this.pendingSettings, function(rr, Lr) {
          const tr = {};
          for (const pr of Object.keys(Lr)) rr[pr] !== Lr[pr] && (tr[pr] = Lr[pr]);
          return tr
        }(this.settings, rr)), this.settings = rr, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function ML(rr) {
      switch ((0, rL.q)(rr)) {
        case LL.c.DISCORD_GUILD:
          return "discord_guild";
        case LL.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, rL.J)(rr) ? "public" : "private"
      }
    }
    class hL {
      constructor(rr) {
        this.replay = rr, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new IL(rr), this.leaves = new TL({
          capture: (Lr, tr, pr) => {
            void 0 === pr ? rr.capture(Lr, tr) : rr.captureAt(Lr, tr, pr)
          },
          captureOnExit: (Lr, tr, pr) => {
            rr.captureOnExit(Lr, tr, pr)
          },
          onGameQuit: rr => {
            let {
              reasons: Lr,
              properties: tr
            } = rr;
            const pr = tr.game_name_with_variation;
            kL.l.qN("sessionReplayGameQuit", {
              reasons: Lr,
              gameName: "string" === typeof pr ? pr : null
            })
          },
          isMenuOpen: qL.s,
          isJoinAbandoned: yL.d,
          now: () => performance.now()
        }), this.joinLoad = new OL(rr, this.leaves.quitContext), this.flows = function(rr, Lr) {
          return new EL(rr, Lr, {
            now: () => performance.now(),
            isTouchScreen: () => CL.d.get("isTouchScreen"),
            getInputDevice: () => CL.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: rr => {
              kL.l.qN("sessionReplayStayProgress", rr)
            }
          })
        }(rr, this.leaves.quitContext), this.health = new vL(rr, this.leaves.quitContext, this.flows)
      }
      start() {
        const rr = (0, BL.e)(),
          Lr = new WL(this.replay);
        null !== rr && Lr.start(rr), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const tr = CL.d.get("gameState");
        "inGame" === tr ? this.joinConnectedGame() : "loadingScreen" !== tr && "findingLobby" !== tr || this.leaves.joinStarted(), this.subscribeToGameFlow(), new XL(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, RL.L)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.sH()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Lr.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (rr => {
          rr.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const rr = rr => {
          var Lr, tr;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(rr.timeStamp), this.flows.input();
          const pr = null !== (Lr = null === (tr = this.flows.stay) || void 0 === tr ? void 0 : tr.playableAtMs) && void 0 !== Lr ? Lr : null;
          this.pageEvents.firstInGameInputSent || null === pr || this.pageEvents.onFirstInGameInput(rr.type, pr)
        };
        for (const Lr of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Lr, rr, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        kL.l.subscribe("joinedGame", (rr => {
          let {
            gameNameWithVariation: Lr,
            lobbyName: tr
          } = rr;
          (0, yL.d)() || this.onJoinedGame(Lr, tr)
        })), kL.l.subscribe("leaveGame", (() => {
          var rr, Lr;
          const tr = null !== (rr = null === (Lr = this.flows.stay) || void 0 === Lr ? void 0 : Lr.name) && void 0 !== rr ? rr : null;
          this.onLeftGame(), this.leaves.gameLeft(tr)
        })), kL.l.subscribe("replayViewer|replayLoaded", (() => {
          const rr = this.flows.stay;
          null !== rr && (this.onLeftGame(), this.leaves.gameReplayOpened(rr.name))
        })), kL.l.subscribe("matchmakeAndPlayStepCompleted", (rr => {
          let {
            step: Lr
          } = rr;
          this.joinLoad.stepCompleted(Lr)
        })), kL.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), kL.l.subscribe("joinFailed", (rr => {
          let {
            step: Lr,
            severity: tr
          } = rr;
          this.leaves.joinFailed({
            step: Lr,
            severity: tr,
            game_name_with_variation: (0, SL.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), kL.l.subscribe("kickedForAfk", (() => {
          var rr, Lr;
          this.leaves.kickedForAfk(null !== (rr = null === (Lr = this.flows.stay) || void 0 === Lr ? void 0 : Lr.name) && void 0 !== rr ? rr : null)
        })), kL.l.subscribe("unwantedLeftGame", (rr => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: rr.reason,
            can_reconnect: rr.canReconnect,
            automatically_reconnect: rr.automaticallyReconnect,
            requires_refresh: rr.requiresRefresh
          })
        })), kL.l.subscribe("appManagerUpdated|gameState", (rr => {
          "loadingScreen" === rr ? this.leaves.joinStarted() : "findingLobby" === rr ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: CL.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === rr ? this.onPlayable() : "landingPage" === rr && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), kL.l.subscribe("appManagerUpdated|gameEntrySource", (rr => {
          "autoReconnect" !== rr && "manualReconnect" !== rr || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === rr
          })
        })), kL.l.subscribe("sessionReplayPlayerKill", (rr => {
          let {
            killstreak: Lr
          } = rr;
          this.replay.capture("player_kill", {
            killstreak: Lr
          })
        }))
      }
      onPlayable() {
        (0, yL.d)() || (0, SL.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, SL.d)()) return;
        const {
          gameNameWithVariation: rr,
          lobbyName: Lr
        } = (0, SL.b)();
        null !== rr && null !== Lr ? this.onJoinedGame(rr, Lr) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(rr, Lr) {
        this.replay.takeFullSnapshot();
        const tr = (0, rL.J)(Lr),
          pr = CL.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, rr, "autoReconnect" === pr || "manualReconnect" === pr), "inGame" === CL.d.get("gameState") && this.flows.gamePlayable();
        const sr = NL.clientSidePartyStateManager.getPartyInformation(),
          Kr = {
            game_name: (0, tL.ic)(rr),
            game_name_with_variation: rr,
            game_number: this.gamesJoined,
            game_analytics_id: (0, pL.d)(rr, tr),
            is_custom_game: (0, sL.g)(rr),
            lobby_type: ML(Lr),
            in_party: null !== sr,
            party_size: null === sr ? 0 : sr.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(rr, Kr), this.replay.capture("game_joined", {
          ...Kr,
          entry_source: pr
        }), this.replay.capture("$screen", {
          $screen_name: Kr.is_custom_game ? `custom: ${Kr.game_analytics_id}` : Kr.game_name
        }), this.subscribeToDeaths(rr)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const rr = this.flows.stay;
        null !== rr && (this.replay.capture("game_left", {
          game_name_with_variation: rr.name,
          duration_ms: Date.now() - rr.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(rr) {
        this.unsubscribeDeaths();
        let Lr = !0;
        this.unsubscribeDeaths = bL.gameBridge.subscribe("localPlayerAliveSet", (tr => {
          const sr = Lr && !tr;
          if (Lr = tr, sr) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Lr, tr, sr] = bL.gameBridge.lookup("localPos", null), Kr = {
              x: Math.round(Lr),
              y: Math.round(tr),
              z: Math.round(sr)
            }, Cr = this.flows.stay, br = null === Cr ? {} : {
              death_number: ++Cr.deaths,
              seconds_since_join: Math.round((Date.now() - Cr.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Kr,
              game_name_with_variation: rr,
              ...br
            }), this.replay.addReplayMarker(pr.m.death, Kr)
          }
        }))
      }
      sH() {
        this.health.attachToRender();
        const rr = performance.now(),
          Lr = rr - this.lastTickMs,
          tr = Lr <= 5e3,
          sr = this.flows.stay;
        if (null !== sr && null !== sr.playableAtMs && !document.hidden && tr && sr.visiblePlayedMs < 6e4 && (sr.visiblePlayedMs += Lr, sr.visiblePlayedMs >= 6e4)) {
          const Lr = Math.round(rr);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: sr.name,
            ms_since_page_load: Lr,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Lr
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.ON();
        const Kr = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Kr && tr && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Lr : null);
        const Cr = Kr ? KL.d.getLastColyseusPingMs() : null;
        null !== Cr && this.replay.addPingSample(Cr), this.framesThisTick = 0, this.lastTickMs = rr, this.ticks++, this.ticks % 2 === 0 && (Kr && this.inputSinceActiveMarker && this.replay.addReplayMarker(pr.m.active), this.inputSinceActiveMarker = !1), this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var mL = tr(1344),
      GL = tr(1330),
      QL = tr(42271);

    function VL(rr) {
      return rr.length + 64
    }
    async function zL() {
      return new Response("{}")
    }

    function UL(rr, Lr, tr) {
      return QL.h.fetch(rr, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Lr,
        signal: (0, mL.u)(3e4)
      }, tr)
    }
    class rt {
      constructor(rr) {
        var Lr, tr, pr;
        let sr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = rr, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Lr = sr.url) && void 0 !== Lr ? Lr : `${GL.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (tr = sr.post) && void 0 !== tr ? tr : UL, this.isHidden = null !== (pr = sr.isHidden) && void 0 !== pr ? pr : () => "hidden" === document.visibilityState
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
      add(rr) {
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Lr = function(rr) {
            const Lr = {
              ...rr.properties
            };
            return void 0 !== rr.$set && (Lr.$set = {
              ...rr.properties.$set,
              ...rr.$set
            }), void 0 !== rr.$set_once && (Lr.$set_once = {
              ...rr.$set_once,
              ...rr.properties.$set_once
            }), void 0 !== rr.$unset && (Lr.$unset = rr.$unset), {
              uuid: rr.uuid,
              event: rr.event,
              timestampMs: rr.timestamp.getTime(),
              properties: JSON.stringify(Lr)
            }
          }(rr),
          tr = (0, QL.k)(JSON.stringify(Lr));
        Lr.properties.length > 32768 || Lr.event.length > 64 || VL(this.uploadToken) + tr > 102400 ? console.warn(`Session replay timeline event ${Lr.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Lr,
          bytes: tr,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((rr, Lr) => rr.event.timestampMs - Lr.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const rr = this.takeBatch();
          this.refusedTokens.has(rr.uploadToken) || this.send(rr)
        }
      }
      trimToCap() {
        let rr = this.retries.length + this.queue.length - 1e3;
        if (rr <= 0) return void(this.overflowWarned = !1);
        const Lr = Math.min(rr, this.retries.length);
        this.retries.splice(0, Lr), rr -= Lr, this.queue.splice(0, rr), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const rr = this.queue.shift(),
          Lr = [rr];
        let tr = VL(rr.uploadToken) + rr.bytes;
        for (; this.queue.length > 0 && Lr.length < 100 && this.queue[0].uploadToken === rr.uploadToken && tr + this.queue[0].bytes <= 32768;) {
          const rr = this.queue.shift();
          Lr.push(rr), tr += rr.bytes
        }
        return {
          uploadToken: rr.uploadToken,
          events: Lr
        }
      }
      async send(rr) {
        const Lr = await this.sendOnce(rr);
        if ("refused" === Lr && this.refusedTokens.add(rr.uploadToken), "retryLater" !== Lr) return;
        const tr = rr.events.filter((rr => ++rr.attempts < 3));
        tr.length < rr.events.length && console.error(`Session replay timeline: dropped ${rr.events.length-tr.length} events after 3 attempts.`), this.retries.push(...tr), this.trimToCap()
      }
      async sendOnce(rr) {
        const Lr = {
            uploadToken: rr.uploadToken,
            sentAtMs: Date.now(),
            events: rr.events.map((rr => rr.event))
          },
          tr = JSON.stringify(Lr);
        let pr, sr = null;
        try {
          pr = await this.post(this.url, tr, (0, QL.k)(tr)), pr.ok && (sr = await pr.json())
        } catch (Kr) {
          return console.warn("Session replay timeline upload failed.", Kr), "retryLater"
        }
        return null === sr ? 408 === pr.status || 429 === pr.status || pr.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${pr.status}; dropped ${rr.events.length} events.`), "dropped") : "rejected" in sr ? sr.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${sr.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var Lt = tr(42252),
      tt = tr(5875),
      pt = tr(1446);
    class st {
      constructor(rr) {
        var Lr;
        this.tags = new Ur, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Cr(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: tr
        } = rr;
        this.onDomBatch = rr.onDomBatch;
        const br = null !== rr.onDomBatch;
        br && this.patchRecorder(), this.timeline = new rt(tr.uploadToken, rr.dryRun ? {
            post: zL
          } : {}), this.timeline.start(),
          function(rr) {
            const Lr = {
                supportedCompression: [sr.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              tr = window;
            tr._POSTHOG_REMOTE_CONFIG = {
              ...tr._POSTHOG_REMOTE_CONFIG,
              [rr]: {
                config: Lr
              }
            }
          }(rr.posthog.projectApiKey), sr.e.init(rr.posthog.projectApiKey, Pr({
            apiHost: rr.posthog.apiHost,
            recordingId: tr.recordingId,
            recordDom: br,
            ownOrigins: [window.location.origin, new URL(GL.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: tr.anonymised,
            showsChat: (0, pr.D)(tr),
            allowAutomatedBrowsers: (0, tt.b)((0, tt.f)(), !1),
            onTimelineEvent: rr => {
              this.timeline.add(rr), "$pageview" === rr.event && rr.properties.$current_url && this.addReplayMarker("$pageview", {
                href: rr.properties.$current_url
              })
            },
            onDomBatch: rr => {
              this.takeDomBatch(rr)
            }
          })), br && sr.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = tr.recordingId, sr.e.onSessionId((rr => {
            rr !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${rr} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(rr, Lr) {
            const {
              recording: tr
            } = rr, pr = {
              ...tr.tags,
              site_used: Ar.siteUsed,
              subsite_used: null !== Ar.subsiteUsed && void 0 !== Ar.subsiteUsed ? Ar.subsiteUsed : "",
              is_iframed: Ar.isIframed,
              entry_path: location.pathname,
              ...dr(),
              ...Xr(tr, Lr),
              client_build: Or.c
            };
            sr.e.register(pr), null !== rr.videoStatus && sr.e.register({
              replay_video_status: rr.videoStatus
            }), sr.e.setPersonProperties(pr, {
              ...Mr("initial_", pr),
              ...Ir(tr)
            })
          }(rr, br),
          function(rr) {
            if (rr) return;
            const Lr = rr => {
                sr.e.register({
                  replay_visit_key: (0, mr.f)(rr)
                })
              },
              tr = (0, hr.peekVisitSessionId)();
            null !== tr && Lr(tr), (0, hr.onVisitStarted)(Lr)
          }(tr.anonymised), this.fpsMonitor = new Kr.b({
            onEpisodeStarted: rr => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(rr)
              }), kL.l.qN("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: rr => {
              this.capture("low_fps_episode", {
                duration_ms: rr.durationMs,
                min_fps: rr.minFps,
                avg_fps: rr.avgFps
              }), kL.l.qN("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Vr({
            dashboardHost: null !== (Lr = rr.posthog.dashboardHost) && void 0 !== Lr ? Lr : rr.posthog.apiHost,
            recordingId: tr.recordingId,
            getSessionId: () => sr.e.get_session_id(),
            domRecorded: br,
            captureError: (rr, Lr) => {
              this.captureClientError("logged", rr, Lr)
            }
          }), (0, pt.annotateLoggedErrors)(((rr, Lr) => this.errorLogLink.annotate(rr, Lr))), new hL(this).start()
      }
      capture(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        sr.e.capture(rr, Lr)
      }
      captureAt(rr, Lr, tr) {
        sr.e.capture(rr, Lr, {
          timestamp: new Date(tr)
        })
      }
      captureOnExit(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        sr.e.capture(rr, Lr, {
          timestamp: new Date(tr)
        })
      }
      captureClientError(rr, Lr, tr) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: rr,
          message: wr(Lr).slice(0, 300),
          source: null,
          error_name: null,
          ...tr
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const rr = performance.now() + 1500,
          Lr = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= rr) && clearInterval(Lr)
          }), 100)
      }
      setVideoStatus(rr, Lr) {
        sr.e.register({
          replay_video_status: rr
        });
        const tr = "stopped_cellular" === rr ? "cellular" : "stopped_error" === rr ? "error" : null;
        null !== tr && (this.capture("replay_video_stopped", {
          reason: tr,
          detail: null === Lr ? null : wr(Lr).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: tr
        }))
      }
      setVideoPaused(rr, Lr) {
        this.heldMarkers.add(pr.m.videoPaused, {
          paused: rr,
          grabMs: Math.round(10 * Lr) / 10
        })
      }
      stopDomRecording() {
        sr.e.stopSessionRecording(), sr.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), sr.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(rr) {
        null !== this.onDomBatch ? this.onDomBatch(rr) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var rr;
        return !(null === (rr = sr.e.sessionRecording) || void 0 === rr || !rr.started) && (or().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const rr = or().rrwebPlugins,
            Lr = rr.getRecordConsolePlugin;
          rr.getRecordConsolePlugin = () => Lr({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const rr = or().rrweb.record,
          Lr = rr.takeFullSnapshot;
        rr.takeFullSnapshot = rr => {
          Lr(rr), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(pr.m.clock, {
          epochMs: (0, Lt.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(rr, Lr) {
        this.clockMarked && rr % Lr !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(rr) {
        var Lr, tr;
        let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || sr.e.sessionRecordingStarted()) && null !== (Lr = null === (tr = sr.e.sessionRecording) || void 0 === tr ? void 0 : tr.tryAddCustomEvent(rr, pr)) && void 0 !== Lr && Lr
      }
      gameJoined(rr, Lr) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Lr), sr.e.register(Lr), this.firstGameJoined || (this.firstGameJoined = !0, sr.e.setPersonProperties(void 0, {
          first_game_ever: Lr.game_name,
          first_game_ever_with_variation: Lr.game_name_with_variation,
          first_game_ever_analytics_id: Lr.game_analytics_id
        })), this.tags.gameJoined(rr, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(rr) {
        this.tags.setFlag(rr) && this.updateTags()
      }
      addHitch(rr) {
        this.tags.addHitch(rr) && this.updateTags()
      }
      setSessionProperties(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        sr.e.register(rr), Lr && sr.e.setPersonProperties(rr)
      }
      addPingSample(rr) {
        this.tags.addPingSample(rr) && this.updateTags()
      }
      addFpsSample(rr) {
        this.fpsMonitor.addSample(rr, Date.now());
        const Lr = this.fpsMonitor.getTags();
        null !== Lr && (this.tags.setFpsTags(Lr), this.updateTags())
      }
      addUnboundKeyPresses(rr) {
        this.tags.addUnboundKeyPresses(rr), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const rr = this.tags.toProperties(),
          Lr = JSON.stringify(rr);
        Lr !== this.lastTagsJson && (this.lastTagsJson = Lr, sr.e.register(rr), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, sr.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const rr of this.gameContextKeys) sr.e.unregister(rr);
        this.gameContextKeys = []
      }
    }
  },
  42252: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    const pr = 20;
    let sr = Date.now() - performance.now();

    function Kr() {
      const rr = performance.now(),
        Lr = Date.now();
      return Math.abs(Lr - (rr + sr)) > pr && (sr = Lr - rr), rr + sr
    }
  },
  42271: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      h: () => Kr,
      k: () => sr
    });
    const pr = 32768;

    function sr(rr) {
      return (new TextEncoder).encode(rr).byteLength
    }
    const Kr = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(rr, Lr, tr, pr) {
        if (this.inFlightBytes + tr > 49152) return await fetch(rr, Lr);
        this.inFlightBytes += tr, this.countLabel(pr, 1);
        const sr = () => {
          this.inFlightBytes -= tr, this.countLabel(pr, -1)
        };
        let Kr;
        try {
          Kr = await fetch(rr, {
            ...Lr,
            keepalive: !0
          })
        } catch (br) {
          var Cr;
          if (sr(), null !== (Cr = Lr.signal) && void 0 !== Cr && Cr.aborted) throw br;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", br), await fetch(rr, Lr)
        }
        return sr(), Kr
      }
      isInFlight(rr) {
        var Lr;
        return (null !== (Lr = this.inFlightLabels.get(rr)) && void 0 !== Lr ? Lr : 0) > 0
      }
      sendBeacon(rr, Lr) {
        const tr = sr(Lr);
        return !(this.inFlightBytes + tr > 57344) && this.beaconSent(navigator.sendBeacon(rr, new Blob([Lr], {
          type: "text/plain"
        })), tr)
      }
      sendUploadBeacon(rr, Lr, tr) {
        return !(this.inFlightBytes + tr > 40960) && this.beaconSent(navigator.sendBeacon(rr, Lr), tr)
      }
      countLabel(rr, Lr) {
        var tr;
        void 0 !== rr && this.inFlightLabels.set(rr, (null !== (tr = this.inFlightLabels.get(rr)) && void 0 !== tr ? tr : 0) + Lr)
      }
      beaconSent(rr, Lr) {
        return rr && (this.inFlightBytes += Lr, setTimeout((() => {
          this.inFlightBytes -= Lr
        }), 1e4)), rr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);