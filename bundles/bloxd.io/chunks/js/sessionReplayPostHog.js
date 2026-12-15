export const id = 72;
export const ids = [72];
export const modules = {
  9612: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => jD,
      j: () => dD,
      k: () => xD,
      o: () => uD
    });
    var kD = FD(1037);
    const sD = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      UD = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function xD(DD) {
      if ("ios" === DD.os) return function(DD) {
        if (null !== DD.appIosVersion) return {
          version: DD.appIosVersion,
          source: "ios_app"
        };
        const JD = (0, kD.f)(DD.userAgent);
        if (null !== JD) return {
          version: JD,
          source: "in_app_browser"
        };
        const {
          browser: FD,
          os: sD
        } = DD.agent;
        if ("Safari" === FD.name && FD.version) return {
          version: FD.version,
          source: "safari"
        };
        const UD = sD.version;
        if ("iOS" !== sD.name || !UD) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [xD, dD = 0] = UD.split(".").map(Number);
        return xD < 18 || 18 === xD && dD < 6 ? {
          version: UD,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${UD}, frozen from iOS 26`
        }
      }(DD);
      const JD = DD.hintsPlatformVersion;
      if (JD) return {
        version: JD,
        source: "client_hints"
      };
      const FD = DD.agent.os.version;
      return FD ? {
        version: FD,
        source: sD.has(FD) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function dD(DD) {
      const JD = xD(DD);
      if ("none" === JD.source) return JD.why ? `? (${JD.why})` : "?";
      const FD = "client_hints" === JD.source && "windows" === DD.os ? `${uD(JD.version)}, ` : "";
      return `${JD.version} (${FD}${UD[JD.source]})`
    }

    function uD(DD) {
      const JD = parseInt(DD, 10);
      return JD >= 13 ? "Windows 11" : JD >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function pD(DD) {
      var JD;
      return (null !== (JD = DD.fullVersionList) && void 0 !== JD ? JD : []).filter((DD => {
        let {
          brand: JD
        } = DD;
        return !/not.a.brand/i.test(JD)
      }))
    }

    function zD(DD) {
      var JD;
      const FD = pD(DD),
        kD = null !== (JD = FD.find((DD => {
          let {
            brand: JD
          } = DD;
          return "Chromium" !== JD
        }))) && void 0 !== JD ? JD : FD[0];
      return null !== kD && void 0 !== kD ? kD : null
    }

    function jD(DD) {
      const JD = pD(DD).map((DD => {
        let {
          brand: JD,
          version: FD
        } = DD;
        return `${JD} ${FD}`
      }));
      return `${DD.platform} ${DD.platformVersion||"?"}, ${JD.join(", ")||"?"}, ${DD.architecture||"?"} ${DD.bitness||"?"}-bit, model ${DD.model||"?"}, mobile ${DD.mobile}`
    }
  },
  42612: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      ReplayPostHog: () => YF
    });
    var kD = FD(5495),
      sD = FD(42615),
      UD = FD(42604);
    class xD {
      constructor(DD) {
        this.replay = DD, this.unsent = []
      }
      add(DD, JD) {
        this.unsent.push({
          tag: DD,
          payload: JD
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const dD = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      uD = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      pD = "redacted",
      zD = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      jD = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      tD = /\/play\//i,
      eD = /lobby|party/i;

    function yD(DD) {
      try {
        return decodeURIComponent(DD)
      } catch {
        return null
      }
    }

    function hD(DD) {
      const JD = DD.includes("%") ? yD(DD) : null;
      if (null === JD || JD === DD) return DD;
      let FD = rD(`?${JD}`).slice(1);
      return FD === JD && (FD = hD(JD)), FD === JD ? DD : encodeURIComponent(FD)
    }

    function rD(DD) {
      return DD.includes("=") || tD.test(DD) ? DD.replace(zD, ((DD, JD, FD, kD) => {
        var sD;
        const UD = (null !== (sD = yD(FD)) && void 0 !== sD ? sD : FD).toLowerCase();
        if (dD.has(UD)) return `${JD}${FD}=${pD}`;
        if (uD.has(UD) && "" !== kD) return `${JD}${FD}=<masked>`;
        const xD = hD(kD);
        return xD === kD ? DD : `${JD}${FD}=${xD}`
      })).replace(jD, `$1${pD}`) : DD
    }
    const GD = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function BD(DD, JD) {
      return GD.has(DD.toLowerCase()) ? rD(JD) : JD
    }

    function LD(DD) {
      return eD.test(DD) ? pD : rD(DD)
    }

    function SD(DD) {
      if (DD)
        for (const [JD, FD] of Object.entries(DD)) "string" === typeof FD && (DD[JD] = rD(FD))
    }

    function fD(DD) {
      var JD;
      Array.isArray(DD.payload) && (DD.payload = (JD = DD.payload).some((DD => "string" === typeof DD && eD.test(DD))) ? [JSON.stringify(pD)] : JD.map((DD => "string" === typeof DD ? rD(DD) : DD))), Array.isArray(DD.trace) && (DD.trace = DD.trace.map((DD => "string" === typeof DD ? rD(DD) : DD)))
    }

    function nD(DD) {
      if (null === DD) return null;
      const JD = DD.properties.$snapshot_data;
      return SD(DD.properties), SD(DD.properties.$set), SD(DD.properties.$set_once), SD(DD.$set), SD(DD.$set_once),
        function(DD) {
          if (Array.isArray(DD))
            for (const JD of DD) {
              const DD = null === JD || void 0 === JD ? void 0 : JD.data;
              if (!DD || "object" !== typeof DD) continue;
              "string" === typeof DD.href && (DD.href = rD(DD.href));
              const FD = DD.payload;
              FD && "object" === typeof FD && (JD.type === kD.b.Plugin && "string" === typeof DD.plugin && DD.plugin.includes("console") ? fD(FD) : SD(FD))
            }
        }(JD), DD
    }
    const qD = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      ID = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      cD = new Set(["data-pad-key", "data-pad-repeat"]),
      CD = new Set(["href", "src", "srcset", "xlink:href"]),
      ZD = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      VD = "img, picture, video";

    function bD(DD, JD, FD) {
      const kD = DD.toLowerCase();
      return "style" === kD ? JD.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : CD.has(kD) && "A" !== FD.tagName ? BD(DD, JD) : qD.has(kD) || ID.has(kD) || kD.startsWith("data-pad-") && !cD.has(kD) ? JD : JD.replace(/\S/g, "*")
    }

    function TD(DD) {
      if (!/^(https?:\/\/|\/)/i.test(DD)) return DD;
      let JD;
      try {
        JD = new URL(DD, "https://bloxd.invalid")
      } catch {
        return DD
      }
      const [FD = "", ...kD] = JD.pathname.split("/").slice(1), sD = `/${FD}${kD.some((DD=>""!==DD))?"/*":""}`;
      return DD.startsWith("/") ? sD : `${JD.origin}${sD}`
    }

    function iD(DD) {
      if (DD)
        for (const [JD, FD] of Object.entries(DD)) ZD.has(JD) ? delete DD[JD] : "string" === typeof FD && (DD[JD] = TD(FD))
    }

    function mD(DD) {
      ! function(DD) {
        if (Array.isArray(DD))
          for (const JD of DD) {
            const DD = null === JD || void 0 === JD ? void 0 : JD.data;
            DD && "object" === typeof DD && ("string" === typeof DD.href && (DD.href = TD(DD.href)), DD.payload && "object" === typeof DD.payload && iD(DD.payload))
          }
      }(DD.properties.$snapshot_data), iD(DD.properties), "$screen" === DD.event && String(DD.properties.$screen_name).startsWith("custom: ") && (DD.properties.$screen_name = `custom: ${String(DD.properties.game_analytics_id)}`), iD(DD.properties.$set), iD(DD.properties.$set_once), iD(DD.$set), iD(DD.$set_once)
    }
    const KD = kD.d.map((DD => `.${DD}`)).join(", "),
      ED = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      YD = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      MD = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", KD, ED].join(", ");

    function ND(DD, JD) {
      try {
        if (JD && null === JD.closest(MD)) return DD
      } catch {}
      return "*".repeat(DD.length)
    }

    function aD(DD, JD, FD) {
      if (YD.has(DD.toLowerCase())) try {
        if (!FD || null !== FD.closest(ED)) return "*".repeat(JD.length)
      } catch {
        return "*".repeat(JD.length)
      }
      return BD(DD, JD)
    }
    const RD = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function HD(DD, JD) {
      return null !== JD && void 0 !== JD && JD.closest(KD) && !JD.closest(ED) ? DD : DD.replace(/\S/g, "*")
    }

    function oD(DD) {
      const JD = function(DD) {
        return DD.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...RD, VD].join(", "),
            maskTextSelector: "*",
            maskTextFn: DD.showsChat ? HD : null,
            maskAttributeFn: bD,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...RD, (JD = DD.ownOrigins, `img[src^="http"]${JD.map((DD=>`:not([src^="${DD}/"])`)).join("")}`)].join(", "),
            maskTextSelector: DD.showsChat ? ED : `${ED}, ${KD}`,
            maskAttributeFn: aD,
            maskInputFn: DD.showsInputs ? ND : null
          }
        };
        var JD
      }(DD);
      return {
        api_host: DD.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: DD.recordingId,
          isIdentifiedID: !1,
          sessionID: DD.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...uD],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: DD.allowAutomatedBrowsers,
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
        enable_recording_console_log: JD.enable_recording_console_log,
        before_send: JD => {
          const FD = nD(JD);
          return null === FD || (DD.anonymised && mD(FD), "$snapshot" === FD.event ? function(DD, JD) {
            const {
              $snapshot_data: FD,
              $window_id: kD
            } = DD.properties;
            try {
              JD({
                windowId: kD,
                events: FD
              })
            } catch (sD) {
              console.error("Session replay couldn't take a page recording batch.", sD)
            }
          }(FD, DD.onDomBatch) : DD.onTimelineEvent(FD)), null
        },
        disable_session_recording: !DD.recordDom,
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
          ...JD.session_recording
        }
      }
    }

    function gD() {
      return window.__PosthogExtensions__
    }
    var vD = FD(5727),
      PD = FD(6594),
      lD = FD(5680),
      OD = FD(898),
      QD = FD(905),
      XD = FD(5714),
      wD = FD(2235),
      WD = FD(9612),
      AD = FD(9608),
      DJ = FD(105),
      JJ = FD(938),
      FJ = FD(1048),
      kJ = FD(944),
      sJ = FD(6623);
    const UJ = /^\d{1,10}$/,
      xJ = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function dJ(DD) {
      return Object.fromEntries(DD.filter((DD => null !== DD[1] && "" !== DD[1])))
    }

    function uJ() {
      var DD;
      const JD = (0, JJ.c)();
      return dJ([
        ["device_pixel_ratio", Math.round(100 * (0, kJ.h)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (DD = ["rec2020", "p3"].find((DD => matchMedia(`(color-gamut: ${DD})`).matches))) && void 0 !== DD ? DD : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, DJ.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === JD ? null : JD]
      ])
    }

    function pJ() {
      const DD = (0, DJ.getGpuVendor)();
      return dJ([
        ["gpu_vendor", DD],
        ["gpu_family", (0, QD.u)()],
        ["gpu_class", (0, OD.g)(DD)],
        ["gpu_model", (0, QD.v)()]
      ])
    }

    function zJ(DD) {
      return void 0 !== DD && xJ.test(DD) ? DD : null
    }
    class jJ {
      constructor(DD) {
        this.replay = DD, this.refreshHz = null
      }
      start() {
        Promise.all([(0, AD.e)(), (0, sJ.s)()]).then((DD => {
          let [JD] = DD;
          this.tag(function(DD) {
            var JD, FD;
            const kD = (0, DJ.getOperatingSystem)(),
              sD = zJ(null === DD || void 0 === DD ? void 0 : DD.platformVersion),
              UD = null === DD ? null : (0, WD.d)(DD),
              xD = zJ(null === UD || void 0 === UD ? void 0 : UD.version),
              dD = (0, WD.k)({
                os: kD,
                userAgent: navigator.userAgent,
                agent: (0, DJ.getUserAgentDetails)(),
                appIosVersion: FJ.i,
                hintsPlatformVersion: null !== sD && void 0 !== sD ? sD : void 0
              }),
              uD = "none" === dD.source || "frozen_user_agent" === dD.source ? null : dD;
            return dJ([
              ["android_model", (0, sJ.d)()],
              ["cpu_architecture", (0, sJ.i)()],
              ["os_bitness", "32" === (null === DD || void 0 === DD ? void 0 : DD.bitness) || "64" === (null === DD || void 0 === DD ? void 0 : DD.bitness) ? DD.bitness : null],
              ["browser_full_version", null !== UD && null !== xD ? `${UD.brand.slice(0,40)} ${xD}` : null],
              ["real_os_version", null !== (JD = null === uD || void 0 === uD ? void 0 : uD.version) && void 0 !== JD ? JD : null],
              ["real_os_version_source", null !== (FD = null === uD || void 0 === uD ? void 0 : uD.source) && void 0 !== FD ? FD : null],
              ["windows_release", "windows" === kD && null !== sD ? (0, WD.o)(sD) : null]
            ])
          }("string" === typeof JD ? null : JD))
        })), wD.appBridge.ready.then((() => {
          this.tag(function() {
            var DD, JD;
            const FD = null !== (DD = null === (JD = wD.appBridge.appHello) || void 0 === JD ? void 0 : JD.build) && void 0 !== DD ? DD : "";
            return dJ([
              ["app_version", (0, PD.d)()],
              ["app_build", UJ.test(FD) ? FD : null]
            ])
          }())
        })), (0, XD.m)((DD => {
          this.onAnalyticsUpdate(DD)
        }))
      }
      onAnalyticsUpdate(DD) {
        const JD = (0, vD.h)(DD, "Ox");
        if (void 0 === JD) return;
        const FD = Math.round(JD);
        FD !== this.refreshHz && (this.refreshHz = FD, this.tag(dJ([
          ["refresh_hz", FD],
          ["refresh_hz_band", (0, lD.i)(FD)]
        ])))
      }
      tag(DD) {
        Object.keys(DD).length > 0 && this.replay.setSessionProperties(DD)
      }
    }
    var tJ = FD(730),
      eJ = FD(791);

    function yJ() {
      var DD;
      const JD = navigator,
        FD = new Date;
      return {
        local_hour: FD.getHours(),
        local_weekday: FD.getDay(),
        ...JD.hardwareConcurrency ? {
          cpu_cores: JD.hardwareConcurrency
        } : {},
        ...JD.deviceMemory ? {
          device_memory_gb: JD.deviceMemory
        } : {},
        ...null !== (DD = JD.connection) && void 0 !== DD && DD.effectiveType ? {
          network_type: JD.connection.effectiveType
        } : {},
        ...uJ()
      }
    }

    function hJ(DD) {
      var JD;
      const FD = DD.tags;
      return {
        panel_entry_reason: null !== (JD = FD.recording_reason) && void 0 !== JD ? JD : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === FD.sample_rate ? {} : {
          panel_entry_sample_rate: FD.sample_rate
        }
      }
    }

    function rJ(DD, JD) {
      return {
        recording_id: DD.recordingId,
        recording_scopes: DD.scopes.join(","),
        dom_recorded: JD
      }
    }

    function GJ(DD, JD) {
      const FD = {};
      for (const [kD, sD] of Object.entries(JD)) FD[`${DD}${kD}`] = sD;
      return FD
    }
    var BJ = FD(1186),
      LJ = FD(7031);
    class SJ {
      constructor(DD) {
        this.options = DD, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(DD, JD) {
        this.evictExpired(DD, JD);
        let FD = this.buckets.get(DD);
        var kD, sD;
        (void 0 === FD || JD - FD.startMs >= this.options.windowMs) && (FD = {
          startMs: JD,
          count: 0,
          suppressed: null !== (kD = null === (sD = FD) || void 0 === sD ? void 0 : sD.suppressed) && void 0 !== kD ? kD : 0
        }, this.buckets.set(DD, FD));
        if (FD.count >= this.options.maxPerWindow) return FD.suppressed++, null;
        FD.count++;
        const UD = FD.suppressed;
        return FD.suppressed = 0, UD
      }
      evictExpired(DD, JD) {
        if (!(JD - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = JD;
          for (const [FD, kD] of this.buckets) {
            const sD = (JD - kD.startMs) / this.options.windowMs;
            FD !== DD && sD >= (0 === kD.suppressed ? 1 : 10) && this.buckets.delete(FD)
          }
        }
      }
    }

    function fJ(DD, JD, FD) {
      const kD = new URL(DD);
      return kD.pathname = `${kD.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(JD)}`, kD.searchParams.set("timestamp", String(Math.round(FD - 5e3))), kD.toString()
    }
    class nJ {
      constructor(DD) {
        this.options = DD, this.throttle = new SJ({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(DD, JD) {
        const FD = Date.now(),
          kD = this.throttle.allow("logged", FD);
        var sD;
        null !== kD && this.options.captureError(DD.message || DD.name, {
          error_name: DD.name || null,
          error_fingerprint: null !== (sD = JD.fingerprint) && void 0 !== sD ? sD : null,
          suppressed_since_last: kD
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: fJ(this.options.dashboardHost, this.options.getSessionId(), FD)
          } : {}
        }
      }
    }

    function qJ(DD) {
      return DD < 50 ? "<50" : DD < 100 ? "50-100" : DD < 200 ? "100-200" : DD < 400 ? "200-400" : "400+"
    }
    class IJ {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(DD, JD) {
        this.gamesJoined.includes(DD) || this.gamesJoined.push(DD), null === this.firstGame && (this.firstGame = {
          joinedAtMs: JD,
          leftAtMs: null
        })
      }
      gameLeft(DD) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = DD)
      }
      setFlag(DD) {
        return !this.flags.has(DD) && (this.flags.add(DD), !0)
      }
      setFpsTags(DD) {
        this.fpsTags = DD
      }
      addHitch(DD) {
        return !(DD <= this.maxHitchMs) && (this.maxHitchMs = DD, !0)
      }
      addPingSample(DD) {
        const JD = this.pingTags();
        this.pingSumMs += DD, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, DD);
        const FD = this.pingTags();
        return (null === JD || void 0 === JD ? void 0 : JD.ping_avg_bucket) !== (null === FD || void 0 === FD ? void 0 : FD.ping_avg_bucket) || (null === JD || void 0 === JD ? void 0 : JD.ping_max_bucket) !== (null === FD || void 0 === FD ? void 0 : FD.ping_max_bucket)
      }
      addUnboundKeyPresses(DD) {
        for (const [FD, kD] of DD) {
          var JD;
          this.unboundKeyPresses.set(FD, (null !== (JD = this.unboundKeyPresses.get(FD)) && void 0 !== JD ? JD : 0) + kD)
        }
      }
      setPointerDevice(DD) {
        const JD = DD !== this.pointerDevice;
        return this.pointerDevice = DD, JD
      }
      toProperties() {
        var DD;
        let JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (DD = this.gamesJoined[0]) && void 0 !== DD ? DD : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(JD),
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
        let DD = 0,
          JD = "",
          FD = 0;
        for (const [kD, sD] of this.unboundKeyPresses) DD += sD, (sD > FD || sD === FD && kD < JD) && (JD = kD, FD = sD);
        return {
          unbound_key_presses: DD,
          top_unbound_key: JD
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: qJ(this.pingSumMs / this.pingSamples),
          ping_max_bucket: qJ(this.maxPingMs)
        }
      }
      isQuickQuit(DD) {
        var JD;
        if (null === this.firstGame) return !1;
        const FD = null !== (JD = this.firstGame.leftAtMs) && void 0 !== JD ? JD : DD;
        return null !== FD && FD - this.firstGame.joinedAtMs < kD.l
      }
    }
    var cJ = FD(409),
      CJ = FD(743),
      ZJ = FD(424),
      VJ = FD(1299),
      bJ = FD(734),
      TJ = FD(18),
      iJ = FD(2711),
      mJ = FD(1730),
      KJ = FD(22),
      EJ = FD(1725),
      YJ = FD(1578),
      MJ = FD(1934),
      NJ = FD(3053),
      aJ = FD(2088),
      RJ = FD(42581),
      HJ = FD(42578),
      oJ = FD(1647);
    class gJ {
      constructor(DD, JD, FD) {
        this.replay = DD, this.quitContext = JD, this.flows = FD, this.errorThrottle = new SJ({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new SJ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (DD => {
            const JD = DD.error;
            this.captureError("error", DD.message, DD.filename ? `${DD.filename}:${DD.lineno}:${DD.colno}` : null, JD instanceof Error ? JD.name : null, (0, HJ.b)(DD))
          })), window.addEventListener("unhandledrejection", (DD => {
            const JD = DD.reason;
            this.captureError("unhandled_rejection", JD instanceof Error ? JD.message : String(JD), null, JD instanceof Error ? JD.name : null, (0, HJ.b)(DD))
          })), KJ.h.subscribe("unrecoverableError", (DD => {
            this.captureError("unrecoverable", DD, null, null, !0)
          })),
          function(DD) {
            var JD, FD;
            if ("undefined" === typeof PerformanceObserver || null === (JD = null === (FD = PerformanceObserver.supportedEntryTypes) || void 0 === FD ? void 0 : FD.includes("long-animation-frame")) || void 0 === JD || !JD) return;
            let kD = null;
            new PerformanceObserver((JD => {
              for (const UD of JD.getEntries()) {
                var FD, sD;
                const JD = UD,
                  xD = !(null !== kD && JD.startTime - kD.endMs < 50) || JD.duration >= 3 * (null !== (FD = null === (sD = kD) || void 0 === sD ? void 0 : sD.durationMs) && void 0 !== FD ? FD : 0);
                kD = {
                  endMs: JD.startTime + JD.duration,
                  durationMs: JD.duration
                }, !document.hidden && JD.duration >= 100 && xD && DD({
                  frameMs: JD.duration,
                  mainThreadMs: (0, oJ.m)(JD)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((DD => {
            this.onFrameHitch(DD)
          }))
      }
      attachToRender() {
        var DD;
        if (this.attachedToRender) return;
        const JD = (0, YJ.ab)().gameRender();
        if (null === JD) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", JD.renderer]
          ]),
          ...pJ()
        });
        const FD = null !== (DD = JD.contextEvents) && void 0 !== DD ? DD : JD.canvas;
        FD.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), FD.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(DD, JD, FD, sD, UD) {
        const xD = LD(JD).slice(0, 300);
        UD && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const dD = this.errorThrottle.allow(`${DD}:${xD}`, Date.now());
        null !== dD && (this.replay.captureClientError(DD, xD, {
          source: FD,
          error_name: sD,
          suppressed_since_last: dD
        }), this.replay.addReplayMarker(kD.j.error, {
          kind: DD,
          message: xD
        }))
      }
      onFrameHitch(DD) {
        let {
          frameMs: JD,
          mainThreadMs: FD
        } = DD;
        const kD = this.flows.stay;
        if (null === kD || null === kD.playableAtMs || performance.now() - kD.playableAtMs < 2e3) return;
        (0, aJ.t)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(JD));
        const sD = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== sD && this.replay.capture("frame_hitch", {
          wx: Math.round(JD),
          main_thread_ms: Math.round(FD),
          game_name_with_variation: kD.name,
          suppressed_since_last: sD
        })
      }
    }
    var vJ = FD(9339),
      PJ = FD(414),
      lJ = FD(1334);
    class OJ {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = DD, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === JD ? 1 / 0 : DD.indexOf(JD)
      }
      reach(DD) {
        const JD = this.steps.indexOf(DD);
        if (JD > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, JD), null;
        const FD = JD === this.gateIndex ? Math.max(JD, this.heldIndex) : JD;
        return FD <= this.furthestIndex ? null : (this.furthestIndex = FD, FD)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const QJ = {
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
    class XJ {
      constructor(DD) {
        this.threshold = DD, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(DD) {
        const {
          count: JD,
          windowMs: FD
        } = this.threshold;
        if (!this.armed && DD - this.lastAtMs >= FD && (this.armed = !0), this.lastAtMs = DD, !this.armed) return !1;
        for (this.times.push(DD); this.times.length > 0 && DD - this.times[0] >= FD;) this.times.shift();
        return !(this.times.length < JD) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class wJ {
      constructor(DD) {
        this.onSignal = DD, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [JD, FD] of Object.entries(QJ)) this.bursts.set(JD, new XJ(FD))
      }
      note(DD, JD) {
        if (this.bursts.get(DD).note(JD)) {
          const {
            count: JD,
            windowMs: FD
          } = QJ[DD];
          this.signal(DD, JD, FD)
        }
      }
      checkIdle(DD) {
        let {
          nowMs: JD,
          lastInputAtMs: FD,
          pointerLocked: kD,
          playable: sD,
          visible: UD
        } = DD;
        JD - (null !== FD && void 0 !== FD ? FD : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && kD && sD && UD && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = DD && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (DD ? 1 : 0),
          frustration_signals: JD.join(",")
        }
      }
      signal(DD, JD, FD) {
        this.signalCount++, this.seen.includes(DD) || this.seen.push(DD), this.onSignal(DD, JD, FD)
      }
    }
    const WJ = vJ.g.indexOf("first_input"),
      AJ = vJ.g.indexOf("first_move"),
      DF = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class JF {
      constructor(DD, JD, FD) {
        this.replay = DD, this.quitContext = JD, this.deps = FD, this.ladder = new OJ(vJ.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new SJ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new xD(DD), this.frustration = new wJ(((DD, JD, FD) => {
          this.onFrustration(DD, JD, FD)
        })), JD.setFlowProperties((DD => this.quitProperties(DD)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var DD;
        this.reachStep("page_loaded"), KJ.h.subscribe("sessionReplayStayOpened", (DD => {
          this.resendStay(DD)
        })), KJ.h.subscribe("pointerLockUpdate", (DD => {
          this.pointerLockChanged(DD)
        })), KJ.h.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), KJ.h.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), KJ.h.subscribe("controlsTutorialShown", (DD => {
          this.controlsTutorialShown(DD)
        })), KJ.h.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), KJ.h.subscribe("appManagerUpdated|menuStack", (DD => {
          this.menuStackChanged(DD)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (DD = (0, RJ.d)()) || void 0 === DD || DD.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(DD, JD, FD) {
        const kD = FD && JD === this.lastGameName;
        this.lastGameName = JD, this.stopWatchingMoves();
        const sD = {
          name: JD,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new OJ(vJ.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = sD, this.reachStayStep("joined"), DD >= 2 && !kD && this.reachStep("second_game"), sD
      }
      gamePlayable() {
        const DD = this.currentStay;
        null !== DD && (DD.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const DD = this.currentStay;
        null === DD || null === DD.playableAtMs || DD.ladder.furthestStepIndex >= WJ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Yj() {
        var DD, JD, FD;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (DD = this.quitContext.getLastInputAtMs()) && void 0 !== DD ? DD : 0, null !== (JD = null === (FD = this.currentStay) || void 0 === FD ? void 0 : FD.playableAtMs) && void 0 !== JD ? JD : 0),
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
          input: DF[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(DD) {
        const JD = this.menuStack;
        this.menuStack = DD;
        const FD = (0, lJ.F)(DD);
        if (null === FD || JD.includes(FD)) return;
        if ("dialog" === FD.kind) return void this.menuOpened(FD.menu, "inventory" === FD.menu ? "first_inventory_open" : null);
        const kD = "pause" === FD.kind || FD.page === PJ.n.SETTINGS;
        this.menuOpened("pause" === FD.kind ? "pause" : FD.page, kD ? "first_settings_open" : null), kD && !(0, lJ.j)(JD) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(DD) {
        DD ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(DD) {
        const JD = `controls_tutorial_${DD}`;
        this.activations.has(JD) || (this.activations.add(JD), this.replay.capture("controls_tutorial_shown", {
          tutorial: DD,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const DD = this.currentStay;
        null !== DD && DD.unboundKeyPresses < vJ.j && (DD.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: DD.unboundKeyPresses
        }))
      }
      noteFrustration(DD) {
        this.frustration.note(DD, this.deps.now())
      }
      quitProperties(DD) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(DD),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var DD;
        return {
          furthest_step: null !== (DD = this.ladder.furthest) && void 0 !== DD ? DD : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(DD) {
        null !== this.ladder.reach(DD) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(kD.j.step, {
          step: vJ.d.indexOf(DD)
        }))
      }
      resendStay(DD) {
        const JD = this.currentStay;
        var FD;
        null !== JD && JD.name === DD && this.deps.publishStayProgress({
          furthestStep: null !== (FD = JD.ladder.furthest) && void 0 !== FD ? FD : void 0,
          unboundKeyPresses: JD.unboundKeyPresses
        })
      }
      reachStayStep(DD) {
        var JD;
        const FD = null === (JD = this.currentStay) || void 0 === JD ? void 0 : JD.ladder;
        void 0 !== FD && null !== FD.reach(DD) && this.deps.publishStayProgress({
          furthestStep: FD.furthest
        })
      }
      menuOpened(DD, JD) {
        this.replay.capture("menu_opened", {
          menu: DD
        }), null !== JD && this.activate(JD)
      }
      activate(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(DD) || (this.activations.add(DD), this.replay.capture(DD, {
          ...JD,
          ...this.timing()
        }))
      }
      timing() {
        var DD, JD;
        const FD = this.deps.now(),
          kD = null !== (DD = null === (JD = this.currentStay) || void 0 === JD ? void 0 : JD.playableAtMs) && void 0 !== DD ? DD : null;
        return {
          ms_since_page_load: Math.round(FD),
          ms_since_playable: null === kD ? null : Math.round(FD - kD)
        }
      }
      onFrustration(DD, JD, FD) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(kD.j.frustration, {
          signal: vJ.e.indexOf(DD)
        });
        const sD = this.frustrationThrottle.allow(DD, Date.now());
        null !== sD && this.replay.capture("frustration_signal", {
          signal: DD,
          count: JD,
          window_ms: FD,
          suppressed_since_last: sD
        })
      }
      watchMoves() {
        var DD, JD;
        if (0 === this.moveSubscriptions.length && (null !== (DD = null === (JD = this.currentStay) || void 0 === JD ? void 0 : JD.ladder.furthestStepIndex) && void 0 !== DD ? DD : 1 / 0) < AJ) {
          const DD = () => {
            this.moved()
          };
          this.moveSubscriptions = [KJ.h.subscribe("usedKeyboard", DD), KJ.h.subscribe("stickMoved", DD)]
        }
      }
      stopWatchingMoves() {
        for (const DD of this.moveSubscriptions) KJ.h.unsubscribe(DD);
        this.moveSubscriptions = []
      }
    }
    const FF = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      kF = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function sF(DD) {
      var JD;
      return null !== (JD = kF.find((JD => DD.includes(JD)))) && void 0 !== JD ? JD : "none"
    }

    function UF(DD, JD, FD) {
      return null !== DD && JD - DD < FD
    }
    class xF {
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
      setFlowProperties(DD) {
        this.flowProperties = DD
      }
      noteInput(DD) {
        this.history.lastInputAtMs = DD
      }
      noteHitch(DD) {
        this.history.lastHitchAtMs = DD
      }
      noteDeath(DD) {
        this.history.lastDeathAtMs = DD
      }
      noteError(DD) {
        this.history.lastErrorAtMs = DD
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
      noteAdFinished(DD) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = DD
      }
      noteLoadStep(DD) {
        this.lastLoadStep = DD
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(DD) {
        const JD = function(DD, JD) {
            var FD, kD;
            const sD = [];
            return UF(JD.lastHitchAtMs, DD.nowMs, 15e3) && sD.push("quit_after_hitch"), UF(JD.lastDeathAtMs, DD.nowMs, 15e3) && sD.push("quit_after_death"), DD.loading ? sD.push("quit_during_load") : "page" !== DD.quitFrom || DD.inGame && !DD.menuOpen || sD.push("quit_in_menu"), UF(null !== (FD = JD.lastInputAtMs) && void 0 !== FD ? FD : 0, DD.nowMs, 6e4) || sD.push("quit_idle"), (!0 === JD.adPlaying || UF(null !== (kD = JD.lastAdFinishedAtMs) && void 0 !== kD ? kD : null, DD.nowMs, 3e4)) && sD.push("quit_after_ad"), sD
          }(DD, this.history),
          FD = function(DD, JD) {
            var FD;
            return UF(JD.lastDeathAtMs, DD, 1e4) || UF(null !== (FD = JD.lastErrorAtMs) && void 0 !== FD ? FD : null, DD, 1e4)
          }(DD.nowMs, this.history),
          kD = {
            quit_from: DD.quitFrom,
            in_game: DD.inGame,
            quit_reasons: JD.join(","),
            quit_reason: sF(JD),
            rage_quit: FD,
            ...this.flowProperties(FD)
          };
        var sD;
        JD.includes("quit_during_load") && (kD.last_load_step = null !== (sD = this.lastLoadStep) && void 0 !== sD ? sD : "none");
        null !== DD.gameName && (kD.game_name_with_variation = DD.gameName, kD.game_name = (0, ZJ.cc)(DD.gameName));
        for (const UD of FF) kD[UD] = JD.includes(UD);
        return {
          reasons: JD,
          properties: kD
        }
      }
    }
    class dF {
      constructor(DD) {
        this.deps = DD, this.quitContext = new xF, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(DD) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", DD)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(DD) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: DD
        })
      }
      gameLeft(DD) {
        const JD = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          FD = this.switching,
          kD = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === DD) return;
        if (FD || (this.loading = !1), JD) return void this.quitContext.forgetGame();
        const sD = this.quitContext.quit({
          quitFrom: "game",
          gameName: DD,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: kD,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), FD ? this.captureSwitch(sD) : this.startPendingQuit(sD)
      }
      gameReplayOpened(DD) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(DD), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: DD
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
      pageHidden(DD) {
        if (this.exited) return;
        this.exited = !0;
        const JD = this.pendingQuit;
        null !== JD && (clearTimeout(JD.timer), this.pendingQuit = null, this.deps.onGameQuit(JD.quit), this.deps.captureOnExit("quit_context", JD.quit.properties, JD.atEpochMs));
        const FD = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          kD = this.quitContext.quit(FD);
        this.inGame && this.deps.onGameQuit(kD), this.deps.captureOnExit("quit_context", {
          ...DD,
          ...kD.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(DD) {
        this.resolvePendingQuitAsSwitch();
        const JD = {
          quit: DD,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === JD && (this.pendingQuit = null, this.deps.onGameQuit(DD), this.deps.capture("quit_context", DD.properties, JD.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = JD
      }
      resolvePendingQuitAsSwitch() {
        const DD = this.pendingQuit;
        null !== DD && (clearTimeout(DD.timer), this.pendingQuit = null, "string" === typeof DD.quit.properties.game_name_with_variation && this.captureSwitch(DD.quit))
      }
      captureSwitch(DD) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: DD.properties.game_name_with_variation,
          from_game_name: DD.properties.game_name,
          after_death: DD.reasons.includes("quit_after_death"),
          after_hitch: DD.reasons.includes("quit_after_hitch")
        })
      }
    }
    var uF = FD(9349);
    class pF {
      constructor(DD) {
        this.replay = DD, this.pointerLockThrottle = new SJ({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(DD) {
        DD.onUnboundKey((DD => {
          this.onUnboundKey(DD)
        })), DD.onPointerLock((DD => {
          const JD = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== JD && this.replay.capture("pointer_lock_changed", {
            locked: DD,
            in_game: "inGame" === TJ.e.get("gameState"),
            menu_open: (0, aJ.t)(),
            suppressed_since_last: JD
          })
        })), KJ.h.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(DD) {
        var JD, FD;
        const kD = (0, EJ.d)().gameNameWithVariation;
        kD !== this.game && (this.flush(!1), this.game = kD);
        const sD = null !== (JD = (0, uF.j)(DD)) && void 0 !== JD ? JD : DD;
        this.counts.set(sD, (null !== (FD = this.counts.get(sD)) && void 0 !== FD ? FD : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(DD) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const JD = (FD = this.counts, [...FD].sort(((DD, JD) => JD[1] - DD[1] || (DD[0] < JD[0] ? -1 : 1))));
        var FD;
        let kD = 0;
        for (const [, UD] of JD) kD += UD;
        const sD = {
          key_counts: Object.fromEntries(JD),
          keys: JD.map((DD => {
            let [JD] = DD;
            return JD
          })).join(","),
          top_key: JD[0][0],
          presses: kD,
          game_name: null === this.game ? null : (0, ZJ.cc)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), DD ? this.replay.captureOnExit("unbound_keys", sD) : this.replay.capture("unbound_keys", sD)
      }
    }
    var zF = FD(708);

    function jF(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = zF.g[DD]) || void 0 === FD ? void 0 : FD.toLowerCase()) && void 0 !== JD ? JD : String(DD)
    }
    class tF {
      constructor(DD, JD) {
        this.replay = DD, this.quitContext = JD, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(DD) {
        if (this.steps.has(DD)) return;
        const JD = performance.now();
        this.steps.set(DD, JD);
        const FD = jF(DD);
        this.quitContext.noteLoadStep(FD), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: FD,
          step_number: DD,
          ms_since_page_load: Math.round(JD),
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
        let DD = null,
          JD = null;
        for (const [kD, sD] of [...this.steps].sort(((DD, JD) => DD[1] - JD[1]))) null !== JD && (null === DD || sD - JD > DD.ms) && (DD = {
          step: kD,
          ms: sD - JD
        }), JD = sD;
        const FD = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: FD,
          slowest_load_step: null === DD ? null : jF(DD.step),
          slowest_load_step_ms: null === DD ? null : Math.round(DD.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var eF = FD(770);
    class yF {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(DD) {
        if (this.events++, 0 !== DD.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: JD,
            deltaY: FD
          } = DD;
          0 === JD || 0 === FD || DD.shiftKey || this.diagonals++, 0 !== FD && this.addPixelStep(Math.abs(FD))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(DD) {
        this.pixelEvents++, 0 === this.notch && DD >= 10 && (this.notch = DD), (DD >= 2 && DD === this.previousDelta || this.isWholeNotches(DD)) && this.mouseLikeEvents++, this.previousDelta = DD
      }
      isWholeNotches(DD) {
        if (0 === this.notch || DD < 10) return !1;
        const JD = DD > this.notch ? DD / this.notch : this.notch / DD;
        return Math.abs(JD - Math.round(JD)) < .02
      }
      decide() {
        const DD = this.pixelEvents >= 20,
          JD = this.sawPinchGesture || this.diagonals > 0,
          FD = this.sawPinchGesture || this.diagonals >= 3 || DD && this.mouseLikeEvents <= .3 * this.pixelEvents,
          kD = this.lineEvents >= 3 || DD && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return FD && this.lineEvents > 0 || kD && JD ? "unknown" : FD ? "touchpad" : kD ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class hF {
      constructor(DD) {
        this.replay = DD, this.classifier = new yF, this.listening = new AbortController
      }
      start() {
        const DD = (0, eF.b)();
        if ("touchOnly" === DD) return;
        const JD = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (DD => {
          this.settle(this.classifier.addWheel(DD))
        }), JD), "mouseOnly" === DD && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), JD)
      }
      settle(DD) {
        null !== DD && (this.listening.abort(), this.replay.setPointerDevice(DD))
      }
    }
    const rF = ["keydown", "pointerdown", "touchstart"];

    function GF() {
      return performance.getEntriesByType("navigation")[0]
    }
    class BF {
      constructor(DD) {
        this.replay = DD, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(DD) {
            var JD;
            let FD = !1;
            const kD = (JD, kD, sD) => {
              FD || (FD = !0, DD(JD, kD, sD))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (JD = PerformanceObserver.supportedEntryTypes) && void 0 !== JD && JD.includes("first-input")) {
              const DD = new PerformanceObserver((JD => {
                const [FD] = JD.getEntries();
                DD.disconnect(), kD(FD.name, FD.startTime, !0)
              }));
              return void DD.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const sD = new AbortController,
              UD = DD => {
                sD.abort(), kD(DD.type, DD.timeStamp, !1)
              };
            for (const xD of rF) window.addEventListener(xD, UD, {
              capture: !0,
              passive: !0,
              signal: sD.signal
            })
          }(((DD, JD, FD) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", DD],
              ["ms_since_page_load", Math.round(JD)],
              ["buffered", FD]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(DD, JD) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", DD],
          ["ms_since_playable", Math.round(performance.now() - JD)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const DD = GF(),
          JD = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: DD ? Math.round(DD.responseStart) : null,
          first_contentful_paint_ms: JD ? Math.round(JD.startTime) : null,
          dom_content_loaded_ms: null !== DD && void 0 !== DD && DD.domContentLoadedEventEnd ? Math.round(DD.domContentLoadedEventEnd) : null,
          transfer_kb: DD ? Math.round(DD.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const FD = () => {
          var DD, JD;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (DD = null === (JD = GF()) || void 0 === JD ? void 0 : JD.loadEventStart) && void 0 !== DD ? DD : performance.now())
          })
        };
        "complete" === document.readyState ? FD() : window.addEventListener("load", FD, {
          once: !0
        })
      }
    }
    class LF {
      constructor(DD, JD) {
        this.replay = DD, this.quitContext = JD, this.settings = TJ.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        KJ.h.subscribe("purchaseStarted", (DD => {
          let {
            product: JD
          } = DD;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: JD
          })
        })), KJ.h.subscribe("purchaseEnded", (DD => {
          let {
            outcome: JD
          } = DD;
          this.replay.capture("purchase_ended", {
            outcome: JD
          })
        })), KJ.h.subscribe("adRequested", (DD => {
          let {
            adKind: JD,
            provider: FD
          } = DD;
          this.adRequest = {
            adKind: JD,
            provider: FD,
            atMs: performance.now()
          }
        })), KJ.h.subscribe("appManagerUpdated|soundOnFromAd", (DD => {
          DD && null !== this.playingAd ? this.onAdFinished() : DD || null !== this.playingAd || this.onAdStarted()
        })), KJ.h.subscribe("appManagerUpdated|clientEscMenuOptions", (DD => {
          TJ.e.isApplyingDefaults ? this.settings = DD : this.onSettingsChanged(DD)
        }))
      }
      onAdStarted() {
        var DD, JD;
        const FD = performance.now(),
          kD = null !== this.adRequest && FD - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (DD = null === kD || void 0 === kD ? void 0 : kD.adKind) && void 0 !== DD ? DD : "unknown",
          provider: null !== (JD = null === kD || void 0 === kD ? void 0 : kD.provider) && void 0 !== JD ? JD : null,
          startedAtMs: FD
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, FD))
      }
      onAdFinished() {
        const DD = performance.now(),
          JD = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(DD), this.replay.capture("ad_finished", {
          ...this.adProperties(JD, DD),
          ad_ms: Math.round(DD - JD.startedAtMs)
        })
      }
      adProperties(DD, JD) {
        return {
          ad_kind: DD.ad_kind,
          provider: DD.provider,
          minutes_since_page_load: Math.floor(JD / 6e4),
          in_game: "inGame" === TJ.e.get("gameState")
        }
      }
      onSettingsChanged(DD) {
        Object.assign(this.pendingSettings, function(DD, JD) {
          const FD = {};
          for (const kD of Object.keys(JD)) DD[kD] !== JD[kD] && (FD[kD] = JD[kD]);
          return FD
        }(this.settings, DD)), this.settings = DD, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function SF(DD) {
      switch ((0, cJ.q)(DD)) {
        case CJ.d.DISCORD_GUILD:
          return "discord_guild";
        case CJ.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, cJ.F)(DD) ? "public" : "private"
      }
    }
    class fF {
      constructor(DD) {
        this.replay = DD, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new BF(DD), this.leaves = new dF({
          capture: (JD, FD, kD) => {
            void 0 === kD ? DD.capture(JD, FD) : DD.captureAt(JD, FD, kD)
          },
          captureOnExit: (JD, FD, kD) => {
            DD.captureOnExit(JD, FD, kD)
          },
          onGameQuit: DD => {
            let {
              reasons: JD,
              properties: FD
            } = DD;
            const kD = FD.game_name_with_variation;
            KJ.h.zj("sessionReplayGameQuit", {
              reasons: JD,
              gameName: "string" === typeof kD ? kD : null
            })
          },
          isMenuOpen: aJ.t,
          isJoinAbandoned: NJ.c,
          now: () => performance.now()
        }), this.joinLoad = new tF(DD, this.leaves.quitContext), this.flows = function(DD, JD) {
          return new JF(DD, JD, {
            now: () => performance.now(),
            isTouchScreen: () => TJ.e.get("isTouchScreen"),
            getInputDevice: () => TJ.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: DD => {
              KJ.h.zj("sessionReplayStayProgress", DD)
            }
          })
        }(DD, this.leaves.quitContext), this.health = new gJ(DD, this.leaves.quitContext, this.flows)
      }
      start() {
        const DD = (0, RJ.d)(),
          JD = new pF(this.replay);
        null !== DD && JD.start(DD), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const FD = TJ.e.get("gameState");
        "inGame" === FD ? this.joinConnectedGame() : "loadingScreen" !== FD && "findingLobby" !== FD || this.leaves.joinStarted(), this.subscribeToGameFlow(), new LF(this.replay, this.leaves.quitContext).start(), new hF(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, YJ.R)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.nB()
        }), 1e3), window.addEventListener("pagehide", (() => {
          JD.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (DD => {
          DD.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const DD = DD => {
          var JD, FD;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(DD.timeStamp), this.flows.input();
          const kD = null !== (JD = null === (FD = this.flows.stay) || void 0 === FD ? void 0 : FD.playableAtMs) && void 0 !== JD ? JD : null;
          this.pageEvents.firstInGameInputSent || null === kD || this.pageEvents.onFirstInGameInput(DD.type, kD)
        };
        for (const JD of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(JD, DD, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        KJ.h.subscribe("joinedGame", (DD => {
          let {
            gameNameWithVariation: JD,
            lobbyName: FD
          } = DD;
          (0, NJ.c)() || this.onJoinedGame(JD, FD)
        })), KJ.h.subscribe("leaveGame", (() => {
          var DD, JD;
          const FD = null !== (DD = null === (JD = this.flows.stay) || void 0 === JD ? void 0 : JD.name) && void 0 !== DD ? DD : null;
          this.onLeftGame(), this.leaves.gameLeft(FD)
        })), KJ.h.subscribe("replayViewer|replayLoaded", (() => {
          const DD = this.flows.stay;
          null !== DD && (this.onLeftGame(), this.leaves.gameReplayOpened(DD.name))
        })), KJ.h.subscribe("matchmakeAndPlayStepCompleted", (DD => {
          let {
            step: JD
          } = DD;
          this.joinLoad.stepCompleted(JD)
        })), KJ.h.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), KJ.h.subscribe("joinFailed", (DD => {
          let {
            step: JD,
            severity: FD
          } = DD;
          this.leaves.joinFailed({
            step: JD,
            severity: FD,
            game_name_with_variation: (0, EJ.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), KJ.h.subscribe("kickedForAfk", (() => {
          var DD, JD;
          this.leaves.kickedForAfk(null !== (DD = null === (JD = this.flows.stay) || void 0 === JD ? void 0 : JD.name) && void 0 !== DD ? DD : null)
        })), KJ.h.subscribe("unwantedLeftGame", (DD => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: DD.reason,
            can_reconnect: DD.canReconnect,
            automatically_reconnect: DD.automaticallyReconnect,
            requires_refresh: DD.requiresRefresh
          })
        })), KJ.h.subscribe("appManagerUpdated|gameState", (DD => {
          "loadingScreen" === DD ? this.leaves.joinStarted() : "findingLobby" === DD ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: TJ.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === DD ? this.onPlayable() : "landingPage" === DD && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), KJ.h.subscribe("appManagerUpdated|gameEntrySource", (DD => {
          "autoReconnect" !== DD && "manualReconnect" !== DD || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === DD
          })
        })), KJ.h.subscribe("sessionReplayPlayerKill", (DD => {
          let {
            killstreak: JD
          } = DD;
          this.replay.capture("player_kill", {
            killstreak: JD
          })
        }))
      }
      onPlayable() {
        (0, NJ.c)() || (0, EJ.h)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, EJ.h)()) return;
        const {
          gameNameWithVariation: DD,
          lobbyName: JD
        } = (0, EJ.d)();
        null !== DD && null !== JD ? this.onJoinedGame(DD, JD) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(DD, JD) {
        this.replay.takeFullSnapshot();
        const FD = (0, cJ.F)(JD),
          kD = TJ.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, DD, "autoReconnect" === kD || "manualReconnect" === kD), "inGame" === TJ.e.get("gameState") && this.flows.gamePlayable();
        const sD = MJ.clientSidePartyStateManager.getPartyInformation(),
          UD = {
            game_name: (0, ZJ.cc)(DD),
            game_name_with_variation: DD,
            game_number: this.gamesJoined,
            game_analytics_id: (0, VJ.e)(DD, FD),
            is_custom_game: (0, bJ.n)(DD),
            lobby_type: SF(JD),
            in_party: null !== sD,
            party_size: null === sD ? 0 : sD.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(DD, UD), this.replay.capture("game_joined", {
          ...UD,
          entry_source: kD
        }), this.replay.capture("$screen", {
          $screen_name: UD.is_custom_game ? `custom: ${UD.game_analytics_id}` : UD.game_name
        }), this.subscribeToDeaths(DD)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const DD = this.flows.stay;
        null !== DD && (this.replay.capture("game_left", {
          game_name_with_variation: DD.name,
          duration_ms: Date.now() - DD.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(DD) {
        this.unsubscribeDeaths();
        let JD = !0;
        this.unsubscribeDeaths = iJ.gameBridge.subscribe("localPlayerAliveSet", (FD => {
          const sD = JD && !FD;
          if (JD = FD, sD) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [JD, FD, sD] = iJ.gameBridge.lookup("localPos", null), UD = {
              x: Math.round(JD),
              y: Math.round(FD),
              z: Math.round(sD)
            }, xD = this.flows.stay, dD = null === xD ? {} : {
              death_number: ++xD.deaths,
              seconds_since_join: Math.round((Date.now() - xD.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...UD,
              game_name_with_variation: DD,
              ...dD
            }), this.replay.addReplayMarker(kD.j.death, UD)
          }
        }))
      }
      nB() {
        this.health.attachToRender();
        const DD = performance.now(),
          JD = DD - this.lastTickMs,
          FD = JD <= 5e3,
          sD = this.flows.stay;
        if (null !== sD && null !== sD.playableAtMs && !document.hidden && FD && sD.visiblePlayedMs < 6e4 && (sD.visiblePlayedMs += JD, sD.visiblePlayedMs >= 6e4)) {
          const JD = Math.round(DD);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: sD.name,
            ms_since_page_load: JD,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: JD
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Yj();
        const UD = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(UD && FD && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / JD : null);
        const xD = UD ? (0, mJ.f)() : null;
        var dD;
        (null !== xD && this.replay.addPingSample(xD), this.framesThisTick = 0, this.lastTickMs = DD, this.ticks++, this.ticks % 2 === 0) && (UD && (this.inputSinceActiveMarker || !0 === (null === (dD = (0, RJ.d)()) || void 0 === dD ? void 0 : dD.isHeld())) && this.replay.addReplayMarker(kD.j.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var nF = FD(42534),
      qF = FD(1473),
      IF = FD(1455),
      cF = FD(42542),
      CF = FD(42617);

    function ZF(DD) {
      return DD.map((DD => {
        let {
          event: JD
        } = DD;
        return JD.uuid
      }))
    }

    function VF(DD) {
      return DD.length + 64
    }
    async function bF() {
      return new Response("{}")
    }

    function TF(DD, JD, FD, kD) {
      return cF.d.fetch(DD, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: JD,
        signal: (0, qF.t)(3e4)
      }, FD, void 0, kD)
    }
    class iF {
      constructor(DD) {
        var JD, FD, kD, sD;
        let UD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = DD, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (JD = UD.url) && void 0 !== JD ? JD : `${IF.clientSideServerUrls.indexUrl}${nF.l}`, this.post = null !== (FD = UD.post) && void 0 !== FD ? FD : TF, this.isHidden = null !== (kD = UD.isHidden) && void 0 !== kD ? kD : () => "hidden" === document.visibilityState, this.journal = null !== (sD = UD.journal) && void 0 !== sD ? sD : null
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
      add(DD) {
        var JD;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const FD = function(DD) {
            const JD = {
              ...DD.properties
            };
            return void 0 !== DD.$set && (JD.$set = {
              ...DD.properties.$set,
              ...DD.$set
            }), void 0 !== DD.$set_once && (JD.$set_once = {
              ...DD.$set_once,
              ...DD.properties.$set_once
            }), void 0 !== DD.$unset && (JD.$unset = DD.$unset), {
              uuid: DD.uuid,
              event: DD.event,
              timestampMs: DD.timestamp.getTime(),
              properties: JSON.stringify(JD)
            }
          }(DD),
          kD = (0, cF.f)(JSON.stringify(FD));
        FD.properties.length > nF.j || FD.event.length > nF.i || VF(this.uploadToken) + kD > nF.c ? console.warn(`Session replay timeline event ${FD.event.slice(0,nF.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: FD,
          bytes: kD,
          attempts: 0
        }), null === (JD = this.journal) || void 0 === JD || JD.timelineQueued(FD), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((DD, JD) => DD.event.timestampMs - JD.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const DD = this.takeBatch();
          this.refusedTokens.has(DD.uploadToken) ? this.settle(DD, DD.events) : this.send(DD, this.unloading || this.isHidden())
        }
      }
      settle(DD, JD) {
        var FD;
        DD.journalled && JD.length > 0 && (null === (FD = this.journal) || void 0 === FD || FD.timelineSettled(ZF(JD)))
      }
      rejournal(DD, JD) {
        if (!DD.journalled) {
          DD.journalled = !0;
          for (const {
              event: DD
            }
            of JD) {
            var FD;
            null === (FD = this.journal) || void 0 === FD || FD.timelineQueued(DD)
          }
        }
      }
      trimToCap() {
        var DD;
        let JD = this.retries.length + this.queue.length - 1e3;
        if (JD <= 0) return void(this.overflowWarned = !1);
        const FD = Math.min(JD, this.retries.length),
          kD = this.retries.splice(0, FD);
        JD -= FD, kD.push(...this.queue.splice(0, JD)), null === (DD = this.journal) || void 0 === DD || DD.timelineSettled(ZF(kD)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const DD = this.queue.shift(),
          JD = [DD];
        let FD = VF(DD.uploadToken) + DD.bytes;
        for (; this.queue.length > 0 && JD.length < nF.f && this.queue[0].uploadToken === DD.uploadToken && FD + this.queue[0].bytes <= 32768;) {
          const DD = this.queue.shift();
          JD.push(DD), FD += DD.bytes
        }
        return {
          uploadToken: DD.uploadToken,
          events: JD,
          journalled: !0
        }
      }
      async send(DD, JD) {
        const FD = await this.sendOnce(DD, JD ? JD => {
          JD ? (this.settle(DD, DD.events), DD.journalled = !1) : this.rejournal(DD, DD.events)
        } : void 0);
        if ("refused" === FD && this.refusedTokens.add(DD.uploadToken), "retryLater" !== FD) return void this.settle(DD, DD.events);
        const kD = [],
          sD = [];
        for (const UD of DD.events)(++UD.attempts < 3 ? kD : sD).push(UD);
        sD.length > 0 && (this.settle(DD, sD), console.error(`Session replay timeline: dropped ${sD.length} events after 3 attempts.`)), this.rejournal(DD, kD), this.retries.push(...kD), this.trimToCap()
      }
      async sendOnce(DD, JD) {
        const FD = {
            uploadToken: DD.uploadToken,
            sentAtMs: Date.now(),
            events: DD.events.map((DD => DD.event))
          },
          kD = JSON.stringify(FD);
        let sD, UD;
        try {
          sD = await this.post(this.url, kD, (0, cF.f)(kD), JD), UD = await (0, CF.g)(sD)
        } catch (xD) {
          return console.warn("Session replay timeline upload failed.", xD), "retryLater"
        }
        return "dropped" === UD.outcome ? console.error(`Session replay timeline upload failed with ${sD.status}; dropped ${DD.events.length} events.`) : "refused" === UD.outcome && console.warn(`Session replay timeline refused: ${UD.reason}; dropping this recording's events.`), UD.outcome
      }
    }
    var mF = FD(42517),
      KF = FD(7001),
      EF = FD(1585);
    class YF {
      constructor(DD) {
        var JD;
        this.tags = new IJ, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new xD(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: FD
        } = DD;
        this.onDomBatch = DD.onDomBatch;
        const dD = null !== DD.onDomBatch;
        dD && this.patchRecorder(), this.timeline = new iF(FD.uploadToken, DD.dryRun ? {
            post: bF
          } : {
            journal: DD.timelineJournal
          }), this.timeline.start(),
          function(DD) {
            const JD = {
                supportedCompression: [sD.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              FD = window;
            FD._POSTHOG_REMOTE_CONFIG = {
              ...FD._POSTHOG_REMOTE_CONFIG,
              [DD]: {
                config: JD
              }
            }
          }(DD.posthog.projectApiKey), sD.e.init(DD.posthog.projectApiKey, oD({
            apiHost: DD.posthog.apiHost,
            recordingId: FD.recordingId,
            recordDom: dD,
            ownOrigins: [window.location.origin, new URL(IF.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: FD.anonymised,
            showsChat: (0, kD.v)(FD),
            showsInputs: (0, kD.w)(FD),
            allowAutomatedBrowsers: (0, KF.b)((0, KF.f)(), !1),
            onTimelineEvent: DD => {
              this.timeline.add(DD), "$pageview" === DD.event && DD.properties.$current_url && this.addReplayMarker("$pageview", {
                href: DD.properties.$current_url
              })
            },
            onDomBatch: DD => {
              this.takeDomBatch(DD)
            }
          })), dD && sD.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = FD.recordingId, sD.e.onSessionId((DD => {
            DD !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${DD} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(DD, JD) {
            const {
              recording: FD
            } = DD, kD = {
              ...FD.tags,
              site_used: eJ.siteUsed,
              subsite_used: null !== eJ.subsiteUsed && void 0 !== eJ.subsiteUsed ? eJ.subsiteUsed : "",
              is_iframed: eJ.isIframed,
              entry_path: location.pathname,
              ...yJ(),
              ...rJ(FD, JD),
              client_build: tJ.e
            };
            sD.e.register(kD), null !== DD.videoStatus && sD.e.register({
              replay_video_status: DD.videoStatus
            }), sD.e.setPersonProperties(kD, {
              ...GJ("initial_", kD),
              ...hJ(FD)
            })
          }(DD, dD), new jJ(this).start(),
          function(DD) {
            if (DD) return;
            const JD = DD => {
                sD.e.register({
                  replay_visit_key: (0, LJ.g)(DD)
                })
              },
              FD = (0, BJ.peekVisitSessionId)();
            null !== FD && JD(FD), (0, BJ.onVisitStarted)(JD)
          }(FD.anonymised), this.fpsMonitor = new UD.e({
            onEpisodeStarted: DD => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(DD)
              }), KJ.h.zj("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: DD => {
              this.capture("low_fps_episode", {
                duration_ms: DD.durationMs,
                min_fps: DD.minFps,
                avg_fps: DD.avgFps
              }), KJ.h.zj("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new nJ({
            dashboardHost: null !== (JD = DD.posthog.dashboardHost) && void 0 !== JD ? JD : DD.posthog.apiHost,
            recordingId: FD.recordingId,
            getSessionId: () => sD.e.get_session_id(),
            domRecorded: dD,
            captureError: (DD, JD) => {
              this.captureClientError("logged", DD, JD)
            }
          }), (0, EF.annotateLoggedErrors)(((DD, JD) => this.errorLogLink.annotate(DD, JD))), new fF(this).start()
      }
      capture(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        sD.e.capture(DD, JD)
      }
      captureAt(DD, JD, FD) {
        sD.e.capture(DD, JD, {
          timestamp: new Date(FD)
        })
      }
      captureOnExit(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        sD.e.capture(DD, JD, {
          timestamp: new Date(FD)
        })
      }
      captureClientError(DD, JD, FD) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: DD,
          message: LD(JD).slice(0, 300),
          source: null,
          error_name: null,
          ...FD
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const DD = performance.now() + 1500,
          JD = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= DD) && clearInterval(JD)
          }), 100)
      }
      setVideoStatus(DD, JD) {
        sD.e.register({
          replay_video_status: DD
        });
        const FD = "stopped_cellular" === DD ? "cellular" : "stopped_error" === DD ? "error" : null;
        null !== FD ? (this.capture("replay_video_stopped", {
          reason: FD,
          detail: null === JD ? null : LD(JD).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: FD
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(DD, JD) {
        this.heldMarkers.add(kD.j.videoPaused, {
          paused: DD,
          grabMs: Math.round(10 * JD) / 10
        })
      }
      stopDomRecording() {
        sD.e.stopSessionRecording(), sD.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), sD.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(DD) {
        null !== this.onDomBatch ? this.onDomBatch(DD) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var DD;
        return !(null === (DD = sD.e.sessionRecording) || void 0 === DD || !DD.started) && (gD().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const DD = gD().rrwebPlugins,
            JD = DD.getRecordConsolePlugin;
          DD.getRecordConsolePlugin = () => JD({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const DD = gD().rrweb.record,
          JD = DD.takeFullSnapshot;
        DD.takeFullSnapshot = DD => {
          JD(DD), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(kD.j.clock, {
          epochMs: (0, mF.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(DD, JD) {
        this.clockMarked && DD % JD !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(DD) {
        var JD, FD;
        let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || sD.e.sessionRecordingStarted()) && null !== (JD = null === (FD = sD.e.sessionRecording) || void 0 === FD ? void 0 : FD.tryAddCustomEvent(DD, kD)) && void 0 !== JD && JD
      }
      gameJoined(DD, JD) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(JD), sD.e.register(JD), this.firstGameJoined || (this.firstGameJoined = !0, sD.e.setPersonProperties(void 0, {
          first_game_ever: JD.game_name,
          first_game_ever_with_variation: JD.game_name_with_variation,
          first_game_ever_analytics_id: JD.game_analytics_id
        })), this.tags.gameJoined(DD, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(DD) {
        this.tags.setFlag(DD) && this.updateTags()
      }
      addHitch(DD) {
        this.tags.addHitch(DD) && this.updateTags()
      }
      setSessionProperties(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        sD.e.register(DD), JD && sD.e.setPersonProperties(DD)
      }
      addPingSample(DD) {
        this.tags.addPingSample(DD) && this.updateTags()
      }
      addFpsSample(DD) {
        this.fpsMonitor.addSample(DD, Date.now());
        const JD = this.fpsMonitor.getTags();
        null !== JD && (this.tags.setFpsTags(JD), this.updateTags())
      }
      addUnboundKeyPresses(DD) {
        this.tags.addUnboundKeyPresses(DD), this.updateTags()
      }
      setPointerDevice(DD) {
        this.tags.setPointerDevice(DD) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const DD = this.tags.toProperties(),
          JD = JSON.stringify(DD);
        JD !== this.lastTagsJson && (this.lastTagsJson = JD, sD.e.register(DD), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, sD.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const DD of this.gameContextKeys) sD.e.unregister(DD);
        this.gameContextKeys = []
      }
    }
  },
  42517: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD
    });
    const kD = 20;
    let sD = Date.now() - performance.now();

    function UD() {
      const DD = performance.now(),
        JD = Date.now();
      return Math.abs(JD - (DD + sD)) > kD && (sD = JD - DD), DD + sD
    }
  },
  42542: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      d: () => xD,
      f: () => UD
    });
    var kD = FD(2167);
    const sD = 32768;

    function UD(DD) {
      return (new TextEncoder).encode(DD).byteLength
    }
    const xD = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(DD, JD, FD, sD, UD) {
        if (this.inFlightBytes + FD > 49152) return await fetch(DD, JD);
        this.inFlightBytes += FD, this.countLabel(sD, 1), null === UD || void 0 === UD || UD(!0);
        const xD = () => {
          this.inFlightBytes -= FD, this.countLabel(sD, -1)
        };
        let dD;
        try {
          dD = await fetch(DD, {
            ...JD,
            keepalive: !0
          })
        } catch (pD) {
          var uD;
          if (xD(), null !== (uD = JD.signal) && void 0 !== uD && uD.aborted || (0, kD.e)()) throw pD;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", pD), null === UD || void 0 === UD || UD(!1), await fetch(DD, JD)
        }
        return xD(), dD
      }
      isInFlight(DD) {
        var JD;
        return (null !== (JD = this.inFlightLabels.get(DD)) && void 0 !== JD ? JD : 0) > 0
      }
      sendBeacon(DD, JD) {
        const FD = UD(JD);
        return !(this.inFlightBytes + FD > 57344) && this.beaconSent(navigator.sendBeacon(DD, new Blob([JD], {
          type: "text/plain"
        })), FD)
      }
      sendUploadBeacon(DD, JD, FD) {
        return !(this.inFlightBytes + FD > 40960) && this.beaconSent(navigator.sendBeacon(DD, JD), FD)
      }
      countLabel(DD, JD) {
        var FD;
        void 0 !== DD && this.inFlightLabels.set(DD, (null !== (FD = this.inFlightLabels.get(DD)) && void 0 !== FD ? FD : 0) + JD)
      }
      beaconSent(DD, JD) {
        return DD && (this.inFlightBytes += JD, setTimeout((() => {
          this.inFlightBytes -= JD
        }), 1e4)), DD
      }
    }
  },
  42617: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      g: () => dD,
      k: () => xD
    });
    var kD = FD(42542),
      sD = FD(1473);
    const UD = 3e4;

    function xD(DD, JD, FD, sD) {
      const UD = (0, kD.f)(JSON.stringify({
          uploadToken: DD,
          sentAtMs: sD,
          events: []
        })),
        xD = [];
      let dD = [],
        uD = UD;
      for (const pD of JD) {
        const JD = (0, kD.f)(JSON.stringify(pD)) + 1;
        dD.length > 0 && (dD.length >= FD.maxEvents || uD + JD > FD.maxBodyBytes) && (xD.push({
          uploadToken: DD,
          sentAtMs: sD,
          events: dD
        }), dD = [], uD = UD), dD.push(pD), uD += JD
      }
      return dD.length > 0 && xD.push({
        uploadToken: DD,
        sentAtMs: sD,
        events: dD
      }), xD
    }
    async function dD(DD) {
      if (!DD.ok) return {
        outcome: 408 === DD.status || 429 === DD.status || DD.status >= 500 ? "retryLater" : "dropped"
      };
      const JD = await DD.json();
      return "rejected" in JD ? {
        outcome: JD.retryable ? "retryLater" : "refused",
        reason: JD.reason
      } : {
        outcome: "sent"
      }
    }
    async function uD(DD, JD, FD) {
      const kD = (0, sD.t)(UD);
      try {
        const UD = await fetch(DD, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(JD),
            signal: void 0 === FD ? kD : (0, sD.k)([kD, FD])
          }),
          {
            outcome: xD,
            reason: uD
          } = await dD(UD);
        return "refused" === xD || "dropped" === xD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uD&&void 0!==uD?uD:UD.status}`), xD) : "sent" === xD ? "uploaded" : "retryLater"
      } catch (xD) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", xD), "retryLater"
      }
    }
  },
  9608: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    let kD = null;

    function sD() {
      return kD ??= (async () => {
        try {
          const DD = navigator.userAgentData;
          return void 0 === DD ? "none (the browser has none)" : await DD.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (DD) {
          return `failed (${String(DD)})`
        }
      })(), kD
    }
  },
  42534: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD,
      i: () => xD,
      j: () => dD,
      l: () => kD
    });
    const kD = "/index/replay/timeline",
      sD = 102400,
      UD = 100,
      xD = 64,
      dD = 32768
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);