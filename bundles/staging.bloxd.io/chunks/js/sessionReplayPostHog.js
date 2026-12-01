export const id = 65;
export const ids = [65];
export const modules = {
  42547: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ReplayPostHog: () => fP
    });
    var Be = Pe(4850),
      fe = Pe(42556),
      Ee = Pe(42537);
    class Ne {
      constructor(ee) {
        this.replay = ee, this.unsent = []
      }
      add(ee, Me) {
        this.unsent.push({
          tag: ee,
          payload: Me
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Qe = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Fe = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      ge = "redacted",
      Ue = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Ke = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      ke = /\/play\//i,
      ie = /lobby|party/i;

    function de(ee) {
      try {
        return decodeURIComponent(ee)
      } catch {
        return null
      }
    }

    function me(ee) {
      const Me = ee.includes("%") ? de(ee) : null;
      if (null === Me || Me === ee) return ee;
      let Pe = Oe(`?${Me}`).slice(1);
      return Pe === Me && (Pe = me(Me)), Pe === Me ? ee : encodeURIComponent(Pe)
    }

    function Oe(ee) {
      return ee.includes("=") || ke.test(ee) ? ee.replace(Ue, ((ee, Me, Pe, Be) => {
        var fe;
        const Ee = (null !== (fe = de(Pe)) && void 0 !== fe ? fe : Pe).toLowerCase();
        if (Qe.has(Ee)) return `${Me}${Pe}=${ge}`;
        if (Fe.has(Ee) && "" !== Be) return `${Me}${Pe}=<masked>`;
        const Ne = me(Be);
        return Ne === Be ? ee : `${Me}${Pe}=${Ne}`
      })).replace(Ke, `$1${ge}`) : ee
    }
    const Re = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ue(ee, Me) {
      return Re.has(ee.toLowerCase()) ? Oe(Me) : Me
    }

    function Ze(ee) {
      return ie.test(ee) ? ge : Oe(ee)
    }

    function Se(ee) {
      if (ee)
        for (const [Me, Pe] of Object.entries(ee)) "string" === typeof Pe && (ee[Me] = Oe(Pe))
    }

    function re(ee) {
      var Me;
      Array.isArray(ee.payload) && (ee.payload = (Me = ee.payload).some((ee => "string" === typeof ee && ie.test(ee))) ? [JSON.stringify(ge)] : Me.map((ee => "string" === typeof ee ? Oe(ee) : ee))), Array.isArray(ee.trace) && (ee.trace = ee.trace.map((ee => "string" === typeof ee ? Oe(ee) : ee)))
    }

    function Ie(ee) {
      if (null === ee) return null;
      const Me = ee.properties.$snapshot_data;
      return Se(ee.properties), Se(ee.properties.$set), Se(ee.properties.$set_once), Se(ee.$set), Se(ee.$set_once),
        function(ee) {
          if (Array.isArray(ee))
            for (const Me of ee) {
              const ee = null === Me || void 0 === Me ? void 0 : Me.data;
              if (!ee || "object" !== typeof ee) continue;
              "string" === typeof ee.href && (ee.href = Oe(ee.href));
              const Pe = ee.payload;
              Pe && "object" === typeof Pe && (Me.type === Be.b.Plugin && "string" === typeof ee.plugin && ee.plugin.includes("console") ? re(Pe) : Se(Pe))
            }
        }(Me), ee
    }
    const De = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      be = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ve = new Set(["data-pad-key", "data-pad-repeat"]),
      ne = new Set(["href", "src", "srcset", "xlink:href"]),
      Ae = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      ae = "img, picture, video";

    function oe(ee, Me, Pe) {
      const Be = ee.toLowerCase();
      return "style" === Be ? Me.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ne.has(Be) && "A" !== Pe.tagName ? ue(ee, Me) : De.has(Be) || be.has(Be) || Be.startsWith("data-pad-") && !ve.has(Be) ? Me : Me.replace(/\S/g, "*")
    }

    function we(ee) {
      if (!/^(https?:\/\/|\/)/i.test(ee)) return ee;
      let Me;
      try {
        Me = new URL(ee, "https://bloxd.invalid")
      } catch {
        return ee
      }
      const [Pe = "", ...Be] = Me.pathname.split("/").slice(1), fe = `/${Pe}${Be.some((ee=>""!==ee))?"/*":""}`;
      return ee.startsWith("/") ? fe : `${Me.origin}${fe}`
    }

    function Je(ee) {
      if (ee)
        for (const [Me, Pe] of Object.entries(ee)) Ae.has(Me) ? delete ee[Me] : "string" === typeof Pe && (ee[Me] = we(Pe))
    }

    function Xe(ee) {
      ! function(ee) {
        if (Array.isArray(ee))
          for (const Me of ee) {
            const ee = null === Me || void 0 === Me ? void 0 : Me.data;
            ee && "object" === typeof ee && ("string" === typeof ee.href && (ee.href = we(ee.href)), ee.payload && "object" === typeof ee.payload && Je(ee.payload))
          }
      }(ee.properties.$snapshot_data), Je(ee.properties), "$screen" === ee.event && String(ee.properties.$screen_name).startsWith("custom: ") && (ee.properties.$screen_name = `custom: ${String(ee.properties.game_analytics_id)}`), Je(ee.properties.$set), Je(ee.properties.$set_once), Je(ee.$set), Je(ee.$set_once)
    }
    const le = Be.g.map((ee => `.${ee}`)).join(", "),
      Ge = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]'],
      Ve = [".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function ye(ee, Me) {
      return null !== Me && void 0 !== Me && Me.closest(le) ? ee : ee.replace(/\S/g, "*")
    }

    function Le(ee) {
      const Me = function(ee) {
        return ee.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Ge, ae].join(", "),
            maskTextSelector: "*",
            maskTextFn: ee.showsChat ? ye : null,
            maskAttributeFn: oe
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Ge, (Me = ee.ownOrigins, `img[src^="http"]${Me.map((ee=>`:not([src^="${ee}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ee.showsChat ? Ve : `${Ve}, ${le}`,
            maskAttributeFn: ue
          }
        };
        var Me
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
        custom_personal_data_properties: [...Fe],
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
        enable_recording_console_log: Me.enable_recording_console_log,
        before_send: Me => {
          const Pe = Ie(Me);
          return null === Pe || (ee.anonymised && Xe(Pe), "$snapshot" === Pe.event ? function(ee, Me) {
            const {
              $snapshot_data: Pe,
              $window_id: Be
            } = ee.properties;
            try {
              Me({
                windowId: Be,
                events: Pe
              })
            } catch (fe) {
              console.error("Session replay couldn't take a page recording batch.", fe)
            }
          }(Pe, ee.onDomBatch) : ee.onTimelineEvent(Pe)), null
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
          ...Me.session_recording
        }
      }
    }

    function Ce() {
      return window.__PosthogExtensions__
    }
    var We = Pe(669),
      Ye = Pe(151);

    function Te() {
      var ee;
      const Me = navigator,
        Pe = new Date;
      return {
        local_hour: Pe.getHours(),
        local_weekday: Pe.getDay(),
        ...Me.hardwareConcurrency ? {
          cpu_cores: Me.hardwareConcurrency
        } : {},
        ...Me.deviceMemory ? {
          device_memory_gb: Me.deviceMemory
        } : {},
        ...null !== (ee = Me.connection) && void 0 !== ee && ee.effectiveType ? {
          network_type: Me.connection.effectiveType
        } : {}
      }
    }

    function xe(ee) {
      var Me;
      const Pe = ee.tags;
      return {
        panel_entry_reason: null !== (Me = Pe.recording_reason) && void 0 !== Me ? Me : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Pe.sample_rate ? {} : {
          panel_entry_sample_rate: Pe.sample_rate
        }
      }
    }

    function He(ee, Me) {
      return {
        recording_id: ee.recordingId,
        recording_scopes: ee.scopes.join(","),
        dom_recorded: Me
      }
    }

    function qe(ee, Me) {
      const Pe = {};
      for (const [Be, fe] of Object.entries(Me)) Pe[`${ee}${Be}`] = fe;
      return Pe
    }
    var ze = Pe(712),
      pe = Pe(5744);
    class ce {
      constructor(ee) {
        this.options = ee, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ee, Me) {
        this.evictExpired(ee, Me);
        let Pe = this.buckets.get(ee);
        var Be, fe;
        (void 0 === Pe || Me - Pe.startMs >= this.options.windowMs) && (Pe = {
          startMs: Me,
          count: 0,
          suppressed: null !== (Be = null === (fe = Pe) || void 0 === fe ? void 0 : fe.suppressed) && void 0 !== Be ? Be : 0
        }, this.buckets.set(ee, Pe));
        if (Pe.count >= this.options.maxPerWindow) return Pe.suppressed++, null;
        Pe.count++;
        const Ee = Pe.suppressed;
        return Pe.suppressed = 0, Ee
      }
      evictExpired(ee, Me) {
        if (!(Me - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Me;
          for (const [Pe, Be] of this.buckets) {
            const fe = (Me - Be.startMs) / this.options.windowMs;
            Pe !== ee && fe >= (0 === Be.suppressed ? 1 : 10) && this.buckets.delete(Pe)
          }
        }
      }
    }

    function je(ee, Me, Pe) {
      const Be = new URL(ee);
      return Be.pathname = `${Be.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Me)}`, Be.searchParams.set("timestamp", String(Math.round(Pe - 5e3))), Be.toString()
    }
    class se {
      constructor(ee) {
        this.options = ee, this.throttle = new ce({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ee, Me) {
        const Pe = Date.now(),
          Be = this.throttle.allow("logged", Pe);
        var fe;
        null !== Be && this.options.captureError(ee.message || ee.name, {
          error_name: ee.name || null,
          error_fingerprint: null !== (fe = Me.fingerprint) && void 0 !== fe ? fe : null,
          suppressed_since_last: Be
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: je(this.options.dashboardHost, this.options.getSessionId(), Pe)
          } : {}
        }
      }
    }

    function he(ee) {
      return ee < 50 ? "<50" : ee < 100 ? "50-100" : ee < 200 ? "100-200" : ee < 400 ? "200-400" : "400+"
    }
    class te {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map
      }
      gameJoined(ee, Me) {
        this.gamesJoined.includes(ee) || this.gamesJoined.push(ee), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Me,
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
        const Me = this.pingTags();
        this.pingSumMs += ee, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ee);
        const Pe = this.pingTags();
        return (null === Me || void 0 === Me ? void 0 : Me.ping_avg_bucket) !== (null === Pe || void 0 === Pe ? void 0 : Pe.ping_avg_bucket) || (null === Me || void 0 === Me ? void 0 : Me.ping_max_bucket) !== (null === Pe || void 0 === Pe ? void 0 : Pe.ping_max_bucket)
      }
      addUnboundKeyPresses(ee) {
        for (const [Pe, Be] of ee) {
          var Me;
          this.unboundKeyPresses.set(Pe, (null !== (Me = this.unboundKeyPresses.get(Pe)) && void 0 !== Me ? Me : 0) + Be)
        }
      }
      toProperties() {
        var ee;
        let Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ee = this.gamesJoined[0]) && void 0 !== ee ? ee : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Me),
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
        let ee = 0,
          Me = "",
          Pe = 0;
        for (const [Be, fe] of this.unboundKeyPresses) ee += fe, (fe > Pe || fe === Pe && Be < Me) && (Me = Be, Pe = fe);
        return {
          unbound_key_presses: ee,
          top_unbound_key: Me
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: he(this.pingSumMs / this.pingSamples),
          ping_max_bucket: he(this.maxPingMs)
        }
      }
      isQuickQuit(ee) {
        var Me;
        if (null === this.firstGame) return !1;
        const Pe = null !== (Me = this.firstGame.leftAtMs) && void 0 !== Me ? Me : ee;
        return null !== Pe && Pe - this.firstGame.joinedAtMs < Be.p
      }
    }
    var eM = Pe(1394),
      MM = Pe(1218),
      PM = Pe(349),
      BM = Pe(1223),
      fM = Pe(1211),
      EM = Pe(4020),
      NM = Pe(24),
      QM = Pe(2269),
      FM = Pe(26),
      gM = Pe(1551),
      UM = Pe(1471),
      KM = Pe(1757),
      kM = Pe(2541),
      iM = Pe(1901),
      dM = Pe(42522),
      mM = Pe(105),
      OM = Pe(42515),
      RM = Pe(1487);
    class uM {
      constructor(ee, Me, Pe) {
        this.replay = ee, this.quitContext = Me, this.flows = Pe, this.errorThrottle = new ce({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ce({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ee => {
            const Me = ee.error;
            this.captureError("error", ee.message, ee.filename ? `${ee.filename}:${ee.lineno}:${ee.colno}` : null, Me instanceof Error ? Me.name : null, (0, OM.d)(ee))
          })), window.addEventListener("unhandledrejection", (ee => {
            const Me = ee.reason;
            this.captureError("unhandled_rejection", Me instanceof Error ? Me.message : String(Me), null, Me instanceof Error ? Me.name : null, (0, OM.d)(ee))
          })), FM.i.subscribe("unrecoverableError", (ee => {
            this.captureError("unrecoverable", ee, null, null, !0)
          })),
          function(ee) {
            var Me, Pe;
            if ("undefined" === typeof PerformanceObserver || null === (Me = null === (Pe = PerformanceObserver.supportedEntryTypes) || void 0 === Pe ? void 0 : Pe.includes("long-animation-frame")) || void 0 === Me || !Me) return;
            let Be = null;
            new PerformanceObserver((Me => {
              for (const Ee of Me.getEntries()) {
                var Pe, fe;
                const Me = Ee,
                  Ne = !(null !== Be && Me.startTime - Be.endMs < 50) || Me.duration >= 3 * (null !== (Pe = null === (fe = Be) || void 0 === fe ? void 0 : fe.durationMs) && void 0 !== Pe ? Pe : 0);
                Be = {
                  endMs: Me.startTime + Me.duration,
                  durationMs: Me.duration
                }, !document.hidden && Me.duration >= 100 && Ne && ee({
                  frameMs: Me.duration,
                  mainThreadMs: (0, RM.o)(Me)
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
        const Me = (0, UM.ab)().gameRender();
        if (null === Me) return;
        this.attachedToRender = !0, this.replay.setSessionProperties(Object.fromEntries([
          ["renderer", Me.renderer],
          ["gpu_vendor", (0, mM.getGpuVendor)()]
        ]));
        const Pe = null !== (ee = Me.contextEvents) && void 0 !== ee ? ee : Me.canvas;
        Pe.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Pe.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ee, Me, Pe, fe, Ee) {
        const Ne = Ze(Me).slice(0, 300);
        Ee && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Qe = this.errorThrottle.allow(`${ee}:${Ne}`, Date.now());
        null !== Qe && (this.replay.captureClientError(ee, Ne, {
          source: Pe,
          error_name: fe,
          suppressed_since_last: Qe
        }), this.replay.addReplayMarker(Be.n.error, {
          kind: ee,
          message: Ne
        }))
      }
      onFrameHitch(ee) {
        let {
          frameMs: Me,
          mainThreadMs: Pe
        } = ee;
        const Be = this.flows.stay;
        if (null === Be || null === Be.playableAtMs || performance.now() - Be.playableAtMs < 2e3) return;
        (0, iM.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Me));
        const fe = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== fe && this.replay.capture("frame_hitch", {
          BF: Math.round(Me),
          main_thread_ms: Math.round(Pe),
          game_name_with_variation: Be.name,
          suppressed_since_last: fe
        })
      }
    }
    var ZM = Pe(7688),
      SM = Pe(340);
    class rM {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ee, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Me ? 1 / 0 : ee.indexOf(Me)
      }
      reach(ee) {
        const Me = this.steps.indexOf(ee);
        if (Me > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Me), null;
        const Pe = Me === this.gateIndex ? Math.max(Me, this.heldIndex) : Me;
        return Pe <= this.furthestIndex ? null : (this.furthestIndex = Pe, Pe)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const IM = {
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
    class DM {
      constructor(ee) {
        this.threshold = ee, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ee) {
        const {
          count: Me,
          windowMs: Pe
        } = this.threshold;
        if (!this.armed && ee - this.lastAtMs >= Pe && (this.armed = !0), this.lastAtMs = ee, !this.armed) return !1;
        for (this.times.push(ee); this.times.length > 0 && ee - this.times[0] >= Pe;) this.times.shift();
        return !(this.times.length < Me) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class bM {
      constructor(ee) {
        this.onSignal = ee, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Me, Pe] of Object.entries(IM)) this.bursts.set(Me, new DM(Pe))
      }
      note(ee, Me) {
        if (this.bursts.get(ee).note(Me)) {
          const {
            count: Me,
            windowMs: Pe
          } = IM[ee];
          this.signal(ee, Me, Pe)
        }
      }
      checkIdle(ee) {
        let {
          nowMs: Me,
          lastInputAtMs: Pe,
          pointerLocked: Be,
          playable: fe,
          visible: Ee
        } = ee;
        Me - (null !== Pe && void 0 !== Pe ? Pe : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Be && fe && Ee && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = ee && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ee ? 1 : 0),
          frustration_signals: Me.join(",")
        }
      }
      signal(ee, Me, Pe) {
        this.signalCount++, this.seen.includes(ee) || this.seen.push(ee), this.onSignal(ee, Me, Pe)
      }
    }
    const vM = ZM.i.indexOf("first_input"),
      nM = ZM.i.indexOf("first_move"),
      AM = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class aM {
      constructor(ee, Me, Pe) {
        this.replay = ee, this.quitContext = Me, this.deps = Pe, this.ladder = new rM(ZM.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ce({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Ne(ee), this.frustration = new bM(((ee, Me, Pe) => {
          this.onFrustration(ee, Me, Pe)
        })), Me.setFlowProperties((ee => this.quitProperties(ee)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ee;
        this.reachStep("page_loaded"), FM.i.subscribe("sessionReplayStayOpened", (ee => {
          this.resendStay(ee)
        })), FM.i.subscribe("pointerLockUpdate", (ee => {
          this.pointerLockChanged(ee)
        })), FM.i.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), FM.i.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), FM.i.subscribe("controlsTutorialShown", (ee => {
          this.controlsTutorialShown(ee)
        })), FM.i.subscribe("showShopTouchTutorial", (ee => {
          !1 !== ee && this.controlsTutorialShown("shop")
        })), FM.i.subscribe("appManagerUpdated|openInGameMenuName", (ee => {
          this.inGameMenuChanged(ee)
        })), FM.i.subscribe("appManagerUpdated|openEverythingMenuName", (ee => {
          this.everythingMenuChanged(ee)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ee = (0, dM.d)()) || void 0 === ee || ee.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ee, Me, Pe) {
        const Be = Pe && Me === this.lastGameName;
        this.lastGameName = Me, this.stopWatchingMoves();
        const fe = {
          name: Me,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new rM(ZM.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = fe, this.reachStayStep("joined"), ee >= 2 && !Be && this.reachStep("second_game"), fe
      }
      gamePlayable() {
        const ee = this.currentStay;
        null !== ee && (ee.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ee = this.currentStay;
        null === ee || null === ee.playableAtMs || ee.ladder.furthestStepIndex >= vM || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      IK() {
        var ee, Me, Pe;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ee = this.quitContext.getLastInputAtMs()) && void 0 !== ee ? ee : 0, null !== (Me = null === (Pe = this.currentStay) || void 0 === Pe ? void 0 : Pe.playableAtMs) && void 0 !== Me ? Me : 0),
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
          input: AM[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      inGameMenuChanged(ee) {
        null !== ee && this.menuOpened(ee, "inventory" === ee ? "first_inventory_open" : null)
      }
      everythingMenuChanged(ee) {
        const Me = null === this.everythingMenu;
        this.everythingMenu = ee, null !== ee && (this.menuOpened(ee, ee === SM.r.SETTINGS ? "first_settings_open" : null), ee === SM.r.SETTINGS && Me && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(ee) {
        ee ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ee) {
        const Me = `controls_tutorial_${ee}`;
        this.activations.has(Me) || (this.activations.add(Me), this.replay.capture("controls_tutorial_shown", {
          tutorial: ee,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ee = this.currentStay;
        null !== ee && ee.unboundKeyPresses < ZM.l && (ee.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(ee) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Be.n.step, {
          step: ZM.b.indexOf(ee)
        }))
      }
      resendStay(ee) {
        const Me = this.currentStay;
        var Pe;
        null !== Me && Me.name === ee && this.deps.publishStayProgress({
          furthestStep: null !== (Pe = Me.ladder.furthest) && void 0 !== Pe ? Pe : void 0,
          unboundKeyPresses: Me.unboundKeyPresses
        })
      }
      reachStayStep(ee) {
        var Me;
        const Pe = null === (Me = this.currentStay) || void 0 === Me ? void 0 : Me.ladder;
        void 0 !== Pe && null !== Pe.reach(ee) && this.deps.publishStayProgress({
          furthestStep: Pe.furthest
        })
      }
      menuOpened(ee, Me) {
        this.replay.capture("menu_opened", {
          menu: ee
        }), null !== Me && this.activate(Me)
      }
      activate(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ee) || (this.activations.add(ee), this.replay.capture(ee, {
          ...Me,
          ...this.timing()
        }))
      }
      timing() {
        var ee, Me;
        const Pe = this.deps.now(),
          Be = null !== (ee = null === (Me = this.currentStay) || void 0 === Me ? void 0 : Me.playableAtMs) && void 0 !== ee ? ee : null;
        return {
          ms_since_page_load: Math.round(Pe),
          ms_since_playable: null === Be ? null : Math.round(Pe - Be)
        }
      }
      onFrustration(ee, Me, Pe) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Be.n.frustration, {
          signal: ZM.e.indexOf(ee)
        });
        const fe = this.frustrationThrottle.allow(ee, Date.now());
        null !== fe && this.replay.capture("frustration_signal", {
          signal: ee,
          count: Me,
          window_ms: Pe,
          suppressed_since_last: fe
        })
      }
      watchMoves() {
        var ee, Me;
        if (0 === this.moveSubscriptions.length && (null !== (ee = null === (Me = this.currentStay) || void 0 === Me ? void 0 : Me.ladder.furthestStepIndex) && void 0 !== ee ? ee : 1 / 0) < nM) {
          const ee = () => {
            this.moved()
          };
          this.moveSubscriptions = [FM.i.subscribe("usedKeyboard", ee), FM.i.subscribe("stickMoved", ee)]
        }
      }
      stopWatchingMoves() {
        for (const ee of this.moveSubscriptions) FM.i.unsubscribe(ee);
        this.moveSubscriptions = []
      }
    }
    const oM = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      wM = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function JM(ee) {
      var Me;
      return null !== (Me = wM.find((Me => ee.includes(Me)))) && void 0 !== Me ? Me : "none"
    }

    function XM(ee, Me, Pe) {
      return null !== ee && Me - ee < Pe
    }
    class lM {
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
        const Me = function(ee, Me) {
            var Pe, Be;
            const fe = [];
            return XM(Me.lastHitchAtMs, ee.nowMs, 15e3) && fe.push("quit_after_hitch"), XM(Me.lastDeathAtMs, ee.nowMs, 15e3) && fe.push("quit_after_death"), ee.loading ? fe.push("quit_during_load") : "page" !== ee.quitFrom || ee.inGame && !ee.menuOpen || fe.push("quit_in_menu"), XM(null !== (Pe = Me.lastInputAtMs) && void 0 !== Pe ? Pe : 0, ee.nowMs, 6e4) || fe.push("quit_idle"), (!0 === Me.adPlaying || XM(null !== (Be = Me.lastAdFinishedAtMs) && void 0 !== Be ? Be : null, ee.nowMs, 3e4)) && fe.push("quit_after_ad"), fe
          }(ee, this.history),
          Pe = function(ee, Me) {
            var Pe;
            return XM(Me.lastDeathAtMs, ee, 1e4) || XM(null !== (Pe = Me.lastErrorAtMs) && void 0 !== Pe ? Pe : null, ee, 1e4)
          }(ee.nowMs, this.history),
          Be = {
            quit_from: ee.quitFrom,
            in_game: ee.inGame,
            quit_reasons: Me.join(","),
            quit_reason: JM(Me),
            rage_quit: Pe,
            ...this.flowProperties(Pe)
          };
        var fe;
        Me.includes("quit_during_load") && (Be.last_load_step = null !== (fe = this.lastLoadStep) && void 0 !== fe ? fe : "none");
        null !== ee.gameName && (Be.game_name_with_variation = ee.gameName, Be.game_name = (0, PM.Sb)(ee.gameName));
        for (const Ee of oM) Be[Ee] = Me.includes(Ee);
        return {
          reasons: Me,
          properties: Be
        }
      }
    }
    class GM {
      constructor(ee) {
        this.deps = ee, this.quitContext = new lM, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Me = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Pe = this.switching,
          Be = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ee) return;
        if (Pe || (this.loading = !1), Me) return void this.quitContext.forgetGame();
        const fe = this.quitContext.quit({
          quitFrom: "game",
          gameName: ee,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Be,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Pe ? this.captureSwitch(fe) : this.startPendingQuit(fe)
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
        const Me = this.pendingQuit;
        null !== Me && (clearTimeout(Me.timer), this.pendingQuit = null, this.deps.onGameQuit(Me.quit), this.deps.captureOnExit("quit_context", Me.quit.properties, Me.atEpochMs));
        const Pe = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Be = this.quitContext.quit(Pe);
        this.inGame && this.deps.onGameQuit(Be), this.deps.captureOnExit("quit_context", {
          ...ee,
          ...Be.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ee) {
        this.resolvePendingQuitAsSwitch();
        const Me = {
          quit: ee,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Me && (this.pendingQuit = null, this.deps.onGameQuit(ee), this.deps.capture("quit_context", ee.properties, Me.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Me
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
    var VM = Pe(7694);
    class yM {
      constructor(ee) {
        this.replay = ee, this.pointerLockThrottle = new ce({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ee) {
        ee.onUnboundKey((ee => {
          this.onUnboundKey(ee)
        })), ee.onPointerLock((ee => {
          const Me = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Me && this.replay.capture("pointer_lock_changed", {
            locked: ee,
            in_game: "inGame" === NM.d.get("gameState"),
            menu_open: (0, iM.s)(),
            suppressed_since_last: Me
          })
        })), FM.i.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ee) {
        var Me, Pe;
        const Be = (0, gM.c)().gameNameWithVariation;
        Be !== this.game && (this.flush(!1), this.game = Be);
        const fe = null !== (Me = (0, VM.f)(ee)) && void 0 !== Me ? Me : ee;
        this.counts.set(fe, (null !== (Pe = this.counts.get(fe)) && void 0 !== Pe ? Pe : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ee) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Me = (Pe = this.counts, [...Pe].sort(((ee, Me) => Me[1] - ee[1] || (ee[0] < Me[0] ? -1 : 1))));
        var Pe;
        let Be = 0;
        for (const [, Ee] of Me) Be += Ee;
        const fe = {
          key_counts: Object.fromEntries(Me),
          keys: Me.map((ee => {
            let [Me] = ee;
            return Me
          })).join(","),
          top_key: Me[0][0],
          presses: Be,
          game_name: null === this.game ? null : (0, PM.Sb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ee ? this.replay.captureOnExit("unbound_keys", fe) : this.replay.capture("unbound_keys", fe)
      }
    }
    var LM = Pe(177);

    function CM(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = LM.m[ee]) || void 0 === Pe ? void 0 : Pe.toLowerCase()) && void 0 !== Me ? Me : String(ee)
    }
    class WM {
      constructor(ee, Me) {
        this.replay = ee, this.quitContext = Me, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ee) {
        if (this.steps.has(ee)) return;
        const Me = performance.now();
        this.steps.set(ee, Me);
        const Pe = CM(ee);
        this.quitContext.noteLoadStep(Pe), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Pe,
          step_number: ee,
          ms_since_page_load: Math.round(Me),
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
          Me = null;
        for (const [Be, fe] of [...this.steps].sort(((ee, Me) => ee[1] - Me[1]))) null !== Me && (null === ee || fe - Me > ee.ms) && (ee = {
          step: Be,
          ms: fe - Me
        }), Me = fe;
        const Pe = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Pe,
          slowest_load_step: null === ee ? null : CM(ee.step),
          slowest_load_step_ms: null === ee ? null : Math.round(ee.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    const YM = ["keydown", "pointerdown", "touchstart"];

    function TM() {
      return performance.getEntriesByType("navigation")[0]
    }
    class xM {
      constructor(ee) {
        this.replay = ee, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ee) {
            var Me;
            let Pe = !1;
            const Be = (Me, Be, fe) => {
              Pe || (Pe = !0, ee(Me, Be, fe))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Me = PerformanceObserver.supportedEntryTypes) && void 0 !== Me && Me.includes("first-input")) {
              const ee = new PerformanceObserver((Me => {
                const [Pe] = Me.getEntries();
                ee.disconnect(), Be(Pe.name, Pe.startTime, !0)
              }));
              return void ee.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const fe = new AbortController,
              Ee = ee => {
                fe.abort(), Be(ee.type, ee.timeStamp, !1)
              };
            for (const Ne of YM) window.addEventListener(Ne, Ee, {
              capture: !0,
              passive: !0,
              signal: fe.signal
            })
          }(((ee, Me, Pe) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ee],
              ["ms_since_page_load", Math.round(Me)],
              ["buffered", Pe]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ee, Me) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ee],
          ["ms_since_playable", Math.round(performance.now() - Me)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ee = TM(),
          Me = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ee ? Math.round(ee.responseStart) : null,
          first_contentful_paint_ms: Me ? Math.round(Me.startTime) : null,
          dom_content_loaded_ms: null !== ee && void 0 !== ee && ee.domContentLoadedEventEnd ? Math.round(ee.domContentLoadedEventEnd) : null,
          transfer_kb: ee ? Math.round(ee.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Pe = () => {
          var ee, Me;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ee = null === (Me = TM()) || void 0 === Me ? void 0 : Me.loadEventStart) && void 0 !== ee ? ee : performance.now())
          })
        };
        "complete" === document.readyState ? Pe() : window.addEventListener("load", Pe, {
          once: !0
        })
      }
    }
    class HM {
      constructor(ee, Me) {
        this.replay = ee, this.quitContext = Me, this.settings = NM.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        FM.i.subscribe("purchaseStarted", (ee => {
          let {
            product: Me
          } = ee;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Me
          })
        })), FM.i.subscribe("purchaseEnded", (ee => {
          let {
            outcome: Me
          } = ee;
          this.replay.capture("purchase_ended", {
            outcome: Me
          })
        })), FM.i.subscribe("adRequested", (ee => {
          let {
            adKind: Me,
            provider: Pe
          } = ee;
          this.adRequest = {
            adKind: Me,
            provider: Pe,
            atMs: performance.now()
          }
        })), FM.i.subscribe("appManagerUpdated|soundOnFromAd", (ee => {
          ee && null !== this.playingAd ? this.onAdFinished() : ee || null !== this.playingAd || this.onAdStarted()
        })), FM.i.subscribe("appManagerUpdated|clientEscMenuOptions", (ee => {
          NM.d.isApplyingDefaults ? this.settings = ee : this.onSettingsChanged(ee)
        }))
      }
      onAdStarted() {
        var ee, Me;
        const Pe = performance.now(),
          Be = null !== this.adRequest && Pe - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ee = null === Be || void 0 === Be ? void 0 : Be.adKind) && void 0 !== ee ? ee : "unknown",
          provider: null !== (Me = null === Be || void 0 === Be ? void 0 : Be.provider) && void 0 !== Me ? Me : null,
          startedAtMs: Pe
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Pe))
      }
      onAdFinished() {
        const ee = performance.now(),
          Me = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ee), this.replay.capture("ad_finished", {
          ...this.adProperties(Me, ee),
          ad_ms: Math.round(ee - Me.startedAtMs)
        })
      }
      adProperties(ee, Me) {
        return {
          ad_kind: ee.ad_kind,
          provider: ee.provider,
          minutes_since_page_load: Math.floor(Me / 6e4),
          in_game: "inGame" === NM.d.get("gameState")
        }
      }
      onSettingsChanged(ee) {
        Object.assign(this.pendingSettings, function(ee, Me) {
          const Pe = {};
          for (const Be of Object.keys(Me)) ee[Be] !== Me[Be] && (Pe[Be] = Me[Be]);
          return Pe
        }(this.settings, ee)), this.settings = ee, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function qM(ee) {
      switch ((0, eM.s)(ee)) {
        case MM.e.DISCORD_GUILD:
          return "discord_guild";
        case MM.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, eM.C)(ee) ? "public" : "private"
      }
    }
    class zM {
      constructor(ee) {
        this.replay = ee, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new xM(ee), this.leaves = new GM({
          capture: (Me, Pe, Be) => {
            void 0 === Be ? ee.capture(Me, Pe) : ee.captureAt(Me, Pe, Be)
          },
          captureOnExit: (Me, Pe, Be) => {
            ee.captureOnExit(Me, Pe, Be)
          },
          onGameQuit: ee => {
            let {
              reasons: Me,
              properties: Pe
            } = ee;
            const Be = Pe.game_name_with_variation;
            FM.i.cU("sessionReplayGameQuit", {
              reasons: Me,
              gameName: "string" === typeof Be ? Be : null
            })
          },
          isMenuOpen: iM.s,
          isJoinAbandoned: kM.f,
          now: () => performance.now()
        }), this.joinLoad = new WM(ee, this.leaves.quitContext), this.flows = function(ee, Me) {
          return new aM(ee, Me, {
            now: () => performance.now(),
            isTouchScreen: () => NM.d.get("isTouchScreen"),
            getInputDevice: () => NM.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ee => {
              FM.i.cU("sessionReplayStayProgress", ee)
            }
          })
        }(ee, this.leaves.quitContext), this.health = new uM(ee, this.leaves.quitContext, this.flows)
      }
      start() {
        const ee = (0, dM.d)(),
          Me = new yM(this.replay);
        null !== ee && Me.start(ee), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Pe = NM.d.get("gameState");
        "inGame" === Pe ? this.joinConnectedGame() : "loadingScreen" !== Pe && "findingLobby" !== Pe || this.leaves.joinStarted(), this.subscribeToGameFlow(), new HM(this.replay, this.leaves.quitContext).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, UM.O)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.JI()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Me.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ee => {
          ee.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ee = ee => {
          var Me, Pe;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ee.timeStamp), this.flows.input();
          const Be = null !== (Me = null === (Pe = this.flows.stay) || void 0 === Pe ? void 0 : Pe.playableAtMs) && void 0 !== Me ? Me : null;
          this.pageEvents.firstInGameInputSent || null === Be || this.pageEvents.onFirstInGameInput(ee.type, Be)
        };
        for (const Me of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Me, ee, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        FM.i.subscribe("joinedGame", (ee => {
          let {
            gameNameWithVariation: Me,
            lobbyName: Pe
          } = ee;
          (0, kM.f)() || this.onJoinedGame(Me, Pe)
        })), FM.i.subscribe("leaveGame", (() => {
          var ee, Me;
          const Pe = null !== (ee = null === (Me = this.flows.stay) || void 0 === Me ? void 0 : Me.name) && void 0 !== ee ? ee : null;
          this.onLeftGame(), this.leaves.gameLeft(Pe)
        })), FM.i.subscribe("replayViewer|replayLoaded", (() => {
          const ee = this.flows.stay;
          null !== ee && (this.onLeftGame(), this.leaves.gameReplayOpened(ee.name))
        })), FM.i.subscribe("matchmakeAndPlayStepCompleted", (ee => {
          let {
            step: Me
          } = ee;
          this.joinLoad.stepCompleted(Me)
        })), FM.i.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), FM.i.subscribe("joinFailed", (ee => {
          let {
            step: Me,
            severity: Pe
          } = ee;
          this.leaves.joinFailed({
            step: Me,
            severity: Pe,
            game_name_with_variation: (0, gM.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), FM.i.subscribe("kickedForAfk", (() => {
          var ee, Me;
          this.leaves.kickedForAfk(null !== (ee = null === (Me = this.flows.stay) || void 0 === Me ? void 0 : Me.name) && void 0 !== ee ? ee : null)
        })), FM.i.subscribe("unwantedLeftGame", (ee => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ee.reason,
            can_reconnect: ee.canReconnect,
            automatically_reconnect: ee.automaticallyReconnect,
            requires_refresh: ee.requiresRefresh
          })
        })), FM.i.subscribe("appManagerUpdated|gameState", (ee => {
          "loadingScreen" === ee ? this.leaves.joinStarted() : "findingLobby" === ee ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: NM.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ee ? this.onPlayable() : "landingPage" === ee && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), FM.i.subscribe("appManagerUpdated|gameEntrySource", (ee => {
          "autoReconnect" !== ee && "manualReconnect" !== ee || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ee
          })
        })), FM.i.subscribe("sessionReplayPlayerKill", (ee => {
          let {
            killstreak: Me
          } = ee;
          this.replay.capture("player_kill", {
            killstreak: Me
          })
        }))
      }
      onPlayable() {
        (0, kM.f)() || (0, gM.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, gM.f)()) return;
        const {
          gameNameWithVariation: ee,
          lobbyName: Me
        } = (0, gM.c)();
        null !== ee && null !== Me ? this.onJoinedGame(ee, Me) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ee, Me) {
        this.replay.takeFullSnapshot();
        const Pe = (0, eM.C)(Me),
          Be = NM.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ee, "autoReconnect" === Be || "manualReconnect" === Be), "inGame" === NM.d.get("gameState") && this.flows.gamePlayable();
        const fe = KM.clientSidePartyStateManager.getPartyInformation(),
          Ee = {
            game_name: (0, PM.Sb)(ee),
            game_name_with_variation: ee,
            game_number: this.gamesJoined,
            game_analytics_id: (0, BM.g)(ee, Pe),
            is_custom_game: (0, fM.m)(ee),
            lobby_type: qM(Me),
            in_party: null !== fe,
            party_size: null === fe ? 0 : fe.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ee, Ee), this.replay.capture("game_joined", {
          ...Ee,
          entry_source: Be
        }), this.replay.capture("$screen", {
          $screen_name: Ee.is_custom_game ? `custom: ${Ee.game_analytics_id}` : Ee.game_name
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
        let Me = !0;
        this.unsubscribeDeaths = QM.gameBridge.subscribe("localPlayerAliveSet", (Pe => {
          const fe = Me && !Pe;
          if (Me = Pe, fe) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Me, Pe, fe] = QM.gameBridge.lookup("localPos", null), Ee = {
              x: Math.round(Me),
              y: Math.round(Pe),
              z: Math.round(fe)
            }, Ne = this.flows.stay, Qe = null === Ne ? {} : {
              death_number: ++Ne.deaths,
              seconds_since_join: Math.round((Date.now() - Ne.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Ee,
              game_name_with_variation: ee,
              ...Qe
            }), this.replay.addReplayMarker(Be.n.death, Ee)
          }
        }))
      }
      JI() {
        this.health.attachToRender();
        const ee = performance.now(),
          Me = ee - this.lastTickMs,
          Pe = Me <= 5e3,
          fe = this.flows.stay;
        if (null !== fe && null !== fe.playableAtMs && !document.hidden && Pe && fe.visiblePlayedMs < 6e4 && (fe.visiblePlayedMs += Me, fe.visiblePlayedMs >= 6e4)) {
          const Me = Math.round(ee);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: fe.name,
            ms_since_page_load: Me,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Me
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.IK();
        const Ee = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Ee && Pe && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Me : null);
        const Ne = Ee ? EM.d.getLastColyseusPingMs() : null;
        null !== Ne && this.replay.addPingSample(Ne), this.framesThisTick = 0, this.lastTickMs = ee, this.ticks++, this.ticks % 2 === 0 && (Ee && this.inputSinceActiveMarker && this.replay.addReplayMarker(Be.n.active), this.inputSinceActiveMarker = !1), this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var pM = Pe(1378),
      cM = Pe(1363),
      jM = Pe(42482);

    function sM(ee) {
      return ee.length + 64
    }
    async function hM() {
      return new Response("{}")
    }

    function tM(ee, Me, Pe) {
      return jM.f.fetch(ee, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Me,
        signal: (0, pM.w)(3e4)
      }, Pe)
    }
    class eP {
      constructor(ee) {
        var Me, Pe, Be;
        let fe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ee, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Me = fe.url) && void 0 !== Me ? Me : `${cM.clientSideServerUrls.indexUrl}/index/replay/timeline`, this.post = null !== (Pe = fe.post) && void 0 !== Pe ? Pe : tM, this.isHidden = null !== (Be = fe.isHidden) && void 0 !== Be ? Be : () => "hidden" === document.visibilityState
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
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Me = function(ee) {
            const Me = {
              ...ee.properties
            };
            return void 0 !== ee.$set && (Me.$set = {
              ...ee.properties.$set,
              ...ee.$set
            }), void 0 !== ee.$set_once && (Me.$set_once = {
              ...ee.$set_once,
              ...ee.properties.$set_once
            }), void 0 !== ee.$unset && (Me.$unset = ee.$unset), {
              uuid: ee.uuid,
              event: ee.event,
              timestampMs: ee.timestamp.getTime(),
              properties: JSON.stringify(Me)
            }
          }(ee),
          Pe = (0, jM.g)(JSON.stringify(Me));
        Me.properties.length > 32768 || Me.event.length > 64 || sM(this.uploadToken) + Pe > 102400 ? console.warn(`Session replay timeline event ${Me.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Me,
          bytes: Pe,
          attempts: 0
        }), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ee, Me) => ee.event.timestampMs - Me.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ee = this.takeBatch();
          this.refusedTokens.has(ee.uploadToken) || this.send(ee)
        }
      }
      trimToCap() {
        let ee = this.retries.length + this.queue.length - 1e3;
        if (ee <= 0) return void(this.overflowWarned = !1);
        const Me = Math.min(ee, this.retries.length);
        this.retries.splice(0, Me), ee -= Me, this.queue.splice(0, ee), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ee = this.queue.shift(),
          Me = [ee];
        let Pe = sM(ee.uploadToken) + ee.bytes;
        for (; this.queue.length > 0 && Me.length < 100 && this.queue[0].uploadToken === ee.uploadToken && Pe + this.queue[0].bytes <= 32768;) {
          const ee = this.queue.shift();
          Me.push(ee), Pe += ee.bytes
        }
        return {
          uploadToken: ee.uploadToken,
          events: Me
        }
      }
      async send(ee) {
        const Me = await this.sendOnce(ee);
        if ("refused" === Me && this.refusedTokens.add(ee.uploadToken), "retryLater" !== Me) return;
        const Pe = ee.events.filter((ee => ++ee.attempts < 3));
        Pe.length < ee.events.length && console.error(`Session replay timeline: dropped ${ee.events.length-Pe.length} events after 3 attempts.`), this.retries.push(...Pe), this.trimToCap()
      }
      async sendOnce(ee) {
        const Me = {
            uploadToken: ee.uploadToken,
            sentAtMs: Date.now(),
            events: ee.events.map((ee => ee.event))
          },
          Pe = JSON.stringify(Me);
        let Be, fe = null;
        try {
          Be = await this.post(this.url, Pe, (0, jM.g)(Pe)), Be.ok && (fe = await Be.json())
        } catch (Ee) {
          return console.warn("Session replay timeline upload failed.", Ee), "retryLater"
        }
        return null === fe ? 408 === Be.status || 429 === Be.status || Be.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${Be.status}; dropped ${ee.events.length} events.`), "dropped") : "rejected" in fe ? fe.retryable ? "retryLater" : (console.warn(`Session replay timeline refused: ${fe.reason}; dropping this recording's events.`), "refused") : "sent"
      }
    }
    var MP = Pe(42466),
      PP = Pe(5718),
      BP = Pe(1478);
    class fP {
      constructor(ee) {
        var Me;
        this.tags = new te, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Ne(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Pe
        } = ee;
        this.onDomBatch = ee.onDomBatch;
        const Qe = null !== ee.onDomBatch;
        Qe && this.patchRecorder(), this.timeline = new eP(Pe.uploadToken, ee.dryRun ? {
            post: hM
          } : {}), this.timeline.start(),
          function(ee) {
            const Me = {
                supportedCompression: [fe.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Pe = window;
            Pe._POSTHOG_REMOTE_CONFIG = {
              ...Pe._POSTHOG_REMOTE_CONFIG,
              [ee]: {
                config: Me
              }
            }
          }(ee.posthog.projectApiKey), fe.g.init(ee.posthog.projectApiKey, Le({
            apiHost: ee.posthog.apiHost,
            recordingId: Pe.recordingId,
            recordDom: Qe,
            ownOrigins: [window.location.origin, new URL(cM.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Pe.anonymised,
            showsChat: (0, Be.y)(Pe),
            allowAutomatedBrowsers: (0, PP.b)((0, PP.g)(), !1),
            onTimelineEvent: ee => {
              this.timeline.add(ee), "$pageview" === ee.event && ee.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ee.properties.$current_url
              })
            },
            onDomBatch: ee => {
              this.takeDomBatch(ee)
            }
          })), Qe && fe.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Pe.recordingId, fe.g.onSessionId((ee => {
            ee !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ee} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ee, Me) {
            const {
              recording: Pe
            } = ee, Be = {
              ...Pe.tags,
              site_used: Ye.siteUsed,
              subsite_used: null !== Ye.subsiteUsed && void 0 !== Ye.subsiteUsed ? Ye.subsiteUsed : "",
              is_iframed: Ye.isIframed,
              entry_path: location.pathname,
              ...Te(),
              ...He(Pe, Me),
              client_build: We.d
            };
            fe.g.register(Be), null !== ee.videoStatus && fe.g.register({
              replay_video_status: ee.videoStatus
            }), fe.g.setPersonProperties(Be, {
              ...qe("initial_", Be),
              ...xe(Pe)
            })
          }(ee, Qe),
          function(ee) {
            if (ee) return;
            const Me = ee => {
                fe.g.register({
                  replay_visit_key: (0, pe.f)(ee)
                })
              },
              Pe = (0, ze.peekVisitSessionId)();
            null !== Pe && Me(Pe), (0, ze.onVisitStarted)(Me)
          }(Pe.anonymised), this.fpsMonitor = new Ee.c({
            onEpisodeStarted: ee => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ee)
              }), FM.i.cU("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ee => {
              this.capture("low_fps_episode", {
                duration_ms: ee.durationMs,
                min_fps: ee.minFps,
                avg_fps: ee.avgFps
              }), FM.i.cU("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new se({
            dashboardHost: null !== (Me = ee.posthog.dashboardHost) && void 0 !== Me ? Me : ee.posthog.apiHost,
            recordingId: Pe.recordingId,
            getSessionId: () => fe.g.get_session_id(),
            domRecorded: Qe,
            captureError: (ee, Me) => {
              this.captureClientError("logged", ee, Me)
            }
          }), (0, BP.annotateLoggedErrors)(((ee, Me) => this.errorLogLink.annotate(ee, Me))), new zM(this).start()
      }
      capture(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        fe.g.capture(ee, Me)
      }
      captureAt(ee, Me, Pe) {
        fe.g.capture(ee, Me, {
          timestamp: new Date(Pe)
        })
      }
      captureOnExit(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        fe.g.capture(ee, Me, {
          timestamp: new Date(Pe)
        })
      }
      captureClientError(ee, Me, Pe) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ee,
          message: Ze(Me).slice(0, 300),
          source: null,
          error_name: null,
          ...Pe
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ee = performance.now() + 1500,
          Me = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ee) && clearInterval(Me)
          }), 100)
      }
      setVideoStatus(ee, Me) {
        fe.g.register({
          replay_video_status: ee
        });
        const Pe = "stopped_cellular" === ee ? "cellular" : "stopped_error" === ee ? "error" : null;
        null !== Pe && (this.capture("replay_video_stopped", {
          reason: Pe,
          detail: null === Me ? null : Ze(Me).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Pe
        }))
      }
      setVideoPaused(ee, Me) {
        this.heldMarkers.add(Be.n.videoPaused, {
          paused: ee,
          grabMs: Math.round(10 * Me) / 10
        })
      }
      stopDomRecording() {
        fe.g.stopSessionRecording(), fe.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), fe.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ee) {
        null !== this.onDomBatch ? this.onDomBatch(ee) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ee;
        return !(null === (ee = fe.g.sessionRecording) || void 0 === ee || !ee.started) && (Ce().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ee = Ce().rrwebPlugins,
            Me = ee.getRecordConsolePlugin;
          ee.getRecordConsolePlugin = () => Me({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ee = Ce().rrweb.record,
          Me = ee.takeFullSnapshot;
        ee.takeFullSnapshot = ee => {
          Me(ee), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Be.n.clock, {
          epochMs: (0, MP.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ee, Me) {
        this.clockMarked && ee % Me !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ee) {
        var Me, Pe;
        let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || fe.g.sessionRecordingStarted()) && null !== (Me = null === (Pe = fe.g.sessionRecording) || void 0 === Pe ? void 0 : Pe.tryAddCustomEvent(ee, Be)) && void 0 !== Me && Me
      }
      gameJoined(ee, Me) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Me), fe.g.register(Me), this.firstGameJoined || (this.firstGameJoined = !0, fe.g.setPersonProperties(void 0, {
          first_game_ever: Me.game_name,
          first_game_ever_with_variation: Me.game_name_with_variation,
          first_game_ever_analytics_id: Me.game_analytics_id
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
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        fe.g.register(ee), Me && fe.g.setPersonProperties(ee)
      }
      addPingSample(ee) {
        this.tags.addPingSample(ee) && this.updateTags()
      }
      addFpsSample(ee) {
        this.fpsMonitor.addSample(ee, Date.now());
        const Me = this.fpsMonitor.getTags();
        null !== Me && (this.tags.setFpsTags(Me), this.updateTags())
      }
      addUnboundKeyPresses(ee) {
        this.tags.addUnboundKeyPresses(ee), this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ee = this.tags.toProperties(),
          Me = JSON.stringify(ee);
        Me !== this.lastTagsJson && (this.lastTagsJson = Me, fe.g.register(ee), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, fe.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ee of this.gameContextKeys) fe.g.unregister(ee);
        this.gameContextKeys = []
      }
    }
  },
  42466: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    const Be = 20;
    let fe = Date.now() - performance.now();

    function Ee() {
      const ee = performance.now(),
        Me = Date.now();
      return Math.abs(Me - (ee + fe)) > Be && (fe = Me - ee), ee + fe
    }
  },
  42482: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      f: () => Ee,
      g: () => fe
    });
    const Be = 32768;

    function fe(ee) {
      return (new TextEncoder).encode(ee).byteLength
    }
    const Ee = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ee, Me, Pe, Be) {
        if (this.inFlightBytes + Pe > 49152) return await fetch(ee, Me);
        this.inFlightBytes += Pe, this.countLabel(Be, 1);
        const fe = () => {
          this.inFlightBytes -= Pe, this.countLabel(Be, -1)
        };
        let Ee;
        try {
          Ee = await fetch(ee, {
            ...Me,
            keepalive: !0
          })
        } catch (Qe) {
          var Ne;
          if (fe(), null !== (Ne = Me.signal) && void 0 !== Ne && Ne.aborted) throw Qe;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Qe), await fetch(ee, Me)
        }
        return fe(), Ee
      }
      isInFlight(ee) {
        var Me;
        return (null !== (Me = this.inFlightLabels.get(ee)) && void 0 !== Me ? Me : 0) > 0
      }
      sendBeacon(ee, Me) {
        const Pe = fe(Me);
        return !(this.inFlightBytes + Pe > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Me], {
          type: "text/plain"
        })), Pe)
      }
      sendUploadBeacon(ee, Me, Pe) {
        return !(this.inFlightBytes + Pe > 40960) && this.beaconSent(navigator.sendBeacon(ee, Me), Pe)
      }
      countLabel(ee, Me) {
        var Pe;
        void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) + Me)
      }
      beaconSent(ee, Me) {
        return ee && (this.inFlightBytes += Me, setTimeout((() => {
          this.inFlightBytes -= Me
        }), 1e4)), ee
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);