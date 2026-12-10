export const id = 69;
export const ids = [69];
export const modules = {
  40965: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      ReplayPostHog: () => no
    });
    var mr = or(5144),
      xr = or(40968),
      Vr = or(40950);
    class Zr {
      constructor(rr) {
        this.replay = rr, this.unsent = []
      }
      add(rr, Wr) {
        this.unsent.push({
          tag: rr,
          payload: Wr
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const dr = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Rr = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      gr = "redacted",
      Xr = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      nr = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Sr = /\/play\//i,
      Er = /lobby|party/i;

    function Br(rr) {
      try {
        return decodeURIComponent(rr)
      } catch {
        return null
      }
    }

    function Nr(rr) {
      const Wr = rr.includes("%") ? Br(rr) : null;
      if (null === Wr || Wr === rr) return rr;
      let or = Ur(`?${Wr}`).slice(1);
      return or === Wr && (or = Nr(Wr)), or === Wr ? rr : encodeURIComponent(or)
    }

    function Ur(rr) {
      return rr.includes("=") || Sr.test(rr) ? rr.replace(Xr, ((rr, Wr, or, mr) => {
        var xr;
        const Vr = (null !== (xr = Br(or)) && void 0 !== xr ? xr : or).toLowerCase();
        if (dr.has(Vr)) return `${Wr}${or}=${gr}`;
        if (Rr.has(Vr) && "" !== mr) return `${Wr}${or}=<masked>`;
        const Zr = Nr(mr);
        return Zr === mr ? rr : `${Wr}${or}=${Zr}`
      })).replace(nr, `$1${gr}`) : rr
    }
    const zr = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Dr(rr, Wr) {
      return zr.has(rr.toLowerCase()) ? Ur(Wr) : Wr
    }

    function pr(rr) {
      return Er.test(rr) ? gr : Ur(rr)
    }

    function Kr(rr) {
      if (rr)
        for (const [Wr, or] of Object.entries(rr)) "string" === typeof or && (rr[Wr] = Ur(or))
    }

    function Lr(rr) {
      var Wr;
      Array.isArray(rr.payload) && (rr.payload = (Wr = rr.payload).some((rr => "string" === typeof rr && Er.test(rr))) ? [JSON.stringify(gr)] : Wr.map((rr => "string" === typeof rr ? Ur(rr) : rr))), Array.isArray(rr.trace) && (rr.trace = rr.trace.map((rr => "string" === typeof rr ? Ur(rr) : rr)))
    }

    function lr(rr) {
      if (null === rr) return null;
      const Wr = rr.properties.$snapshot_data;
      return Kr(rr.properties), Kr(rr.properties.$set), Kr(rr.properties.$set_once), Kr(rr.$set), Kr(rr.$set_once),
        function(rr) {
          if (Array.isArray(rr))
            for (const Wr of rr) {
              const rr = null === Wr || void 0 === Wr ? void 0 : Wr.data;
              if (!rr || "object" !== typeof rr) continue;
              "string" === typeof rr.href && (rr.href = Ur(rr.href));
              const or = rr.payload;
              or && "object" === typeof or && (Wr.type === mr.e.Plugin && "string" === typeof rr.plugin && rr.plugin.includes("console") ? Lr(or) : Kr(or))
            }
        }(Wr), rr
    }
    const Qr = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Fr = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ar = new Set(["data-pad-key", "data-pad-repeat"]),
      Cr = new Set(["href", "src", "srcset", "xlink:href"]),
      Ar = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      fr = "img, picture, video";

    function wr(rr, Wr, or) {
      const mr = rr.toLowerCase();
      return "style" === mr ? Wr.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Cr.has(mr) && "A" !== or.tagName ? Dr(rr, Wr) : Qr.has(mr) || Fr.has(mr) || mr.startsWith("data-pad-") && !ar.has(mr) ? Wr : Wr.replace(/\S/g, "*")
    }

    function Or(rr) {
      if (!/^(https?:\/\/|\/)/i.test(rr)) return rr;
      let Wr;
      try {
        Wr = new URL(rr, "https://bloxd.invalid")
      } catch {
        return rr
      }
      const [or = "", ...mr] = Wr.pathname.split("/").slice(1), xr = `/${or}${mr.some((rr=>""!==rr))?"/*":""}`;
      return rr.startsWith("/") ? xr : `${Wr.origin}${xr}`
    }

    function kr(rr) {
      if (rr)
        for (const [Wr, or] of Object.entries(rr)) Ar.has(Wr) ? delete rr[Wr] : "string" === typeof or && (rr[Wr] = Or(or))
    }

    function hr(rr) {
      ! function(rr) {
        if (Array.isArray(rr))
          for (const Wr of rr) {
            const rr = null === Wr || void 0 === Wr ? void 0 : Wr.data;
            rr && "object" === typeof rr && ("string" === typeof rr.href && (rr.href = Or(rr.href)), rr.payload && "object" === typeof rr.payload && kr(rr.payload))
          }
      }(rr.properties.$snapshot_data), kr(rr.properties), "$screen" === rr.event && String(rr.properties.$screen_name).startsWith("custom: ") && (rr.properties.$screen_name = `custom: ${String(rr.properties.game_analytics_id)}`), kr(rr.properties.$set), kr(rr.properties.$set_once), kr(rr.$set), kr(rr.$set_once)
    }
    const cr = mr.j.map((rr => `.${rr}`)).join(", "),
      br = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      Gr = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function tr(rr, Wr) {
      return null !== Wr && void 0 !== Wr && Wr.closest(cr) ? rr : rr.replace(/\S/g, "*")
    }

    function er(rr) {
      const Wr = function(rr) {
        return rr.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...br, fr].join(", "),
            maskTextSelector: "*",
            maskTextFn: rr.showsChat ? tr : null,
            maskAttributeFn: wr
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...br, (Wr = rr.ownOrigins, `img[src^="http"]${Wr.map((rr=>`:not([src^="${rr}/"])`)).join("")}`)].join(", "),
            maskTextSelector: rr.showsChat ? Gr : `${Gr}, ${cr}`,
            maskAttributeFn: Dr
          }
        };
        var Wr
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
        custom_personal_data_properties: [...Rr],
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
        enable_recording_console_log: Wr.enable_recording_console_log,
        before_send: Wr => {
          const or = lr(Wr);
          return null === or || (rr.anonymised && hr(or), "$snapshot" === or.event ? function(rr, Wr) {
            const {
              $snapshot_data: or,
              $window_id: mr
            } = rr.properties;
            try {
              Wr({
                windowId: mr,
                events: or
              })
            } catch (xr) {
              console.error("Session replay couldn't take a page recording batch.", xr)
            }
          }(or, rr.onDomBatch) : rr.onTimelineEvent(or)), null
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
          ...Wr.session_recording
        }
      }
    }

    function Ir() {
      return window.__PosthogExtensions__
    }
    var vr = or(705),
      Mr = or(773);

    function Jr() {
      var rr;
      const Wr = navigator,
        or = new Date;
      return {
        local_hour: or.getHours(),
        local_weekday: or.getDay(),
        ...Wr.hardwareConcurrency ? {
          cpu_cores: Wr.hardwareConcurrency
        } : {},
        ...Wr.deviceMemory ? {
          device_memory_gb: Wr.deviceMemory
        } : {},
        ...null !== (rr = Wr.connection) && void 0 !== rr && rr.effectiveType ? {
          network_type: Wr.connection.effectiveType
        } : {}
      }
    }

    function qr(rr) {
      var Wr;
      const or = rr.tags;
      return {
        panel_entry_reason: null !== (Wr = or.recording_reason) && void 0 !== Wr ? Wr : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === or.sample_rate ? {} : {
          panel_entry_sample_rate: or.sample_rate
        }
      }
    }

    function Hr(rr, Wr) {
      return {
        recording_id: rr.recordingId,
        recording_scopes: rr.scopes.join(","),
        dom_recorded: Wr
      }
    }

    function ur(rr, Wr) {
      const or = {};
      for (const [mr, xr] of Object.entries(Wr)) or[`${rr}${mr}`] = xr;
      return or
    }
    var Tr = or(1135),
      Yr = or(6538);
    class sr {
      constructor(rr) {
        this.options = rr, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(rr, Wr) {
        this.evictExpired(rr, Wr);
        let or = this.buckets.get(rr);
        var mr, xr;
        (void 0 === or || Wr - or.startMs >= this.options.windowMs) && (or = {
          startMs: Wr,
          count: 0,
          suppressed: null !== (mr = null === (xr = or) || void 0 === xr ? void 0 : xr.suppressed) && void 0 !== mr ? mr : 0
        }, this.buckets.set(rr, or));
        if (or.count >= this.options.maxPerWindow) return or.suppressed++, null;
        or.count++;
        const Vr = or.suppressed;
        return or.suppressed = 0, Vr
      }
      evictExpired(rr, Wr) {
        if (!(Wr - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Wr;
          for (const [or, mr] of this.buckets) {
            const xr = (Wr - mr.startMs) / this.options.windowMs;
            or !== rr && xr >= (0 === mr.suppressed ? 1 : 10) && this.buckets.delete(or)
          }
        }
      }
    }

    function yr(rr, Wr, or) {
      const mr = new URL(rr);
      return mr.pathname = `${mr.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Wr)}`, mr.searchParams.set("timestamp", String(Math.round(or - 5e3))), mr.toString()
    }
    class ir {
      constructor(rr) {
        this.options = rr, this.throttle = new sr({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(rr, Wr) {
        const or = Date.now(),
          mr = this.throttle.allow("logged", or);
        var xr;
        null !== mr && this.options.captureError(rr.message || rr.name, {
          error_name: rr.name || null,
          error_fingerprint: null !== (xr = Wr.fingerprint) && void 0 !== xr ? xr : null,
          suppressed_since_last: mr
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: yr(this.options.dashboardHost, this.options.getSessionId(), or)
          } : {}
        }
      }
    }

    function Pr(rr) {
      return rr < 50 ? "<50" : rr < 100 ? "50-100" : rr < 200 ? "100-200" : rr < 400 ? "200-400" : "400+"
    }
    class jr {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(rr, Wr) {
        this.gamesJoined.includes(rr) || this.gamesJoined.push(rr), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Wr,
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
        const Wr = this.pingTags();
        this.pingSumMs += rr, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, rr);
        const or = this.pingTags();
        return (null === Wr || void 0 === Wr ? void 0 : Wr.ping_avg_bucket) !== (null === or || void 0 === or ? void 0 : or.ping_avg_bucket) || (null === Wr || void 0 === Wr ? void 0 : Wr.ping_max_bucket) !== (null === or || void 0 === or ? void 0 : or.ping_max_bucket)
      }
      addUnboundKeyPresses(rr) {
        for (const [or, mr] of rr) {
          var Wr;
          this.unboundKeyPresses.set(or, (null !== (Wr = this.unboundKeyPresses.get(or)) && void 0 !== Wr ? Wr : 0) + mr)
        }
      }
      setPointerDevice(rr) {
        const Wr = rr !== this.pointerDevice;
        return this.pointerDevice = rr, Wr
      }
      toProperties() {
        var rr;
        let Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (rr = this.gamesJoined[0]) && void 0 !== rr ? rr : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Wr),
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
        let rr = 0,
          Wr = "",
          or = 0;
        for (const [mr, xr] of this.unboundKeyPresses) rr += xr, (xr > or || xr === or && mr < Wr) && (Wr = mr, or = xr);
        return {
          unbound_key_presses: rr,
          top_unbound_key: Wr
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Pr(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Pr(this.maxPingMs)
        }
      }
      isQuickQuit(rr) {
        var Wr;
        if (null === this.firstGame) return !1;
        const or = null !== (Wr = this.firstGame.leftAtMs) && void 0 !== Wr ? Wr : rr;
        return null !== or && or - this.firstGame.joinedAtMs < mr.u
      }
    }
    var rW = or(400),
      WW = or(715),
      oW = or(423),
      mW = or(1224),
      xW = or(707),
      VW = or(5179),
      ZW = or(20),
      dW = or(2321),
      RW = or(25),
      gW = or(1587),
      XW = or(1443),
      nW = or(1795),
      SW = or(2673),
      EW = or(1920),
      BW = or(40927),
      NW = or(103),
      UW = or(40922),
      zW = or(1505);
    class DW {
      constructor(rr, Wr, or) {
        this.replay = rr, this.quitContext = Wr, this.flows = or, this.errorThrottle = new sr({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new sr({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (rr => {
            const Wr = rr.error;
            this.captureError("error", rr.message, rr.filename ? `${rr.filename}:${rr.lineno}:${rr.colno}` : null, Wr instanceof Error ? Wr.name : null, (0, UW.c)(rr))
          })), window.addEventListener("unhandledrejection", (rr => {
            const Wr = rr.reason;
            this.captureError("unhandled_rejection", Wr instanceof Error ? Wr.message : String(Wr), null, Wr instanceof Error ? Wr.name : null, (0, UW.c)(rr))
          })), RW.l.subscribe("unrecoverableError", (rr => {
            this.captureError("unrecoverable", rr, null, null, !0)
          })),
          function(rr) {
            var Wr, or;
            if ("undefined" === typeof PerformanceObserver || null === (Wr = null === (or = PerformanceObserver.supportedEntryTypes) || void 0 === or ? void 0 : or.includes("long-animation-frame")) || void 0 === Wr || !Wr) return;
            let mr = null;
            new PerformanceObserver((Wr => {
              for (const Vr of Wr.getEntries()) {
                var or, xr;
                const Wr = Vr,
                  Zr = !(null !== mr && Wr.startTime - mr.endMs < 50) || Wr.duration >= 3 * (null !== (or = null === (xr = mr) || void 0 === xr ? void 0 : xr.durationMs) && void 0 !== or ? or : 0);
                mr = {
                  endMs: Wr.startTime + Wr.duration,
                  durationMs: Wr.duration
                }, !document.hidden && Wr.duration >= 100 && Zr && rr({
                  frameMs: Wr.duration,
                  mainThreadMs: (0, zW.n)(Wr)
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
        const Wr = (0, XW.Y)().gameRender();
        if (null === Wr) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Wr.renderer],
          ["gpu_vendor", (0, NW.getGpuVendor)()]
        ]));
        const or = null !== (rr = Wr.contextEvents) && void 0 !== rr ? rr : Wr.canvas;
        or.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), or.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(rr, Wr, or, xr, Vr) {
        const Zr = pr(Wr).slice(0, 300);
        Vr && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const dr = this.errorThrottle.allow(`${rr}:${Zr}`, Date.now());
        null !== dr && (this.replay.captureClientError(rr, Zr, {
          source: or,
          error_name: xr,
          suppressed_since_last: dr
        }), this.replay.addReplayMarker(mr.r.error, {
          kind: rr,
          message: Zr
        }))
      }
      onFrameHitch(rr) {
        let {
          frameMs: Wr,
          mainThreadMs: or
        } = rr;
        const mr = this.flows.stay;
        if (null === mr || null === mr.playableAtMs || performance.now() - mr.playableAtMs < 2e3) return;
        (0, EW.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Wr));
        const xr = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== xr && this.replay.capture("frame_hitch", {
          Vd: Math.round(Wr),
          main_thread_ms: Math.round(or),
          game_name_with_variation: mr.name,
          suppressed_since_last: xr
        })
      }
    }
    var pW = or(8722),
      KW = or(412);
    class LW {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = rr, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Wr ? 1 / 0 : rr.indexOf(Wr)
      }
      reach(rr) {
        const Wr = this.steps.indexOf(rr);
        if (Wr > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Wr), null;
        const or = Wr === this.gateIndex ? Math.max(Wr, this.heldIndex) : Wr;
        return or <= this.furthestIndex ? null : (this.furthestIndex = or, or)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const lW = {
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
    class QW {
      constructor(rr) {
        this.threshold = rr, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(rr) {
        const {
          count: Wr,
          windowMs: or
        } = this.threshold;
        if (!this.armed && rr - this.lastAtMs >= or && (this.armed = !0), this.lastAtMs = rr, !this.armed) return !1;
        for (this.times.push(rr); this.times.length > 0 && rr - this.times[0] >= or;) this.times.shift();
        return !(this.times.length < Wr) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class FW {
      constructor(rr) {
        this.onSignal = rr, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Wr, or] of Object.entries(lW)) this.bursts.set(Wr, new QW(or))
      }
      note(rr, Wr) {
        if (this.bursts.get(rr).note(Wr)) {
          const {
            count: Wr,
            windowMs: or
          } = lW[rr];
          this.signal(rr, Wr, or)
        }
      }
      checkIdle(rr) {
        let {
          nowMs: Wr,
          lastInputAtMs: or,
          pointerLocked: mr,
          playable: xr,
          visible: Vr
        } = rr;
        Wr - (null !== or && void 0 !== or ? or : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && mr && xr && Vr && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Wr = rr && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (rr ? 1 : 0),
          frustration_signals: Wr.join(",")
        }
      }
      signal(rr, Wr, or) {
        this.signalCount++, this.seen.includes(rr) || this.seen.push(rr), this.onSignal(rr, Wr, or)
      }
    }
    const aW = pW.e.indexOf("first_input"),
      CW = pW.e.indexOf("first_move"),
      AW = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class fW {
      constructor(rr, Wr, or) {
        this.replay = rr, this.quitContext = Wr, this.deps = or, this.ladder = new LW(pW.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new sr({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Zr(rr), this.frustration = new FW(((rr, Wr, or) => {
          this.onFrustration(rr, Wr, or)
        })), Wr.setFlowProperties((rr => this.quitProperties(rr)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var rr;
        this.reachStep("page_loaded"), RW.l.subscribe("sessionReplayStayOpened", (rr => {
          this.resendStay(rr)
        })), RW.l.subscribe("pointerLockUpdate", (rr => {
          this.pointerLockChanged(rr)
        })), RW.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), RW.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), RW.l.subscribe("controlsTutorialShown", (rr => {
          this.controlsTutorialShown(rr)
        })), RW.l.subscribe("showShopTouchTutorial", (rr => {
          !1 !== rr && this.controlsTutorialShown("shop")
        })), RW.l.subscribe("appManagerUpdated|openInGameMenuName", (rr => {
          this.inGameMenuChanged(rr)
        })), RW.l.subscribe("appManagerUpdated|openEverythingMenuName", (rr => {
          this.everythingMenuChanged(rr)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (rr = (0, BW.e)()) || void 0 === rr || rr.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(rr, Wr, or) {
        const mr = or && Wr === this.lastGameName;
        this.lastGameName = Wr, this.stopWatchingMoves();
        const xr = {
          name: Wr,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new LW(pW.e, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = xr, this.reachStayStep("joined"), rr >= 2 && !mr && this.reachStep("second_game"), xr
      }
      gamePlayable() {
        const rr = this.currentStay;
        null !== rr && (rr.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const rr = this.currentStay;
        null === rr || null === rr.playableAtMs || rr.ladder.furthestStepIndex >= aW || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      yn() {
        var rr, Wr, or;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (rr = this.quitContext.getLastInputAtMs()) && void 0 !== rr ? rr : 0, null !== (Wr = null === (or = this.currentStay) || void 0 === or ? void 0 : or.playableAtMs) && void 0 !== Wr ? Wr : 0),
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
          input: AW[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(rr) {
        null !== rr && this.menuOpened(rr, "inventory" === rr ? "first_inventory_open" : null)
      }
      everythingMenuChanged(rr) {
        const Wr = null === this.everythingMenu;
        this.everythingMenu = rr, null !== rr && (this.menuOpened(rr, rr === KW.o.SETTINGS ? "first_settings_open" : null), rr === KW.o.SETTINGS && Wr && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(rr) {
        rr ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(rr) {
        const Wr = `controls_tutorial_${rr}`;
        this.activations.has(Wr) || (this.activations.add(Wr), this.replay.capture("controls_tutorial_shown", {
          tutorial: rr,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const rr = this.currentStay;
        null !== rr && rr.unboundKeyPresses < pW.i && (rr.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(rr) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(mr.r.step, {
          step: pW.b.indexOf(rr)
        }))
      }
      resendStay(rr) {
        const Wr = this.currentStay;
        var or;
        null !== Wr && Wr.name === rr && this.deps.publishStayProgress({
          furthestStep: null !== (or = Wr.ladder.furthest) && void 0 !== or ? or : void 0,
          unboundKeyPresses: Wr.unboundKeyPresses
        })
      }
      reachStayStep(rr) {
        var Wr;
        const or = null === (Wr = this.currentStay) || void 0 === Wr ? void 0 : Wr.ladder;
        void 0 !== or && null !== or.reach(rr) && this.deps.publishStayProgress({
          furthestStep: or.furthest
        })
      }
      menuOpened(rr, Wr) {
        this.replay.capture("menu_opened", {
          menu: rr
        }), null !== Wr && this.activate(Wr)
      }
      activate(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(rr) || (this.activations.add(rr), this.replay.capture(rr, {
          ...Wr,
          ...this.timing()
        }))
      }
      timing() {
        var rr, Wr;
        const or = this.deps.now(),
          mr = null !== (rr = null === (Wr = this.currentStay) || void 0 === Wr ? void 0 : Wr.playableAtMs) && void 0 !== rr ? rr : null;
        return {
          ms_since_page_load: Math.round(or),
          ms_since_playable: null === mr ? null : Math.round(or - mr)
        }
      }
      onFrustration(rr, Wr, or) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(mr.r.frustration, {
          signal: pW.d.indexOf(rr)
        });
        const xr = this.frustrationThrottle.allow(rr, Date.now());
        null !== xr && this.replay.capture("frustration_signal", {
          signal: rr,
          count: Wr,
          window_ms: or,
          suppressed_since_last: xr
        })
      }
      watchMoves() {
        var rr, Wr;
        if (0 === this.moveSubscriptions.length && (null !== (rr = null === (Wr = this.currentStay) || void 0 === Wr ? void 0 : Wr.ladder.furthestStepIndex) && void 0 !== rr ? rr : 1 / 0) < CW) {
          const rr = () => {
            this.moved()
          };
          this.moveSubscriptions = [RW.l.subscribe("usedKeyboard", rr), RW.l.subscribe("stickMoved", rr)]
        }
      }
      stopWatchingMoves() {
        for (const rr of this.moveSubscriptions) RW.l.unsubscribe(rr);
        this.moveSubscriptions = []
      }
    }
    const wW = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      OW = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function kW(rr) {
      var Wr;
      return null !== (Wr = OW.find((Wr => rr.includes(Wr)))) && void 0 !== Wr ? Wr : "none"
    }

    function hW(rr, Wr, or) {
      return null !== rr && Wr - rr < or
    }
    class cW {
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
        const Wr = function(rr, Wr) {
            var or, mr;
            const xr = [];
            return hW(Wr.lastHitchAtMs, rr.nowMs, 15e3) && xr.push("quit_after_hitch"), hW(Wr.lastDeathAtMs, rr.nowMs, 15e3) && xr.push("quit_after_death"), rr.loading ? xr.push("quit_during_load") : "page" !== rr.quitFrom || rr.inGame && !rr.menuOpen || xr.push("quit_in_menu"), hW(null !== (or = Wr.lastInputAtMs) && void 0 !== or ? or : 0, rr.nowMs, 6e4) || xr.push("quit_idle"), (!0 === Wr.adPlaying || hW(null !== (mr = Wr.lastAdFinishedAtMs) && void 0 !== mr ? mr : null, rr.nowMs, 3e4)) && xr.push("quit_after_ad"), xr
          }(rr, this.history),
          or = function(rr, Wr) {
            var or;
            return hW(Wr.lastDeathAtMs, rr, 1e4) || hW(null !== (or = Wr.lastErrorAtMs) && void 0 !== or ? or : null, rr, 1e4)
          }(rr.nowMs, this.history),
          mr = {
            quit_from: rr.quitFrom,
            in_game: rr.inGame,
            quit_reasons: Wr.join(","),
            quit_reason: kW(Wr),
            rage_quit: or,
            ...this.flowProperties(or)
          };
        var xr;
        Wr.includes("quit_during_load") && (mr.last_load_step = null !== (xr = this.lastLoadStep) && void 0 !== xr ? xr : "none");
        null !== rr.gameName && (mr.game_name_with_variation = rr.gameName, mr.game_name = (0, oW.Zb)(rr.gameName));
        for (const Vr of wW) mr[Vr] = Wr.includes(Vr);
        return {
          reasons: Wr,
          properties: mr
        }
      }
    }
    class bW {
      constructor(rr) {
        this.deps = rr, this.quitContext = new cW, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Wr = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          or = this.switching,
          mr = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === rr) return;
        if (or || (this.loading = !1), Wr) return void this.quitContext.forgetGame();
        const xr = this.quitContext.quit({
          quitFrom: "game",
          gameName: rr,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: mr,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), or ? this.captureSwitch(xr) : this.startPendingQuit(xr)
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
        const Wr = this.pendingQuit;
        null !== Wr && (clearTimeout(Wr.timer), this.pendingQuit = null, this.deps.onGameQuit(Wr.quit), this.deps.captureOnExit("quit_context", Wr.quit.properties, Wr.atEpochMs));
        const or = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          mr = this.quitContext.quit(or);
        this.inGame && this.deps.onGameQuit(mr), this.deps.captureOnExit("quit_context", {
          ...rr,
          ...mr.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(rr) {
        this.resolvePendingQuitAsSwitch();
        const Wr = {
          quit: rr,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Wr && (this.pendingQuit = null, this.deps.onGameQuit(rr), this.deps.capture("quit_context", rr.properties, Wr.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Wr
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
    var GW = or(8738);
    class tW {
      constructor(rr) {
        this.replay = rr, this.pointerLockThrottle = new sr({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(rr) {
        rr.onUnboundKey((rr => {
          this.onUnboundKey(rr)
        })), rr.onPointerLock((rr => {
          const Wr = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Wr && this.replay.capture("pointer_lock_changed", {
            locked: rr,
            in_game: "inGame" === ZW.d.get("gameState"),
            menu_open: (0, EW.p)(),
            suppressed_since_last: Wr
          })
        })), RW.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(rr) {
        var Wr, or;
        const mr = (0, gW.c)().gameNameWithVariation;
        mr !== this.game && (this.flush(!1), this.game = mr);
        const xr = null !== (Wr = (0, GW.d)(rr)) && void 0 !== Wr ? Wr : rr;
        this.counts.set(xr, (null !== (or = this.counts.get(xr)) && void 0 !== or ? or : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(rr) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Wr = (or = this.counts, [...or].sort(((rr, Wr) => Wr[1] - rr[1] || (rr[0] < Wr[0] ? -1 : 1))));
        var or;
        let mr = 0;
        for (const [, Vr] of Wr) mr += Vr;
        const xr = {
          key_counts: Object.fromEntries(Wr),
          keys: Wr.map((rr => {
            let [Wr] = rr;
            return Wr
          })).join(","),
          top_key: Wr[0][0],
          presses: mr,
          game_name: null === this.game ? null : (0, oW.Zb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), rr ? this.replay.captureOnExit("unbound_keys", xr) : this.replay.capture("unbound_keys", xr)
      }
    }
    var eW = or(684);

    function IW(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = eW.m[rr]) || void 0 === or ? void 0 : or.toLowerCase()) && void 0 !== Wr ? Wr : String(rr)
    }
    class vW {
      constructor(rr, Wr) {
        this.replay = rr, this.quitContext = Wr, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(rr) {
        if (this.steps.has(rr)) return;
        const Wr = performance.now();
        this.steps.set(rr, Wr);
        const or = IW(rr);
        this.quitContext.noteLoadStep(or), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: or,
          step_number: rr,
          ms_since_page_load: Math.round(Wr),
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
          Wr = null;
        for (const [mr, xr] of [...this.steps].sort(((rr, Wr) => rr[1] - Wr[1]))) null !== Wr && (null === rr || xr - Wr > rr.ms) && (rr = {
          step: mr,
          ms: xr - Wr
        }), Wr = xr;
        const or = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: or,
          slowest_load_step: null === rr ? null : IW(rr.step),
          slowest_load_step_ms: null === rr ? null : Math.round(rr.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var MW = or(742);
    class JW {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(rr) {
        if (this.events++, 0 !== rr.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Wr,
            deltaY: or
          } = rr;
          0 === Wr || 0 === or || rr.shiftKey || this.diagonals++, 0 !== or && this.addPixelStep(Math.abs(or))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(rr) {
        this.pixelEvents++, 0 === this.notch && rr >= 10 && (this.notch = rr), (rr >= 2 && rr === this.previousDelta || this.isWholeNotches(rr)) && this.mouseLikeEvents++, this.previousDelta = rr
      }
      isWholeNotches(rr) {
        if (0 === this.notch || rr < 10) return !1;
        const Wr = rr > this.notch ? rr / this.notch : this.notch / rr;
        return Math.abs(Wr - Math.round(Wr)) < .02
      }
      decide() {
        const rr = this.pixelEvents >= 20,
          Wr = this.sawPinchGesture || this.diagonals > 0,
          or = this.sawPinchGesture || this.diagonals >= 3 || rr && this.mouseLikeEvents <= .3 * this.pixelEvents,
          mr = this.lineEvents >= 3 || rr && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return or && this.lineEvents > 0 || mr && Wr ? "unknown" : or ? "touchpad" : mr ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class qW {
      constructor(rr) {
        this.replay = rr, this.classifier = new JW, this.listening = new AbortController
      }
      start() {
        const rr = (0, MW.e)();
        if ("touchOnly" === rr) return;
        const Wr = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (rr => {
          this.settle(this.classifier.addWheel(rr))
        }), Wr), "mouseOnly" === rr && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Wr)
      }
      settle(rr) {
        null !== rr && (this.listening.abort(), this.replay.setPointerDevice(rr))
      }
    }
    const HW = ["keydown", "pointerdown", "touchstart"];

    function uW() {
      return performance.getEntriesByType("navigation")[0]
    }
    class TW {
      constructor(rr) {
        this.replay = rr, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(rr) {
            var Wr;
            let or = !1;
            const mr = (Wr, mr, xr) => {
              or || (or = !0, rr(Wr, mr, xr))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Wr = PerformanceObserver.supportedEntryTypes) && void 0 !== Wr && Wr.includes("first-input")) {
              const rr = new PerformanceObserver((Wr => {
                const [or] = Wr.getEntries();
                rr.disconnect(), mr(or.name, or.startTime, !0)
              }));
              return void rr.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const xr = new AbortController,
              Vr = rr => {
                xr.abort(), mr(rr.type, rr.timeStamp, !1)
              };
            for (const Zr of HW) window.addEventListener(Zr, Vr, {
              capture: !0,
              passive: !0,
              signal: xr.signal
            })
          }(((rr, Wr, or) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", rr],
              ["ms_since_page_load", Math.round(Wr)],
              ["buffered", or]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(rr, Wr) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", rr],
          ["ms_since_playable", Math.round(performance.now() - Wr)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const rr = uW(),
          Wr = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: rr ? Math.round(rr.responseStart) : null,
          first_contentful_paint_ms: Wr ? Math.round(Wr.startTime) : null,
          dom_content_loaded_ms: null !== rr && void 0 !== rr && rr.domContentLoadedEventEnd ? Math.round(rr.domContentLoadedEventEnd) : null,
          transfer_kb: rr ? Math.round(rr.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const or = () => {
          var rr, Wr;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (rr = null === (Wr = uW()) || void 0 === Wr ? void 0 : Wr.loadEventStart) && void 0 !== rr ? rr : performance.now())
          })
        };
        "complete" === document.readyState ? or() : window.addEventListener("load", or, {
          once: !0
        })
      }
    }
    class YW {
      constructor(rr, Wr) {
        this.replay = rr, this.quitContext = Wr, this.settings = ZW.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        RW.l.subscribe("purchaseStarted", (rr => {
          let {
            product: Wr
          } = rr;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Wr
          })
        })), RW.l.subscribe("purchaseEnded", (rr => {
          let {
            outcome: Wr
          } = rr;
          this.replay.capture("purchase_ended", {
            outcome: Wr
          })
        })), RW.l.subscribe("adRequested", (rr => {
          let {
            adKind: Wr,
            provider: or
          } = rr;
          this.adRequest = {
            adKind: Wr,
            provider: or,
            atMs: performance.now()
          }
        })), RW.l.subscribe("appManagerUpdated|soundOnFromAd", (rr => {
          rr && null !== this.playingAd ? this.onAdFinished() : rr || null !== this.playingAd || this.onAdStarted()
        })), RW.l.subscribe("appManagerUpdated|clientEscMenuOptions", (rr => {
          ZW.d.isApplyingDefaults ? this.settings = rr : this.onSettingsChanged(rr)
        }))
      }
      onAdStarted() {
        var rr, Wr;
        const or = performance.now(),
          mr = null !== this.adRequest && or - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (rr = null === mr || void 0 === mr ? void 0 : mr.adKind) && void 0 !== rr ? rr : "unknown",
          provider: null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.provider) && void 0 !== Wr ? Wr : null,
          startedAtMs: or
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, or))
      }
      onAdFinished() {
        const rr = performance.now(),
          Wr = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(rr), this.replay.capture("ad_finished", {
          ...this.adProperties(Wr, rr),
          ad_ms: Math.round(rr - Wr.startedAtMs)
        })
      }
      adProperties(rr, Wr) {
        return {
          ad_kind: rr.ad_kind,
          provider: rr.provider,
          minutes_since_page_load: Math.floor(Wr / 6e4),
          in_game: "inGame" === ZW.d.get("gameState")
        }
      }
      onSettingsChanged(rr) {
        Object.assign(this.pendingSettings, function(rr, Wr) {
          const or = {};
          for (const mr of Object.keys(Wr)) rr[mr] !== Wr[mr] && (or[mr] = Wr[mr]);
          return or
        }(this.settings, rr)), this.settings = rr, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function sW(rr) {
      switch ((0, rW.m)(rr)) {
        case WW.c.DISCORD_GUILD:
          return "discord_guild";
        case WW.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, rW.w)(rr) ? "public" : "private"
      }
    }
    class yW {
      constructor(rr) {
        this.replay = rr, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new TW(rr), this.leaves = new bW({
          capture: (Wr, or, mr) => {
            void 0 === mr ? rr.capture(Wr, or) : rr.captureAt(Wr, or, mr)
          },
          captureOnExit: (Wr, or, mr) => {
            rr.captureOnExit(Wr, or, mr)
          },
          onGameQuit: rr => {
            let {
              reasons: Wr,
              properties: or
            } = rr;
            const mr = or.game_name_with_variation;
            RW.l.Un("sessionReplayGameQuit", {
              reasons: Wr,
              gameName: "string" === typeof mr ? mr : null
            })
          },
          isMenuOpen: EW.p,
          isJoinAbandoned: SW.g,
          now: () => performance.now()
        }), this.joinLoad = new vW(rr, this.leaves.quitContext), this.flows = function(rr, Wr) {
          return new fW(rr, Wr, {
            now: () => performance.now(),
            isTouchScreen: () => ZW.d.get("isTouchScreen"),
            getInputDevice: () => ZW.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: rr => {
              RW.l.Un("sessionReplayStayProgress", rr)
            }
          })
        }(rr, this.leaves.quitContext), this.health = new DW(rr, this.leaves.quitContext, this.flows)
      }
      start() {
        const rr = (0, BW.e)(),
          Wr = new tW(this.replay);
        null !== rr && Wr.start(rr), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const or = ZW.d.get("gameState");
        "inGame" === or ? this.joinConnectedGame() : "loadingScreen" !== or && "findingLobby" !== or || this.leaves.joinStarted(), this.subscribeToGameFlow(), new YW(this.replay, this.leaves.quitContext).start(), new qW(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, XW.S)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.hK()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Wr.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (rr => {
          rr.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const rr = rr => {
          var Wr, or;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(rr.timeStamp), this.flows.input();
          const mr = null !== (Wr = null === (or = this.flows.stay) || void 0 === or ? void 0 : or.playableAtMs) && void 0 !== Wr ? Wr : null;
          this.pageEvents.firstInGameInputSent || null === mr || this.pageEvents.onFirstInGameInput(rr.type, mr)
        };
        for (const Wr of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Wr, rr, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        RW.l.subscribe("joinedGame", (rr => {
          let {
            gameNameWithVariation: Wr,
            lobbyName: or
          } = rr;
          (0, SW.g)() || this.onJoinedGame(Wr, or)
        })), RW.l.subscribe("leaveGame", (() => {
          var rr, Wr;
          const or = null !== (rr = null === (Wr = this.flows.stay) || void 0 === Wr ? void 0 : Wr.name) && void 0 !== rr ? rr : null;
          this.onLeftGame(), this.leaves.gameLeft(or)
        })), RW.l.subscribe("replayViewer|replayLoaded", (() => {
          const rr = this.flows.stay;
          null !== rr && (this.onLeftGame(), this.leaves.gameReplayOpened(rr.name))
        })), RW.l.subscribe("matchmakeAndPlayStepCompleted", (rr => {
          let {
            step: Wr
          } = rr;
          this.joinLoad.stepCompleted(Wr)
        })), RW.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), RW.l.subscribe("joinFailed", (rr => {
          let {
            step: Wr,
            severity: or
          } = rr;
          this.leaves.joinFailed({
            step: Wr,
            severity: or,
            game_name_with_variation: (0, gW.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), RW.l.subscribe("kickedForAfk", (() => {
          var rr, Wr;
          this.leaves.kickedForAfk(null !== (rr = null === (Wr = this.flows.stay) || void 0 === Wr ? void 0 : Wr.name) && void 0 !== rr ? rr : null)
        })), RW.l.subscribe("unwantedLeftGame", (rr => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: rr.reason,
            can_reconnect: rr.canReconnect,
            automatically_reconnect: rr.automaticallyReconnect,
            requires_refresh: rr.requiresRefresh
          })
        })), RW.l.subscribe("appManagerUpdated|gameState", (rr => {
          "loadingScreen" === rr ? this.leaves.joinStarted() : "findingLobby" === rr ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: ZW.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === rr ? this.onPlayable() : "landingPage" === rr && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), RW.l.subscribe("appManagerUpdated|gameEntrySource", (rr => {
          "autoReconnect" !== rr && "manualReconnect" !== rr || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === rr
          })
        })), RW.l.subscribe("sessionReplayPlayerKill", (rr => {
          let {
            killstreak: Wr
          } = rr;
          this.replay.capture("player_kill", {
            killstreak: Wr
          })
        }))
      }
      onPlayable() {
        (0, SW.g)() || (0, gW.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, gW.f)()) return;
        const {
          gameNameWithVariation: rr,
          lobbyName: Wr
        } = (0, gW.c)();
        null !== rr && null !== Wr ? this.onJoinedGame(rr, Wr) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(rr, Wr) {
        this.replay.takeFullSnapshot();
        const or = (0, rW.w)(Wr),
          mr = ZW.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, rr, "autoReconnect" === mr || "manualReconnect" === mr), "inGame" === ZW.d.get("gameState") && this.flows.gamePlayable();
        const xr = nW.clientSidePartyStateManager.getPartyInformation(),
          Vr = {
            game_name: (0, oW.Zb)(rr),
            game_name_with_variation: rr,
            game_number: this.gamesJoined,
            game_analytics_id: (0, mW.f)(rr, or),
            is_custom_game: (0, xW.l)(rr),
            lobby_type: sW(Wr),
            in_party: null !== xr,
            party_size: null === xr ? 0 : xr.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(rr, Vr), this.replay.capture("game_joined", {
          ...Vr,
          entry_source: mr
        }), this.replay.capture("$screen", {
          $screen_name: Vr.is_custom_game ? `custom: ${Vr.game_analytics_id}` : Vr.game_name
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
        let Wr = !0;
        this.unsubscribeDeaths = dW.gameBridge.subscribe("localPlayerAliveSet", (or => {
          const xr = Wr && !or;
          if (Wr = or, xr) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Wr, or, xr] = dW.gameBridge.lookup("localPos", null), Vr = {
              x: Math.round(Wr),
              y: Math.round(or),
              z: Math.round(xr)
            }, Zr = this.flows.stay, dr = null === Zr ? {} : {
              death_number: ++Zr.deaths,
              seconds_since_join: Math.round((Date.now() - Zr.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Vr,
              game_name_with_variation: rr,
              ...dr
            }), this.replay.addReplayMarker(mr.r.death, Vr)
          }
        }))
      }
      hK() {
        this.health.attachToRender();
        const rr = performance.now(),
          Wr = rr - this.lastTickMs,
          or = Wr <= 5e3,
          xr = this.flows.stay;
        if (null !== xr && null !== xr.playableAtMs && !document.hidden && or && xr.visiblePlayedMs < 6e4 && (xr.visiblePlayedMs += Wr, xr.visiblePlayedMs >= 6e4)) {
          const Wr = Math.round(rr);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: xr.name,
            ms_since_page_load: Wr,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Wr
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.yn();
        const Vr = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Vr && or && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Wr : null);
        const Zr = Vr ? VW.d.getLastColyseusPingMs() : null;
        var dr;
        (null !== Zr && this.replay.addPingSample(Zr), this.framesThisTick = 0, this.lastTickMs = rr, this.ticks++, this.ticks % 2 === 0) && (Vr && (this.inputSinceActiveMarker || !0 === (null === (dr = (0, BW.e)()) || void 0 === dr ? void 0 : dr.isHeld())) && this.replay.addReplayMarker(mr.r.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var iW = or(40878),
      PW = or(1354),
      jW = or(1343),
      ro = or(40887),
      Wo = or(40972);

    function oo(rr) {
      return rr.map((rr => {
        let {
          event: Wr
        } = rr;
        return Wr.uuid
      }))
    }

    function mo(rr) {
      return rr.length + 64
    }
    async function xo() {
      return new Response("{}")
    }

    function Vo(rr, Wr, or, mr) {
      return ro.i.fetch(rr, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Wr,
        signal: (0, PW.u)(3e4)
      }, or, void 0, mr)
    }
    class Zo {
      constructor(rr) {
        var Wr, or, mr, xr;
        let Vr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = rr, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Wr = Vr.url) && void 0 !== Wr ? Wr : `${jW.clientSideServerUrls.indexUrl}${iW.k}`, this.post = null !== (or = Vr.post) && void 0 !== or ? or : Vo, this.isHidden = null !== (mr = Vr.isHidden) && void 0 !== mr ? mr : () => "hidden" === document.visibilityState, this.journal = null !== (xr = Vr.journal) && void 0 !== xr ? xr : null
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
        var Wr;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const or = function(rr) {
            const Wr = {
              ...rr.properties
            };
            return void 0 !== rr.$set && (Wr.$set = {
              ...rr.properties.$set,
              ...rr.$set
            }), void 0 !== rr.$set_once && (Wr.$set_once = {
              ...rr.$set_once,
              ...rr.properties.$set_once
            }), void 0 !== rr.$unset && (Wr.$unset = rr.$unset), {
              uuid: rr.uuid,
              event: rr.event,
              timestampMs: rr.timestamp.getTime(),
              properties: JSON.stringify(Wr)
            }
          }(rr),
          mr = (0, ro.k)(JSON.stringify(or));
        or.properties.length > iW.i || or.event.length > iW.g || mo(this.uploadToken) + mr > iW.d ? console.warn(`Session replay timeline event ${or.event.slice(0,iW.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: or,
          bytes: mr,
          attempts: 0
        }), null === (Wr = this.journal) || void 0 === Wr || Wr.timelineQueued(or), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((rr, Wr) => rr.event.timestampMs - Wr.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const rr = this.takeBatch();
          this.refusedTokens.has(rr.uploadToken) ? this.settle(rr, rr.events) : this.send(rr, this.unloading || this.isHidden())
        }
      }
      settle(rr, Wr) {
        var or;
        rr.journalled && Wr.length > 0 && (null === (or = this.journal) || void 0 === or || or.timelineSettled(oo(Wr)))
      }
      rejournal(rr, Wr) {
        if (!rr.journalled) {
          rr.journalled = !0;
          for (const {
              event: rr
            }
            of Wr) {
            var or;
            null === (or = this.journal) || void 0 === or || or.timelineQueued(rr)
          }
        }
      }
      trimToCap() {
        var rr;
        let Wr = this.retries.length + this.queue.length - 1e3;
        if (Wr <= 0) return void(this.overflowWarned = !1);
        const or = Math.min(Wr, this.retries.length),
          mr = this.retries.splice(0, or);
        Wr -= or, mr.push(...this.queue.splice(0, Wr)), null === (rr = this.journal) || void 0 === rr || rr.timelineSettled(oo(mr)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const rr = this.queue.shift(),
          Wr = [rr];
        let or = mo(rr.uploadToken) + rr.bytes;
        for (; this.queue.length > 0 && Wr.length < iW.e && this.queue[0].uploadToken === rr.uploadToken && or + this.queue[0].bytes <= 32768;) {
          const rr = this.queue.shift();
          Wr.push(rr), or += rr.bytes
        }
        return {
          uploadToken: rr.uploadToken,
          events: Wr,
          journalled: !0
        }
      }
      async send(rr, Wr) {
        const or = await this.sendOnce(rr, Wr ? Wr => {
          Wr ? (this.settle(rr, rr.events), rr.journalled = !1) : this.rejournal(rr, rr.events)
        } : void 0);
        if ("refused" === or && this.refusedTokens.add(rr.uploadToken), "retryLater" !== or) return void this.settle(rr, rr.events);
        const mr = [],
          xr = [];
        for (const Vr of rr.events)(++Vr.attempts < 3 ? mr : xr).push(Vr);
        xr.length > 0 && (this.settle(rr, xr), console.error(`Session replay timeline: dropped ${xr.length} events after 3 attempts.`)), this.rejournal(rr, mr), this.retries.push(...mr), this.trimToCap()
      }
      async sendOnce(rr, Wr) {
        const or = {
            uploadToken: rr.uploadToken,
            sentAtMs: Date.now(),
            events: rr.events.map((rr => rr.event))
          },
          mr = JSON.stringify(or);
        let xr, Vr;
        try {
          xr = await this.post(this.url, mr, (0, ro.k)(mr), Wr), Vr = await (0, Wo.f)(xr)
        } catch (Zr) {
          return console.warn("Session replay timeline upload failed.", Zr), "retryLater"
        }
        return "dropped" === Vr.outcome ? console.error(`Session replay timeline upload failed with ${xr.status}; dropped ${rr.events.length} events.`) : "refused" === Vr.outcome && console.warn(`Session replay timeline refused: ${Vr.reason}; dropping this recording's events.`), Vr.outcome
      }
    }
    var Ro = or(40862),
      go = or(6502),
      Xo = or(1452);
    class no {
      constructor(rr) {
        var Wr;
        this.tags = new jr, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Zr(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: or
        } = rr;
        this.onDomBatch = rr.onDomBatch;
        const dr = null !== rr.onDomBatch;
        dr && this.patchRecorder(), this.timeline = new Zo(or.uploadToken, rr.dryRun ? {
            post: xo
          } : {
            journal: rr.timelineJournal
          }), this.timeline.start(),
          function(rr) {
            const Wr = {
                supportedCompression: [xr.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              or = window;
            or._POSTHOG_REMOTE_CONFIG = {
              ...or._POSTHOG_REMOTE_CONFIG,
              [rr]: {
                config: Wr
              }
            }
          }(rr.posthog.projectApiKey), xr.i.init(rr.posthog.projectApiKey, er({
            apiHost: rr.posthog.apiHost,
            recordingId: or.recordingId,
            recordDom: dr,
            ownOrigins: [window.location.origin, new URL(jW.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: or.anonymised,
            showsChat: (0, mr.K)(or),
            allowAutomatedBrowsers: (0, go.e)((0, go.k)(), !1),
            onTimelineEvent: rr => {
              this.timeline.add(rr), "$pageview" === rr.event && rr.properties.$current_url && this.addReplayMarker("$pageview", {
                href: rr.properties.$current_url
              })
            },
            onDomBatch: rr => {
              this.takeDomBatch(rr)
            }
          })), dr && xr.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = or.recordingId, xr.i.onSessionId((rr => {
            rr !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${rr} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(rr, Wr) {
            const {
              recording: or
            } = rr, mr = {
              ...or.tags,
              site_used: Mr.siteUsed,
              subsite_used: null !== Mr.subsiteUsed && void 0 !== Mr.subsiteUsed ? Mr.subsiteUsed : "",
              is_iframed: Mr.isIframed,
              entry_path: location.pathname,
              ...Jr(),
              ...Hr(or, Wr),
              client_build: vr.b
            };
            xr.i.register(mr), null !== rr.videoStatus && xr.i.register({
              replay_video_status: rr.videoStatus
            }), xr.i.setPersonProperties(mr, {
              ...ur("initial_", mr),
              ...qr(or)
            })
          }(rr, dr),
          function(rr) {
            if (rr) return;
            const Wr = rr => {
                xr.i.register({
                  replay_visit_key: (0, Yr.d)(rr)
                })
              },
              or = (0, Tr.peekVisitSessionId)();
            null !== or && Wr(or), (0, Tr.onVisitStarted)(Wr)
          }(or.anonymised), this.fpsMonitor = new Vr.c({
            onEpisodeStarted: rr => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(rr)
              }), RW.l.Un("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: rr => {
              this.capture("low_fps_episode", {
                duration_ms: rr.durationMs,
                min_fps: rr.minFps,
                avg_fps: rr.avgFps
              }), RW.l.Un("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new ir({
            dashboardHost: null !== (Wr = rr.posthog.dashboardHost) && void 0 !== Wr ? Wr : rr.posthog.apiHost,
            recordingId: or.recordingId,
            getSessionId: () => xr.i.get_session_id(),
            domRecorded: dr,
            captureError: (rr, Wr) => {
              this.captureClientError("logged", rr, Wr)
            }
          }), (0, Xo.annotateLoggedErrors)(((rr, Wr) => this.errorLogLink.annotate(rr, Wr))), new yW(this).start()
      }
      capture(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        xr.i.capture(rr, Wr)
      }
      captureAt(rr, Wr, or) {
        xr.i.capture(rr, Wr, {
          timestamp: new Date(or)
        })
      }
      captureOnExit(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        xr.i.capture(rr, Wr, {
          timestamp: new Date(or)
        })
      }
      captureClientError(rr, Wr, or) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: rr,
          message: pr(Wr).slice(0, 300),
          source: null,
          error_name: null,
          ...or
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const rr = performance.now() + 1500,
          Wr = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= rr) && clearInterval(Wr)
          }), 100)
      }
      setVideoStatus(rr, Wr) {
        xr.i.register({
          replay_video_status: rr
        });
        const or = "stopped_cellular" === rr ? "cellular" : "stopped_error" === rr ? "error" : null;
        null !== or ? (this.capture("replay_video_stopped", {
          reason: or,
          detail: null === Wr ? null : pr(Wr).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: or
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(rr, Wr) {
        this.heldMarkers.add(mr.r.videoPaused, {
          paused: rr,
          grabMs: Math.round(10 * Wr) / 10
        })
      }
      stopDomRecording() {
        xr.i.stopSessionRecording(), xr.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), xr.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(rr) {
        null !== this.onDomBatch ? this.onDomBatch(rr) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var rr;
        return !(null === (rr = xr.i.sessionRecording) || void 0 === rr || !rr.started) && (Ir().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const rr = Ir().rrwebPlugins,
            Wr = rr.getRecordConsolePlugin;
          rr.getRecordConsolePlugin = () => Wr({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const rr = Ir().rrweb.record,
          Wr = rr.takeFullSnapshot;
        rr.takeFullSnapshot = rr => {
          Wr(rr), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(mr.r.clock, {
          epochMs: (0, Ro.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(rr, Wr) {
        this.clockMarked && rr % Wr !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(rr) {
        var Wr, or;
        let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || xr.i.sessionRecordingStarted()) && null !== (Wr = null === (or = xr.i.sessionRecording) || void 0 === or ? void 0 : or.tryAddCustomEvent(rr, mr)) && void 0 !== Wr && Wr
      }
      gameJoined(rr, Wr) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Wr), xr.i.register(Wr), this.firstGameJoined || (this.firstGameJoined = !0, xr.i.setPersonProperties(void 0, {
          first_game_ever: Wr.game_name,
          first_game_ever_with_variation: Wr.game_name_with_variation,
          first_game_ever_analytics_id: Wr.game_analytics_id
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
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        xr.i.register(rr), Wr && xr.i.setPersonProperties(rr)
      }
      addPingSample(rr) {
        this.tags.addPingSample(rr) && this.updateTags()
      }
      addFpsSample(rr) {
        this.fpsMonitor.addSample(rr, Date.now());
        const Wr = this.fpsMonitor.getTags();
        null !== Wr && (this.tags.setFpsTags(Wr), this.updateTags())
      }
      addUnboundKeyPresses(rr) {
        this.tags.addUnboundKeyPresses(rr), this.updateTags()
      }
      setPointerDevice(rr) {
        this.tags.setPointerDevice(rr) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const rr = this.tags.toProperties(),
          Wr = JSON.stringify(rr);
        Wr !== this.lastTagsJson && (this.lastTagsJson = Wr, xr.i.register(rr), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, xr.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const rr of this.gameContextKeys) xr.i.unregister(rr);
        this.gameContextKeys = []
      }
    }
  },
  40862: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    const mr = 20;
    let xr = Date.now() - performance.now();

    function Vr() {
      const rr = performance.now(),
        Wr = Date.now();
      return Math.abs(Wr - (rr + xr)) > mr && (xr = Wr - rr), rr + xr
    }
  },
  40887: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      i: () => Zr,
      k: () => Vr
    });
    var mr = or(1978);
    const xr = 32768;

    function Vr(rr) {
      return (new TextEncoder).encode(rr).byteLength
    }
    const Zr = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(rr, Wr, or, xr, Vr) {
        if (this.inFlightBytes + or > 49152) return await fetch(rr, Wr);
        this.inFlightBytes += or, this.countLabel(xr, 1), null === Vr || void 0 === Vr || Vr(!0);
        const Zr = () => {
          this.inFlightBytes -= or, this.countLabel(xr, -1)
        };
        let dr;
        try {
          dr = await fetch(rr, {
            ...Wr,
            keepalive: !0
          })
        } catch (gr) {
          var Rr;
          if (Zr(), null !== (Rr = Wr.signal) && void 0 !== Rr && Rr.aborted || (0, mr.e)()) throw gr;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", gr), null === Vr || void 0 === Vr || Vr(!1), await fetch(rr, Wr)
        }
        return Zr(), dr
      }
      isInFlight(rr) {
        var Wr;
        return (null !== (Wr = this.inFlightLabels.get(rr)) && void 0 !== Wr ? Wr : 0) > 0
      }
      sendBeacon(rr, Wr) {
        const or = Vr(Wr);
        return !(this.inFlightBytes + or > 57344) && this.beaconSent(navigator.sendBeacon(rr, new Blob([Wr], {
          type: "text/plain"
        })), or)
      }
      sendUploadBeacon(rr, Wr, or) {
        return !(this.inFlightBytes + or > 40960) && this.beaconSent(navigator.sendBeacon(rr, Wr), or)
      }
      countLabel(rr, Wr) {
        var or;
        void 0 !== rr && this.inFlightLabels.set(rr, (null !== (or = this.inFlightLabels.get(rr)) && void 0 !== or ? or : 0) + Wr)
      }
      beaconSent(rr, Wr) {
        return rr && (this.inFlightBytes += Wr, setTimeout((() => {
          this.inFlightBytes -= Wr
        }), 1e4)), rr
      }
    }
  },
  40972: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      f: () => dr,
      j: () => Zr
    });
    var mr = or(40887),
      xr = or(1354);
    const Vr = 3e4;

    function Zr(rr, Wr, or, xr) {
      const Vr = (0, mr.k)(JSON.stringify({
          uploadToken: rr,
          sentAtMs: xr,
          events: []
        })),
        Zr = [];
      let dr = [],
        Rr = Vr;
      for (const gr of Wr) {
        const Wr = (0, mr.k)(JSON.stringify(gr)) + 1;
        dr.length > 0 && (dr.length >= or.maxEvents || Rr + Wr > or.maxBodyBytes) && (Zr.push({
          uploadToken: rr,
          sentAtMs: xr,
          events: dr
        }), dr = [], Rr = Vr), dr.push(gr), Rr += Wr
      }
      return dr.length > 0 && Zr.push({
        uploadToken: rr,
        sentAtMs: xr,
        events: dr
      }), Zr
    }
    async function dr(rr) {
      if (!rr.ok) return {
        outcome: 408 === rr.status || 429 === rr.status || rr.status >= 500 ? "retryLater" : "dropped"
      };
      const Wr = await rr.json();
      return "rejected" in Wr ? {
        outcome: Wr.retryable ? "retryLater" : "refused",
        reason: Wr.reason
      } : {
        outcome: "sent"
      }
    }
    async function Rr(rr, Wr, or) {
      const mr = (0, xr.u)(Vr);
      try {
        const Vr = await fetch(rr, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Wr),
            signal: void 0 === or ? mr : (0, xr.j)([mr, or])
          }),
          {
            outcome: Zr,
            reason: Rr
          } = await dr(Vr);
        return "refused" === Zr || "dropped" === Zr ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Rr&&void 0!==Rr?Rr:Vr.status}`), Zr) : "sent" === Zr ? "uploaded" : "retryLater"
      } catch (Zr) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Zr), "retryLater"
      }
    }
  },
  40878: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Vr,
      g: () => Zr,
      i: () => dr,
      k: () => mr
    });
    const mr = "/index/replay/timeline",
      xr = 102400,
      Vr = 100,
      Zr = 64,
      dr = 32768
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);