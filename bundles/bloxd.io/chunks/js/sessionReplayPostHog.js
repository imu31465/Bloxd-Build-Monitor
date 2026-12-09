export const id = 68;
export const ids = [68];
export const modules = {
  43993: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ReplayPostHog: () => oj
    });
    var le = je(4930),
      Me = je(43996),
      ae = je(43984);
    class Re {
      constructor(ee) {
        this.replay = ee, this.unsent = []
      }
      add(ee, Qe) {
        this.unsent.push({
          tag: ee,
          payload: Qe
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const ne = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Ye = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      re = "redacted",
      oe = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Ke = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      ie = /\/play\//i,
      Ae = /lobby|party/i;

    function we(ee) {
      try {
        return decodeURIComponent(ee)
      } catch {
        return null
      }
    }

    function fe(ee) {
      const Qe = ee.includes("%") ? we(ee) : null;
      if (null === Qe || Qe === ee) return ee;
      let je = Ne(`?${Qe}`).slice(1);
      return je === Qe && (je = fe(Qe)), je === Qe ? ee : encodeURIComponent(je)
    }

    function Ne(ee) {
      return ee.includes("=") || ie.test(ee) ? ee.replace(oe, ((ee, Qe, je, le) => {
        var Me;
        const ae = (null !== (Me = we(je)) && void 0 !== Me ? Me : je).toLowerCase();
        if (ne.has(ae)) return `${Qe}${je}=${re}`;
        if (Ye.has(ae) && "" !== le) return `${Qe}${je}=<masked>`;
        const Re = fe(le);
        return Re === le ? ee : `${Qe}${je}=${Re}`
      })).replace(Ke, `$1${re}`) : ee
    }
    const Pe = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function me(ee, Qe) {
      return Pe.has(ee.toLowerCase()) ? Ne(Qe) : Qe
    }

    function pe(ee) {
      return Ae.test(ee) ? re : Ne(ee)
    }

    function ce(ee) {
      if (ee)
        for (const [Qe, je] of Object.entries(ee)) "string" === typeof je && (ee[Qe] = Ne(je))
    }

    function ve(ee) {
      var Qe;
      Array.isArray(ee.payload) && (ee.payload = (Qe = ee.payload).some((ee => "string" === typeof ee && Ae.test(ee))) ? [JSON.stringify(re)] : Qe.map((ee => "string" === typeof ee ? Ne(ee) : ee))), Array.isArray(ee.trace) && (ee.trace = ee.trace.map((ee => "string" === typeof ee ? Ne(ee) : ee)))
    }

    function Se(ee) {
      if (null === ee) return null;
      const Qe = ee.properties.$snapshot_data;
      return ce(ee.properties), ce(ee.properties.$set), ce(ee.properties.$set_once), ce(ee.$set), ce(ee.$set_once),
        function(ee) {
          if (Array.isArray(ee))
            for (const Qe of ee) {
              const ee = null === Qe || void 0 === Qe ? void 0 : Qe.data;
              if (!ee || "object" !== typeof ee) continue;
              "string" === typeof ee.href && (ee.href = Ne(ee.href));
              const je = ee.payload;
              je && "object" === typeof je && (Qe.type === le.c.Plugin && "string" === typeof ee.plugin && ee.plugin.includes("console") ? ve(je) : ce(je))
            }
        }(Qe), ee
    }
    const he = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Ge = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Fe = new Set(["data-pad-key", "data-pad-repeat"]),
      ge = new Set(["href", "src", "srcset", "xlink:href"]),
      te = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Be = "img, picture, video";

    function ze(ee, Qe, je) {
      const le = ee.toLowerCase();
      return "style" === le ? Qe.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ge.has(le) && "A" !== je.tagName ? me(ee, Qe) : he.has(le) || Ge.has(le) || le.startsWith("data-pad-") && !Fe.has(le) ? Qe : Qe.replace(/\S/g, "*")
    }

    function Le(ee) {
      if (!/^(https?:\/\/|\/)/i.test(ee)) return ee;
      let Qe;
      try {
        Qe = new URL(ee, "https://bloxd.invalid")
      } catch {
        return ee
      }
      const [je = "", ...le] = Qe.pathname.split("/").slice(1), Me = `/${je}${le.some((ee=>""!==ee))?"/*":""}`;
      return ee.startsWith("/") ? Me : `${Qe.origin}${Me}`
    }

    function Te(ee) {
      if (ee)
        for (const [Qe, je] of Object.entries(ee)) te.has(Qe) ? delete ee[Qe] : "string" === typeof je && (ee[Qe] = Le(je))
    }

    function Ue(ee) {
      ! function(ee) {
        if (Array.isArray(ee))
          for (const Qe of ee) {
            const ee = null === Qe || void 0 === Qe ? void 0 : Qe.data;
            ee && "object" === typeof ee && ("string" === typeof ee.href && (ee.href = Le(ee.href)), ee.payload && "object" === typeof ee.payload && Te(ee.payload))
          }
      }(ee.properties.$snapshot_data), Te(ee.properties), "$screen" === ee.event && String(ee.properties.$screen_name).startsWith("custom: ") && (ee.properties.$screen_name = `custom: ${String(ee.properties.game_analytics_id)}`), Te(ee.properties.$set), Te(ee.properties.$set_once), Te(ee.$set), Te(ee.$set_once)
    }
    const qe = le.f.map((ee => `.${ee}`)).join(", "),
      Je = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      We = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function Ce(ee, Qe) {
      return null !== Qe && void 0 !== Qe && Qe.closest(qe) ? ee : ee.replace(/\S/g, "*")
    }

    function ye(ee) {
      const Qe = function(ee) {
        return ee.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Je, Be].join(", "),
            maskTextSelector: "*",
            maskTextFn: ee.showsChat ? Ce : null,
            maskAttributeFn: ze
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Je, (Qe = ee.ownOrigins, `img[src^="http"]${Qe.map((ee=>`:not([src^="${ee}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ee.showsChat ? We : `${We}, ${qe}`,
            maskAttributeFn: me
          }
        };
        var Qe
      }(ee);
      return {
        api_host: ee.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ee.recordingId,
          isIdentifiedID: !1,
          sessionID: ee.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Ye],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ee.allowAutomatedBrowsers,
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
        enable_recording_console_log: Qe.enable_recording_console_log,
        before_send: Qe => {
          const je = Se(Qe);
          return null === je || (ee.anonymised && Ue(je), "$snapshot" === je.event ? function(ee, Qe) {
            const {
              $snapshot_data: je,
              $window_id: le
            } = ee.properties;
            try {
              Qe({
                windowId: le,
                events: je
              })
            } catch (Me) {
              console.error("Session replay couldn't take a page recording batch.", Me)
            }
          }(je, ee.onDomBatch) : ee.onTimelineEvent(je)), null
        },
        disable_session_recording: !ee.recordDom,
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
          ...Qe.session_recording
        }
      }
    }

    function Ie() {
      return window.__PosthogExtensions__
    }
    var He = je(742),
      se = je(799);

    function be() {
      var ee;
      const Qe = navigator,
        je = new Date;
      return {
        local_hour: je.getHours(),
        local_weekday: je.getDay(),
        ...Qe.hardwareConcurrency ? {
          cpu_cores: Qe.hardwareConcurrency
        } : {},
        ...Qe.deviceMemory ? {
          device_memory_gb: Qe.deviceMemory
        } : {},
        ...null !== (ee = Qe.connection) && void 0 !== ee && ee.effectiveType ? {
          network_type: Qe.connection.effectiveType
        } : {}
      }
    }

    function de(ee) {
      var Qe;
      const je = ee.tags;
      return {
        panel_entry_reason: null !== (Qe = je.recording_reason) && void 0 !== Qe ? Qe : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === je.sample_rate ? {} : {
          panel_entry_sample_rate: je.sample_rate
        }
      }
    }

    function ke(ee, Qe) {
      return {
        recording_id: ee.recordingId,
        recording_scopes: ee.scopes.join(","),
        dom_recorded: Qe
      }
    }

    function Oe(ee, Qe) {
      const je = {};
      for (const [le, Me] of Object.entries(Qe)) je[`${ee}${le}`] = Me;
      return je
    }
    var Xe = je(1039),
      xe = je(6394);
    class Ee {
      constructor(ee) {
        this.options = ee, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ee, Qe) {
        this.evictExpired(ee, Qe);
        let je = this.buckets.get(ee);
        var le, Me;
        (void 0 === je || Qe - je.startMs >= this.options.windowMs) && (je = {
          startMs: Qe,
          count: 0,
          suppressed: null !== (le = null === (Me = je) || void 0 === Me ? void 0 : Me.suppressed) && void 0 !== le ? le : 0
        }, this.buckets.set(ee, je));
        if (je.count >= this.options.maxPerWindow) return je.suppressed++, null;
        je.count++;
        const ae = je.suppressed;
        return je.suppressed = 0, ae
      }
      evictExpired(ee, Qe) {
        if (!(Qe - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Qe;
          for (const [je, le] of this.buckets) {
            const Me = (Qe - le.startMs) / this.options.windowMs;
            je !== ee && Me >= (0 === le.suppressed ? 1 : 10) && this.buckets.delete(je)
          }
        }
      }
    }

    function Ve(ee, Qe, je) {
      const le = new URL(ee);
      return le.pathname = `${le.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Qe)}`, le.searchParams.set("timestamp", String(Math.round(je - 5e3))), le.toString()
    }
    class ue {
      constructor(ee) {
        this.options = ee, this.throttle = new Ee({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ee, Qe) {
        const je = Date.now(),
          le = this.throttle.allow("logged", je);
        var Me;
        null !== le && this.options.captureError(ee.message || ee.name, {
          error_name: ee.name || null,
          error_fingerprint: null !== (Me = Qe.fingerprint) && void 0 !== Me ? Me : null,
          suppressed_since_last: le
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Ve(this.options.dashboardHost, this.options.getSessionId(), je)
          } : {}
        }
      }
    }

    function Ze(ee) {
      return ee < 50 ? "<50" : ee < 100 ? "50-100" : ee < 200 ? "100-200" : ee < 400 ? "200-400" : "400+"
    }
    class De {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ee, Qe) {
        this.gamesJoined.includes(ee) || this.gamesJoined.push(ee), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Qe,
          leftAtMs: null
        })
      }
      gameLeft(ee) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ee)
      }
      setFlag(ee) {
        return !this.flags.has(ee) && (this.flags.add(ee), !0)
      }
      setFpsTags(ee) {
        this.fpsTags = ee
      }
      addHitch(ee) {
        return !(ee <= this.maxHitchMs) && (this.maxHitchMs = ee, !0)
      }
      addPingSample(ee) {
        const Qe = this.pingTags();
        this.pingSumMs += ee, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ee);
        const je = this.pingTags();
        return (null === Qe || void 0 === Qe ? void 0 : Qe.ping_avg_bucket) !== (null === je || void 0 === je ? void 0 : je.ping_avg_bucket) || (null === Qe || void 0 === Qe ? void 0 : Qe.ping_max_bucket) !== (null === je || void 0 === je ? void 0 : je.ping_max_bucket)
      }
      addUnboundKeyPresses(ee) {
        for (const [je, le] of ee) {
          var Qe;
          this.unboundKeyPresses.set(je, (null !== (Qe = this.unboundKeyPresses.get(je)) && void 0 !== Qe ? Qe : 0) + le)
        }
      }
      setPointerDevice(ee) {
        const Qe = ee !== this.pointerDevice;
        return this.pointerDevice = ee, Qe
      }
      toProperties() {
        var ee;
        let Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ee = this.gamesJoined[0]) && void 0 !== ee ? ee : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Qe),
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
        let ee = 0,
          Qe = "",
          je = 0;
        for (const [le, Me] of this.unboundKeyPresses) ee += Me, (Me > je || Me === je && le < Qe) && (Qe = le, je = Me);
        return {
          unbound_key_presses: ee,
          top_unbound_key: Qe
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Ze(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Ze(this.maxPingMs)
        }
      }
      isQuickQuit(ee) {
        var Qe;
        if (null === this.firstGame) return !1;
        const je = null !== (Qe = this.firstGame.leftAtMs) && void 0 !== Qe ? Qe : ee;
        return null !== je && je - this.firstGame.joinedAtMs < le.n
      }
    }
    var eQ = je(430),
      QQ = je(753),
      jQ = je(450),
      lQ = je(1288),
      MQ = je(746),
      aQ = je(4950),
      RQ = je(20),
      nQ = je(2379),
      YQ = je(28),
      rQ = je(1624),
      oQ = je(1532),
      KQ = je(1843),
      iQ = je(2745),
      AQ = je(1974),
      wQ = je(43958),
      fQ = je(117),
      NQ = je(43955),
      PQ = je(1557);
    class mQ {
      constructor(ee, Qe, je) {
        this.replay = ee, this.quitContext = Qe, this.flows = je, this.errorThrottle = new Ee({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Ee({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ee => {
            const Qe = ee.error;
            this.captureError("error", ee.message, ee.filename ? `${ee.filename}:${ee.lineno}:${ee.colno}` : null, Qe instanceof Error ? Qe.name : null, (0, NQ.d)(ee))
          })), window.addEventListener("unhandledrejection", (ee => {
            const Qe = ee.reason;
            this.captureError("unhandled_rejection", Qe instanceof Error ? Qe.message : String(Qe), null, Qe instanceof Error ? Qe.name : null, (0, NQ.d)(ee))
          })), YQ.i.subscribe("unrecoverableError", (ee => {
            this.captureError("unrecoverable", ee, null, null, !0)
          })),
          function(ee) {
            var Qe, je;
            if ("undefined" === typeof PerformanceObserver || null === (Qe = null === (je = PerformanceObserver.supportedEntryTypes) || void 0 === je ? void 0 : je.includes("long-animation-frame")) || void 0 === Qe || !Qe) return;
            let le = null;
            new PerformanceObserver((Qe => {
              for (const ae of Qe.getEntries()) {
                var je, Me;
                const Qe = ae,
                  Re = !(null !== le && Qe.startTime - le.endMs < 50) || Qe.duration >= 3 * (null !== (je = null === (Me = le) || void 0 === Me ? void 0 : Me.durationMs) && void 0 !== je ? je : 0);
                le = {
                  endMs: Qe.startTime + Qe.duration,
                  durationMs: Qe.duration
                }, !document.hidden && Qe.duration >= 100 && Re && ee({
                  frameMs: Qe.duration,
                  mainThreadMs: (0, PQ.j)(Qe)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ee => {
            this.onFrameHitch(ee)
          }))
      }
      attachToRender() {
        var ee;
        if (this.attachedToRender) return;
        const Qe = (0, oQ.ab)().gameRender();
        if (null === Qe) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Qe.renderer],
          ["gpu_vendor", (0, fQ.getGpuVendor)()]
        ]));
        const je = null !== (ee = Qe.contextEvents) && void 0 !== ee ? ee : Qe.canvas;
        je.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), je.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ee, Qe, je, Me, ae) {
        const Re = pe(Qe).slice(0, 300);
        ae && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const ne = this.errorThrottle.allow(`${ee}:${Re}`, Date.now());
        null !== ne && (this.replay.captureClientError(ee, Re, {
          source: je,
          error_name: Me,
          suppressed_since_last: ne
        }), this.replay.addReplayMarker(le.l.error, {
          kind: ee,
          message: Re
        }))
      }
      onFrameHitch(ee) {
        let {
          frameMs: Qe,
          mainThreadMs: je
        } = ee;
        const le = this.flows.stay;
        if (null === le || null === le.playableAtMs || performance.now() - le.playableAtMs < 2e3) return;
        (0, AQ.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Qe));
        const Me = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Me && this.replay.capture("frame_hitch", {
          AY: Math.round(Qe),
          main_thread_ms: Math.round(je),
          game_name_with_variation: le.name,
          suppressed_since_last: Me
        })
      }
    }
    var pQ = je(8538),
      cQ = je(439);
    class vQ {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ee, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Qe ? 1 / 0 : ee.indexOf(Qe)
      }
      reach(ee) {
        const Qe = this.steps.indexOf(ee);
        if (Qe > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Qe), null;
        const je = Qe === this.gateIndex ? Math.max(Qe, this.heldIndex) : Qe;
        return je <= this.furthestIndex ? null : (this.furthestIndex = je, je)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const SQ = {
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
    class hQ {
      constructor(ee) {
        this.threshold = ee, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ee) {
        const {
          count: Qe,
          windowMs: je
        } = this.threshold;
        if (!this.armed && ee - this.lastAtMs >= je && (this.armed = !0), this.lastAtMs = ee, !this.armed) return !1;
        for (this.times.push(ee); this.times.length > 0 && ee - this.times[0] >= je;) this.times.shift();
        return !(this.times.length < Qe) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class GQ {
      constructor(ee) {
        this.onSignal = ee, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Qe, je] of Object.entries(SQ)) this.bursts.set(Qe, new hQ(je))
      }
      note(ee, Qe) {
        if (this.bursts.get(ee).note(Qe)) {
          const {
            count: Qe,
            windowMs: je
          } = SQ[ee];
          this.signal(ee, Qe, je)
        }
      }
      checkIdle(ee) {
        let {
          nowMs: Qe,
          lastInputAtMs: je,
          pointerLocked: le,
          playable: Me,
          visible: ae
        } = ee;
        Qe - (null !== je && void 0 !== je ? je : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && le && Me && ae && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = ee && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ee ? 1 : 0),
          frustration_signals: Qe.join(",")
        }
      }
      signal(ee, Qe, je) {
        this.signalCount++, this.seen.includes(ee) || this.seen.push(ee), this.onSignal(ee, Qe, je)
      }
    }
    const FQ = pQ.i.indexOf("first_input"),
      gQ = pQ.i.indexOf("first_move"),
      tQ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class BQ {
      constructor(ee, Qe, je) {
        this.replay = ee, this.quitContext = Qe, this.deps = je, this.ladder = new vQ(pQ.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Ee({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Re(ee), this.frustration = new GQ(((ee, Qe, je) => {
          this.onFrustration(ee, Qe, je)
        })), Qe.setFlowProperties((ee => this.quitProperties(ee)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ee;
        this.reachStep("page_loaded"), YQ.i.subscribe("sessionReplayStayOpened", (ee => {
          this.resendStay(ee)
        })), YQ.i.subscribe("pointerLockUpdate", (ee => {
          this.pointerLockChanged(ee)
        })), YQ.i.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), YQ.i.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), YQ.i.subscribe("controlsTutorialShown", (ee => {
          this.controlsTutorialShown(ee)
        })), YQ.i.subscribe("showShopTouchTutorial", (ee => {
          !1 !== ee && this.controlsTutorialShown("shop")
        })), YQ.i.subscribe("appManagerUpdated|openInGameMenuName", (ee => {
          this.inGameMenuChanged(ee)
        })), YQ.i.subscribe("appManagerUpdated|openEverythingMenuName", (ee => {
          this.everythingMenuChanged(ee)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ee = (0, wQ.c)()) || void 0 === ee || ee.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ee, Qe, je) {
        const le = je && Qe === this.lastGameName;
        this.lastGameName = Qe, this.stopWatchingMoves();
        const Me = {
          name: Qe,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new vQ(pQ.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Me, this.reachStayStep("joined"), ee >= 2 && !le && this.reachStep("second_game"), Me
      }
      gamePlayable() {
        const ee = this.currentStay;
        null !== ee && (ee.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ee = this.currentStay;
        null === ee || null === ee.playableAtMs || ee.ladder.furthestStepIndex >= FQ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      IK() {
        var ee, Qe, je;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ee = this.quitContext.getLastInputAtMs()) && void 0 !== ee ? ee : 0, null !== (Qe = null === (je = this.currentStay) || void 0 === je ? void 0 : je.playableAtMs) && void 0 !== Qe ? Qe : 0),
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
          input: tQ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ee) {
        null !== ee && this.menuOpened(ee, "inventory" === ee ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ee) {
        const Qe = null === this.everythingMenu;
        this.everythingMenu = ee, null !== ee && (this.menuOpened(ee, ee === cQ.r.SETTINGS ? "first_settings_open" : null), ee === cQ.r.SETTINGS && Qe && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ee) {
        ee ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ee) {
        const Qe = `controls_tutorial_${ee}`;
        this.activations.has(Qe) || (this.activations.add(Qe), this.replay.capture("controls_tutorial_shown", {
          tutorial: ee,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ee = this.currentStay;
        null !== ee && ee.unboundKeyPresses < pQ.k && (ee.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ee.unboundKeyPresses
        }))
      }
      noteFrustration(ee) {
        this.frustration.note(ee, this.deps.now())
      }
      quitProperties(ee) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ee),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ee;
        return {
          furthest_step: null !== (ee = this.ladder.furthest) && void 0 !== ee ? ee : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ee) {
        null !== this.ladder.reach(ee) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(le.l.step, {
          step: pQ.b.indexOf(ee)
        }))
      }
      resendStay(ee) {
        const Qe = this.currentStay;
        var je;
        null !== Qe && Qe.name === ee && this.deps.publishStayProgress({
          furthestStep: null !== (je = Qe.ladder.furthest) && void 0 !== je ? je : void 0,
          unboundKeyPresses: Qe.unboundKeyPresses
        })
      }
      reachStayStep(ee) {
        var Qe;
        const je = null === (Qe = this.currentStay) || void 0 === Qe ? void 0 : Qe.ladder;
        void 0 !== je && null !== je.reach(ee) && this.deps.publishStayProgress({
          furthestStep: je.furthest
        })
      }
      menuOpened(ee, Qe) {
        this.replay.capture("menu_opened", {
          menu: ee
        }), null !== Qe && this.activate(Qe)
      }
      activate(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ee) || (this.activations.add(ee), this.replay.capture(ee, {
          ...Qe,
          ...this.timing()
        }))
      }
      timing() {
        var ee, Qe;
        const je = this.deps.now(),
          le = null !== (ee = null === (Qe = this.currentStay) || void 0 === Qe ? void 0 : Qe.playableAtMs) && void 0 !== ee ? ee : null;
        return {
          ms_since_page_load: Math.round(je),
          ms_since_playable: null === le ? null : Math.round(je - le)
        }
      }
      onFrustration(ee, Qe, je) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(le.l.frustration, {
          signal: pQ.e.indexOf(ee)
        });
        const Me = this.frustrationThrottle.allow(ee, Date.now());
        null !== Me && this.replay.capture("frustration_signal", {
          signal: ee,
          count: Qe,
          window_ms: je,
          suppressed_since_last: Me
        })
      }
      watchMoves() {
        var ee, Qe;
        if (0 === this.moveSubscriptions.length && (null !== (ee = null === (Qe = this.currentStay) || void 0 === Qe ? void 0 : Qe.ladder.furthestStepIndex) && void 0 !== ee ? ee : 1 / 0) < gQ) {
          const ee = () => {
            this.moved()
          };
          this.moveSubscriptions = [YQ.i.subscribe("usedKeyboard", ee), YQ.i.subscribe("stickMoved", ee)]
        }
      }
      stopWatchingMoves() {
        for (const ee of this.moveSubscriptions) YQ.i.unsubscribe(ee);
        this.moveSubscriptions = []
      }
    }
    const zQ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      LQ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function TQ(ee) {
      var Qe;
      return null !== (Qe = LQ.find((Qe => ee.includes(Qe)))) && void 0 !== Qe ? Qe : "none"
    }

    function UQ(ee, Qe, je) {
      return null !== ee && Qe - ee < je
    }
    class qQ {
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
      setFlowProperties(ee) {
        this.flowProperties = ee
      }
      noteInput(ee) {
        this.history.lastInputAtMs = ee
      }
      noteHitch(ee) {
        this.history.lastHitchAtMs = ee
      }
      noteDeath(ee) {
        this.history.lastDeathAtMs = ee
      }
      noteError(ee) {
        this.history.lastErrorAtMs = ee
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
      noteAdFinished(ee) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ee
      }
      noteLoadStep(ee) {
        this.lastLoadStep = ee
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ee) {
        const Qe = function(ee, Qe) {
            var je, le;
            const Me = [];
            return UQ(Qe.lastHitchAtMs, ee.nowMs, 15e3) && Me.push("quit_after_hitch"), UQ(Qe.lastDeathAtMs, ee.nowMs, 15e3) && Me.push("quit_after_death"), ee.loading ? Me.push("quit_during_load") : "page" !== ee.quitFrom || ee.inGame && !ee.menuOpen || Me.push("quit_in_menu"), UQ(null !== (je = Qe.lastInputAtMs) && void 0 !== je ? je : 0, ee.nowMs, 6e4) || Me.push("quit_idle"), (!0 === Qe.adPlaying || UQ(null !== (le = Qe.lastAdFinishedAtMs) && void 0 !== le ? le : null, ee.nowMs, 3e4)) && Me.push("quit_after_ad"), Me
          }(ee, this.history),
          je = function(ee, Qe) {
            var je;
            return UQ(Qe.lastDeathAtMs, ee, 1e4) || UQ(null !== (je = Qe.lastErrorAtMs) && void 0 !== je ? je : null, ee, 1e4)
          }(ee.nowMs, this.history),
          le = {
            quit_from: ee.quitFrom,
            in_game: ee.inGame,
            quit_reasons: Qe.join(","),
            quit_reason: TQ(Qe),
            rage_quit: je,
            ...this.flowProperties(je)
          };
        var Me;
        Qe.includes("quit_during_load") && (le.last_load_step = null !== (Me = this.lastLoadStep) && void 0 !== Me ? Me : "none");
        null !== ee.gameName && (le.game_name_with_variation = ee.gameName, le.game_name = (0, jQ.dc)(ee.gameName));
        for (const ae of zQ) le[ae] = Qe.includes(ae);
        return {
          reasons: Qe,
          properties: le
        }
      }
    }
    class JQ {
      constructor(ee) {
        this.deps = ee, this.quitContext = new qQ, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(ee) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ee)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ee) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ee
        })
      }
      gameLeft(ee) {
        const Qe = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          je = this.switching,
          le = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ee) return;
        if (je || (this.loading = !1), Qe) return void this.quitContext.forgetGame();
        const Me = this.quitContext.quit({
          quitFrom: "game",
          gameName: ee,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: le,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), je ? this.captureSwitch(Me) : this.startPendingQuit(Me)
      }
      gameReplayOpened(ee) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ee), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ee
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
      pageHidden(ee) {
        if (this.exited) return;
        this.exited = !0;
        const Qe = this.pendingQuit;
        null !== Qe && (clearTimeout(Qe.timer), this.pendingQuit = null, this.deps.onGameQuit(Qe.quit), this.deps.captureOnExit("quit_context", Qe.quit.properties, Qe.atEpochMs));
        const je = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          le = this.quitContext.quit(je);
        this.inGame && this.deps.onGameQuit(le), this.deps.captureOnExit("quit_context", {
          ...ee,
          ...le.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ee) {
        this.resolvePendingQuitAsSwitch();
        const Qe = {
          quit: ee,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Qe && (this.pendingQuit = null, this.deps.onGameQuit(ee), this.deps.capture("quit_context", ee.properties, Qe.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Qe
      }
      resolvePendingQuitAsSwitch() {
        const ee = this.pendingQuit;
        null !== ee && (clearTimeout(ee.timer), this.pendingQuit = null, "string" === typeof ee.quit.properties.game_name_with_variation && this.captureSwitch(ee.quit))
      }
      captureSwitch(ee) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ee.properties.game_name_with_variation,
          from_game_name: ee.properties.game_name,
          after_death: ee.reasons.includes("quit_after_death"),
          after_hitch: ee.reasons.includes("quit_after_hitch")
        })
      }
    }
    var WQ = je(8543);
    class CQ {
      constructor(ee) {
        this.replay = ee, this.pointerLockThrottle = new Ee({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ee) {
        ee.onUnboundKey((ee => {
          this.onUnboundKey(ee)
        })), ee.onPointerLock((ee => {
          const Qe = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Qe && this.replay.capture("pointer_lock_changed", {
            locked: ee,
            in_game: "inGame" === RQ.d.get("gameState"),
            menu_open: (0, AQ.q)(),
            suppressed_since_last: Qe
          })
        })), YQ.i.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ee) {
        var Qe, je;
        const le = (0, rQ.d)().gameNameWithVariation;
        le !== this.game && (this.flush(!1), this.game = le);
        const Me = null !== (Qe = (0, WQ.h)(ee)) && void 0 !== Qe ? Qe : ee;
        this.counts.set(Me, (null !== (je = this.counts.get(Me)) && void 0 !== je ? je : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ee) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Qe = (je = this.counts, [...je].sort(((ee, Qe) => Qe[1] - ee[1] || (ee[0] < Qe[0] ? -1 : 1))));
        var je;
        let le = 0;
        for (const [, ae] of Qe) le += ae;
        const Me = {
          key_counts: Object.fromEntries(Qe),
          keys: Qe.map((ee => {
            let [Qe] = ee;
            return Qe
          })).join(","),
          top_key: Qe[0][0],
          presses: le,
          game_name: null === this.game ? null : (0, jQ.dc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ee ? this.replay.captureOnExit("unbound_keys", Me) : this.replay.capture("unbound_keys", Me)
      }
    }
    var yQ = je(713);

    function IQ(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = yQ.p[ee]) || void 0 === je ? void 0 : je.toLowerCase()) && void 0 !== Qe ? Qe : String(ee)
    }
    class HQ {
      constructor(ee, Qe) {
        this.replay = ee, this.quitContext = Qe, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ee) {
        if (this.steps.has(ee)) return;
        const Qe = performance.now();
        this.steps.set(ee, Qe);
        const je = IQ(ee);
        this.quitContext.noteLoadStep(je), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: je,
          step_number: ee,
          ms_since_page_load: Math.round(Qe),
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
        let ee = null,
          Qe = null;
        for (const [le, Me] of [...this.steps].sort(((ee, Qe) => ee[1] - Qe[1]))) null !== Qe && (null === ee || Me - Qe > ee.ms) && (ee = {
          step: le,
          ms: Me - Qe
        }), Qe = Me;
        const je = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: je,
          slowest_load_step: null === ee ? null : IQ(ee.step),
          slowest_load_step_ms: null === ee ? null : Math.round(ee.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var sQ = je(782);
    class bQ {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ee) {
        if (this.events++, 0 !== ee.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Qe,
            deltaY: je
          } = ee;
          0 === Qe || 0 === je || ee.shiftKey || this.diagonals++, 0 !== je && this.addPixelStep(Math.abs(je))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ee) {
        this.pixelEvents++, 0 === this.notch && ee >= 10 && (this.notch = ee), (ee >= 2 && ee === this.previousDelta || this.isWholeNotches(ee)) && this.mouseLikeEvents++, this.previousDelta = ee
      }
      isWholeNotches(ee) {
        if (0 === this.notch || ee < 10) return !1;
        const Qe = ee > this.notch ? ee / this.notch : this.notch / ee;
        return Math.abs(Qe - Math.round(Qe)) < .02
      }
      decide() {
        const ee = this.pixelEvents >= 20,
          Qe = this.sawPinchGesture || this.diagonals > 0,
          je = this.sawPinchGesture || this.diagonals >= 3 || ee && this.mouseLikeEvents <= .3 * this.pixelEvents,
          le = this.lineEvents >= 3 || ee && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return je && this.lineEvents > 0 || le && Qe ? "unknown" : je ? "touchpad" : le ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class dQ {
      constructor(ee) {
        this.replay = ee, this.classifier = new bQ, this.listening = new AbortController
      }
      start() {
        const ee = (0, sQ.c)();
        if ("touchOnly" === ee) return;
        const Qe = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ee => {
          this.settle(this.classifier.addWheel(ee))
        }), Qe), "mouseOnly" === ee && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Qe)
      }
      settle(ee) {
        null !== ee && (this.listening.abort(), this.replay.setPointerDevice(ee))
      }
    }
    const kQ = ["keydown", "pointerdown", "touchstart"];

    function OQ() {
      return performance.getEntriesByType("navigation")[0]
    }
    class XQ {
      constructor(ee) {
        this.replay = ee, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ee) {
            var Qe;
            let je = !1;
            const le = (Qe, le, Me) => {
              je || (je = !0, ee(Qe, le, Me))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Qe = PerformanceObserver.supportedEntryTypes) && void 0 !== Qe && Qe.includes("first-input")) {
              const ee = new PerformanceObserver((Qe => {
                const [je] = Qe.getEntries();
                ee.disconnect(), le(je.name, je.startTime, !0)
              }));
              return void ee.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Me = new AbortController,
              ae = ee => {
                Me.abort(), le(ee.type, ee.timeStamp, !1)
              };
            for (const Re of kQ) window.addEventListener(Re, ae, {
              capture: !0,
              passive: !0,
              signal: Me.signal
            })
          }(((ee, Qe, je) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ee],
              ["ms_since_page_load", Math.round(Qe)],
              ["buffered", je]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ee, Qe) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ee],
          ["ms_since_playable", Math.round(performance.now() - Qe)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ee = OQ(),
          Qe = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ee ? Math.round(ee.responseStart) : null,
          first_contentful_paint_ms: Qe ? Math.round(Qe.startTime) : null,
          dom_content_loaded_ms: null !== ee && void 0 !== ee && ee.domContentLoadedEventEnd ? Math.round(ee.domContentLoadedEventEnd) : null,
          transfer_kb: ee ? Math.round(ee.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const je = () => {
          var ee, Qe;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ee = null === (Qe = OQ()) || void 0 === Qe ? void 0 : Qe.loadEventStart) && void 0 !== ee ? ee : performance.now())
          })
        };
        "complete" === document.readyState ? je() : window.addEventListener("load", je, {
          once: !0
        })
      }
    }
    class xQ {
      constructor(ee, Qe) {
        this.replay = ee, this.quitContext = Qe, this.settings = RQ.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        YQ.i.subscribe("purchaseStarted", (ee => {
          let {
            product: Qe
          } = ee;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Qe
          })
        })), YQ.i.subscribe("purchaseEnded", (ee => {
          let {
            outcome: Qe
          } = ee;
          this.replay.capture("purchase_ended", {
            outcome: Qe
          })
        })), YQ.i.subscribe("adRequested", (ee => {
          let {
            adKind: Qe,
            provider: je
          } = ee;
          this.adRequest = {
            adKind: Qe,
            provider: je,
            atMs: performance.now()
          }
        })), YQ.i.subscribe("appManagerUpdated|soundOnFromAd", (ee => {
          ee && null !== this.playingAd ? this.onAdFinished() : ee || null !== this.playingAd || this.onAdStarted()
        })), YQ.i.subscribe("appManagerUpdated|clientEscMenuOptions", (ee => {
          RQ.d.isApplyingDefaults ? this.settings = ee : this.onSettingsChanged(ee)
        }))
      }
      onAdStarted() {
        var ee, Qe;
        const je = performance.now(),
          le = null !== this.adRequest && je - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ee = null === le || void 0 === le ? void 0 : le.adKind) && void 0 !== ee ? ee : "unknown",
          provider: null !== (Qe = null === le || void 0 === le ? void 0 : le.provider) && void 0 !== Qe ? Qe : null,
          startedAtMs: je
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, je))
      }
      onAdFinished() {
        const ee = performance.now(),
          Qe = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ee), this.replay.capture("ad_finished", {
          ...this.adProperties(Qe, ee),
          ad_ms: Math.round(ee - Qe.startedAtMs)
        })
      }
      adProperties(ee, Qe) {
        return {
          ad_kind: ee.ad_kind,
          provider: ee.provider,
          minutes_since_page_load: Math.floor(Qe / 6e4),
          in_game: "inGame" === RQ.d.get("gameState")
        }
      }
      onSettingsChanged(ee) {
        Object.assign(this.pendingSettings, function(ee, Qe) {
          const je = {};
          for (const le of Object.keys(Qe)) ee[le] !== Qe[le] && (je[le] = Qe[le]);
          return je
        }(this.settings, ee)), this.settings = ee, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function EQ(ee) {
      switch ((0, eQ.v)(ee)) {
        case QQ.e.DISCORD_GUILD:
          return "discord_guild";
        case QQ.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, eQ.J)(ee) ? "public" : "private"
      }
    }
    class VQ {
      constructor(ee) {
        this.replay = ee, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new XQ(ee), this.leaves = new JQ({
          capture: (Qe, je, le) => {
            void 0 === le ? ee.capture(Qe, je) : ee.captureAt(Qe, je, le)
          },
          captureOnExit: (Qe, je, le) => {
            ee.captureOnExit(Qe, je, le)
          },
          onGameQuit: ee => {
            let {
              reasons: Qe,
              properties: je
            } = ee;
            const le = je.game_name_with_variation;
            YQ.i.iK("sessionReplayGameQuit", {
              reasons: Qe,
              gameName: "string" === typeof le ? le : null
            })
          },
          isMenuOpen: AQ.q,
          isJoinAbandoned: iQ.c,
          now: () => performance.now()
        }), this.joinLoad = new HQ(ee, this.leaves.quitContext), this.flows = function(ee, Qe) {
          return new BQ(ee, Qe, {
            now: () => performance.now(),
            isTouchScreen: () => RQ.d.get("isTouchScreen"),
            getInputDevice: () => RQ.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ee => {
              YQ.i.iK("sessionReplayStayProgress", ee)
            }
          })
        }(ee, this.leaves.quitContext), this.health = new mQ(ee, this.leaves.quitContext, this.flows)
      }
      start() {
        const ee = (0, wQ.c)(),
          Qe = new CQ(this.replay);
        null !== ee && Qe.start(ee), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const je = RQ.d.get("gameState");
        "inGame" === je ? this.joinConnectedGame() : "loadingScreen" !== je && "findingLobby" !== je || this.leaves.joinStarted(), this.subscribeToGameFlow(), new xQ(this.replay, this.leaves.quitContext).start(), new dQ(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, oQ.S)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.QG()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Qe.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ee => {
          ee.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ee = ee => {
          var Qe, je;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ee.timeStamp), this.flows.input();
          const le = null !== (Qe = null === (je = this.flows.stay) || void 0 === je ? void 0 : je.playableAtMs) && void 0 !== Qe ? Qe : null;
          this.pageEvents.firstInGameInputSent || null === le || this.pageEvents.onFirstInGameInput(ee.type, le)
        };
        for (const Qe of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Qe, ee, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        YQ.i.subscribe("joinedGame", (ee => {
          let {
            gameNameWithVariation: Qe,
            lobbyName: je
          } = ee;
          (0, iQ.c)() || this.onJoinedGame(Qe, je)
        })), YQ.i.subscribe("leaveGame", (() => {
          var ee, Qe;
          const je = null !== (ee = null === (Qe = this.flows.stay) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== ee ? ee : null;
          this.onLeftGame(), this.leaves.gameLeft(je)
        })), YQ.i.subscribe("replayViewer|replayLoaded", (() => {
          const ee = this.flows.stay;
          null !== ee && (this.onLeftGame(), this.leaves.gameReplayOpened(ee.name))
        })), YQ.i.subscribe("matchmakeAndPlayStepCompleted", (ee => {
          let {
            step: Qe
          } = ee;
          this.joinLoad.stepCompleted(Qe)
        })), YQ.i.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), YQ.i.subscribe("joinFailed", (ee => {
          let {
            step: Qe,
            severity: je
          } = ee;
          this.leaves.joinFailed({
            step: Qe,
            severity: je,
            game_name_with_variation: (0, rQ.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), YQ.i.subscribe("kickedForAfk", (() => {
          var ee, Qe;
          this.leaves.kickedForAfk(null !== (ee = null === (Qe = this.flows.stay) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== ee ? ee : null)
        })), YQ.i.subscribe("unwantedLeftGame", (ee => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ee.reason,
            can_reconnect: ee.canReconnect,
            automatically_reconnect: ee.automaticallyReconnect,
            requires_refresh: ee.requiresRefresh
          })
        })), YQ.i.subscribe("appManagerUpdated|gameState", (ee => {
          "loadingScreen" === ee ? this.leaves.joinStarted() : "findingLobby" === ee ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: RQ.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ee ? this.onPlayable() : "landingPage" === ee && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), YQ.i.subscribe("appManagerUpdated|gameEntrySource", (ee => {
          "autoReconnect" !== ee && "manualReconnect" !== ee || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ee
          })
        })), YQ.i.subscribe("sessionReplayPlayerKill", (ee => {
          let {
            killstreak: Qe
          } = ee;
          this.replay.capture("player_kill", {
            killstreak: Qe
          })
        }))
      }
      onPlayable() {
        (0, iQ.c)() || (0, rQ.h)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, rQ.h)()) return;
        const {
          gameNameWithVariation: ee,
          lobbyName: Qe
        } = (0, rQ.d)();
        null !== ee && null !== Qe ? this.onJoinedGame(ee, Qe) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ee, Qe) {
        this.replay.takeFullSnapshot();
        const je = (0, eQ.J)(Qe),
          le = RQ.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ee, "autoReconnect" === le || "manualReconnect" === le), "inGame" === RQ.d.get("gameState") && this.flows.gamePlayable();
        const Me = KQ.clientSidePartyStateManager.getPartyInformation(),
          ae = {
            game_name: (0, jQ.dc)(ee),
            game_name_with_variation: ee,
            game_number: this.gamesJoined,
            game_analytics_id: (0, lQ.d)(ee, je),
            is_custom_game: (0, MQ.j)(ee),
            lobby_type: EQ(Qe),
            in_party: null !== Me,
            party_size: null === Me ? 0 : Me.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ee, ae), this.replay.capture("game_joined", {
          ...ae,
          entry_source: le
        }), this.replay.capture("$screen", {
          $screen_name: ae.is_custom_game ? `custom: ${ae.game_analytics_id}` : ae.game_name
        }), this.subscribeToDeaths(ee)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ee = this.flows.stay;
        null !== ee && (this.replay.capture("game_left", {
          game_name_with_variation: ee.name,
          duration_ms: Date.now() - ee.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ee) {
        this.unsubscribeDeaths();
        let Qe = !0;
        this.unsubscribeDeaths = nQ.gameBridge.subscribe("localPlayerAliveSet", (je => {
          const Me = Qe && !je;
          if (Qe = je, Me) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Qe, je, Me] = nQ.gameBridge.lookup("localPos", null), ae = {
              x: Math.round(Qe),
              y: Math.round(je),
              z: Math.round(Me)
            }, Re = this.flows.stay, ne = null === Re ? {} : {
              death_number: ++Re.deaths,
              seconds_since_join: Math.round((Date.now() - Re.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...ae,
              game_name_with_variation: ee,
              ...ne
            }), this.replay.addReplayMarker(le.l.death, ae)
          }
        }))
      }
      QG() {
        this.health.attachToRender();
        const ee = performance.now(),
          Qe = ee - this.lastTickMs,
          je = Qe <= 5e3,
          Me = this.flows.stay;
        if (null !== Me && null !== Me.playableAtMs && !document.hidden && je && Me.visiblePlayedMs < 6e4 && (Me.visiblePlayedMs += Qe, Me.visiblePlayedMs >= 6e4)) {
          const Qe = Math.round(ee);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Me.name,
            ms_since_page_load: Qe,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Qe
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.IK();
        const ae = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(ae && je && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Qe : null);
        const Re = ae ? aQ.d.getLastColyseusPingMs() : null;
        var ne;
        (null !== Re && this.replay.addPingSample(Re), this.framesThisTick = 0, this.lastTickMs = ee, this.ticks++, this.ticks % 2 === 0) && (ae && (this.inputSinceActiveMarker || !0 === (null === (ne = (0, wQ.c)()) || void 0 === ne ? void 0 : ne.isHeld())) && this.replay.addReplayMarker(le.l.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var uQ = je(43913),
      ZQ = je(1441),
      DQ = je(1426),
      ej = je(43917),
      Qj = je(44e3);

    function jj(ee) {
      return ee.map((ee => {
        let {
          event: Qe
        } = ee;
        return Qe.uuid
      }))
    }

    function lj(ee) {
      return ee.length + 64
    }
    async function Mj() {
      return new Response("{}")
    }

    function aj(ee, Qe, je, le) {
      return ej.i.fetch(ee, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Qe,
        signal: (0, ZQ.A)(3e4)
      }, je, void 0, le)
    }
    class Rj {
      constructor(ee) {
        var Qe, je, le, Me;
        let ae = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ee, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Qe = ae.url) && void 0 !== Qe ? Qe : `${DQ.clientSideServerUrls.indexUrl}${uQ.l}`, this.post = null !== (je = ae.post) && void 0 !== je ? je : aj, this.isHidden = null !== (le = ae.isHidden) && void 0 !== le ? le : () => "hidden" === document.visibilityState, this.journal = null !== (Me = ae.journal) && void 0 !== Me ? Me : null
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
      add(ee) {
        var Qe;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const je = function(ee) {
            const Qe = {
              ...ee.properties
            };
            return void 0 !== ee.$set && (Qe.$set = {
              ...ee.properties.$set,
              ...ee.$set
            }), void 0 !== ee.$set_once && (Qe.$set_once = {
              ...ee.$set_once,
              ...ee.properties.$set_once
            }), void 0 !== ee.$unset && (Qe.$unset = ee.$unset), {
              uuid: ee.uuid,
              event: ee.event,
              timestampMs: ee.timestamp.getTime(),
              properties: JSON.stringify(Qe)
            }
          }(ee),
          le = (0, ej.k)(JSON.stringify(je));
        je.properties.length > uQ.j || je.event.length > uQ.g || lj(this.uploadToken) + le > uQ.b ? console.warn(`Session replay timeline event ${je.event.slice(0,uQ.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: je,
          bytes: le,
          attempts: 0
        }), null === (Qe = this.journal) || void 0 === Qe || Qe.timelineQueued(je), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ee, Qe) => ee.event.timestampMs - Qe.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ee = this.takeBatch();
          this.refusedTokens.has(ee.uploadToken) ? this.settle(ee, ee.events) : this.send(ee, this.unloading || this.isHidden())
        }
      }
      settle(ee, Qe) {
        var je;
        ee.journalled && Qe.length > 0 && (null === (je = this.journal) || void 0 === je || je.timelineSettled(jj(Qe)))
      }
      rejournal(ee, Qe) {
        if (!ee.journalled) {
          ee.journalled = !0;
          for (const {
              event: ee
            }
            of Qe) {
            var je;
            null === (je = this.journal) || void 0 === je || je.timelineQueued(ee)
          }
        }
      }
      trimToCap() {
        var ee;
        let Qe = this.retries.length + this.queue.length - 1e3;
        if (Qe <= 0) return void(this.overflowWarned = !1);
        const je = Math.min(Qe, this.retries.length),
          le = this.retries.splice(0, je);
        Qe -= je, le.push(...this.queue.splice(0, Qe)), null === (ee = this.journal) || void 0 === ee || ee.timelineSettled(jj(le)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ee = this.queue.shift(),
          Qe = [ee];
        let je = lj(ee.uploadToken) + ee.bytes;
        for (; this.queue.length > 0 && Qe.length < uQ.c && this.queue[0].uploadToken === ee.uploadToken && je + this.queue[0].bytes <= 32768;) {
          const ee = this.queue.shift();
          Qe.push(ee), je += ee.bytes
        }
        return {
          uploadToken: ee.uploadToken,
          events: Qe,
          journalled: !0
        }
      }
      async send(ee, Qe) {
        const je = await this.sendOnce(ee, Qe ? Qe => {
          Qe ? (this.settle(ee, ee.events), ee.journalled = !1) : this.rejournal(ee, ee.events)
        } : void 0);
        if ("refused" === je && this.refusedTokens.add(ee.uploadToken), "retryLater" !== je) return void this.settle(ee, ee.events);
        const le = [],
          Me = [];
        for (const ae of ee.events)(++ae.attempts < 3 ? le : Me).push(ae);
        Me.length > 0 && (this.settle(ee, Me), console.error(`Session replay timeline: dropped ${Me.length} events after 3 attempts.`)), this.rejournal(ee, le), this.retries.push(...le), this.trimToCap()
      }
      async sendOnce(ee, Qe) {
        const je = {
            uploadToken: ee.uploadToken,
            sentAtMs: Date.now(),
            events: ee.events.map((ee => ee.event))
          },
          le = JSON.stringify(je);
        let Me, ae;
        try {
          Me = await this.post(this.url, le, (0, ej.k)(le), Qe), ae = await (0, Qj.c)(Me)
        } catch (Re) {
          return console.warn("Session replay timeline upload failed.", Re), "retryLater"
        }
        return "dropped" === ae.outcome ? console.error(`Session replay timeline upload failed with ${Me.status}; dropped ${ee.events.length} events.`) : "refused" === ae.outcome && console.warn(`Session replay timeline refused: ${ae.reason}; dropping this recording's events.`), ae.outcome
      }
    }
    var nj = je(43900),
      Yj = je(6369),
      rj = je(1539);
    class oj {
      constructor(ee) {
        var Qe;
        this.tags = new De, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Re(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: je
        } = ee;
        this.onDomBatch = ee.onDomBatch;
        const ne = null !== ee.onDomBatch;
        ne && this.patchRecorder(), this.timeline = new Rj(je.uploadToken, ee.dryRun ? {
            post: Mj
          } : {
            journal: ee.timelineJournal
          }), this.timeline.start(),
          function(ee) {
            const Qe = {
                supportedCompression: [Me.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              je = window;
            je._POSTHOG_REMOTE_CONFIG = {
              ...je._POSTHOG_REMOTE_CONFIG,
              [ee]: {
                config: Qe
              }
            }
          }(ee.posthog.projectApiKey), Me.f.init(ee.posthog.projectApiKey, ye({
            apiHost: ee.posthog.apiHost,
            recordingId: je.recordingId,
            recordDom: ne,
            ownOrigins: [window.location.origin, new URL(DQ.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: je.anonymised,
            showsChat: (0, le.z)(je),
            allowAutomatedBrowsers: (0, Yj.b)((0, Yj.f)(), !1),
            onTimelineEvent: ee => {
              this.timeline.add(ee), "$pageview" === ee.event && ee.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ee.properties.$current_url
              })
            },
            onDomBatch: ee => {
              this.takeDomBatch(ee)
            }
          })), ne && Me.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = je.recordingId, Me.f.onSessionId((ee => {
            ee !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ee} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ee, Qe) {
            const {
              recording: je
            } = ee, le = {
              ...je.tags,
              site_used: se.siteUsed,
              subsite_used: null !== se.subsiteUsed && void 0 !== se.subsiteUsed ? se.subsiteUsed : "",
              is_iframed: se.isIframed,
              entry_path: location.pathname,
              ...be(),
              ...ke(je, Qe),
              client_build: He.b
            };
            Me.f.register(le), null !== ee.videoStatus && Me.f.register({
              replay_video_status: ee.videoStatus
            }), Me.f.setPersonProperties(le, {
              ...Oe("initial_", le),
              ...de(je)
            })
          }(ee, ne),
          function(ee) {
            if (ee) return;
            const Qe = ee => {
                Me.f.register({
                  replay_visit_key: (0, xe.e)(ee)
                })
              },
              je = (0, Xe.peekVisitSessionId)();
            null !== je && Qe(je), (0, Xe.onVisitStarted)(Qe)
          }(je.anonymised), this.fpsMonitor = new ae.e({
            onEpisodeStarted: ee => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ee)
              }), YQ.i.iK("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ee => {
              this.capture("low_fps_episode", {
                duration_ms: ee.durationMs,
                min_fps: ee.minFps,
                avg_fps: ee.avgFps
              }), YQ.i.iK("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new ue({
            dashboardHost: null !== (Qe = ee.posthog.dashboardHost) && void 0 !== Qe ? Qe : ee.posthog.apiHost,
            recordingId: je.recordingId,
            getSessionId: () => Me.f.get_session_id(),
            domRecorded: ne,
            captureError: (ee, Qe) => {
              this.captureClientError("logged", ee, Qe)
            }
          }), (0, rj.annotateLoggedErrors)(((ee, Qe) => this.errorLogLink.annotate(ee, Qe))), new VQ(this).start()
      }
      capture(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Me.f.capture(ee, Qe)
      }
      captureAt(ee, Qe, je) {
        Me.f.capture(ee, Qe, {
          timestamp: new Date(je)
        })
      }
      captureOnExit(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Me.f.capture(ee, Qe, {
          timestamp: new Date(je)
        })
      }
      captureClientError(ee, Qe, je) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ee,
          message: pe(Qe).slice(0, 300),
          source: null,
          error_name: null,
          ...je
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ee = performance.now() + 1500,
          Qe = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ee) && clearInterval(Qe)
          }), 100)
      }
      setVideoStatus(ee, Qe) {
        Me.f.register({
          replay_video_status: ee
        });
        const je = "stopped_cellular" === ee ? "cellular" : "stopped_error" === ee ? "error" : null;
        null !== je ? (this.capture("replay_video_stopped", {
          reason: je,
          detail: null === Qe ? null : pe(Qe).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: je
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ee, Qe) {
        this.heldMarkers.add(le.l.videoPaused, {
          paused: ee,
          grabMs: Math.round(10 * Qe) / 10
        })
      }
      stopDomRecording() {
        Me.f.stopSessionRecording(), Me.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Me.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ee) {
        null !== this.onDomBatch ? this.onDomBatch(ee) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ee;
        return !(null === (ee = Me.f.sessionRecording) || void 0 === ee || !ee.started) && (Ie().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ee = Ie().rrwebPlugins,
            Qe = ee.getRecordConsolePlugin;
          ee.getRecordConsolePlugin = () => Qe({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ee = Ie().rrweb.record,
          Qe = ee.takeFullSnapshot;
        ee.takeFullSnapshot = ee => {
          Qe(ee), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(le.l.clock, {
          epochMs: (0, nj.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ee, Qe) {
        this.clockMarked && ee % Qe !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ee) {
        var Qe, je;
        let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Me.f.sessionRecordingStarted()) && null !== (Qe = null === (je = Me.f.sessionRecording) || void 0 === je ? void 0 : je.tryAddCustomEvent(ee, le)) && void 0 !== Qe && Qe
      }
      gameJoined(ee, Qe) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Qe), Me.f.register(Qe), this.firstGameJoined || (this.firstGameJoined = !0, Me.f.setPersonProperties(void 0, {
          first_game_ever: Qe.game_name,
          first_game_ever_with_variation: Qe.game_name_with_variation,
          first_game_ever_analytics_id: Qe.game_analytics_id
        })), this.tags.gameJoined(ee, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ee) {
        this.tags.setFlag(ee) && this.updateTags()
      }
      addHitch(ee) {
        this.tags.addHitch(ee) && this.updateTags()
      }
      setSessionProperties(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Me.f.register(ee), Qe && Me.f.setPersonProperties(ee)
      }
      addPingSample(ee) {
        this.tags.addPingSample(ee) && this.updateTags()
      }
      addFpsSample(ee) {
        this.fpsMonitor.addSample(ee, Date.now());
        const Qe = this.fpsMonitor.getTags();
        null !== Qe && (this.tags.setFpsTags(Qe), this.updateTags())
      }
      addUnboundKeyPresses(ee) {
        this.tags.addUnboundKeyPresses(ee), this.updateTags()
      }
      setPointerDevice(ee) {
        this.tags.setPointerDevice(ee) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ee = this.tags.toProperties(),
          Qe = JSON.stringify(ee);
        Qe !== this.lastTagsJson && (this.lastTagsJson = Qe, Me.f.register(ee), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Me.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ee of this.gameContextKeys) Me.f.unregister(ee);
        this.gameContextKeys = []
      }
    }
  },
  43900: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    const le = 20;
    let Me = Date.now() - performance.now();

    function ae() {
      const ee = performance.now(),
        Qe = Date.now();
      return Math.abs(Qe - (ee + Me)) > le && (Me = Qe - ee), ee + Me
    }
  },
  43917: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      i: () => Re,
      k: () => ae
    });
    var le = je(2027);
    const Me = 32768;

    function ae(ee) {
      return (new TextEncoder).encode(ee).byteLength
    }
    const Re = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ee, Qe, je, Me, ae) {
        if (this.inFlightBytes + je > 49152) return await fetch(ee, Qe);
        this.inFlightBytes += je, this.countLabel(Me, 1), null === ae || void 0 === ae || ae(!0);
        const Re = () => {
          this.inFlightBytes -= je, this.countLabel(Me, -1)
        };
        let ne;
        try {
          ne = await fetch(ee, {
            ...Qe,
            keepalive: !0
          })
        } catch (re) {
          var Ye;
          if (Re(), null !== (Ye = Qe.signal) && void 0 !== Ye && Ye.aborted || (0, le.d)()) throw re;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", re), null === ae || void 0 === ae || ae(!1), await fetch(ee, Qe)
        }
        return Re(), ne
      }
      isInFlight(ee) {
        var Qe;
        return (null !== (Qe = this.inFlightLabels.get(ee)) && void 0 !== Qe ? Qe : 0) > 0
      }
      sendBeacon(ee, Qe) {
        const je = ae(Qe);
        return !(this.inFlightBytes + je > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Qe], {
          type: "text/plain"
        })), je)
      }
      sendUploadBeacon(ee, Qe, je) {
        return !(this.inFlightBytes + je > 40960) && this.beaconSent(navigator.sendBeacon(ee, Qe), je)
      }
      countLabel(ee, Qe) {
        var je;
        void 0 !== ee && this.inFlightLabels.set(ee, (null !== (je = this.inFlightLabels.get(ee)) && void 0 !== je ? je : 0) + Qe)
      }
      beaconSent(ee, Qe) {
        return ee && (this.inFlightBytes += Qe, setTimeout((() => {
          this.inFlightBytes -= Qe
        }), 1e4)), ee
      }
    }
  },
  44e3: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      c: () => ne,
      e: () => Re
    });
    var le = je(43917),
      Me = je(1441);
    const ae = 3e4;

    function Re(ee, Qe, je, Me) {
      const ae = (0, le.k)(JSON.stringify({
          uploadToken: ee,
          sentAtMs: Me,
          events: []
        })),
        Re = [];
      let ne = [],
        Ye = ae;
      for (const re of Qe) {
        const Qe = (0, le.k)(JSON.stringify(re)) + 1;
        ne.length > 0 && (ne.length >= je.maxEvents || Ye + Qe > je.maxBodyBytes) && (Re.push({
          uploadToken: ee,
          sentAtMs: Me,
          events: ne
        }), ne = [], Ye = ae), ne.push(re), Ye += Qe
      }
      return ne.length > 0 && Re.push({
        uploadToken: ee,
        sentAtMs: Me,
        events: ne
      }), Re
    }
    async function ne(ee) {
      if (!ee.ok) return {
        outcome: 408 === ee.status || 429 === ee.status || ee.status >= 500 ? "retryLater" : "dropped"
      };
      const Qe = await ee.json();
      return "rejected" in Qe ? {
        outcome: Qe.retryable ? "retryLater" : "refused",
        reason: Qe.reason
      } : {
        outcome: "sent"
      }
    }
    async function Ye(ee, Qe, je) {
      const le = (0, Me.A)(ae);
      try {
        const ae = await fetch(ee, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Qe),
            signal: void 0 === je ? le : (0, Me.p)([le, je])
          }),
          {
            outcome: Re,
            reason: Ye
          } = await ne(ae);
        return "refused" === Re || "dropped" === Re ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ye&&void 0!==Ye?Ye:ae.status}`), Re) : "sent" === Re ? "uploaded" : "retryLater"
      } catch (Re) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Re), "retryLater"
      }
    }
  },
  43913: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae,
      g: () => Re,
      j: () => ne,
      l: () => le
    });
    const le = "/index/replay/timeline",
      Me = 102400,
      ae = 100,
      Re = 64,
      ne = 32768
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);