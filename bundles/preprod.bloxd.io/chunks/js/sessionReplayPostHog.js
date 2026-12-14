export const id = 69;
export const ids = [69];
export const modules = {
  9142: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      f: () => hT,
      i: () => YT,
      j: () => xT,
      n: () => GT
    });
    var dT = NT(1041);
    const yT = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      rT = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function xT(TT) {
      if ("ios" === TT.os) return function(TT) {
        if (null !== TT.appIosVersion) return {
          version: TT.appIosVersion,
          source: "ios_app"
        };
        const wT = (0, dT.c)(TT.userAgent);
        if (null !== wT) return {
          version: wT,
          source: "in_app_browser"
        };
        const {
          browser: NT,
          os: yT
        } = TT.agent;
        if ("Safari" === NT.name && NT.version) return {
          version: NT.version,
          source: "safari"
        };
        const rT = yT.version;
        if ("iOS" !== yT.name || !rT) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [xT, YT = 0] = rT.split(".").map(Number);
        return xT < 18 || 18 === xT && YT < 6 ? {
          version: rT,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${rT}, frozen from iOS 26`
        }
      }(TT);
      const wT = TT.hintsPlatformVersion;
      if (wT) return {
        version: wT,
        source: "client_hints"
      };
      const NT = TT.agent.os.version;
      return NT ? {
        version: NT,
        source: yT.has(NT) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function YT(TT) {
      const wT = xT(TT);
      if ("none" === wT.source) return wT.why ? `? (${wT.why})` : "?";
      const NT = "client_hints" === wT.source && "windows" === TT.os ? `${GT(wT.version)}, ` : "";
      return `${wT.version} (${NT}${rT[wT.source]})`
    }

    function GT(TT) {
      const wT = parseInt(TT, 10);
      return wT >= 13 ? "Windows 11" : wT >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function oT(TT) {
      var wT;
      return (null !== (wT = TT.fullVersionList) && void 0 !== wT ? wT : []).filter((TT => {
        let {
          brand: wT
        } = TT;
        return !/not.a.brand/i.test(wT)
      }))
    }

    function VT(TT) {
      var wT;
      const NT = oT(TT),
        dT = null !== (wT = NT.find((TT => {
          let {
            brand: wT
          } = TT;
          return "Chromium" !== wT
        }))) && void 0 !== wT ? wT : NT[0];
      return null !== dT && void 0 !== dT ? dT : null
    }

    function hT(TT) {
      const wT = oT(TT).map((TT => {
        let {
          brand: wT,
          version: NT
        } = TT;
        return `${wT} ${NT}`
      }));
      return `${TT.platform} ${TT.platformVersion||"?"}, ${wT.join(", ")||"?"}, ${TT.architecture||"?"} ${TT.bitness||"?"}-bit, model ${TT.model||"?"}, mobile ${TT.mobile}`
    }
  },
  40915: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ReplayPostHog: () => EN
    });
    var dT = NT(5312),
      yT = NT(40924),
      rT = NT(40903);
    class xT {
      constructor(TT) {
        this.replay = TT, this.unsent = []
      }
      add(TT, wT) {
        this.unsent.push({
          tag: TT,
          payload: wT
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const YT = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      GT = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      oT = "redacted",
      VT = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      hT = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      mT = /\/play\//i,
      WT = /lobby|party/i;

    function BT(TT) {
      try {
        return decodeURIComponent(TT)
      } catch {
        return null
      }
    }

    function FT(TT) {
      const wT = TT.includes("%") ? BT(TT) : null;
      if (null === wT || wT === TT) return TT;
      let NT = RT(`?${wT}`).slice(1);
      return NT === wT && (NT = FT(wT)), NT === wT ? TT : encodeURIComponent(NT)
    }

    function RT(TT) {
      return TT.includes("=") || mT.test(TT) ? TT.replace(VT, ((TT, wT, NT, dT) => {
        var yT;
        const rT = (null !== (yT = BT(NT)) && void 0 !== yT ? yT : NT).toLowerCase();
        if (YT.has(rT)) return `${wT}${NT}=${oT}`;
        if (GT.has(rT) && "" !== dT) return `${wT}${NT}=<masked>`;
        const xT = FT(dT);
        return xT === dT ? TT : `${wT}${NT}=${xT}`
      })).replace(hT, `$1${oT}`) : TT
    }
    const ST = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function AT(TT, wT) {
      return ST.has(TT.toLowerCase()) ? RT(wT) : wT
    }

    function DT(TT) {
      return WT.test(TT) ? oT : RT(TT)
    }

    function MT(TT) {
      if (TT)
        for (const [wT, NT] of Object.entries(TT)) "string" === typeof NT && (TT[wT] = RT(NT))
    }

    function uT(TT) {
      var wT;
      Array.isArray(TT.payload) && (TT.payload = (wT = TT.payload).some((TT => "string" === typeof TT && WT.test(TT))) ? [JSON.stringify(oT)] : wT.map((TT => "string" === typeof TT ? RT(TT) : TT))), Array.isArray(TT.trace) && (TT.trace = TT.trace.map((TT => "string" === typeof TT ? RT(TT) : TT)))
    }

    function fT(TT) {
      if (null === TT) return null;
      const wT = TT.properties.$snapshot_data;
      return MT(TT.properties), MT(TT.properties.$set), MT(TT.properties.$set_once), MT(TT.$set), MT(TT.$set_once),
        function(TT) {
          if (Array.isArray(TT))
            for (const wT of TT) {
              const TT = null === wT || void 0 === wT ? void 0 : wT.data;
              if (!TT || "object" !== typeof TT) continue;
              "string" === typeof TT.href && (TT.href = RT(TT.href));
              const NT = TT.payload;
              NT && "object" === typeof NT && (wT.type === dT.e.Plugin && "string" === typeof TT.plugin && TT.plugin.includes("console") ? uT(NT) : MT(NT))
            }
        }(wT), TT
    }
    const kT = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      XT = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      UT = new Set(["data-pad-key", "data-pad-repeat"]),
      lT = new Set(["href", "src", "srcset", "xlink:href"]),
      bT = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      gT = "img, picture, video";

    function eT(TT, wT, NT) {
      const dT = TT.toLowerCase();
      return "style" === dT ? wT.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : lT.has(dT) && "A" !== NT.tagName ? AT(TT, wT) : kT.has(dT) || XT.has(dT) || dT.startsWith("data-pad-") && !UT.has(dT) ? wT : wT.replace(/\S/g, "*")
    }

    function LT(TT) {
      if (!/^(https?:\/\/|\/)/i.test(TT)) return TT;
      let wT;
      try {
        wT = new URL(TT, "https://bloxd.invalid")
      } catch {
        return TT
      }
      const [NT = "", ...dT] = wT.pathname.split("/").slice(1), yT = `/${NT}${dT.some((TT=>""!==TT))?"/*":""}`;
      return TT.startsWith("/") ? yT : `${wT.origin}${yT}`
    }

    function ET(TT) {
      if (TT)
        for (const [wT, NT] of Object.entries(TT)) bT.has(wT) ? delete TT[wT] : "string" === typeof NT && (TT[wT] = LT(NT))
    }

    function iT(TT) {
      ! function(TT) {
        if (Array.isArray(TT))
          for (const wT of TT) {
            const TT = null === wT || void 0 === wT ? void 0 : wT.data;
            TT && "object" === typeof TT && ("string" === typeof TT.href && (TT.href = LT(TT.href)), TT.payload && "object" === typeof TT.payload && ET(TT.payload))
          }
      }(TT.properties.$snapshot_data), ET(TT.properties), "$screen" === TT.event && String(TT.properties.$screen_name).startsWith("custom: ") && (TT.properties.$screen_name = `custom: ${String(TT.properties.game_analytics_id)}`), ET(TT.properties.$set), ET(TT.properties.$set_once), ET(TT.$set), ET(TT.$set_once)
    }
    const cT = dT.j.map((TT => `.${TT}`)).join(", "),
      KT = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      jT = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function PT(TT, wT) {
      return null !== wT && void 0 !== wT && wT.closest(cT) ? TT : TT.replace(/\S/g, "*")
    }

    function qT(TT) {
      const wT = function(TT) {
        return TT.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...KT, gT].join(", "),
            maskTextSelector: "*",
            maskTextFn: TT.showsChat ? PT : null,
            maskAttributeFn: eT
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...KT, (wT = TT.ownOrigins, `img[src^="http"]${wT.map((TT=>`:not([src^="${TT}/"])`)).join("")}`)].join(", "),
            maskTextSelector: TT.showsChat ? jT : `${jT}, ${cT}`,
            maskAttributeFn: AT
          }
        };
        var wT
      }(TT);
      return {
        api_host: TT.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: TT.recordingId,
          isIdentifiedID: !1,
          sessionID: TT.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...GT],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: TT.allowAutomatedBrowsers,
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
        enable_recording_console_log: wT.enable_recording_console_log,
        before_send: wT => {
          const NT = fT(wT);
          return null === NT || (TT.anonymised && iT(NT), "$snapshot" === NT.event ? function(TT, wT) {
            const {
              $snapshot_data: NT,
              $window_id: dT
            } = TT.properties;
            try {
              wT({
                windowId: dT,
                events: NT
              })
            } catch (yT) {
              console.error("Session replay couldn't take a page recording batch.", yT)
            }
          }(NT, TT.onDomBatch) : TT.onTimelineEvent(NT)), null
        },
        disable_session_recording: !TT.recordDom,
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
          ...wT.session_recording
        }
      }
    }

    function zT() {
      return window.__PosthogExtensions__
    }
    var sT = NT(5539),
      aT = NT(6347),
      pT = NT(5492),
      nT = NT(911),
      vT = NT(918),
      JT = NT(5525),
      OT = NT(2164),
      CT = NT(9142),
      ZT = NT(9137),
      IT = NT(120),
      tT = NT(949),
      QT = NT(1054),
      HT = NT(955),
      Tw = NT(6377);
    const ww = /^\d{1,10}$/,
      Nw = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function dw(TT) {
      return Object.fromEntries(TT.filter((TT => null !== TT[1] && "" !== TT[1])))
    }

    function yw() {
      var TT;
      const wT = (0, tT.b)();
      return dw([
        ["device_pixel_ratio", Math.round(100 * (0, HT.i)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (TT = ["rec2020", "p3"].find((TT => matchMedia(`(color-gamut: ${TT})`).matches))) && void 0 !== TT ? TT : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, IT.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === wT ? null : wT]
      ])
    }

    function rw() {
      const TT = (0, IT.getGpuVendor)();
      return dw([
        ["gpu_vendor", TT],
        ["gpu_family", (0, vT.q)()],
        ["gpu_class", (0, nT.n)(TT)],
        ["gpu_model", (0, vT.u)()]
      ])
    }

    function xw(TT) {
      return void 0 !== TT && Nw.test(TT) ? TT : null
    }
    class Yw {
      constructor(TT) {
        this.replay = TT, this.refreshHz = null
      }
      start() {
        Promise.all([(0, ZT.d)(), (0, Tw.q)()]).then((TT => {
          let [wT] = TT;
          this.tag(function(TT) {
            var wT, NT;
            const dT = (0, IT.getOperatingSystem)(),
              yT = xw(null === TT || void 0 === TT ? void 0 : TT.platformVersion),
              rT = null === TT ? null : (0, CT.e)(TT),
              xT = xw(null === rT || void 0 === rT ? void 0 : rT.version),
              YT = (0, CT.j)({
                os: dT,
                userAgent: navigator.userAgent,
                agent: (0, IT.getUserAgentDetails)(),
                appIosVersion: QT.k,
                hintsPlatformVersion: null !== yT && void 0 !== yT ? yT : void 0
              }),
              GT = "none" === YT.source || "frozen_user_agent" === YT.source ? null : YT;
            return dw([
              ["android_model", (0, Tw.c)()],
              ["cpu_architecture", (0, Tw.g)()],
              ["os_bitness", "32" === (null === TT || void 0 === TT ? void 0 : TT.bitness) || "64" === (null === TT || void 0 === TT ? void 0 : TT.bitness) ? TT.bitness : null],
              ["browser_full_version", null !== rT && null !== xT ? `${rT.brand.slice(0,40)} ${xT}` : null],
              ["real_os_version", null !== (wT = null === GT || void 0 === GT ? void 0 : GT.version) && void 0 !== wT ? wT : null],
              ["real_os_version_source", null !== (NT = null === GT || void 0 === GT ? void 0 : GT.source) && void 0 !== NT ? NT : null],
              ["windows_release", "windows" === dT && null !== yT ? (0, CT.n)(yT) : null]
            ])
          }("string" === typeof wT ? null : wT))
        })), OT.appBridge.ready.then((() => {
          this.tag(function() {
            var TT, wT;
            const NT = null !== (TT = null === (wT = OT.appBridge.appHello) || void 0 === wT ? void 0 : wT.build) && void 0 !== TT ? TT : "";
            return dw([
              ["app_version", (0, aT.e)()],
              ["app_build", ww.test(NT) ? NT : null]
            ])
          }())
        })), (0, JT.o)((TT => {
          this.onAnalyticsUpdate(TT)
        }))
      }
      onAnalyticsUpdate(TT) {
        const wT = (0, sT.e)(TT, "AG");
        if (void 0 === wT) return;
        const NT = Math.round(wT);
        NT !== this.refreshHz && (this.refreshHz = NT, this.tag(dw([
          ["refresh_hz", NT],
          ["refresh_hz_band", (0, pT.p)(NT)]
        ])))
      }
      tag(TT) {
        Object.keys(TT).length > 0 && this.replay.setSessionProperties(TT)
      }
    }
    var Gw = NT(732),
      ow = NT(792);

    function Vw() {
      var TT;
      const wT = navigator,
        NT = new Date;
      return {
        local_hour: NT.getHours(),
        local_weekday: NT.getDay(),
        ...wT.hardwareConcurrency ? {
          cpu_cores: wT.hardwareConcurrency
        } : {},
        ...wT.deviceMemory ? {
          device_memory_gb: wT.deviceMemory
        } : {},
        ...null !== (TT = wT.connection) && void 0 !== TT && TT.effectiveType ? {
          network_type: wT.connection.effectiveType
        } : {},
        ...yw()
      }
    }

    function hw(TT) {
      var wT;
      const NT = TT.tags;
      return {
        panel_entry_reason: null !== (wT = NT.recording_reason) && void 0 !== wT ? wT : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === NT.sample_rate ? {} : {
          panel_entry_sample_rate: NT.sample_rate
        }
      }
    }

    function mw(TT, wT) {
      return {
        recording_id: TT.recordingId,
        recording_scopes: TT.scopes.join(","),
        dom_recorded: wT
      }
    }

    function Ww(TT, wT) {
      const NT = {};
      for (const [dT, yT] of Object.entries(wT)) NT[`${TT}${dT}`] = yT;
      return NT
    }
    var Bw = NT(1205),
      Fw = NT(6804);
    class Rw {
      constructor(TT) {
        this.options = TT, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(TT, wT) {
        this.evictExpired(TT, wT);
        let NT = this.buckets.get(TT);
        var dT, yT;
        (void 0 === NT || wT - NT.startMs >= this.options.windowMs) && (NT = {
          startMs: wT,
          count: 0,
          suppressed: null !== (dT = null === (yT = NT) || void 0 === yT ? void 0 : yT.suppressed) && void 0 !== dT ? dT : 0
        }, this.buckets.set(TT, NT));
        if (NT.count >= this.options.maxPerWindow) return NT.suppressed++, null;
        NT.count++;
        const rT = NT.suppressed;
        return NT.suppressed = 0, rT
      }
      evictExpired(TT, wT) {
        if (!(wT - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = wT;
          for (const [NT, dT] of this.buckets) {
            const yT = (wT - dT.startMs) / this.options.windowMs;
            NT !== TT && yT >= (0 === dT.suppressed ? 1 : 10) && this.buckets.delete(NT)
          }
        }
      }
    }

    function Sw(TT, wT, NT) {
      const dT = new URL(TT);
      return dT.pathname = `${dT.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(wT)}`, dT.searchParams.set("timestamp", String(Math.round(NT - 5e3))), dT.toString()
    }
    class Aw {
      constructor(TT) {
        this.options = TT, this.throttle = new Rw({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(TT, wT) {
        const NT = Date.now(),
          dT = this.throttle.allow("logged", NT);
        var yT;
        null !== dT && this.options.captureError(TT.message || TT.name, {
          error_name: TT.name || null,
          error_fingerprint: null !== (yT = wT.fingerprint) && void 0 !== yT ? yT : null,
          suppressed_since_last: dT
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Sw(this.options.dashboardHost, this.options.getSessionId(), NT)
          } : {}
        }
      }
    }

    function Dw(TT) {
      return TT < 50 ? "<50" : TT < 100 ? "50-100" : TT < 200 ? "100-200" : TT < 400 ? "200-400" : "400+"
    }
    class Mw {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(TT, wT) {
        this.gamesJoined.includes(TT) || this.gamesJoined.push(TT), null === this.firstGame && (this.firstGame = {
          joinedAtMs: wT,
          leftAtMs: null
        })
      }
      gameLeft(TT) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = TT)
      }
      setFlag(TT) {
        return !this.flags.has(TT) && (this.flags.add(TT), !0)
      }
      setFpsTags(TT) {
        this.fpsTags = TT
      }
      addHitch(TT) {
        return !(TT <= this.maxHitchMs) && (this.maxHitchMs = TT, !0)
      }
      addPingSample(TT) {
        const wT = this.pingTags();
        this.pingSumMs += TT, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, TT);
        const NT = this.pingTags();
        return (null === wT || void 0 === wT ? void 0 : wT.ping_avg_bucket) !== (null === NT || void 0 === NT ? void 0 : NT.ping_avg_bucket) || (null === wT || void 0 === wT ? void 0 : wT.ping_max_bucket) !== (null === NT || void 0 === NT ? void 0 : NT.ping_max_bucket)
      }
      addUnboundKeyPresses(TT) {
        for (const [NT, dT] of TT) {
          var wT;
          this.unboundKeyPresses.set(NT, (null !== (wT = this.unboundKeyPresses.get(NT)) && void 0 !== wT ? wT : 0) + dT)
        }
      }
      setPointerDevice(TT) {
        const wT = TT !== this.pointerDevice;
        return this.pointerDevice = TT, wT
      }
      toProperties() {
        var TT;
        let wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (TT = this.gamesJoined[0]) && void 0 !== TT ? TT : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(wT),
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
        let TT = 0,
          wT = "",
          NT = 0;
        for (const [dT, yT] of this.unboundKeyPresses) TT += yT, (yT > NT || yT === NT && dT < wT) && (wT = dT, NT = yT);
        return {
          unbound_key_presses: TT,
          top_unbound_key: wT
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Dw(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Dw(this.maxPingMs)
        }
      }
      isQuickQuit(TT) {
        var wT;
        if (null === this.firstGame) return !1;
        const NT = null !== (wT = this.firstGame.leftAtMs) && void 0 !== wT ? wT : TT;
        return null !== NT && NT - this.firstGame.joinedAtMs < dT.t
      }
    }
    var uw = NT(414),
      fw = NT(750),
      kw = NT(433),
      Xw = NT(1290),
      Uw = NT(741),
      lw = NT(26),
      bw = NT(2496),
      gw = NT(1711),
      ew = NT(32),
      Lw = NT(1706),
      Ew = NT(1553),
      iw = NT(1878),
      Kw = NT(2865),
      jw = NT(2026),
      Pw = NT(40886),
      qw = NT(40877),
      zw = NT(1627);
    class sw {
      constructor(TT, wT, NT) {
        this.replay = TT, this.quitContext = wT, this.flows = NT, this.errorThrottle = new Rw({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Rw({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (TT => {
            const wT = TT.error;
            this.captureError("error", TT.message, TT.filename ? `${TT.filename}:${TT.lineno}:${TT.colno}` : null, wT instanceof Error ? wT.name : null, (0, qw.c)(TT))
          })), window.addEventListener("unhandledrejection", (TT => {
            const wT = TT.reason;
            this.captureError("unhandled_rejection", wT instanceof Error ? wT.message : String(wT), null, wT instanceof Error ? wT.name : null, (0, qw.c)(TT))
          })), ew.h.subscribe("unrecoverableError", (TT => {
            this.captureError("unrecoverable", TT, null, null, !0)
          })),
          function(TT) {
            var wT, NT;
            if ("undefined" === typeof PerformanceObserver || null === (wT = null === (NT = PerformanceObserver.supportedEntryTypes) || void 0 === NT ? void 0 : NT.includes("long-animation-frame")) || void 0 === wT || !wT) return;
            let dT = null;
            new PerformanceObserver((wT => {
              for (const rT of wT.getEntries()) {
                var NT, yT;
                const wT = rT,
                  xT = !(null !== dT && wT.startTime - dT.endMs < 50) || wT.duration >= 3 * (null !== (NT = null === (yT = dT) || void 0 === yT ? void 0 : yT.durationMs) && void 0 !== NT ? NT : 0);
                dT = {
                  endMs: wT.startTime + wT.duration,
                  durationMs: wT.duration
                }, !document.hidden && wT.duration >= 100 && xT && TT({
                  frameMs: wT.duration,
                  mainThreadMs: (0, zw.m)(wT)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((TT => {
            this.onFrameHitch(TT)
          }))
      }
      attachToRender() {
        var TT;
        if (this.attachedToRender) return;
        const wT = (0, Ew.$)().gameRender();
        if (null === wT) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", wT.renderer]
          ]),
          ...rw()
        });
        const NT = null !== (TT = wT.contextEvents) && void 0 !== TT ? TT : wT.canvas;
        NT.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), NT.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(TT, wT, NT, yT, rT) {
        const xT = DT(wT).slice(0, 300);
        rT && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const YT = this.errorThrottle.allow(`${TT}:${xT}`, Date.now());
        null !== YT && (this.replay.captureClientError(TT, xT, {
          source: NT,
          error_name: yT,
          suppressed_since_last: YT
        }), this.replay.addReplayMarker(dT.q.error, {
          kind: TT,
          message: xT
        }))
      }
      onFrameHitch(TT) {
        let {
          frameMs: wT,
          mainThreadMs: NT
        } = TT;
        const dT = this.flows.stay;
        if (null === dT || null === dT.playableAtMs || performance.now() - dT.playableAtMs < 2e3) return;
        (0, jw.u)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(wT));
        const yT = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== yT && this.replay.capture("frame_hitch", {
          uG: Math.round(wT),
          main_thread_ms: Math.round(NT),
          game_name_with_variation: dT.name,
          suppressed_since_last: yT
        })
      }
    }
    var aw = NT(8880),
      pw = NT(425);
    class nw {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = TT, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === wT ? 1 / 0 : TT.indexOf(wT)
      }
      reach(TT) {
        const wT = this.steps.indexOf(TT);
        if (wT > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, wT), null;
        const NT = wT === this.gateIndex ? Math.max(wT, this.heldIndex) : wT;
        return NT <= this.furthestIndex ? null : (this.furthestIndex = NT, NT)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const vw = {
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
    class Jw {
      constructor(TT) {
        this.threshold = TT, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(TT) {
        const {
          count: wT,
          windowMs: NT
        } = this.threshold;
        if (!this.armed && TT - this.lastAtMs >= NT && (this.armed = !0), this.lastAtMs = TT, !this.armed) return !1;
        for (this.times.push(TT); this.times.length > 0 && TT - this.times[0] >= NT;) this.times.shift();
        return !(this.times.length < wT) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Ow {
      constructor(TT) {
        this.onSignal = TT, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [wT, NT] of Object.entries(vw)) this.bursts.set(wT, new Jw(NT))
      }
      note(TT, wT) {
        if (this.bursts.get(TT).note(wT)) {
          const {
            count: wT,
            windowMs: NT
          } = vw[TT];
          this.signal(TT, wT, NT)
        }
      }
      checkIdle(TT) {
        let {
          nowMs: wT,
          lastInputAtMs: NT,
          pointerLocked: dT,
          playable: yT,
          visible: rT
        } = TT;
        wT - (null !== NT && void 0 !== NT ? NT : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && dT && yT && rT && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = TT && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (TT ? 1 : 0),
          frustration_signals: wT.join(",")
        }
      }
      signal(TT, wT, NT) {
        this.signalCount++, this.seen.includes(TT) || this.seen.push(TT), this.onSignal(TT, wT, NT)
      }
    }
    const Cw = aw.i.indexOf("first_input"),
      Zw = aw.i.indexOf("first_move"),
      Iw = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class tw {
      constructor(TT, wT, NT) {
        this.replay = TT, this.quitContext = wT, this.deps = NT, this.ladder = new nw(aw.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Rw({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.everythingMenu = null, this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new xT(TT), this.frustration = new Ow(((TT, wT, NT) => {
          this.onFrustration(TT, wT, NT)
        })), wT.setFlowProperties((TT => this.quitProperties(TT)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var TT;
        this.reachStep("page_loaded"), ew.h.subscribe("sessionReplayStayOpened", (TT => {
          this.resendStay(TT)
        })), ew.h.subscribe("pointerLockUpdate", (TT => {
          this.pointerLockChanged(TT)
        })), ew.h.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), ew.h.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), ew.h.subscribe("controlsTutorialShown", (TT => {
          this.controlsTutorialShown(TT)
        })), ew.h.subscribe("showShopTouchTutorial", (TT => {
          !1 !== TT && this.controlsTutorialShown("shop")
        })), ew.h.subscribe("appManagerUpdated|openInGameMenuName", (TT => {
          this.inGameMenuChanged(TT)
        })), ew.h.subscribe("appManagerUpdated|openEverythingMenuName", (TT => {
          this.everythingMenuChanged(TT)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (TT = (0, Pw.d)()) || void 0 === TT || TT.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(TT, wT, NT) {
        const dT = NT && wT === this.lastGameName;
        this.lastGameName = wT, this.stopWatchingMoves();
        const yT = {
          name: wT,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new nw(aw.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = yT, this.reachStayStep("joined"), TT >= 2 && !dT && this.reachStep("second_game"), yT
      }
      gamePlayable() {
        const TT = this.currentStay;
        null !== TT && (TT.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const TT = this.currentStay;
        null === TT || null === TT.playableAtMs || TT.ladder.furthestStepIndex >= Cw || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      wm() {
        var TT, wT, NT;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (TT = this.quitContext.getLastInputAtMs()) && void 0 !== TT ? TT : 0, null !== (wT = null === (NT = this.currentStay) || void 0 === NT ? void 0 : NT.playableAtMs) && void 0 !== wT ? wT : 0),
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
      inGameMenuChanged(TT) {
        null !== TT && this.menuOpened(TT, "inventory" === TT ? "first_inventory_open" : null)
      }
      everythingMenuChanged(TT) {
        const wT = null === this.everythingMenu;
        this.everythingMenu = TT, null !== TT && (this.menuOpened(TT, TT === pw.i.SETTINGS ? "first_settings_open" : null), TT === pw.i.SETTINGS && wT && null !== this.currentStay && this.noteFrustration("menu_toggling"))
      }
      pointerLockChanged(TT) {
        TT ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(TT) {
        const wT = `controls_tutorial_${TT}`;
        this.activations.has(wT) || (this.activations.add(wT), this.replay.capture("controls_tutorial_shown", {
          tutorial: TT,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const TT = this.currentStay;
        null !== TT && TT.unboundKeyPresses < aw.m && (TT.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: TT.unboundKeyPresses
        }))
      }
      noteFrustration(TT) {
        this.frustration.note(TT, this.deps.now())
      }
      quitProperties(TT) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(TT),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var TT;
        return {
          furthest_step: null !== (TT = this.ladder.furthest) && void 0 !== TT ? TT : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(TT) {
        null !== this.ladder.reach(TT) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(dT.q.step, {
          step: aw.e.indexOf(TT)
        }))
      }
      resendStay(TT) {
        const wT = this.currentStay;
        var NT;
        null !== wT && wT.name === TT && this.deps.publishStayProgress({
          furthestStep: null !== (NT = wT.ladder.furthest) && void 0 !== NT ? NT : void 0,
          unboundKeyPresses: wT.unboundKeyPresses
        })
      }
      reachStayStep(TT) {
        var wT;
        const NT = null === (wT = this.currentStay) || void 0 === wT ? void 0 : wT.ladder;
        void 0 !== NT && null !== NT.reach(TT) && this.deps.publishStayProgress({
          furthestStep: NT.furthest
        })
      }
      menuOpened(TT, wT) {
        this.replay.capture("menu_opened", {
          menu: TT
        }), null !== wT && this.activate(wT)
      }
      activate(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(TT) || (this.activations.add(TT), this.replay.capture(TT, {
          ...wT,
          ...this.timing()
        }))
      }
      timing() {
        var TT, wT;
        const NT = this.deps.now(),
          dT = null !== (TT = null === (wT = this.currentStay) || void 0 === wT ? void 0 : wT.playableAtMs) && void 0 !== TT ? TT : null;
        return {
          ms_since_page_load: Math.round(NT),
          ms_since_playable: null === dT ? null : Math.round(NT - dT)
        }
      }
      onFrustration(TT, wT, NT) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(dT.q.frustration, {
          signal: aw.h.indexOf(TT)
        });
        const yT = this.frustrationThrottle.allow(TT, Date.now());
        null !== yT && this.replay.capture("frustration_signal", {
          signal: TT,
          count: wT,
          window_ms: NT,
          suppressed_since_last: yT
        })
      }
      watchMoves() {
        var TT, wT;
        if (0 === this.moveSubscriptions.length && (null !== (TT = null === (wT = this.currentStay) || void 0 === wT ? void 0 : wT.ladder.furthestStepIndex) && void 0 !== TT ? TT : 1 / 0) < Zw) {
          const TT = () => {
            this.moved()
          };
          this.moveSubscriptions = [ew.h.subscribe("usedKeyboard", TT), ew.h.subscribe("stickMoved", TT)]
        }
      }
      stopWatchingMoves() {
        for (const TT of this.moveSubscriptions) ew.h.unsubscribe(TT);
        this.moveSubscriptions = []
      }
    }
    const Qw = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Hw = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function TN(TT) {
      var wT;
      return null !== (wT = Hw.find((wT => TT.includes(wT)))) && void 0 !== wT ? wT : "none"
    }

    function wN(TT, wT, NT) {
      return null !== TT && wT - TT < NT
    }
    class NN {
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
      setFlowProperties(TT) {
        this.flowProperties = TT
      }
      noteInput(TT) {
        this.history.lastInputAtMs = TT
      }
      noteHitch(TT) {
        this.history.lastHitchAtMs = TT
      }
      noteDeath(TT) {
        this.history.lastDeathAtMs = TT
      }
      noteError(TT) {
        this.history.lastErrorAtMs = TT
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
      noteAdFinished(TT) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = TT
      }
      noteLoadStep(TT) {
        this.lastLoadStep = TT
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(TT) {
        const wT = function(TT, wT) {
            var NT, dT;
            const yT = [];
            return wN(wT.lastHitchAtMs, TT.nowMs, 15e3) && yT.push("quit_after_hitch"), wN(wT.lastDeathAtMs, TT.nowMs, 15e3) && yT.push("quit_after_death"), TT.loading ? yT.push("quit_during_load") : "page" !== TT.quitFrom || TT.inGame && !TT.menuOpen || yT.push("quit_in_menu"), wN(null !== (NT = wT.lastInputAtMs) && void 0 !== NT ? NT : 0, TT.nowMs, 6e4) || yT.push("quit_idle"), (!0 === wT.adPlaying || wN(null !== (dT = wT.lastAdFinishedAtMs) && void 0 !== dT ? dT : null, TT.nowMs, 3e4)) && yT.push("quit_after_ad"), yT
          }(TT, this.history),
          NT = function(TT, wT) {
            var NT;
            return wN(wT.lastDeathAtMs, TT, 1e4) || wN(null !== (NT = wT.lastErrorAtMs) && void 0 !== NT ? NT : null, TT, 1e4)
          }(TT.nowMs, this.history),
          dT = {
            quit_from: TT.quitFrom,
            in_game: TT.inGame,
            quit_reasons: wT.join(","),
            quit_reason: TN(wT),
            rage_quit: NT,
            ...this.flowProperties(NT)
          };
        var yT;
        wT.includes("quit_during_load") && (dT.last_load_step = null !== (yT = this.lastLoadStep) && void 0 !== yT ? yT : "none");
        null !== TT.gameName && (dT.game_name_with_variation = TT.gameName, dT.game_name = (0, kw._b)(TT.gameName));
        for (const rT of Qw) dT[rT] = wT.includes(rT);
        return {
          reasons: wT,
          properties: dT
        }
      }
    }
    class dN {
      constructor(TT) {
        this.deps = TT, this.quitContext = new NN, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(TT) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", TT)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(TT) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: TT
        })
      }
      gameLeft(TT) {
        const wT = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          NT = this.switching,
          dT = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === TT) return;
        if (NT || (this.loading = !1), wT) return void this.quitContext.forgetGame();
        const yT = this.quitContext.quit({
          quitFrom: "game",
          gameName: TT,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: dT,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), NT ? this.captureSwitch(yT) : this.startPendingQuit(yT)
      }
      gameReplayOpened(TT) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(TT), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: TT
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
      pageHidden(TT) {
        if (this.exited) return;
        this.exited = !0;
        const wT = this.pendingQuit;
        null !== wT && (clearTimeout(wT.timer), this.pendingQuit = null, this.deps.onGameQuit(wT.quit), this.deps.captureOnExit("quit_context", wT.quit.properties, wT.atEpochMs));
        const NT = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          dT = this.quitContext.quit(NT);
        this.inGame && this.deps.onGameQuit(dT), this.deps.captureOnExit("quit_context", {
          ...TT,
          ...dT.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(TT) {
        this.resolvePendingQuitAsSwitch();
        const wT = {
          quit: TT,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === wT && (this.pendingQuit = null, this.deps.onGameQuit(TT), this.deps.capture("quit_context", TT.properties, wT.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = wT
      }
      resolvePendingQuitAsSwitch() {
        const TT = this.pendingQuit;
        null !== TT && (clearTimeout(TT.timer), this.pendingQuit = null, "string" === typeof TT.quit.properties.game_name_with_variation && this.captureSwitch(TT.quit))
      }
      captureSwitch(TT) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: TT.properties.game_name_with_variation,
          from_game_name: TT.properties.game_name,
          after_death: TT.reasons.includes("quit_after_death"),
          after_hitch: TT.reasons.includes("quit_after_hitch")
        })
      }
    }
    var yN = NT(8892);
    class rN {
      constructor(TT) {
        this.replay = TT, this.pointerLockThrottle = new Rw({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(TT) {
        TT.onUnboundKey((TT => {
          this.onUnboundKey(TT)
        })), TT.onPointerLock((TT => {
          const wT = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== wT && this.replay.capture("pointer_lock_changed", {
            locked: TT,
            in_game: "inGame" === lw.b.get("gameState"),
            menu_open: (0, jw.u)(),
            suppressed_since_last: wT
          })
        })), ew.h.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(TT) {
        var wT, NT;
        const dT = (0, Lw.e)().gameNameWithVariation;
        dT !== this.game && (this.flush(!1), this.game = dT);
        const yT = null !== (wT = (0, yN.f)(TT)) && void 0 !== wT ? wT : TT;
        this.counts.set(yT, (null !== (NT = this.counts.get(yT)) && void 0 !== NT ? NT : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(TT) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const wT = (NT = this.counts, [...NT].sort(((TT, wT) => wT[1] - TT[1] || (TT[0] < wT[0] ? -1 : 1))));
        var NT;
        let dT = 0;
        for (const [, rT] of wT) dT += rT;
        const yT = {
          key_counts: Object.fromEntries(wT),
          keys: wT.map((TT => {
            let [wT] = TT;
            return wT
          })).join(","),
          top_key: wT[0][0],
          presses: dT,
          game_name: null === this.game ? null : (0, kw._b)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), TT ? this.replay.captureOnExit("unbound_keys", yT) : this.replay.capture("unbound_keys", yT)
      }
    }
    var xN = NT(714);

    function YN(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = xN.r[TT]) || void 0 === NT ? void 0 : NT.toLowerCase()) && void 0 !== wT ? wT : String(TT)
    }
    class GN {
      constructor(TT, wT) {
        this.replay = TT, this.quitContext = wT, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(TT) {
        if (this.steps.has(TT)) return;
        const wT = performance.now();
        this.steps.set(TT, wT);
        const NT = YN(TT);
        this.quitContext.noteLoadStep(NT), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: NT,
          step_number: TT,
          ms_since_page_load: Math.round(wT),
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
        let TT = null,
          wT = null;
        for (const [dT, yT] of [...this.steps].sort(((TT, wT) => TT[1] - wT[1]))) null !== wT && (null === TT || yT - wT > TT.ms) && (TT = {
          step: dT,
          ms: yT - wT
        }), wT = yT;
        const NT = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: NT,
          slowest_load_step: null === TT ? null : YN(TT.step),
          slowest_load_step_ms: null === TT ? null : Math.round(TT.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var oN = NT(768);
    class VN {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(TT) {
        if (this.events++, 0 !== TT.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: wT,
            deltaY: NT
          } = TT;
          0 === wT || 0 === NT || TT.shiftKey || this.diagonals++, 0 !== NT && this.addPixelStep(Math.abs(NT))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(TT) {
        this.pixelEvents++, 0 === this.notch && TT >= 10 && (this.notch = TT), (TT >= 2 && TT === this.previousDelta || this.isWholeNotches(TT)) && this.mouseLikeEvents++, this.previousDelta = TT
      }
      isWholeNotches(TT) {
        if (0 === this.notch || TT < 10) return !1;
        const wT = TT > this.notch ? TT / this.notch : this.notch / TT;
        return Math.abs(wT - Math.round(wT)) < .02
      }
      decide() {
        const TT = this.pixelEvents >= 20,
          wT = this.sawPinchGesture || this.diagonals > 0,
          NT = this.sawPinchGesture || this.diagonals >= 3 || TT && this.mouseLikeEvents <= .3 * this.pixelEvents,
          dT = this.lineEvents >= 3 || TT && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return NT && this.lineEvents > 0 || dT && wT ? "unknown" : NT ? "touchpad" : dT ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class hN {
      constructor(TT) {
        this.replay = TT, this.classifier = new VN, this.listening = new AbortController
      }
      start() {
        const TT = (0, oN.d)();
        if ("touchOnly" === TT) return;
        const wT = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (TT => {
          this.settle(this.classifier.addWheel(TT))
        }), wT), "mouseOnly" === TT && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), wT)
      }
      settle(TT) {
        null !== TT && (this.listening.abort(), this.replay.setPointerDevice(TT))
      }
    }
    const mN = ["keydown", "pointerdown", "touchstart"];

    function WN() {
      return performance.getEntriesByType("navigation")[0]
    }
    class BN {
      constructor(TT) {
        this.replay = TT, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(TT) {
            var wT;
            let NT = !1;
            const dT = (wT, dT, yT) => {
              NT || (NT = !0, TT(wT, dT, yT))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (wT = PerformanceObserver.supportedEntryTypes) && void 0 !== wT && wT.includes("first-input")) {
              const TT = new PerformanceObserver((wT => {
                const [NT] = wT.getEntries();
                TT.disconnect(), dT(NT.name, NT.startTime, !0)
              }));
              return void TT.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const yT = new AbortController,
              rT = TT => {
                yT.abort(), dT(TT.type, TT.timeStamp, !1)
              };
            for (const xT of mN) window.addEventListener(xT, rT, {
              capture: !0,
              passive: !0,
              signal: yT.signal
            })
          }(((TT, wT, NT) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", TT],
              ["ms_since_page_load", Math.round(wT)],
              ["buffered", NT]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(TT, wT) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", TT],
          ["ms_since_playable", Math.round(performance.now() - wT)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const TT = WN(),
          wT = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: TT ? Math.round(TT.responseStart) : null,
          first_contentful_paint_ms: wT ? Math.round(wT.startTime) : null,
          dom_content_loaded_ms: null !== TT && void 0 !== TT && TT.domContentLoadedEventEnd ? Math.round(TT.domContentLoadedEventEnd) : null,
          transfer_kb: TT ? Math.round(TT.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const NT = () => {
          var TT, wT;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (TT = null === (wT = WN()) || void 0 === wT ? void 0 : wT.loadEventStart) && void 0 !== TT ? TT : performance.now())
          })
        };
        "complete" === document.readyState ? NT() : window.addEventListener("load", NT, {
          once: !0
        })
      }
    }
    class FN {
      constructor(TT, wT) {
        this.replay = TT, this.quitContext = wT, this.settings = lw.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        ew.h.subscribe("purchaseStarted", (TT => {
          let {
            product: wT
          } = TT;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: wT
          })
        })), ew.h.subscribe("purchaseEnded", (TT => {
          let {
            outcome: wT
          } = TT;
          this.replay.capture("purchase_ended", {
            outcome: wT
          })
        })), ew.h.subscribe("adRequested", (TT => {
          let {
            adKind: wT,
            provider: NT
          } = TT;
          this.adRequest = {
            adKind: wT,
            provider: NT,
            atMs: performance.now()
          }
        })), ew.h.subscribe("appManagerUpdated|soundOnFromAd", (TT => {
          TT && null !== this.playingAd ? this.onAdFinished() : TT || null !== this.playingAd || this.onAdStarted()
        })), ew.h.subscribe("appManagerUpdated|clientEscMenuOptions", (TT => {
          lw.b.isApplyingDefaults ? this.settings = TT : this.onSettingsChanged(TT)
        }))
      }
      onAdStarted() {
        var TT, wT;
        const NT = performance.now(),
          dT = null !== this.adRequest && NT - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (TT = null === dT || void 0 === dT ? void 0 : dT.adKind) && void 0 !== TT ? TT : "unknown",
          provider: null !== (wT = null === dT || void 0 === dT ? void 0 : dT.provider) && void 0 !== wT ? wT : null,
          startedAtMs: NT
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, NT))
      }
      onAdFinished() {
        const TT = performance.now(),
          wT = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(TT), this.replay.capture("ad_finished", {
          ...this.adProperties(wT, TT),
          ad_ms: Math.round(TT - wT.startedAtMs)
        })
      }
      adProperties(TT, wT) {
        return {
          ad_kind: TT.ad_kind,
          provider: TT.provider,
          minutes_since_page_load: Math.floor(wT / 6e4),
          in_game: "inGame" === lw.b.get("gameState")
        }
      }
      onSettingsChanged(TT) {
        Object.assign(this.pendingSettings, function(TT, wT) {
          const NT = {};
          for (const dT of Object.keys(wT)) TT[dT] !== wT[dT] && (NT[dT] = wT[dT]);
          return NT
        }(this.settings, TT)), this.settings = TT, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function RN(TT) {
      switch ((0, uw.o)(TT)) {
        case fw.b.DISCORD_GUILD:
          return "discord_guild";
        case fw.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, uw.z)(TT) ? "public" : "private"
      }
    }
    class SN {
      constructor(TT) {
        this.replay = TT, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new BN(TT), this.leaves = new dN({
          capture: (wT, NT, dT) => {
            void 0 === dT ? TT.capture(wT, NT) : TT.captureAt(wT, NT, dT)
          },
          captureOnExit: (wT, NT, dT) => {
            TT.captureOnExit(wT, NT, dT)
          },
          onGameQuit: TT => {
            let {
              reasons: wT,
              properties: NT
            } = TT;
            const dT = NT.game_name_with_variation;
            ew.h.Xh("sessionReplayGameQuit", {
              reasons: wT,
              gameName: "string" === typeof dT ? dT : null
            })
          },
          isMenuOpen: jw.u,
          isJoinAbandoned: Kw.h,
          now: () => performance.now()
        }), this.joinLoad = new GN(TT, this.leaves.quitContext), this.flows = function(TT, wT) {
          return new tw(TT, wT, {
            now: () => performance.now(),
            isTouchScreen: () => lw.b.get("isTouchScreen"),
            getInputDevice: () => lw.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: TT => {
              ew.h.Xh("sessionReplayStayProgress", TT)
            }
          })
        }(TT, this.leaves.quitContext), this.health = new sw(TT, this.leaves.quitContext, this.flows)
      }
      start() {
        const TT = (0, Pw.d)(),
          wT = new rN(this.replay);
        null !== TT && wT.start(TT), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const NT = lw.b.get("gameState");
        "inGame" === NT ? this.joinConnectedGame() : "loadingScreen" !== NT && "findingLobby" !== NT || this.leaves.joinStarted(), this.subscribeToGameFlow(), new FN(this.replay, this.leaves.quitContext).start(), new hN(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Ew.T)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.rM()
        }), 1e3), window.addEventListener("pagehide", (() => {
          wT.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (TT => {
          TT.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const TT = TT => {
          var wT, NT;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(TT.timeStamp), this.flows.input();
          const dT = null !== (wT = null === (NT = this.flows.stay) || void 0 === NT ? void 0 : NT.playableAtMs) && void 0 !== wT ? wT : null;
          this.pageEvents.firstInGameInputSent || null === dT || this.pageEvents.onFirstInGameInput(TT.type, dT)
        };
        for (const wT of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(wT, TT, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        ew.h.subscribe("joinedGame", (TT => {
          let {
            gameNameWithVariation: wT,
            lobbyName: NT
          } = TT;
          (0, Kw.h)() || this.onJoinedGame(wT, NT)
        })), ew.h.subscribe("leaveGame", (() => {
          var TT, wT;
          const NT = null !== (TT = null === (wT = this.flows.stay) || void 0 === wT ? void 0 : wT.name) && void 0 !== TT ? TT : null;
          this.onLeftGame(), this.leaves.gameLeft(NT)
        })), ew.h.subscribe("replayViewer|replayLoaded", (() => {
          const TT = this.flows.stay;
          null !== TT && (this.onLeftGame(), this.leaves.gameReplayOpened(TT.name))
        })), ew.h.subscribe("matchmakeAndPlayStepCompleted", (TT => {
          let {
            step: wT
          } = TT;
          this.joinLoad.stepCompleted(wT)
        })), ew.h.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), ew.h.subscribe("joinFailed", (TT => {
          let {
            step: wT,
            severity: NT
          } = TT;
          this.leaves.joinFailed({
            step: wT,
            severity: NT,
            game_name_with_variation: (0, Lw.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), ew.h.subscribe("kickedForAfk", (() => {
          var TT, wT;
          this.leaves.kickedForAfk(null !== (TT = null === (wT = this.flows.stay) || void 0 === wT ? void 0 : wT.name) && void 0 !== TT ? TT : null)
        })), ew.h.subscribe("unwantedLeftGame", (TT => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: TT.reason,
            can_reconnect: TT.canReconnect,
            automatically_reconnect: TT.automaticallyReconnect,
            requires_refresh: TT.requiresRefresh
          })
        })), ew.h.subscribe("appManagerUpdated|gameState", (TT => {
          "loadingScreen" === TT ? this.leaves.joinStarted() : "findingLobby" === TT ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: lw.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === TT ? this.onPlayable() : "landingPage" === TT && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), ew.h.subscribe("appManagerUpdated|gameEntrySource", (TT => {
          "autoReconnect" !== TT && "manualReconnect" !== TT || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === TT
          })
        })), ew.h.subscribe("sessionReplayPlayerKill", (TT => {
          let {
            killstreak: wT
          } = TT;
          this.replay.capture("player_kill", {
            killstreak: wT
          })
        }))
      }
      onPlayable() {
        (0, Kw.h)() || (0, Lw.i)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Lw.i)()) return;
        const {
          gameNameWithVariation: TT,
          lobbyName: wT
        } = (0, Lw.e)();
        null !== TT && null !== wT ? this.onJoinedGame(TT, wT) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(TT, wT) {
        this.replay.takeFullSnapshot();
        const NT = (0, uw.z)(wT),
          dT = lw.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, TT, "autoReconnect" === dT || "manualReconnect" === dT), "inGame" === lw.b.get("gameState") && this.flows.gamePlayable();
        const yT = iw.clientSidePartyStateManager.getPartyInformation(),
          rT = {
            game_name: (0, kw._b)(TT),
            game_name_with_variation: TT,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Xw.e)(TT, NT),
            is_custom_game: (0, Uw.l)(TT),
            lobby_type: RN(wT),
            in_party: null !== yT,
            party_size: null === yT ? 0 : yT.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(TT, rT), this.replay.capture("game_joined", {
          ...rT,
          entry_source: dT
        }), this.replay.capture("$screen", {
          $screen_name: rT.is_custom_game ? `custom: ${rT.game_analytics_id}` : rT.game_name
        }), this.subscribeToDeaths(TT)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const TT = this.flows.stay;
        null !== TT && (this.replay.capture("game_left", {
          game_name_with_variation: TT.name,
          duration_ms: Date.now() - TT.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(TT) {
        this.unsubscribeDeaths();
        let wT = !0;
        this.unsubscribeDeaths = bw.gameBridge.subscribe("localPlayerAliveSet", (NT => {
          const yT = wT && !NT;
          if (wT = NT, yT) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [wT, NT, yT] = bw.gameBridge.lookup("localPos", null), rT = {
              x: Math.round(wT),
              y: Math.round(NT),
              z: Math.round(yT)
            }, xT = this.flows.stay, YT = null === xT ? {} : {
              death_number: ++xT.deaths,
              seconds_since_join: Math.round((Date.now() - xT.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...rT,
              game_name_with_variation: TT,
              ...YT
            }), this.replay.addReplayMarker(dT.q.death, rT)
          }
        }))
      }
      rM() {
        this.health.attachToRender();
        const TT = performance.now(),
          wT = TT - this.lastTickMs,
          NT = wT <= 5e3,
          yT = this.flows.stay;
        if (null !== yT && null !== yT.playableAtMs && !document.hidden && NT && yT.visiblePlayedMs < 6e4 && (yT.visiblePlayedMs += wT, yT.visiblePlayedMs >= 6e4)) {
          const wT = Math.round(TT);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: yT.name,
            ms_since_page_load: wT,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: wT
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.wm();
        const rT = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(rT && NT && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / wT : null);
        const xT = rT ? (0, gw.h)() : null;
        var YT;
        (null !== xT && this.replay.addPingSample(xT), this.framesThisTick = 0, this.lastTickMs = TT, this.ticks++, this.ticks % 2 === 0) && (rT && (this.inputSinceActiveMarker || !0 === (null === (YT = (0, Pw.d)()) || void 0 === YT ? void 0 : YT.isHeld())) && this.replay.addReplayMarker(dT.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var AN = NT(40833),
      DN = NT(1444),
      MN = NT(1424),
      uN = NT(40841),
      fN = NT(40933);

    function kN(TT) {
      return TT.map((TT => {
        let {
          event: wT
        } = TT;
        return wT.uuid
      }))
    }

    function XN(TT) {
      return TT.length + 64
    }
    async function UN() {
      return new Response("{}")
    }

    function lN(TT, wT, NT, dT) {
      return uN.i.fetch(TT, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: wT,
        signal: (0, DN.t)(3e4)
      }, NT, void 0, dT)
    }
    class bN {
      constructor(TT) {
        var wT, NT, dT, yT;
        let rT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = TT, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (wT = rT.url) && void 0 !== wT ? wT : `${MN.clientSideServerUrls.indexUrl}${AN.p}`, this.post = null !== (NT = rT.post) && void 0 !== NT ? NT : lN, this.isHidden = null !== (dT = rT.isHidden) && void 0 !== dT ? dT : () => "hidden" === document.visibilityState, this.journal = null !== (yT = rT.journal) && void 0 !== yT ? yT : null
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
      add(TT) {
        var wT;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const NT = function(TT) {
            const wT = {
              ...TT.properties
            };
            return void 0 !== TT.$set && (wT.$set = {
              ...TT.properties.$set,
              ...TT.$set
            }), void 0 !== TT.$set_once && (wT.$set_once = {
              ...TT.$set_once,
              ...TT.properties.$set_once
            }), void 0 !== TT.$unset && (wT.$unset = TT.$unset), {
              uuid: TT.uuid,
              event: TT.event,
              timestampMs: TT.timestamp.getTime(),
              properties: JSON.stringify(wT)
            }
          }(TT),
          dT = (0, uN.k)(JSON.stringify(NT));
        NT.properties.length > AN.l || NT.event.length > AN.h || XN(this.uploadToken) + dT > AN.c ? console.warn(`Session replay timeline event ${NT.event.slice(0,AN.h)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: NT,
          bytes: dT,
          attempts: 0
        }), null === (wT = this.journal) || void 0 === wT || wT.timelineQueued(NT), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((TT, wT) => TT.event.timestampMs - wT.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const TT = this.takeBatch();
          this.refusedTokens.has(TT.uploadToken) ? this.settle(TT, TT.events) : this.send(TT, this.unloading || this.isHidden())
        }
      }
      settle(TT, wT) {
        var NT;
        TT.journalled && wT.length > 0 && (null === (NT = this.journal) || void 0 === NT || NT.timelineSettled(kN(wT)))
      }
      rejournal(TT, wT) {
        if (!TT.journalled) {
          TT.journalled = !0;
          for (const {
              event: TT
            }
            of wT) {
            var NT;
            null === (NT = this.journal) || void 0 === NT || NT.timelineQueued(TT)
          }
        }
      }
      trimToCap() {
        var TT;
        let wT = this.retries.length + this.queue.length - 1e3;
        if (wT <= 0) return void(this.overflowWarned = !1);
        const NT = Math.min(wT, this.retries.length),
          dT = this.retries.splice(0, NT);
        wT -= NT, dT.push(...this.queue.splice(0, wT)), null === (TT = this.journal) || void 0 === TT || TT.timelineSettled(kN(dT)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const TT = this.queue.shift(),
          wT = [TT];
        let NT = XN(TT.uploadToken) + TT.bytes;
        for (; this.queue.length > 0 && wT.length < AN.f && this.queue[0].uploadToken === TT.uploadToken && NT + this.queue[0].bytes <= 32768;) {
          const TT = this.queue.shift();
          wT.push(TT), NT += TT.bytes
        }
        return {
          uploadToken: TT.uploadToken,
          events: wT,
          journalled: !0
        }
      }
      async send(TT, wT) {
        const NT = await this.sendOnce(TT, wT ? wT => {
          wT ? (this.settle(TT, TT.events), TT.journalled = !1) : this.rejournal(TT, TT.events)
        } : void 0);
        if ("refused" === NT && this.refusedTokens.add(TT.uploadToken), "retryLater" !== NT) return void this.settle(TT, TT.events);
        const dT = [],
          yT = [];
        for (const rT of TT.events)(++rT.attempts < 3 ? dT : yT).push(rT);
        yT.length > 0 && (this.settle(TT, yT), console.error(`Session replay timeline: dropped ${yT.length} events after 3 attempts.`)), this.rejournal(TT, dT), this.retries.push(...dT), this.trimToCap()
      }
      async sendOnce(TT, wT) {
        const NT = {
            uploadToken: TT.uploadToken,
            sentAtMs: Date.now(),
            events: TT.events.map((TT => TT.event))
          },
          dT = JSON.stringify(NT);
        let yT, rT;
        try {
          yT = await this.post(this.url, dT, (0, uN.k)(dT), wT), rT = await (0, fN.i)(yT)
        } catch (xT) {
          return console.warn("Session replay timeline upload failed.", xT), "retryLater"
        }
        return "dropped" === rT.outcome ? console.error(`Session replay timeline upload failed with ${yT.status}; dropped ${TT.events.length} events.`) : "refused" === rT.outcome && console.warn(`Session replay timeline refused: ${rT.reason}; dropping this recording's events.`), rT.outcome
      }
    }
    var gN = NT(40817),
      eN = NT(6768),
      LN = NT(1561);
    class EN {
      constructor(TT) {
        var wT;
        this.tags = new Mw, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new xT(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: NT
        } = TT;
        this.onDomBatch = TT.onDomBatch;
        const YT = null !== TT.onDomBatch;
        YT && this.patchRecorder(), this.timeline = new bN(NT.uploadToken, TT.dryRun ? {
            post: UN
          } : {
            journal: TT.timelineJournal
          }), this.timeline.start(),
          function(TT) {
            const wT = {
                supportedCompression: [yT.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              NT = window;
            NT._POSTHOG_REMOTE_CONFIG = {
              ...NT._POSTHOG_REMOTE_CONFIG,
              [TT]: {
                config: wT
              }
            }
          }(TT.posthog.projectApiKey), yT.f.init(TT.posthog.projectApiKey, qT({
            apiHost: TT.posthog.apiHost,
            recordingId: NT.recordingId,
            recordDom: YT,
            ownOrigins: [window.location.origin, new URL(MN.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: NT.anonymised,
            showsChat: (0, dT.D)(NT),
            allowAutomatedBrowsers: (0, eN.e)((0, eN.j)(), !1),
            onTimelineEvent: TT => {
              this.timeline.add(TT), "$pageview" === TT.event && TT.properties.$current_url && this.addReplayMarker("$pageview", {
                href: TT.properties.$current_url
              })
            },
            onDomBatch: TT => {
              this.takeDomBatch(TT)
            }
          })), YT && yT.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = NT.recordingId, yT.f.onSessionId((TT => {
            TT !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${TT} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(TT, wT) {
            const {
              recording: NT
            } = TT, dT = {
              ...NT.tags,
              site_used: ow.siteUsed,
              subsite_used: null !== ow.subsiteUsed && void 0 !== ow.subsiteUsed ? ow.subsiteUsed : "",
              is_iframed: ow.isIframed,
              entry_path: location.pathname,
              ...Vw(),
              ...mw(NT, wT),
              client_build: Gw.c
            };
            yT.f.register(dT), null !== TT.videoStatus && yT.f.register({
              replay_video_status: TT.videoStatus
            }), yT.f.setPersonProperties(dT, {
              ...Ww("initial_", dT),
              ...hw(NT)
            })
          }(TT, YT), new Yw(this).start(),
          function(TT) {
            if (TT) return;
            const wT = TT => {
                yT.f.register({
                  replay_visit_key: (0, Fw.f)(TT)
                })
              },
              NT = (0, Bw.peekVisitSessionId)();
            null !== NT && wT(NT), (0, Bw.onVisitStarted)(wT)
          }(NT.anonymised), this.fpsMonitor = new rT.e({
            onEpisodeStarted: TT => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(TT)
              }), ew.h.Xh("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: TT => {
              this.capture("low_fps_episode", {
                duration_ms: TT.durationMs,
                min_fps: TT.minFps,
                avg_fps: TT.avgFps
              }), ew.h.Xh("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Aw({
            dashboardHost: null !== (wT = TT.posthog.dashboardHost) && void 0 !== wT ? wT : TT.posthog.apiHost,
            recordingId: NT.recordingId,
            getSessionId: () => yT.f.get_session_id(),
            domRecorded: YT,
            captureError: (TT, wT) => {
              this.captureClientError("logged", TT, wT)
            }
          }), (0, LN.annotateLoggedErrors)(((TT, wT) => this.errorLogLink.annotate(TT, wT))), new SN(this).start()
      }
      capture(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        yT.f.capture(TT, wT)
      }
      captureAt(TT, wT, NT) {
        yT.f.capture(TT, wT, {
          timestamp: new Date(NT)
        })
      }
      captureOnExit(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        yT.f.capture(TT, wT, {
          timestamp: new Date(NT)
        })
      }
      captureClientError(TT, wT, NT) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: TT,
          message: DT(wT).slice(0, 300),
          source: null,
          error_name: null,
          ...NT
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const TT = performance.now() + 1500,
          wT = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= TT) && clearInterval(wT)
          }), 100)
      }
      setVideoStatus(TT, wT) {
        yT.f.register({
          replay_video_status: TT
        });
        const NT = "stopped_cellular" === TT ? "cellular" : "stopped_error" === TT ? "error" : null;
        null !== NT ? (this.capture("replay_video_stopped", {
          reason: NT,
          detail: null === wT ? null : DT(wT).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: NT
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(TT, wT) {
        this.heldMarkers.add(dT.q.videoPaused, {
          paused: TT,
          grabMs: Math.round(10 * wT) / 10
        })
      }
      stopDomRecording() {
        yT.f.stopSessionRecording(), yT.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), yT.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(TT) {
        null !== this.onDomBatch ? this.onDomBatch(TT) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var TT;
        return !(null === (TT = yT.f.sessionRecording) || void 0 === TT || !TT.started) && (zT().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const TT = zT().rrwebPlugins,
            wT = TT.getRecordConsolePlugin;
          TT.getRecordConsolePlugin = () => wT({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const TT = zT().rrweb.record,
          wT = TT.takeFullSnapshot;
        TT.takeFullSnapshot = TT => {
          wT(TT), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(dT.q.clock, {
          epochMs: (0, gN.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(TT, wT) {
        this.clockMarked && TT % wT !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(TT) {
        var wT, NT;
        let dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || yT.f.sessionRecordingStarted()) && null !== (wT = null === (NT = yT.f.sessionRecording) || void 0 === NT ? void 0 : NT.tryAddCustomEvent(TT, dT)) && void 0 !== wT && wT
      }
      gameJoined(TT, wT) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(wT), yT.f.register(wT), this.firstGameJoined || (this.firstGameJoined = !0, yT.f.setPersonProperties(void 0, {
          first_game_ever: wT.game_name,
          first_game_ever_with_variation: wT.game_name_with_variation,
          first_game_ever_analytics_id: wT.game_analytics_id
        })), this.tags.gameJoined(TT, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(TT) {
        this.tags.setFlag(TT) && this.updateTags()
      }
      addHitch(TT) {
        this.tags.addHitch(TT) && this.updateTags()
      }
      setSessionProperties(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        yT.f.register(TT), wT && yT.f.setPersonProperties(TT)
      }
      addPingSample(TT) {
        this.tags.addPingSample(TT) && this.updateTags()
      }
      addFpsSample(TT) {
        this.fpsMonitor.addSample(TT, Date.now());
        const wT = this.fpsMonitor.getTags();
        null !== wT && (this.tags.setFpsTags(wT), this.updateTags())
      }
      addUnboundKeyPresses(TT) {
        this.tags.addUnboundKeyPresses(TT), this.updateTags()
      }
      setPointerDevice(TT) {
        this.tags.setPointerDevice(TT) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const TT = this.tags.toProperties(),
          wT = JSON.stringify(TT);
        wT !== this.lastTagsJson && (this.lastTagsJson = wT, yT.f.register(TT), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, yT.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const TT of this.gameContextKeys) yT.f.unregister(TT);
        this.gameContextKeys = []
      }
    }
  },
  40817: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    const dT = 20;
    let yT = Date.now() - performance.now();

    function rT() {
      const TT = performance.now(),
        wT = Date.now();
      return Math.abs(wT - (TT + yT)) > dT && (yT = wT - TT), TT + yT
    }
  },
  40841: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      i: () => xT,
      k: () => rT
    });
    var dT = NT(2097);
    const yT = 32768;

    function rT(TT) {
      return (new TextEncoder).encode(TT).byteLength
    }
    const xT = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(TT, wT, NT, yT, rT) {
        if (this.inFlightBytes + NT > 49152) return await fetch(TT, wT);
        this.inFlightBytes += NT, this.countLabel(yT, 1), null === rT || void 0 === rT || rT(!0);
        const xT = () => {
          this.inFlightBytes -= NT, this.countLabel(yT, -1)
        };
        let YT;
        try {
          YT = await fetch(TT, {
            ...wT,
            keepalive: !0
          })
        } catch (oT) {
          var GT;
          if (xT(), null !== (GT = wT.signal) && void 0 !== GT && GT.aborted || (0, dT.e)()) throw oT;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", oT), null === rT || void 0 === rT || rT(!1), await fetch(TT, wT)
        }
        return xT(), YT
      }
      isInFlight(TT) {
        var wT;
        return (null !== (wT = this.inFlightLabels.get(TT)) && void 0 !== wT ? wT : 0) > 0
      }
      sendBeacon(TT, wT) {
        const NT = rT(wT);
        return !(this.inFlightBytes + NT > 57344) && this.beaconSent(navigator.sendBeacon(TT, new Blob([wT], {
          type: "text/plain"
        })), NT)
      }
      sendUploadBeacon(TT, wT, NT) {
        return !(this.inFlightBytes + NT > 40960) && this.beaconSent(navigator.sendBeacon(TT, wT), NT)
      }
      countLabel(TT, wT) {
        var NT;
        void 0 !== TT && this.inFlightLabels.set(TT, (null !== (NT = this.inFlightLabels.get(TT)) && void 0 !== NT ? NT : 0) + wT)
      }
      beaconSent(TT, wT) {
        return TT && (this.inFlightBytes += wT, setTimeout((() => {
          this.inFlightBytes -= wT
        }), 1e4)), TT
      }
    }
  },
  40933: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      i: () => YT,
      l: () => xT
    });
    var dT = NT(40841),
      yT = NT(1444);
    const rT = 3e4;

    function xT(TT, wT, NT, yT) {
      const rT = (0, dT.k)(JSON.stringify({
          uploadToken: TT,
          sentAtMs: yT,
          events: []
        })),
        xT = [];
      let YT = [],
        GT = rT;
      for (const oT of wT) {
        const wT = (0, dT.k)(JSON.stringify(oT)) + 1;
        YT.length > 0 && (YT.length >= NT.maxEvents || GT + wT > NT.maxBodyBytes) && (xT.push({
          uploadToken: TT,
          sentAtMs: yT,
          events: YT
        }), YT = [], GT = rT), YT.push(oT), GT += wT
      }
      return YT.length > 0 && xT.push({
        uploadToken: TT,
        sentAtMs: yT,
        events: YT
      }), xT
    }
    async function YT(TT) {
      if (!TT.ok) return {
        outcome: 408 === TT.status || 429 === TT.status || TT.status >= 500 ? "retryLater" : "dropped"
      };
      const wT = await TT.json();
      return "rejected" in wT ? {
        outcome: wT.retryable ? "retryLater" : "refused",
        reason: wT.reason
      } : {
        outcome: "sent"
      }
    }
    async function GT(TT, wT, NT) {
      const dT = (0, yT.t)(rT);
      try {
        const rT = await fetch(TT, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(wT),
            signal: void 0 === NT ? dT : (0, yT.j)([dT, NT])
          }),
          {
            outcome: xT,
            reason: GT
          } = await YT(rT);
        return "refused" === xT || "dropped" === xT ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==GT&&void 0!==GT?GT:rT.status}`), xT) : "sent" === xT ? "uploaded" : "retryLater"
      } catch (xT) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", xT), "retryLater"
      }
    }
  },
  9137: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    let dT = null;

    function yT() {
      return dT ??= (async () => {
        try {
          const TT = navigator.userAgentData;
          return void 0 === TT ? "none (the browser has none)" : await TT.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (TT) {
          return `failed (${String(TT)})`
        }
      })(), dT
    }
  },
  40833: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT,
      f: () => rT,
      h: () => xT,
      l: () => YT,
      p: () => dT
    });
    const dT = "/index/replay/timeline",
      yT = 102400,
      rT = 100,
      xT = 64,
      YT = 32768
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);