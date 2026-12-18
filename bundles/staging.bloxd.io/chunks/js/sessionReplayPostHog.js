export const id = 74;
export const ids = [74];
export const modules = {
  10351: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Qe,
      f: () => xe,
      h: () => te,
      j: () => Ye,
      n: () => le
    });
    var Me = Ne(1068);
    const qe = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      ye = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Ye(ee) {
      if ("ios" === ee.os) return function(ee) {
        if (null !== ee.appIosVersion) return {
          version: ee.appIosVersion,
          source: "ios_app"
        };
        const Pe = (0, Me.d)(ee.userAgent);
        if (null !== Pe) return {
          version: Pe,
          source: "in_app_browser"
        };
        const {
          browser: Ne,
          os: qe
        } = ee.agent;
        if ("Safari" === Ne.name && Ne.version) return {
          version: Ne.version,
          source: "safari"
        };
        const ye = qe.version;
        if ("iOS" !== qe.name || !ye) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Ye, te = 0] = ye.split(".").map(Number);
        return Ye < 18 || 18 === Ye && te < 6 ? {
          version: ye,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${ye}, frozen from iOS 26`
        }
      }(ee);
      const Pe = ee.hintsPlatformVersion;
      if (Pe) return {
        version: Pe,
        source: "client_hints"
      };
      const Ne = ee.agent.os.version;
      return Ne ? {
        version: Ne,
        source: qe.has(Ne) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function te(ee) {
      const Pe = Ye(ee);
      if ("none" === Pe.source) return Pe.why ? `? (${Pe.why})` : "?";
      const Ne = "client_hints" === Pe.source && "windows" === ee.os ? `${le(Pe.version)}, ` : "";
      return `${Pe.version} (${Ne}${ye[Pe.source]})`
    }

    function le(ee) {
      const Pe = parseInt(ee, 10);
      return Pe >= 13 ? "Windows 11" : Pe >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function se(ee) {
      var Pe;
      return (null !== (Pe = ee.fullVersionList) && void 0 !== Pe ? Pe : []).filter((ee => {
        let {
          brand: Pe
        } = ee;
        return !/not.a.brand/i.test(Pe)
      }))
    }

    function Qe(ee) {
      var Pe;
      const Ne = se(ee),
        Me = null !== (Pe = Ne.find((ee => {
          let {
            brand: Pe
          } = ee;
          return "Chromium" !== Pe
        }))) && void 0 !== Pe ? Pe : Ne[0];
      return null !== Me && void 0 !== Me ? Me : null
    }

    function xe(ee) {
      const Pe = se(ee).map((ee => {
        let {
          brand: Pe,
          version: Ne
        } = ee;
        return `${Pe} ${Ne}`
      }));
      return `${ee.platform} ${ee.platformVersion||"?"}, ${Pe.join(", ")||"?"}, ${ee.architecture||"?"} ${ee.bitness||"?"}-bit, model ${ee.model||"?"}, mobile ${ee.mobile}`
    }
  },
  42520: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      ReplayPostHog: () => UN
    });
    var Me = Ne(5695),
      qe = Ne(42525),
      ye = Ne(42516);
    class Ye {
      constructor(ee) {
        this.replay = ee, this.unsent = []
      }
      add(ee, Pe) {
        this.unsent.push({
          tag: ee,
          payload: Pe
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const te = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      le = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      se = "redacted",
      Qe = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      xe = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Re = /\/play\//i,
      Le = /lobby|party/i;

    function me(ee) {
      try {
        return decodeURIComponent(ee)
      } catch {
        return null
      }
    }

    function he(ee) {
      const Pe = ee.includes("%") ? me(ee) : null;
      if (null === Pe || Pe === ee) return ee;
      let Ne = ue(`?${Pe}`).slice(1);
      return Ne === Pe && (Ne = he(Pe)), Ne === Pe ? ee : encodeURIComponent(Ne)
    }

    function ue(ee) {
      return ee.includes("=") || Re.test(ee) ? ee.replace(Qe, ((ee, Pe, Ne, Me) => {
        var qe;
        const ye = (null !== (qe = me(Ne)) && void 0 !== qe ? qe : Ne).toLowerCase();
        if (te.has(ye)) return `${Pe}${Ne}=${se}`;
        if (le.has(ye) && "" !== Me) return `${Pe}${Ne}=<masked>`;
        const Ye = he(Me);
        return Ye === Me ? ee : `${Pe}${Ne}=${Ye}`
      })).replace(xe, `$1${se}`) : ee
    }
    const He = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Xe(ee, Pe) {
      return He.has(ee.toLowerCase()) ? ue(Pe) : Pe
    }

    function de(ee) {
      return Le.test(ee) ? se : ue(ee)
    }

    function Ve(ee) {
      if (ee)
        for (const [Pe, Ne] of Object.entries(ee)) "string" === typeof Ne && (ee[Pe] = ue(Ne))
    }

    function Fe(ee) {
      var Pe;
      Array.isArray(ee.payload) && (ee.payload = (Pe = ee.payload).some((ee => "string" === typeof ee && Le.test(ee))) ? [JSON.stringify(se)] : Pe.map((ee => "string" === typeof ee ? ue(ee) : ee))), Array.isArray(ee.trace) && (ee.trace = ee.trace.map((ee => "string" === typeof ee ? ue(ee) : ee)))
    }

    function Se(ee) {
      if (null === ee) return null;
      const Pe = ee.properties.$snapshot_data;
      return Ve(ee.properties), Ve(ee.properties.$set), Ve(ee.properties.$set_once), Ve(ee.$set), Ve(ee.$set_once),
        function(ee) {
          if (Array.isArray(ee))
            for (const Pe of ee) {
              const ee = null === Pe || void 0 === Pe ? void 0 : Pe.data;
              if (!ee || "object" !== typeof ee) continue;
              "string" === typeof ee.href && (ee.href = ue(ee.href));
              const Ne = ee.payload;
              Ne && "object" === typeof Ne && (Pe.type === Me.c.Plugin && "string" === typeof ee.plugin && ee.plugin.includes("console") ? Fe(Ne) : Ve(Ne))
            }
        }(Pe), ee
    }
    const Ze = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      je = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Ke = new Set(["data-pad-key", "data-pad-repeat"]),
      ze = new Set(["href", "src", "srcset", "xlink:href"]),
      We = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      ke = "img, picture, video";

    function De(ee, Pe, Ne) {
      const Me = ee.toLowerCase();
      return "style" === Me ? Pe.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ze.has(Me) && "A" !== Ne.tagName ? Xe(ee, Pe) : Ze.has(Me) || je.has(Me) || Me.startsWith("data-pad-") && !Ke.has(Me) ? Pe : Pe.replace(/\S/g, "*")
    }

    function Je(ee) {
      if (!/^(https?:\/\/|\/)/i.test(ee)) return ee;
      let Pe;
      try {
        Pe = new URL(ee, "https://bloxd.invalid")
      } catch {
        return ee
      }
      const [Ne = "", ...Me] = Pe.pathname.split("/").slice(1), qe = `/${Ne}${Me.some((ee=>""!==ee))?"/*":""}`;
      return ee.startsWith("/") ? qe : `${Pe.origin}${qe}`
    }

    function ve(ee) {
      if (ee)
        for (const [Pe, Ne] of Object.entries(ee)) We.has(Pe) ? delete ee[Pe] : "string" === typeof Ne && (ee[Pe] = Je(Ne))
    }

    function pe(ee) {
      ! function(ee) {
        if (Array.isArray(ee))
          for (const Pe of ee) {
            const ee = null === Pe || void 0 === Pe ? void 0 : Pe.data;
            ee && "object" === typeof ee && ("string" === typeof ee.href && (ee.href = Je(ee.href)), ee.payload && "object" === typeof ee.payload && ve(ee.payload))
          }
      }(ee.properties.$snapshot_data), ve(ee.properties), "$screen" === ee.event && String(ee.properties.$screen_name).startsWith("custom: ") && (ee.properties.$screen_name = `custom: ${String(ee.properties.game_analytics_id)}`), ve(ee.properties.$set), ve(ee.properties.$set_once), ve(ee.$set), ve(ee.$set_once)
    }
    const Ae = Me.g.map((ee => `.${ee}`)).join(", "),
      ne = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      Ue = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      we = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", Ae, ne].join(", ");

    function Ee(ee, Pe) {
      try {
        if (Pe && null === Pe.closest(we)) return ee
      } catch {}
      return "*".repeat(ee.length)
    }

    function Te(ee, Pe, Ne) {
      if (Ue.has(ee.toLowerCase())) try {
        if (!Ne || null !== Ne.closest(ne)) return "*".repeat(Pe.length)
      } catch {
        return "*".repeat(Pe.length)
      }
      return Xe(ee, Pe)
    }
    const oe = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function ge(ee, Pe) {
      return null !== Pe && void 0 !== Pe && Pe.closest(Ae) && !Pe.closest(ne) ? ee : ee.replace(/\S/g, "*")
    }

    function Ge(ee) {
      const Pe = function(ee) {
        return ee.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...oe, ke].join(", "),
            maskTextSelector: "*",
            maskTextFn: ee.showsChat ? ge : null,
            maskAttributeFn: De,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...oe, (Pe = ee.ownOrigins, `img[src^="http"]${Pe.map((ee=>`:not([src^="${ee}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ee.showsChat ? ne : `${ne}, ${Ae}`,
            maskAttributeFn: Te,
            maskInputFn: ee.showsInputs ? Ee : null
          }
        };
        var Pe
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
        custom_personal_data_properties: [...le],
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
        enable_recording_console_log: Pe.enable_recording_console_log,
        before_send: Pe => {
          const Ne = Se(Pe);
          return null === Ne || (ee.anonymised && pe(Ne), "$snapshot" === Ne.event ? function(ee, Pe) {
            const {
              $snapshot_data: Ne,
              $window_id: Me
            } = ee.properties;
            try {
              Pe({
                windowId: Me,
                events: Ne
              })
            } catch (qe) {
              console.error("Session replay couldn't take a page recording batch.", qe)
            }
          }(Ne, ee.onDomBatch) : ee.onTimelineEvent(Ne)), null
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
          ...Pe.session_recording
        }
      }
    }

    function re() {
      return window.__PosthogExtensions__
    }
    var Be = Ne(5951),
      Ce = Ne(6860),
      fe = Ne(5910),
      Ie = Ne(957),
      ie = Ne(961),
      Oe = Ne(5935),
      ce = Ne(2351),
      ae = Ne(10351),
      be = Ne(10343),
      eP = Ne(99),
      PP = Ne(973),
      NP = Ne(1082),
      MP = Ne(979),
      qP = Ne(6891);
    const yP = /^\d{1,10}$/,
      YP = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function tP(ee) {
      return Object.fromEntries(ee.filter((ee => null !== ee[1] && "" !== ee[1])))
    }

    function lP() {
      var ee;
      const Pe = (0, PP.c)();
      return tP([
        ["device_pixel_ratio", Math.round(100 * (0, MP.g)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (ee = ["rec2020", "p3"].find((ee => matchMedia(`(color-gamut: ${ee})`).matches))) && void 0 !== ee ? ee : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, eP.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === Pe ? null : Pe]
      ])
    }

    function sP() {
      const ee = (0, eP.getGpuVendor)();
      return tP([
        ["gpu_vendor", ee],
        ["gpu_family", (0, ie.w)()],
        ["gpu_class", (0, Ie.p)(ee)],
        ["gpu_model", (0, ie.A)()]
      ])
    }

    function QP(ee) {
      return void 0 !== ee && YP.test(ee) ? ee : null
    }
    class xP {
      constructor(ee) {
        this.replay = ee, this.refreshHz = null
      }
      start() {
        Promise.all([(0, be.b)(), (0, qP.m)()]).then((ee => {
          let [Pe] = ee;
          this.tag(function(ee) {
            var Pe, Ne;
            const Me = (0, eP.getOperatingSystem)(),
              qe = QP(null === ee || void 0 === ee ? void 0 : ee.platformVersion),
              ye = null === ee ? null : (0, ae.b)(ee),
              Ye = QP(null === ye || void 0 === ye ? void 0 : ye.version),
              te = (0, ae.j)({
                os: Me,
                userAgent: navigator.userAgent,
                agent: (0, eP.getUserAgentDetails)(),
                appIosVersion: NP.n,
                hintsPlatformVersion: null !== qe && void 0 !== qe ? qe : void 0
              }),
              le = "none" === te.source || "frozen_user_agent" === te.source ? null : te;
            return tP([
              ["android_model", (0, qP.c)()],
              ["cpu_architecture", (0, qP.i)()],
              ["os_bitness", "32" === (null === ee || void 0 === ee ? void 0 : ee.bitness) || "64" === (null === ee || void 0 === ee ? void 0 : ee.bitness) ? ee.bitness : null],
              ["browser_full_version", null !== ye && null !== Ye ? `${ye.brand.slice(0,40)} ${Ye}` : null],
              ["real_os_version", null !== (Pe = null === le || void 0 === le ? void 0 : le.version) && void 0 !== Pe ? Pe : null],
              ["real_os_version_source", null !== (Ne = null === le || void 0 === le ? void 0 : le.source) && void 0 !== Ne ? Ne : null],
              ["windows_release", "windows" === Me && null !== qe ? (0, ae.n)(qe) : null]
            ])
          }("string" === typeof Pe ? null : Pe))
        })), ce.appBridge.ready.then((() => {
          this.tag(function() {
            var ee, Pe;
            const Ne = null !== (ee = null === (Pe = ce.appBridge.appHello) || void 0 === Pe ? void 0 : Pe.build) && void 0 !== ee ? ee : "";
            return tP([
              ["app_version", (0, Ce.b)()],
              ["app_build", yP.test(Ne) ? Ne : null]
            ])
          }())
        })), (0, Oe.l)((ee => {
          this.onAnalyticsUpdate(ee)
        }))
      }
      onAnalyticsUpdate(ee) {
        const Pe = (0, Be.k)(ee, "zl");
        if (void 0 === Pe) return;
        const Ne = Math.round(Pe);
        Ne !== this.refreshHz && (this.refreshHz = Ne, this.tag(tP([
          ["refresh_hz", Ne],
          ["refresh_hz_band", (0, fe.p)(Ne)]
        ])))
      }
      tag(ee) {
        Object.keys(ee).length > 0 && this.replay.setSessionProperties(ee)
      }
    }
    var RP = Ne(760),
      LP = Ne(846);

    function mP() {
      var ee;
      const Pe = navigator,
        Ne = new Date;
      return {
        local_hour: Ne.getHours(),
        local_weekday: Ne.getDay(),
        ...Pe.hardwareConcurrency ? {
          cpu_cores: Pe.hardwareConcurrency
        } : {},
        ...Pe.deviceMemory ? {
          device_memory_gb: Pe.deviceMemory
        } : {},
        ...null !== (ee = Pe.connection) && void 0 !== ee && ee.effectiveType ? {
          network_type: Pe.connection.effectiveType
        } : {},
        ...lP()
      }
    }

    function hP(ee) {
      var Pe;
      const Ne = ee.tags;
      return {
        panel_entry_reason: null !== (Pe = Ne.recording_reason) && void 0 !== Pe ? Pe : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Ne.sample_rate ? {} : {
          panel_entry_sample_rate: Ne.sample_rate
        }
      }
    }

    function uP(ee, Pe) {
      return {
        recording_id: ee.recordingId,
        recording_scopes: ee.scopes.join(","),
        dom_recorded: Pe
      }
    }

    function HP(ee, Pe) {
      const Ne = {};
      for (const [Me, qe] of Object.entries(Pe)) Ne[`${ee}${Me}`] = qe;
      return Ne
    }
    var XP = Ne(1235),
      dP = Ne(7369);
    class VP {
      constructor(ee) {
        this.options = ee, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ee, Pe) {
        this.evictExpired(ee, Pe);
        let Ne = this.buckets.get(ee);
        var Me, qe;
        (void 0 === Ne || Pe - Ne.startMs >= this.options.windowMs) && (Ne = {
          startMs: Pe,
          count: 0,
          suppressed: null !== (Me = null === (qe = Ne) || void 0 === qe ? void 0 : qe.suppressed) && void 0 !== Me ? Me : 0
        }, this.buckets.set(ee, Ne));
        if (Ne.count >= this.options.maxPerWindow) return Ne.suppressed++, null;
        Ne.count++;
        const ye = Ne.suppressed;
        return Ne.suppressed = 0, ye
      }
      evictExpired(ee, Pe) {
        if (!(Pe - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Pe;
          for (const [Ne, Me] of this.buckets) {
            const qe = (Pe - Me.startMs) / this.options.windowMs;
            Ne !== ee && qe >= (0 === Me.suppressed ? 1 : 10) && this.buckets.delete(Ne)
          }
        }
      }
    }

    function FP(ee, Pe, Ne) {
      const Me = new URL(ee);
      return Me.pathname = `${Me.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Pe)}`, Me.searchParams.set("timestamp", String(Math.round(Ne - 5e3))), Me.toString()
    }
    class SP {
      constructor(ee) {
        this.options = ee, this.throttle = new VP({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ee, Pe) {
        const Ne = Date.now(),
          Me = this.throttle.allow("logged", Ne);
        var qe;
        null !== Me && this.options.captureError(ee.message || ee.name, {
          error_name: ee.name || null,
          error_fingerprint: null !== (qe = Pe.fingerprint) && void 0 !== qe ? qe : null,
          suppressed_since_last: Me
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: FP(this.options.dashboardHost, this.options.getSessionId(), Ne)
          } : {}
        }
      }
    }

    function ZP(ee) {
      return ee < 50 ? "<50" : ee < 100 ? "50-100" : ee < 200 ? "100-200" : ee < 400 ? "200-400" : "400+"
    }
    class jP {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ee, Pe) {
        this.gamesJoined.includes(ee) || this.gamesJoined.push(ee), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Pe,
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
        const Pe = this.pingTags();
        this.pingSumMs += ee, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ee);
        const Ne = this.pingTags();
        return (null === Pe || void 0 === Pe ? void 0 : Pe.ping_avg_bucket) !== (null === Ne || void 0 === Ne ? void 0 : Ne.ping_avg_bucket) || (null === Pe || void 0 === Pe ? void 0 : Pe.ping_max_bucket) !== (null === Ne || void 0 === Ne ? void 0 : Ne.ping_max_bucket)
      }
      addUnboundKeyPresses(ee) {
        for (const [Ne, Me] of ee) {
          var Pe;
          this.unboundKeyPresses.set(Ne, (null !== (Pe = this.unboundKeyPresses.get(Ne)) && void 0 !== Pe ? Pe : 0) + Me)
        }
      }
      setPointerDevice(ee) {
        const Pe = ee !== this.pointerDevice;
        return this.pointerDevice = ee, Pe
      }
      toProperties() {
        var ee;
        let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ee = this.gamesJoined[0]) && void 0 !== ee ? ee : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Pe),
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
          Pe = "",
          Ne = 0;
        for (const [Me, qe] of this.unboundKeyPresses) ee += qe, (qe > Ne || qe === Ne && Me < Pe) && (Pe = Me, Ne = qe);
        return {
          unbound_key_presses: ee,
          top_unbound_key: Pe
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: ZP(this.pingSumMs / this.pingSamples),
          ping_max_bucket: ZP(this.maxPingMs)
        }
      }
      isQuickQuit(ee) {
        var Pe;
        if (null === this.firstGame) return !1;
        const Ne = null !== (Pe = this.firstGame.leftAtMs) && void 0 !== Pe ? Pe : ee;
        return null !== Ne && Ne - this.firstGame.joinedAtMs < Me.q
      }
    }
    var KP = Ne(437),
      zP = Ne(775),
      WP = Ne(459),
      kP = Ne(1341),
      DP = Ne(767),
      JP = Ne(23),
      vP = Ne(2640),
      pP = Ne(1820),
      AP = Ne(29),
      nP = Ne(1818),
      UP = Ne(1668),
      wP = Ne(2015),
      EP = Ne(3079),
      TP = Ne(2197),
      oP = Ne(42493),
      gP = Ne(42491),
      GP = Ne(1740);
    class rP {
      constructor(ee, Pe, Ne) {
        this.replay = ee, this.quitContext = Pe, this.flows = Ne, this.errorThrottle = new VP({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new VP({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ee => {
            const Pe = ee.error;
            this.captureError("error", ee.message, ee.filename ? `${ee.filename}:${ee.lineno}:${ee.colno}` : null, Pe instanceof Error ? Pe.name : null, (0, gP.b)(ee))
          })), window.addEventListener("unhandledrejection", (ee => {
            const Pe = ee.reason;
            this.captureError("unhandled_rejection", Pe instanceof Error ? Pe.message : String(Pe), null, Pe instanceof Error ? Pe.name : null, (0, gP.b)(ee))
          })), AP.l.subscribe("unrecoverableError", (ee => {
            this.captureError("unrecoverable", ee, null, null, !0)
          })),
          function(ee) {
            var Pe, Ne;
            if ("undefined" === typeof PerformanceObserver || null === (Pe = null === (Ne = PerformanceObserver.supportedEntryTypes) || void 0 === Ne ? void 0 : Ne.includes("long-animation-frame")) || void 0 === Pe || !Pe) return;
            let Me = null;
            new PerformanceObserver((Pe => {
              for (const ye of Pe.getEntries()) {
                var Ne, qe;
                const Pe = ye,
                  Ye = !(null !== Me && Pe.startTime - Me.endMs < 50) || Pe.duration >= 3 * (null !== (Ne = null === (qe = Me) || void 0 === qe ? void 0 : qe.durationMs) && void 0 !== Ne ? Ne : 0);
                Me = {
                  endMs: Pe.startTime + Pe.duration,
                  durationMs: Pe.duration
                }, !document.hidden && Pe.duration >= 100 && Ye && ee({
                  frameMs: Pe.duration,
                  mainThreadMs: (0, GP.j)(Pe)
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
        const Pe = (0, UP.eb)().gameRender();
        if (null === Pe) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", Pe.renderer]
          ]),
          ...sP()
        });
        const Ne = null !== (ee = Pe.contextEvents) && void 0 !== ee ? ee : Pe.canvas;
        Ne.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Ne.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ee, Pe, Ne, qe, ye) {
        const Ye = de(Pe).slice(0, 300);
        ye && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const te = this.errorThrottle.allow(`${ee}:${Ye}`, Date.now());
        null !== te && (this.replay.captureClientError(ee, Ye, {
          source: Ne,
          error_name: qe,
          suppressed_since_last: te
        }), this.replay.addReplayMarker(Me.p.error, {
          kind: ee,
          message: Ye
        }))
      }
      onFrameHitch(ee) {
        let {
          frameMs: Pe,
          mainThreadMs: Ne
        } = ee;
        const Me = this.flows.stay;
        if (null === Me || null === Me.playableAtMs || performance.now() - Me.playableAtMs < 2e3) return;
        (0, TP.r)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Pe));
        const qe = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== qe && this.replay.capture("frame_hitch", {
          Dl: Math.round(Pe),
          main_thread_ms: Math.round(Ne),
          game_name_with_variation: Me.name,
          suppressed_since_last: qe
        })
      }
    }
    var BP = Ne(9641),
      CP = Ne(449),
      fP = Ne(1389);
    class IP {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ee, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Pe ? 1 / 0 : ee.indexOf(Pe)
      }
      reach(ee) {
        const Pe = this.steps.indexOf(ee);
        if (Pe > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Pe), null;
        const Ne = Pe === this.gateIndex ? Math.max(Pe, this.heldIndex) : Pe;
        return Ne <= this.furthestIndex ? null : (this.furthestIndex = Ne, Ne)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const iP = {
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
    class OP {
      constructor(ee) {
        this.threshold = ee, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ee) {
        const {
          count: Pe,
          windowMs: Ne
        } = this.threshold;
        if (!this.armed && ee - this.lastAtMs >= Ne && (this.armed = !0), this.lastAtMs = ee, !this.armed) return !1;
        for (this.times.push(ee); this.times.length > 0 && ee - this.times[0] >= Ne;) this.times.shift();
        return !(this.times.length < Pe) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class cP {
      constructor(ee) {
        this.onSignal = ee, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Pe, Ne] of Object.entries(iP)) this.bursts.set(Pe, new OP(Ne))
      }
      note(ee, Pe) {
        if (this.bursts.get(ee).note(Pe)) {
          const {
            count: Pe,
            windowMs: Ne
          } = iP[ee];
          this.signal(ee, Pe, Ne)
        }
      }
      checkIdle(ee) {
        let {
          nowMs: Pe,
          lastInputAtMs: Ne,
          pointerLocked: Me,
          playable: qe,
          visible: ye
        } = ee;
        Pe - (null !== Ne && void 0 !== Ne ? Ne : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Me && qe && ye && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = ee && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ee ? 1 : 0),
          frustration_signals: Pe.join(",")
        }
      }
      signal(ee, Pe, Ne) {
        this.signalCount++, this.seen.includes(ee) || this.seen.push(ee), this.onSignal(ee, Pe, Ne)
      }
    }
    const aP = BP.j.indexOf("first_input"),
      bP = BP.j.indexOf("first_move"),
      eN = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class PN {
      constructor(ee, Pe, Ne) {
        this.replay = ee, this.quitContext = Pe, this.deps = Ne, this.ladder = new IP(BP.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new VP({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Ye(ee), this.frustration = new cP(((ee, Pe, Ne) => {
          this.onFrustration(ee, Pe, Ne)
        })), Pe.setFlowProperties((ee => this.quitProperties(ee)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ee;
        this.reachStep("page_loaded"), AP.l.subscribe("sessionReplayStayOpened", (ee => {
          this.resendStay(ee)
        })), AP.l.subscribe("pointerLockUpdate", (ee => {
          this.pointerLockChanged(ee)
        })), AP.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), AP.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), AP.l.subscribe("controlsTutorialShown", (ee => {
          this.controlsTutorialShown(ee)
        })), AP.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), AP.l.subscribe("appManagerUpdated|menuStack", (ee => {
          this.menuStackChanged(ee)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ee = (0, oP.b)()) || void 0 === ee || ee.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ee, Pe, Ne) {
        const Me = Ne && Pe === this.lastGameName;
        this.lastGameName = Pe, this.stopWatchingMoves();
        const qe = {
          name: Pe,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new IP(BP.j, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = qe, this.reachStayStep("joined"), ee >= 2 && !Me && this.reachStep("second_game"), qe
      }
      gamePlayable() {
        const ee = this.currentStay;
        null !== ee && (ee.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ee = this.currentStay;
        null === ee || null === ee.playableAtMs || ee.ladder.furthestStepIndex >= aP || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      tR() {
        var ee, Pe, Ne;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ee = this.quitContext.getLastInputAtMs()) && void 0 !== ee ? ee : 0, null !== (Pe = null === (Ne = this.currentStay) || void 0 === Ne ? void 0 : Ne.playableAtMs) && void 0 !== Pe ? Pe : 0),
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
          input: eN[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(ee) {
        const Pe = this.menuStack;
        this.menuStack = ee;
        const Ne = (0, fP.L)(ee);
        if (null === Ne || Pe.includes(Ne)) return;
        if ("dialog" === Ne.kind) return void this.menuOpened(Ne.menu, "inventory" === Ne.menu ? "first_inventory_open" : null);
        const Me = "pause" === Ne.kind || Ne.page === CP.k.SETTINGS;
        this.menuOpened("pause" === Ne.kind ? "pause" : Ne.page, Me ? "first_settings_open" : null), Me && !(0, fP.g)(Pe) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(ee) {
        ee ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ee) {
        const Pe = `controls_tutorial_${ee}`;
        this.activations.has(Pe) || (this.activations.add(Pe), this.replay.capture("controls_tutorial_shown", {
          tutorial: ee,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ee = this.currentStay;
        null !== ee && ee.unboundKeyPresses < BP.k && (ee.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(ee) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Me.p.step, {
          step: BP.c.indexOf(ee)
        }))
      }
      resendStay(ee) {
        const Pe = this.currentStay;
        var Ne;
        null !== Pe && Pe.name === ee && this.deps.publishStayProgress({
          furthestStep: null !== (Ne = Pe.ladder.furthest) && void 0 !== Ne ? Ne : void 0,
          unboundKeyPresses: Pe.unboundKeyPresses
        })
      }
      reachStayStep(ee) {
        var Pe;
        const Ne = null === (Pe = this.currentStay) || void 0 === Pe ? void 0 : Pe.ladder;
        void 0 !== Ne && null !== Ne.reach(ee) && this.deps.publishStayProgress({
          furthestStep: Ne.furthest
        })
      }
      menuOpened(ee, Pe) {
        this.replay.capture("menu_opened", {
          menu: ee
        }), null !== Pe && this.activate(Pe)
      }
      activate(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ee) || (this.activations.add(ee), this.replay.capture(ee, {
          ...Pe,
          ...this.timing()
        }))
      }
      timing() {
        var ee, Pe;
        const Ne = this.deps.now(),
          Me = null !== (ee = null === (Pe = this.currentStay) || void 0 === Pe ? void 0 : Pe.playableAtMs) && void 0 !== ee ? ee : null;
        return {
          ms_since_page_load: Math.round(Ne),
          ms_since_playable: null === Me ? null : Math.round(Ne - Me)
        }
      }
      onFrustration(ee, Pe, Ne) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Me.p.frustration, {
          signal: BP.g.indexOf(ee)
        });
        const qe = this.frustrationThrottle.allow(ee, Date.now());
        null !== qe && this.replay.capture("frustration_signal", {
          signal: ee,
          count: Pe,
          window_ms: Ne,
          suppressed_since_last: qe
        })
      }
      watchMoves() {
        var ee, Pe;
        if (0 === this.moveSubscriptions.length && (null !== (ee = null === (Pe = this.currentStay) || void 0 === Pe ? void 0 : Pe.ladder.furthestStepIndex) && void 0 !== ee ? ee : 1 / 0) < bP) {
          const ee = () => {
            this.moved()
          };
          this.moveSubscriptions = [AP.l.subscribe("usedKeyboard", ee), AP.l.subscribe("stickMoved", ee)]
        }
      }
      stopWatchingMoves() {
        for (const ee of this.moveSubscriptions) AP.l.unsubscribe(ee);
        this.moveSubscriptions = []
      }
    }
    const NN = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      MN = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function qN(ee) {
      var Pe;
      return null !== (Pe = MN.find((Pe => ee.includes(Pe)))) && void 0 !== Pe ? Pe : "none"
    }

    function yN(ee, Pe, Ne) {
      return null !== ee && Pe - ee < Ne
    }
    class YN {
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
        const Pe = function(ee, Pe) {
            var Ne, Me;
            const qe = [];
            return yN(Pe.lastHitchAtMs, ee.nowMs, 15e3) && qe.push("quit_after_hitch"), yN(Pe.lastDeathAtMs, ee.nowMs, 15e3) && qe.push("quit_after_death"), ee.loading ? qe.push("quit_during_load") : "page" !== ee.quitFrom || ee.inGame && !ee.menuOpen || qe.push("quit_in_menu"), yN(null !== (Ne = Pe.lastInputAtMs) && void 0 !== Ne ? Ne : 0, ee.nowMs, 6e4) || qe.push("quit_idle"), (!0 === Pe.adPlaying || yN(null !== (Me = Pe.lastAdFinishedAtMs) && void 0 !== Me ? Me : null, ee.nowMs, 3e4)) && qe.push("quit_after_ad"), qe
          }(ee, this.history),
          Ne = function(ee, Pe) {
            var Ne;
            return yN(Pe.lastDeathAtMs, ee, 1e4) || yN(null !== (Ne = Pe.lastErrorAtMs) && void 0 !== Ne ? Ne : null, ee, 1e4)
          }(ee.nowMs, this.history),
          Me = {
            quit_from: ee.quitFrom,
            in_game: ee.inGame,
            quit_reasons: Pe.join(","),
            quit_reason: qN(Pe),
            rage_quit: Ne,
            ...this.flowProperties(Ne)
          };
        var qe;
        Pe.includes("quit_during_load") && (Me.last_load_step = null !== (qe = this.lastLoadStep) && void 0 !== qe ? qe : "none");
        null !== ee.gameName && (Me.game_name_with_variation = ee.gameName, Me.game_name = (0, WP.Qb)(ee.gameName));
        for (const ye of NN) Me[ye] = Pe.includes(ye);
        return {
          reasons: Pe,
          properties: Me
        }
      }
    }
    class tN {
      constructor(ee) {
        this.deps = ee, this.quitContext = new YN, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const Pe = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Ne = this.switching,
          Me = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ee) return;
        if (Ne || (this.loading = !1), Pe) return void this.quitContext.forgetGame();
        const qe = this.quitContext.quit({
          quitFrom: "game",
          gameName: ee,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Me,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Ne ? this.captureSwitch(qe) : this.startPendingQuit(qe)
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
        const Pe = this.pendingQuit;
        null !== Pe && (clearTimeout(Pe.timer), this.pendingQuit = null, this.deps.onGameQuit(Pe.quit), this.deps.captureOnExit("quit_context", Pe.quit.properties, Pe.atEpochMs));
        const Ne = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Me = this.quitContext.quit(Ne);
        this.inGame && this.deps.onGameQuit(Me), this.deps.captureOnExit("quit_context", {
          ...ee,
          ...Me.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ee) {
        this.resolvePendingQuitAsSwitch();
        const Pe = {
          quit: ee,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Pe && (this.pendingQuit = null, this.deps.onGameQuit(ee), this.deps.capture("quit_context", ee.properties, Pe.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Pe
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
    var lN = Ne(9647);
    class sN {
      constructor(ee) {
        this.replay = ee, this.pointerLockThrottle = new VP({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ee) {
        ee.onUnboundKey((ee => {
          this.onUnboundKey(ee)
        })), ee.onPointerLock((ee => {
          const Pe = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Pe && this.replay.capture("pointer_lock_changed", {
            locked: ee,
            in_game: "inGame" === JP.d.get("gameState"),
            menu_open: (0, TP.r)(),
            suppressed_since_last: Pe
          })
        })), AP.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ee) {
        var Pe, Ne;
        const Me = (0, nP.e)().gameNameWithVariation;
        Me !== this.game && (this.flush(!1), this.game = Me);
        const qe = null !== (Pe = (0, lN.h)(ee)) && void 0 !== Pe ? Pe : ee;
        this.counts.set(qe, (null !== (Ne = this.counts.get(qe)) && void 0 !== Ne ? Ne : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ee) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Pe = (Ne = this.counts, [...Ne].sort(((ee, Pe) => Pe[1] - ee[1] || (ee[0] < Pe[0] ? -1 : 1))));
        var Ne;
        let Me = 0;
        for (const [, ye] of Pe) Me += ye;
        const qe = {
          key_counts: Object.fromEntries(Pe),
          keys: Pe.map((ee => {
            let [Pe] = ee;
            return Pe
          })).join(","),
          top_key: Pe[0][0],
          presses: Me,
          game_name: null === this.game ? null : (0, WP.Qb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ee ? this.replay.captureOnExit("unbound_keys", qe) : this.replay.capture("unbound_keys", qe)
      }
    }
    var QN = Ne(742);

    function xN(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = QN.m[ee]) || void 0 === Ne ? void 0 : Ne.toLowerCase()) && void 0 !== Pe ? Pe : String(ee)
    }
    class RN {
      constructor(ee, Pe) {
        this.replay = ee, this.quitContext = Pe, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ee) {
        if (this.steps.has(ee)) return;
        const Pe = performance.now();
        this.steps.set(ee, Pe);
        const Ne = xN(ee);
        this.quitContext.noteLoadStep(Ne), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Ne,
          step_number: ee,
          ms_since_page_load: Math.round(Pe),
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
          Pe = null;
        for (const [Me, qe] of [...this.steps].sort(((ee, Pe) => ee[1] - Pe[1]))) null !== Pe && (null === ee || qe - Pe > ee.ms) && (ee = {
          step: Me,
          ms: qe - Pe
        }), Pe = qe;
        const Ne = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Ne,
          slowest_load_step: null === ee ? null : xN(ee.step),
          slowest_load_step_ms: null === ee ? null : Math.round(ee.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var LN = Ne(804);
    class mN {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ee) {
        if (this.events++, 0 !== ee.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Pe,
            deltaY: Ne
          } = ee;
          0 === Pe || 0 === Ne || ee.shiftKey || this.diagonals++, 0 !== Ne && this.addPixelStep(Math.abs(Ne))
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
        const Pe = ee > this.notch ? ee / this.notch : this.notch / ee;
        return Math.abs(Pe - Math.round(Pe)) < .02
      }
      decide() {
        const ee = this.pixelEvents >= 20,
          Pe = this.sawPinchGesture || this.diagonals > 0,
          Ne = this.sawPinchGesture || this.diagonals >= 3 || ee && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Me = this.lineEvents >= 3 || ee && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Ne && this.lineEvents > 0 || Me && Pe ? "unknown" : Ne ? "touchpad" : Me ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class hN {
      constructor(ee) {
        this.replay = ee, this.classifier = new mN, this.listening = new AbortController
      }
      start() {
        const ee = (0, LN.d)();
        if ("touchOnly" === ee) return;
        const Pe = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ee => {
          this.settle(this.classifier.addWheel(ee))
        }), Pe), "mouseOnly" === ee && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Pe)
      }
      settle(ee) {
        null !== ee && (this.listening.abort(), this.replay.setPointerDevice(ee))
      }
    }
    const uN = ["keydown", "pointerdown", "touchstart"];

    function HN() {
      return performance.getEntriesByType("navigation")[0]
    }
    class XN {
      constructor(ee) {
        this.replay = ee, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ee) {
            var Pe;
            let Ne = !1;
            const Me = (Pe, Me, qe) => {
              Ne || (Ne = !0, ee(Pe, Me, qe))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Pe = PerformanceObserver.supportedEntryTypes) && void 0 !== Pe && Pe.includes("first-input")) {
              const ee = new PerformanceObserver((Pe => {
                const [Ne] = Pe.getEntries();
                ee.disconnect(), Me(Ne.name, Ne.startTime, !0)
              }));
              return void ee.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const qe = new AbortController,
              ye = ee => {
                qe.abort(), Me(ee.type, ee.timeStamp, !1)
              };
            for (const Ye of uN) window.addEventListener(Ye, ye, {
              capture: !0,
              passive: !0,
              signal: qe.signal
            })
          }(((ee, Pe, Ne) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ee],
              ["ms_since_page_load", Math.round(Pe)],
              ["buffered", Ne]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ee, Pe) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ee],
          ["ms_since_playable", Math.round(performance.now() - Pe)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ee = HN(),
          Pe = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ee ? Math.round(ee.responseStart) : null,
          first_contentful_paint_ms: Pe ? Math.round(Pe.startTime) : null,
          dom_content_loaded_ms: null !== ee && void 0 !== ee && ee.domContentLoadedEventEnd ? Math.round(ee.domContentLoadedEventEnd) : null,
          transfer_kb: ee ? Math.round(ee.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Ne = () => {
          var ee, Pe;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ee = null === (Pe = HN()) || void 0 === Pe ? void 0 : Pe.loadEventStart) && void 0 !== ee ? ee : performance.now())
          })
        };
        "complete" === document.readyState ? Ne() : window.addEventListener("load", Ne, {
          once: !0
        })
      }
    }
    class dN {
      constructor(ee, Pe) {
        this.replay = ee, this.quitContext = Pe, this.settings = JP.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        AP.l.subscribe("purchaseStarted", (ee => {
          let {
            product: Pe
          } = ee;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Pe
          })
        })), AP.l.subscribe("purchaseEnded", (ee => {
          let {
            outcome: Pe
          } = ee;
          this.replay.capture("purchase_ended", {
            outcome: Pe
          })
        })), AP.l.subscribe("adRequested", (ee => {
          let {
            adKind: Pe,
            provider: Ne
          } = ee;
          this.adRequest = {
            adKind: Pe,
            provider: Ne,
            atMs: performance.now()
          }
        })), AP.l.subscribe("appManagerUpdated|soundOnFromAd", (ee => {
          ee && null !== this.playingAd ? this.onAdFinished() : ee || null !== this.playingAd || this.onAdStarted()
        })), AP.l.subscribe("appManagerUpdated|clientEscMenuOptions", (ee => {
          JP.d.isApplyingDefaults ? this.settings = ee : this.onSettingsChanged(ee)
        }))
      }
      onAdStarted() {
        var ee, Pe;
        const Ne = performance.now(),
          Me = null !== this.adRequest && Ne - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ee = null === Me || void 0 === Me ? void 0 : Me.adKind) && void 0 !== ee ? ee : "unknown",
          provider: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.provider) && void 0 !== Pe ? Pe : null,
          startedAtMs: Ne
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Ne))
      }
      onAdFinished() {
        const ee = performance.now(),
          Pe = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ee), this.replay.capture("ad_finished", {
          ...this.adProperties(Pe, ee),
          ad_ms: Math.round(ee - Pe.startedAtMs)
        })
      }
      adProperties(ee, Pe) {
        return {
          ad_kind: ee.ad_kind,
          provider: ee.provider,
          minutes_since_page_load: Math.floor(Pe / 6e4),
          in_game: "inGame" === JP.d.get("gameState")
        }
      }
      onSettingsChanged(ee) {
        Object.assign(this.pendingSettings, function(ee, Pe) {
          const Ne = {};
          for (const Me of Object.keys(Pe)) ee[Me] !== Pe[Me] && (Ne[Me] = Pe[Me]);
          return Ne
        }(this.settings, ee)), this.settings = ee, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function VN(ee) {
      switch ((0, KP.i)(ee)) {
        case zP.e.DISCORD_GUILD:
          return "discord_guild";
        case zP.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, KP.z)(ee) ? "public" : "private"
      }
    }
    class FN {
      constructor(ee) {
        this.replay = ee, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new XN(ee), this.leaves = new tN({
          capture: (Pe, Ne, Me) => {
            void 0 === Me ? ee.capture(Pe, Ne) : ee.captureAt(Pe, Ne, Me)
          },
          captureOnExit: (Pe, Ne, Me) => {
            ee.captureOnExit(Pe, Ne, Me)
          },
          onGameQuit: ee => {
            let {
              reasons: Pe,
              properties: Ne
            } = ee;
            const Me = Ne.game_name_with_variation;
            AP.l.Dx("sessionReplayGameQuit", {
              reasons: Pe,
              gameName: "string" === typeof Me ? Me : null
            })
          },
          isMenuOpen: TP.r,
          isJoinAbandoned: EP.e,
          now: () => performance.now()
        }), this.joinLoad = new RN(ee, this.leaves.quitContext), this.flows = function(ee, Pe) {
          return new PN(ee, Pe, {
            now: () => performance.now(),
            isTouchScreen: () => JP.d.get("isTouchScreen"),
            getInputDevice: () => JP.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ee => {
              AP.l.Dx("sessionReplayStayProgress", ee)
            }
          })
        }(ee, this.leaves.quitContext), this.health = new rP(ee, this.leaves.quitContext, this.flows)
      }
      start() {
        const ee = (0, oP.b)(),
          Pe = new sN(this.replay);
        null !== ee && Pe.start(ee), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Ne = JP.d.get("gameState");
        "inGame" === Ne ? this.joinConnectedGame() : "loadingScreen" !== Ne && "findingLobby" !== Ne || this.leaves.joinStarted(), this.subscribeToGameFlow(), new dN(this.replay, this.leaves.quitContext).start(), new hN(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, UP.$)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.mV()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Pe.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ee => {
          ee.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ee = ee => {
          var Pe, Ne;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ee.timeStamp), this.flows.input();
          const Me = null !== (Pe = null === (Ne = this.flows.stay) || void 0 === Ne ? void 0 : Ne.playableAtMs) && void 0 !== Pe ? Pe : null;
          this.pageEvents.firstInGameInputSent || null === Me || this.pageEvents.onFirstInGameInput(ee.type, Me)
        };
        for (const Pe of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Pe, ee, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        AP.l.subscribe("joinedGame", (ee => {
          let {
            gameNameWithVariation: Pe,
            lobbyName: Ne
          } = ee;
          (0, EP.e)() || this.onJoinedGame(Pe, Ne)
        })), AP.l.subscribe("leaveGame", (() => {
          var ee, Pe;
          const Ne = null !== (ee = null === (Pe = this.flows.stay) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== ee ? ee : null;
          this.onLeftGame(), this.leaves.gameLeft(Ne)
        })), AP.l.subscribe("replayViewer|replayLoaded", (() => {
          const ee = this.flows.stay;
          null !== ee && (this.onLeftGame(), this.leaves.gameReplayOpened(ee.name))
        })), AP.l.subscribe("matchmakeAndPlayStepCompleted", (ee => {
          let {
            step: Pe
          } = ee;
          this.joinLoad.stepCompleted(Pe)
        })), AP.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), AP.l.subscribe("joinFailed", (ee => {
          let {
            step: Pe,
            severity: Ne
          } = ee;
          this.leaves.joinFailed({
            step: Pe,
            severity: Ne,
            game_name_with_variation: (0, nP.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), AP.l.subscribe("kickedForAfk", (() => {
          var ee, Pe;
          this.leaves.kickedForAfk(null !== (ee = null === (Pe = this.flows.stay) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== ee ? ee : null)
        })), AP.l.subscribe("unwantedLeftGame", (ee => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ee.reason,
            can_reconnect: ee.canReconnect,
            automatically_reconnect: ee.automaticallyReconnect,
            requires_refresh: ee.requiresRefresh
          })
        })), AP.l.subscribe("appManagerUpdated|gameState", (ee => {
          "loadingScreen" === ee ? this.leaves.joinStarted() : "findingLobby" === ee ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: JP.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ee ? this.onPlayable() : "landingPage" === ee && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), AP.l.subscribe("appManagerUpdated|gameEntrySource", (ee => {
          "autoReconnect" !== ee && "manualReconnect" !== ee || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ee
          })
        })), AP.l.subscribe("sessionReplayPlayerKill", (ee => {
          let {
            killstreak: Pe
          } = ee;
          this.replay.capture("player_kill", {
            killstreak: Pe
          })
        }))
      }
      onPlayable() {
        (0, EP.e)() || (0, nP.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, nP.f)()) return;
        const {
          gameNameWithVariation: ee,
          lobbyName: Pe
        } = (0, nP.e)();
        null !== ee && null !== Pe ? this.onJoinedGame(ee, Pe) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ee, Pe) {
        this.replay.takeFullSnapshot();
        const Ne = (0, KP.z)(Pe),
          Me = JP.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ee, "autoReconnect" === Me || "manualReconnect" === Me), "inGame" === JP.d.get("gameState") && this.flows.gamePlayable();
        const qe = wP.clientSidePartyStateManager.getPartyInformation(),
          ye = {
            game_name: (0, WP.Qb)(ee),
            game_name_with_variation: ee,
            game_number: this.gamesJoined,
            game_analytics_id: (0, kP.e)(ee, Ne),
            is_custom_game: (0, DP.h)(ee),
            lobby_type: VN(Pe),
            in_party: null !== qe,
            party_size: null === qe ? 0 : qe.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ee, ye), this.replay.capture("game_joined", {
          ...ye,
          entry_source: Me
        }), this.replay.capture("$screen", {
          $screen_name: ye.is_custom_game ? `custom: ${ye.game_analytics_id}` : ye.game_name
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
        let Pe = !0;
        this.unsubscribeDeaths = vP.gameBridge.subscribe("localPlayerAliveSet", (Ne => {
          const qe = Pe && !Ne;
          if (Pe = Ne, qe) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Pe, Ne, qe] = vP.gameBridge.lookup("localPos", null), ye = {
              x: Math.round(Pe),
              y: Math.round(Ne),
              z: Math.round(qe)
            }, Ye = this.flows.stay, te = null === Ye ? {} : {
              death_number: ++Ye.deaths,
              seconds_since_join: Math.round((Date.now() - Ye.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...ye,
              game_name_with_variation: ee,
              ...te
            }), this.replay.addReplayMarker(Me.p.death, ye)
          }
        }))
      }
      mV() {
        this.health.attachToRender();
        const ee = performance.now(),
          Pe = ee - this.lastTickMs,
          Ne = Pe <= 5e3,
          qe = this.flows.stay;
        if (null !== qe && null !== qe.playableAtMs && !document.hidden && Ne && qe.visiblePlayedMs < 6e4 && (qe.visiblePlayedMs += Pe, qe.visiblePlayedMs >= 6e4)) {
          const Pe = Math.round(ee);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: qe.name,
            ms_since_page_load: Pe,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Pe
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.tR();
        const ye = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(ye && Ne && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Pe : null);
        const Ye = ye ? (0, pP.f)() : null;
        var te;
        (null !== Ye && this.replay.addPingSample(Ye), this.framesThisTick = 0, this.lastTickMs = ee, this.ticks++, this.ticks % 2 === 0) && (ye && (this.inputSinceActiveMarker || !0 === (null === (te = (0, oP.b)()) || void 0 === te ? void 0 : te.isHeld())) && this.replay.addReplayMarker(Me.p.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var SN = Ne(42448),
      ZN = Ne(1565),
      jN = Ne(1541),
      KN = Ne(42452),
      zN = Ne(42528);

    function WN(ee) {
      return ee.map((ee => {
        let {
          event: Pe
        } = ee;
        return Pe.uuid
      }))
    }

    function kN(ee) {
      return ee.length + 64
    }
    async function DN() {
      return new Response("{}")
    }

    function JN(ee, Pe, Ne, Me) {
      return KN.c.fetch(ee, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Pe,
        signal: (0, ZN.x)(3e4)
      }, Ne, void 0, Me)
    }
    class vN {
      constructor(ee) {
        var Pe, Ne, Me, qe;
        let ye = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ee, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Pe = ye.url) && void 0 !== Pe ? Pe : `${jN.clientSideServerUrls.indexUrl}${SN.n}`, this.post = null !== (Ne = ye.post) && void 0 !== Ne ? Ne : JN, this.isHidden = null !== (Me = ye.isHidden) && void 0 !== Me ? Me : () => "hidden" === document.visibilityState, this.journal = null !== (qe = ye.journal) && void 0 !== qe ? qe : null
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
        var Pe;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Ne = function(ee) {
            const Pe = {
              ...ee.properties
            };
            return void 0 !== ee.$set && (Pe.$set = {
              ...ee.properties.$set,
              ...ee.$set
            }), void 0 !== ee.$set_once && (Pe.$set_once = {
              ...ee.$set_once,
              ...ee.properties.$set_once
            }), void 0 !== ee.$unset && (Pe.$unset = ee.$unset), {
              uuid: ee.uuid,
              event: ee.event,
              timestampMs: ee.timestamp.getTime(),
              properties: JSON.stringify(Pe)
            }
          }(ee),
          Me = (0, KN.d)(JSON.stringify(Ne));
        Ne.properties.length > SN.m || Ne.event.length > SN.i || kN(this.uploadToken) + Me > SN.b ? console.warn(`Session replay timeline event ${Ne.event.slice(0,SN.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Ne,
          bytes: Me,
          attempts: 0
        }), null === (Pe = this.journal) || void 0 === Pe || Pe.timelineQueued(Ne), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ee, Pe) => ee.event.timestampMs - Pe.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ee = this.takeBatch();
          this.refusedTokens.has(ee.uploadToken) ? this.settle(ee, ee.events) : this.send(ee, this.unloading || this.isHidden())
        }
      }
      settle(ee, Pe) {
        var Ne;
        ee.journalled && Pe.length > 0 && (null === (Ne = this.journal) || void 0 === Ne || Ne.timelineSettled(WN(Pe)))
      }
      rejournal(ee, Pe) {
        if (!ee.journalled) {
          ee.journalled = !0;
          for (const {
              event: ee
            }
            of Pe) {
            var Ne;
            null === (Ne = this.journal) || void 0 === Ne || Ne.timelineQueued(ee)
          }
        }
      }
      trimToCap() {
        var ee;
        let Pe = this.retries.length + this.queue.length - 1e3;
        if (Pe <= 0) return void(this.overflowWarned = !1);
        const Ne = Math.min(Pe, this.retries.length),
          Me = this.retries.splice(0, Ne);
        Pe -= Ne, Me.push(...this.queue.splice(0, Pe)), null === (ee = this.journal) || void 0 === ee || ee.timelineSettled(WN(Me)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ee = this.queue.shift(),
          Pe = [ee];
        let Ne = kN(ee.uploadToken) + ee.bytes;
        for (; this.queue.length > 0 && Pe.length < SN.e && this.queue[0].uploadToken === ee.uploadToken && Ne + this.queue[0].bytes <= 32768;) {
          const ee = this.queue.shift();
          Pe.push(ee), Ne += ee.bytes
        }
        return {
          uploadToken: ee.uploadToken,
          events: Pe,
          journalled: !0
        }
      }
      async send(ee, Pe) {
        const Ne = await this.sendOnce(ee, Pe ? Pe => {
          Pe ? (this.settle(ee, ee.events), ee.journalled = !1) : this.rejournal(ee, ee.events)
        } : void 0);
        if ("refused" === Ne && this.refusedTokens.add(ee.uploadToken), "retryLater" !== Ne) return void this.settle(ee, ee.events);
        const Me = [],
          qe = [];
        for (const ye of ee.events)(++ye.attempts < 3 ? Me : qe).push(ye);
        qe.length > 0 && (this.settle(ee, qe), console.error(`Session replay timeline: dropped ${qe.length} events after 3 attempts.`)), this.rejournal(ee, Me), this.retries.push(...Me), this.trimToCap()
      }
      async sendOnce(ee, Pe) {
        const Ne = {
            uploadToken: ee.uploadToken,
            sentAtMs: Date.now(),
            events: ee.events.map((ee => ee.event))
          },
          Me = JSON.stringify(Ne);
        let qe, ye;
        try {
          qe = await this.post(this.url, Me, (0, KN.d)(Me), Pe), ye = await (0, zN.h)(qe)
        } catch (Ye) {
          return console.warn("Session replay timeline upload failed.", Ye), "retryLater"
        }
        return "dropped" === ye.outcome ? console.error(`Session replay timeline upload failed with ${qe.status}; dropped ${ee.events.length} events.`) : "refused" === ye.outcome && console.warn(`Session replay timeline refused: ${ye.reason}; dropping this recording's events.`), ye.outcome
      }
    }
    var pN = Ne(42429),
      AN = Ne(7338),
      nN = Ne(1670);
    class UN {
      constructor(ee) {
        var Pe;
        this.tags = new jP, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Ye(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Ne
        } = ee;
        this.onDomBatch = ee.onDomBatch;
        const te = null !== ee.onDomBatch;
        te && this.patchRecorder(), this.timeline = new vN(Ne.uploadToken, ee.dryRun ? {
            post: DN
          } : {
            journal: ee.timelineJournal
          }), this.timeline.start(),
          function(ee) {
            const Pe = {
                supportedCompression: [qe.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Ne = window;
            Ne._POSTHOG_REMOTE_CONFIG = {
              ...Ne._POSTHOG_REMOTE_CONFIG,
              [ee]: {
                config: Pe
              }
            }
          }(ee.posthog.projectApiKey), qe.h.init(ee.posthog.projectApiKey, Ge({
            apiHost: ee.posthog.apiHost,
            recordingId: Ne.recordingId,
            recordDom: te,
            ownOrigins: [window.location.origin, new URL(jN.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Ne.anonymised,
            showsChat: (0, Me.B)(Ne),
            showsInputs: (0, Me.D)(Ne),
            allowAutomatedBrowsers: (0, AN.e)((0, AN.k)(), !1),
            onTimelineEvent: ee => {
              this.timeline.add(ee), "$pageview" === ee.event && ee.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ee.properties.$current_url
              })
            },
            onDomBatch: ee => {
              this.takeDomBatch(ee)
            }
          })), te && qe.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Ne.recordingId, qe.h.onSessionId((ee => {
            ee !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ee} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ee, Pe) {
            const {
              recording: Ne
            } = ee, Me = {
              ...Ne.tags,
              site_used: LP.siteUsed,
              subsite_used: null !== LP.subsiteUsed && void 0 !== LP.subsiteUsed ? LP.subsiteUsed : "",
              is_iframed: LP.isIframed,
              entry_path: location.pathname,
              ...mP(),
              ...uP(Ne, Pe),
              client_build: RP.b
            };
            qe.h.register(Me), null !== ee.videoStatus && qe.h.register({
              replay_video_status: ee.videoStatus
            }), qe.h.setPersonProperties(Me, {
              ...HP("initial_", Me),
              ...hP(Ne)
            })
          }(ee, te), new xP(this).start(),
          function(ee) {
            if (ee) return;
            const Pe = ee => {
                qe.h.register({
                  replay_visit_key: (0, dP.f)(ee)
                })
              },
              Ne = (0, XP.peekVisitSessionId)();
            null !== Ne && Pe(Ne), (0, XP.onVisitStarted)(Pe)
          }(Ne.anonymised), this.fpsMonitor = new ye.d({
            onEpisodeStarted: ee => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ee)
              }), AP.l.Dx("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ee => {
              this.capture("low_fps_episode", {
                duration_ms: ee.durationMs,
                min_fps: ee.minFps,
                avg_fps: ee.avgFps
              }), AP.l.Dx("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new SP({
            dashboardHost: null !== (Pe = ee.posthog.dashboardHost) && void 0 !== Pe ? Pe : ee.posthog.apiHost,
            recordingId: Ne.recordingId,
            getSessionId: () => qe.h.get_session_id(),
            domRecorded: te,
            captureError: (ee, Pe) => {
              this.captureClientError("logged", ee, Pe)
            }
          }), (0, nN.annotateLoggedErrors)(((ee, Pe) => this.errorLogLink.annotate(ee, Pe))), new FN(this).start()
      }
      capture(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        qe.h.capture(ee, Pe)
      }
      captureAt(ee, Pe, Ne) {
        qe.h.capture(ee, Pe, {
          timestamp: new Date(Ne)
        })
      }
      captureOnExit(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        qe.h.capture(ee, Pe, {
          timestamp: new Date(Ne)
        })
      }
      captureClientError(ee, Pe, Ne) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ee,
          message: de(Pe).slice(0, 300),
          source: null,
          error_name: null,
          ...Ne
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ee = performance.now() + 1500,
          Pe = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ee) && clearInterval(Pe)
          }), 100)
      }
      setVideoStatus(ee, Pe) {
        qe.h.register({
          replay_video_status: ee
        });
        const Ne = "stopped_cellular" === ee ? "cellular" : "stopped_error" === ee ? "error" : null;
        null !== Ne ? (this.capture("replay_video_stopped", {
          reason: Ne,
          detail: null === Pe ? null : de(Pe).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Ne
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ee, Pe) {
        this.heldMarkers.add(Me.p.videoPaused, {
          paused: ee,
          grabMs: Math.round(10 * Pe) / 10
        })
      }
      stopDomRecording() {
        qe.h.stopSessionRecording(), qe.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), qe.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ee) {
        null !== this.onDomBatch ? this.onDomBatch(ee) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ee;
        return !(null === (ee = qe.h.sessionRecording) || void 0 === ee || !ee.started) && (re().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ee = re().rrwebPlugins,
            Pe = ee.getRecordConsolePlugin;
          ee.getRecordConsolePlugin = () => Pe({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ee = re().rrweb.record,
          Pe = ee.takeFullSnapshot;
        ee.takeFullSnapshot = ee => {
          Pe(ee), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Me.p.clock, {
          epochMs: (0, pN.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ee, Pe) {
        this.clockMarked && ee % Pe !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ee) {
        var Pe, Ne;
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || qe.h.sessionRecordingStarted()) && null !== (Pe = null === (Ne = qe.h.sessionRecording) || void 0 === Ne ? void 0 : Ne.tryAddCustomEvent(ee, Me)) && void 0 !== Pe && Pe
      }
      gameJoined(ee, Pe) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Pe), qe.h.register(Pe), this.firstGameJoined || (this.firstGameJoined = !0, qe.h.setPersonProperties(void 0, {
          first_game_ever: Pe.game_name,
          first_game_ever_with_variation: Pe.game_name_with_variation,
          first_game_ever_analytics_id: Pe.game_analytics_id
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
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        qe.h.register(ee), Pe && qe.h.setPersonProperties(ee)
      }
      addPingSample(ee) {
        this.tags.addPingSample(ee) && this.updateTags()
      }
      addFpsSample(ee) {
        this.fpsMonitor.addSample(ee, Date.now());
        const Pe = this.fpsMonitor.getTags();
        null !== Pe && (this.tags.setFpsTags(Pe), this.updateTags())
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
          Pe = JSON.stringify(ee);
        Pe !== this.lastTagsJson && (this.lastTagsJson = Pe, qe.h.register(ee), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, qe.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ee of this.gameContextKeys) qe.h.unregister(ee);
        this.gameContextKeys = []
      }
    }
  },
  42429: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye
    });
    const Me = 20;
    let qe = Date.now() - performance.now();

    function ye() {
      const ee = performance.now(),
        Pe = Date.now();
      return Math.abs(Pe - (ee + qe)) > Me && (qe = Pe - ee), ee + qe
    }
  },
  42452: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      c: () => Ye,
      d: () => ye
    });
    var Me = Ne(2289);
    const qe = 32768;

    function ye(ee) {
      return (new TextEncoder).encode(ee).byteLength
    }
    const Ye = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ee, Pe, Ne, qe, ye) {
        if (this.inFlightBytes + Ne > 49152) return await fetch(ee, Pe);
        this.inFlightBytes += Ne, this.countLabel(qe, 1), null === ye || void 0 === ye || ye(!0);
        const Ye = () => {
          this.inFlightBytes -= Ne, this.countLabel(qe, -1)
        };
        let te;
        try {
          te = await fetch(ee, {
            ...Pe,
            keepalive: !0
          })
        } catch (se) {
          var le;
          if (Ye(), null !== (le = Pe.signal) && void 0 !== le && le.aborted || (0, Me.c)()) throw se;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", se), null === ye || void 0 === ye || ye(!1), await fetch(ee, Pe)
        }
        return Ye(), te
      }
      isInFlight(ee) {
        var Pe;
        return (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) > 0
      }
      sendBeacon(ee, Pe) {
        const Ne = ye(Pe);
        return !(this.inFlightBytes + Ne > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Pe], {
          type: "text/plain"
        })), Ne)
      }
      sendUploadBeacon(ee, Pe, Ne) {
        return !(this.inFlightBytes + Ne > 40960) && this.beaconSent(navigator.sendBeacon(ee, Pe), Ne)
      }
      countLabel(ee, Pe) {
        var Ne;
        void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Ne = this.inFlightLabels.get(ee)) && void 0 !== Ne ? Ne : 0) + Pe)
      }
      beaconSent(ee, Pe) {
        return ee && (this.inFlightBytes += Pe, setTimeout((() => {
          this.inFlightBytes -= Pe
        }), 1e4)), ee
      }
    }
  },
  42528: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      h: () => te,
      j: () => Ye
    });
    var Me = Ne(42452),
      qe = Ne(1565);
    const ye = 3e4;

    function Ye(ee, Pe, Ne, qe) {
      const ye = (0, Me.d)(JSON.stringify({
          uploadToken: ee,
          sentAtMs: qe,
          events: []
        })),
        Ye = [];
      let te = [],
        le = ye;
      for (const se of Pe) {
        const Pe = (0, Me.d)(JSON.stringify(se)) + 1;
        te.length > 0 && (te.length >= Ne.maxEvents || le + Pe > Ne.maxBodyBytes) && (Ye.push({
          uploadToken: ee,
          sentAtMs: qe,
          events: te
        }), te = [], le = ye), te.push(se), le += Pe
      }
      return te.length > 0 && Ye.push({
        uploadToken: ee,
        sentAtMs: qe,
        events: te
      }), Ye
    }
    async function te(ee) {
      if (!ee.ok) return {
        outcome: 408 === ee.status || 429 === ee.status || ee.status >= 500 ? "retryLater" : "dropped"
      };
      const Pe = await ee.json();
      return "rejected" in Pe ? {
        outcome: Pe.retryable ? "retryLater" : "refused",
        reason: Pe.reason
      } : {
        outcome: "sent"
      }
    }
    async function le(ee, Pe, Ne) {
      const Me = (0, qe.x)(ye);
      try {
        const ye = await fetch(ee, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Pe),
            signal: void 0 === Ne ? Me : (0, qe.q)([Me, Ne])
          }),
          {
            outcome: Ye,
            reason: le
          } = await te(ye);
        return "refused" === Ye || "dropped" === Ye ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==le&&void 0!==le?le:ye.status}`), Ye) : "sent" === Ye ? "uploaded" : "retryLater"
      } catch (Ye) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Ye), "retryLater"
      }
    }
  },
  10343: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    let Me = null;

    function qe() {
      return Me ??= (async () => {
        try {
          const ee = navigator.userAgentData;
          return void 0 === ee ? "none (the browser has none)" : await ee.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ee) {
          return `failed (${String(ee)})`
        }
      })(), Me
    }
  },
  42448: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => ye,
      i: () => Ye,
      m: () => te,
      n: () => Me
    });
    const Me = "/index/replay/timeline",
      qe = 102400,
      ye = 100,
      Ye = 64,
      te = 32768
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);