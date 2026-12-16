export const id = 74;
export const ids = [74];
export const modules = {
  9985: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      g: () => xI,
      i: () => gI,
      l: () => EI,
      n: () => wI
    });
    var pI = iI(1089);
    const rI = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      mI = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function EI(II) {
      if ("ios" === II.os) return function(II) {
        if (null !== II.appIosVersion) return {
          version: II.appIosVersion,
          source: "ios_app"
        };
        const JI = (0, pI.h)(II.userAgent);
        if (null !== JI) return {
          version: JI,
          source: "in_app_browser"
        };
        const {
          browser: iI,
          os: rI
        } = II.agent;
        if ("Safari" === iI.name && iI.version) return {
          version: iI.version,
          source: "safari"
        };
        const mI = rI.version;
        if ("iOS" !== rI.name || !mI) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [EI, gI = 0] = mI.split(".").map(Number);
        return EI < 18 || 18 === EI && gI < 6 ? {
          version: mI,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${mI}, frozen from iOS 26`
        }
      }(II);
      const JI = II.hintsPlatformVersion;
      if (JI) return {
        version: JI,
        source: "client_hints"
      };
      const iI = II.agent.os.version;
      return iI ? {
        version: iI,
        source: rI.has(iI) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function gI(II) {
      const JI = EI(II);
      if ("none" === JI.source) return JI.why ? `? (${JI.why})` : "?";
      const iI = "client_hints" === JI.source && "windows" === II.os ? `${wI(JI.version)}, ` : "";
      return `${JI.version} (${iI}${mI[JI.source]})`
    }

    function wI(II) {
      const JI = parseInt(II, 10);
      return JI >= 13 ? "Windows 11" : JI >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function MI(II) {
      var JI;
      return (null !== (JI = II.fullVersionList) && void 0 !== JI ? JI : []).filter((II => {
        let {
          brand: JI
        } = II;
        return !/not.a.brand/i.test(JI)
      }))
    }

    function uI(II) {
      var JI;
      const iI = MI(II),
        pI = null !== (JI = iI.find((II => {
          let {
            brand: JI
          } = II;
          return "Chromium" !== JI
        }))) && void 0 !== JI ? JI : iI[0];
      return null !== pI && void 0 !== pI ? pI : null
    }

    function xI(II) {
      const JI = MI(II).map((II => {
        let {
          brand: JI,
          version: iI
        } = II;
        return `${JI} ${iI}`
      }));
      return `${II.platform} ${II.platformVersion||"?"}, ${JI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
    }
  },
  42956: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      ReplayPostHog: () => si
    });
    var pI = iI(5765),
      rI = iI(42958),
      mI = iI(42950);
    class EI {
      constructor(II) {
        this.replay = II, this.unsent = []
      }
      add(II, JI) {
        this.unsent.push({
          tag: II,
          payload: JI
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const gI = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      wI = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      MI = "redacted",
      uI = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      xI = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      kI = /\/play\//i,
      eI = /lobby|party/i;

    function PI(II) {
      try {
        return decodeURIComponent(II)
      } catch {
        return null
      }
    }

    function DI(II) {
      const JI = II.includes("%") ? PI(II) : null;
      if (null === JI || JI === II) return II;
      let iI = LI(`?${JI}`).slice(1);
      return iI === JI && (iI = DI(JI)), iI === JI ? II : encodeURIComponent(iI)
    }

    function LI(II) {
      return II.includes("=") || kI.test(II) ? II.replace(uI, ((II, JI, iI, pI) => {
        var rI;
        const mI = (null !== (rI = PI(iI)) && void 0 !== rI ? rI : iI).toLowerCase();
        if (gI.has(mI)) return `${JI}${iI}=${MI}`;
        if (wI.has(mI) && "" !== pI) return `${JI}${iI}=<masked>`;
        const EI = DI(pI);
        return EI === pI ? II : `${JI}${iI}=${EI}`
      })).replace(xI, `$1${MI}`) : II
    }
    const XI = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function HI(II, JI) {
      return XI.has(II.toLowerCase()) ? LI(JI) : JI
    }

    function qI(II) {
      return eI.test(II) ? MI : LI(II)
    }

    function hI(II) {
      if (II)
        for (const [JI, iI] of Object.entries(II)) "string" === typeof iI && (II[JI] = LI(iI))
    }

    function ZI(II) {
      var JI;
      Array.isArray(II.payload) && (II.payload = (JI = II.payload).some((II => "string" === typeof II && eI.test(II))) ? [JSON.stringify(MI)] : JI.map((II => "string" === typeof II ? LI(II) : II))), Array.isArray(II.trace) && (II.trace = II.trace.map((II => "string" === typeof II ? LI(II) : II)))
    }

    function KI(II) {
      if (null === II) return null;
      const JI = II.properties.$snapshot_data;
      return hI(II.properties), hI(II.properties.$set), hI(II.properties.$set_once), hI(II.$set), hI(II.$set_once),
        function(II) {
          if (Array.isArray(II))
            for (const JI of II) {
              const II = null === JI || void 0 === JI ? void 0 : JI.data;
              if (!II || "object" !== typeof II) continue;
              "string" === typeof II.href && (II.href = LI(II.href));
              const iI = II.payload;
              iI && "object" === typeof iI && (JI.type === pI.b.Plugin && "string" === typeof II.plugin && II.plugin.includes("console") ? ZI(iI) : hI(iI))
            }
        }(JI), II
    }
    const yI = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      cI = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      nI = new Set(["data-pad-key", "data-pad-repeat"]),
      CI = new Set(["href", "src", "srcset", "xlink:href"]),
      FI = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      NI = "img, picture, video";

    function AI(II, JI, iI) {
      const pI = II.toLowerCase();
      return "style" === pI ? JI.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : CI.has(pI) && "A" !== iI.tagName ? HI(II, JI) : yI.has(pI) || cI.has(pI) || pI.startsWith("data-pad-") && !nI.has(pI) ? JI : JI.replace(/\S/g, "*")
    }

    function VI(II) {
      if (!/^(https?:\/\/|\/)/i.test(II)) return II;
      let JI;
      try {
        JI = new URL(II, "https://bloxd.invalid")
      } catch {
        return II
      }
      const [iI = "", ...pI] = JI.pathname.split("/").slice(1), rI = `/${iI}${pI.some((II=>""!==II))?"/*":""}`;
      return II.startsWith("/") ? rI : `${JI.origin}${rI}`
    }

    function bI(II) {
      if (II)
        for (const [JI, iI] of Object.entries(II)) FI.has(JI) ? delete II[JI] : "string" === typeof iI && (II[JI] = VI(iI))
    }

    function WI(II) {
      ! function(II) {
        if (Array.isArray(II))
          for (const JI of II) {
            const II = null === JI || void 0 === JI ? void 0 : JI.data;
            II && "object" === typeof II && ("string" === typeof II.href && (II.href = VI(II.href)), II.payload && "object" === typeof II.payload && bI(II.payload))
          }
      }(II.properties.$snapshot_data), bI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), bI(II.properties.$set), bI(II.properties.$set_once), bI(II.$set), bI(II.$set_once)
    }
    const GI = pI.i.map((II => `.${II}`)).join(", "),
      jI = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      oI = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      fI = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", GI, jI].join(", ");

    function sI(II, JI) {
      try {
        if (JI && null === JI.closest(fI)) return II
      } catch {}
      return "*".repeat(II.length)
    }

    function tI(II, JI, iI) {
      if (oI.has(II.toLowerCase())) try {
        if (!iI || null !== iI.closest(jI)) return "*".repeat(JI.length)
      } catch {
        return "*".repeat(JI.length)
      }
      return HI(II, JI)
    }
    const SI = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function TI(II, JI) {
      return null !== JI && void 0 !== JI && JI.closest(GI) && !JI.closest(jI) ? II : II.replace(/\S/g, "*")
    }

    function dI(II) {
      const JI = function(II) {
        return II.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...SI, NI].join(", "),
            maskTextSelector: "*",
            maskTextFn: II.showsChat ? TI : null,
            maskAttributeFn: AI,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...SI, (JI = II.ownOrigins, `img[src^="http"]${JI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
            maskTextSelector: II.showsChat ? jI : `${jI}, ${GI}`,
            maskAttributeFn: tI,
            maskInputFn: II.showsInputs ? sI : null
          }
        };
        var JI
      }(II);
      return {
        api_host: II.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: II.recordingId,
          isIdentifiedID: !1,
          sessionID: II.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...wI],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: II.allowAutomatedBrowsers,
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
        enable_recording_console_log: JI.enable_recording_console_log,
        before_send: JI => {
          const iI = KI(JI);
          return null === iI || (II.anonymised && WI(iI), "$snapshot" === iI.event ? function(II, JI) {
            const {
              $snapshot_data: iI,
              $window_id: pI
            } = II.properties;
            try {
              JI({
                windowId: pI,
                events: iI
              })
            } catch (rI) {
              console.error("Session replay couldn't take a page recording batch.", rI)
            }
          }(iI, II.onDomBatch) : II.onTimelineEvent(iI)), null
        },
        disable_session_recording: !II.recordDom,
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
          ...JI.session_recording
        }
      }
    }

    function aI() {
      return window.__PosthogExtensions__
    }
    var OI = iI(5974),
      YI = iI(6877),
      RI = iI(5929),
      QI = iI(986),
      UI = iI(991),
      lI = iI(5961),
      vI = iI(2358),
      zI = iI(9985),
      BI = iI(9981),
      IJ = iI(114),
      JJ = iI(998),
      iJ = iI(1102),
      pJ = iI(1005),
      rJ = iI(6911);
    const mJ = /^\d{1,10}$/,
      EJ = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function gJ(II) {
      return Object.fromEntries(II.filter((II => null !== II[1] && "" !== II[1])))
    }

    function wJ() {
      var II;
      const JI = (0, JJ.e)();
      return gJ([
        ["device_pixel_ratio", Math.round(100 * (0, pJ.g)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (II = ["rec2020", "p3"].find((II => matchMedia(`(color-gamut: ${II})`).matches))) && void 0 !== II ? II : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, IJ.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === JI ? null : JI]
      ])
    }

    function MJ() {
      const II = (0, IJ.getGpuVendor)();
      return gJ([
        ["gpu_vendor", II],
        ["gpu_family", (0, UI.p)()],
        ["gpu_class", (0, QI.q)(II)],
        ["gpu_model", (0, UI.r)()]
      ])
    }

    function uJ(II) {
      return void 0 !== II && EJ.test(II) ? II : null
    }
    class xJ {
      constructor(II) {
        this.replay = II, this.refreshHz = null
      }
      start() {
        Promise.all([(0, BI.e)(), (0, rJ.r)()]).then((II => {
          let [JI] = II;
          this.tag(function(II) {
            var JI, iI;
            const pI = (0, IJ.getOperatingSystem)(),
              rI = uJ(null === II || void 0 === II ? void 0 : II.platformVersion),
              mI = null === II ? null : (0, zI.d)(II),
              EI = uJ(null === mI || void 0 === mI ? void 0 : mI.version),
              gI = (0, zI.l)({
                os: pI,
                userAgent: navigator.userAgent,
                agent: (0, IJ.getUserAgentDetails)(),
                appIosVersion: iJ.k,
                hintsPlatformVersion: null !== rI && void 0 !== rI ? rI : void 0
              }),
              wI = "none" === gI.source || "frozen_user_agent" === gI.source ? null : gI;
            return gJ([
              ["android_model", (0, rJ.b)()],
              ["cpu_architecture", (0, rJ.j)()],
              ["os_bitness", "32" === (null === II || void 0 === II ? void 0 : II.bitness) || "64" === (null === II || void 0 === II ? void 0 : II.bitness) ? II.bitness : null],
              ["browser_full_version", null !== mI && null !== EI ? `${mI.brand.slice(0,40)} ${EI}` : null],
              ["real_os_version", null !== (JI = null === wI || void 0 === wI ? void 0 : wI.version) && void 0 !== JI ? JI : null],
              ["real_os_version_source", null !== (iI = null === wI || void 0 === wI ? void 0 : wI.source) && void 0 !== iI ? iI : null],
              ["windows_release", "windows" === pI && null !== rI ? (0, zI.n)(rI) : null]
            ])
          }("string" === typeof JI ? null : JI))
        })), vI.appBridge.ready.then((() => {
          this.tag(function() {
            var II, JI;
            const iI = null !== (II = null === (JI = vI.appBridge.appHello) || void 0 === JI ? void 0 : JI.build) && void 0 !== II ? II : "";
            return gJ([
              ["app_version", (0, YI.d)()],
              ["app_build", mJ.test(iI) ? iI : null]
            ])
          }())
        })), (0, lI.m)((II => {
          this.onAnalyticsUpdate(II)
        }))
      }
      onAnalyticsUpdate(II) {
        const JI = (0, OI.m)(II, "Mw");
        if (void 0 === JI) return;
        const iI = Math.round(JI);
        iI !== this.refreshHz && (this.refreshHz = iI, this.tag(gJ([
          ["refresh_hz", iI],
          ["refresh_hz_band", (0, RI.j)(iI)]
        ])))
      }
      tag(II) {
        Object.keys(II).length > 0 && this.replay.setSessionProperties(II)
      }
    }
    var kJ = iI(789),
      eJ = iI(870);

    function PJ() {
      var II;
      const JI = navigator,
        iI = new Date;
      return {
        local_hour: iI.getHours(),
        local_weekday: iI.getDay(),
        ...JI.hardwareConcurrency ? {
          cpu_cores: JI.hardwareConcurrency
        } : {},
        ...JI.deviceMemory ? {
          device_memory_gb: JI.deviceMemory
        } : {},
        ...null !== (II = JI.connection) && void 0 !== II && II.effectiveType ? {
          network_type: JI.connection.effectiveType
        } : {},
        ...wJ()
      }
    }

    function DJ(II) {
      var JI;
      const iI = II.tags;
      return {
        panel_entry_reason: null !== (JI = iI.recording_reason) && void 0 !== JI ? JI : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === iI.sample_rate ? {} : {
          panel_entry_sample_rate: iI.sample_rate
        }
      }
    }

    function LJ(II, JI) {
      return {
        recording_id: II.recordingId,
        recording_scopes: II.scopes.join(","),
        dom_recorded: JI
      }
    }

    function XJ(II, JI) {
      const iI = {};
      for (const [pI, rI] of Object.entries(JI)) iI[`${II}${pI}`] = rI;
      return iI
    }
    var HJ = iI(1259),
      qJ = iI(7374);
    class hJ {
      constructor(II) {
        this.options = II, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(II, JI) {
        this.evictExpired(II, JI);
        let iI = this.buckets.get(II);
        var pI, rI;
        (void 0 === iI || JI - iI.startMs >= this.options.windowMs) && (iI = {
          startMs: JI,
          count: 0,
          suppressed: null !== (pI = null === (rI = iI) || void 0 === rI ? void 0 : rI.suppressed) && void 0 !== pI ? pI : 0
        }, this.buckets.set(II, iI));
        if (iI.count >= this.options.maxPerWindow) return iI.suppressed++, null;
        iI.count++;
        const mI = iI.suppressed;
        return iI.suppressed = 0, mI
      }
      evictExpired(II, JI) {
        if (!(JI - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = JI;
          for (const [iI, pI] of this.buckets) {
            const rI = (JI - pI.startMs) / this.options.windowMs;
            iI !== II && rI >= (0 === pI.suppressed ? 1 : 10) && this.buckets.delete(iI)
          }
        }
      }
    }

    function ZJ(II, JI, iI) {
      const pI = new URL(II);
      return pI.pathname = `${pI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(JI)}`, pI.searchParams.set("timestamp", String(Math.round(iI - 5e3))), pI.toString()
    }
    class KJ {
      constructor(II) {
        this.options = II, this.throttle = new hJ({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(II, JI) {
        const iI = Date.now(),
          pI = this.throttle.allow("logged", iI);
        var rI;
        null !== pI && this.options.captureError(II.message || II.name, {
          error_name: II.name || null,
          error_fingerprint: null !== (rI = JI.fingerprint) && void 0 !== rI ? rI : null,
          suppressed_since_last: pI
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: ZJ(this.options.dashboardHost, this.options.getSessionId(), iI)
          } : {}
        }
      }
    }

    function yJ(II) {
      return II < 50 ? "<50" : II < 100 ? "50-100" : II < 200 ? "100-200" : II < 400 ? "200-400" : "400+"
    }
    class cJ {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(II, JI) {
        this.gamesJoined.includes(II) || this.gamesJoined.push(II), null === this.firstGame && (this.firstGame = {
          joinedAtMs: JI,
          leftAtMs: null
        })
      }
      gameLeft(II) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = II)
      }
      setFlag(II) {
        return !this.flags.has(II) && (this.flags.add(II), !0)
      }
      setFpsTags(II) {
        this.fpsTags = II
      }
      addHitch(II) {
        return !(II <= this.maxHitchMs) && (this.maxHitchMs = II, !0)
      }
      addPingSample(II) {
        const JI = this.pingTags();
        this.pingSumMs += II, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, II);
        const iI = this.pingTags();
        return (null === JI || void 0 === JI ? void 0 : JI.ping_avg_bucket) !== (null === iI || void 0 === iI ? void 0 : iI.ping_avg_bucket) || (null === JI || void 0 === JI ? void 0 : JI.ping_max_bucket) !== (null === iI || void 0 === iI ? void 0 : iI.ping_max_bucket)
      }
      addUnboundKeyPresses(II) {
        for (const [iI, pI] of II) {
          var JI;
          this.unboundKeyPresses.set(iI, (null !== (JI = this.unboundKeyPresses.get(iI)) && void 0 !== JI ? JI : 0) + pI)
        }
      }
      setPointerDevice(II) {
        const JI = II !== this.pointerDevice;
        return this.pointerDevice = II, JI
      }
      toProperties() {
        var II;
        let JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(JI),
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
        let II = 0,
          JI = "",
          iI = 0;
        for (const [pI, rI] of this.unboundKeyPresses) II += rI, (rI > iI || rI === iI && pI < JI) && (JI = pI, iI = rI);
        return {
          unbound_key_presses: II,
          top_unbound_key: JI
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: yJ(this.pingSumMs / this.pingSamples),
          ping_max_bucket: yJ(this.maxPingMs)
        }
      }
      isQuickQuit(II) {
        var JI;
        if (null === this.firstGame) return !1;
        const iI = null !== (JI = this.firstGame.leftAtMs) && void 0 !== JI ? JI : II;
        return null !== iI && iI - this.firstGame.joinedAtMs < pI.r
      }
    }
    var nJ = iI(441),
      CJ = iI(800),
      FJ = iI(468),
      NJ = iI(1395),
      AJ = iI(792),
      VJ = iI(12),
      bJ = iI(2679),
      WJ = iI(1836),
      GJ = iI(19),
      jJ = iI(1829),
      oJ = iI(1689),
      fJ = iI(2072),
      sJ = iI(3079),
      tJ = iI(2228),
      SJ = iI(42918),
      TJ = iI(42910),
      dJ = iI(1761);
    class aJ {
      constructor(II, JI, iI) {
        this.replay = II, this.quitContext = JI, this.flows = iI, this.errorThrottle = new hJ({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new hJ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (II => {
            const JI = II.error;
            this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, JI instanceof Error ? JI.name : null, (0, TJ.b)(II))
          })), window.addEventListener("unhandledrejection", (II => {
            const JI = II.reason;
            this.captureError("unhandled_rejection", JI instanceof Error ? JI.message : String(JI), null, JI instanceof Error ? JI.name : null, (0, TJ.b)(II))
          })), GJ.p.subscribe("unrecoverableError", (II => {
            this.captureError("unrecoverable", II, null, null, !0)
          })),
          function(II) {
            var JI, iI;
            if ("undefined" === typeof PerformanceObserver || null === (JI = null === (iI = PerformanceObserver.supportedEntryTypes) || void 0 === iI ? void 0 : iI.includes("long-animation-frame")) || void 0 === JI || !JI) return;
            let pI = null;
            new PerformanceObserver((JI => {
              for (const mI of JI.getEntries()) {
                var iI, rI;
                const JI = mI,
                  EI = !(null !== pI && JI.startTime - pI.endMs < 50) || JI.duration >= 3 * (null !== (iI = null === (rI = pI) || void 0 === rI ? void 0 : rI.durationMs) && void 0 !== iI ? iI : 0);
                pI = {
                  endMs: JI.startTime + JI.duration,
                  durationMs: JI.duration
                }, !document.hidden && JI.duration >= 100 && EI && II({
                  frameMs: JI.duration,
                  mainThreadMs: (0, dJ.p)(JI)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((II => {
            this.onFrameHitch(II)
          }))
      }
      attachToRender() {
        var II;
        if (this.attachedToRender) return;
        const JI = (0, oJ.$)().gameRender();
        if (null === JI) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", JI.renderer]
          ]),
          ...MJ()
        });
        const iI = null !== (II = JI.contextEvents) && void 0 !== II ? II : JI.canvas;
        iI.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), iI.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(II, JI, iI, rI, mI) {
        const EI = qI(JI).slice(0, 300);
        mI && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const gI = this.errorThrottle.allow(`${II}:${EI}`, Date.now());
        null !== gI && (this.replay.captureClientError(II, EI, {
          source: iI,
          error_name: rI,
          suppressed_since_last: gI
        }), this.replay.addReplayMarker(pI.q.error, {
          kind: II,
          message: EI
        }))
      }
      onFrameHitch(II) {
        let {
          frameMs: JI,
          mainThreadMs: iI
        } = II;
        const pI = this.flows.stay;
        if (null === pI || null === pI.playableAtMs || performance.now() - pI.playableAtMs < 2e3) return;
        (0, tJ.v)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(JI));
        const rI = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== rI && this.replay.capture("frame_hitch", {
          kw: Math.round(JI),
          main_thread_ms: Math.round(iI),
          game_name_with_variation: pI.name,
          suppressed_since_last: rI
        })
      }
    }
    var OJ = iI(9698),
      YJ = iI(453),
      RJ = iI(1441);
    class QJ {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = II, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === JI ? 1 / 0 : II.indexOf(JI)
      }
      reach(II) {
        const JI = this.steps.indexOf(II);
        if (JI > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, JI), null;
        const iI = JI === this.gateIndex ? Math.max(JI, this.heldIndex) : JI;
        return iI <= this.furthestIndex ? null : (this.furthestIndex = iI, iI)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const UJ = {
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
    class lJ {
      constructor(II) {
        this.threshold = II, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(II) {
        const {
          count: JI,
          windowMs: iI
        } = this.threshold;
        if (!this.armed && II - this.lastAtMs >= iI && (this.armed = !0), this.lastAtMs = II, !this.armed) return !1;
        for (this.times.push(II); this.times.length > 0 && II - this.times[0] >= iI;) this.times.shift();
        return !(this.times.length < JI) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class vJ {
      constructor(II) {
        this.onSignal = II, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [JI, iI] of Object.entries(UJ)) this.bursts.set(JI, new lJ(iI))
      }
      note(II, JI) {
        if (this.bursts.get(II).note(JI)) {
          const {
            count: JI,
            windowMs: iI
          } = UJ[II];
          this.signal(II, JI, iI)
        }
      }
      checkIdle(II) {
        let {
          nowMs: JI,
          lastInputAtMs: iI,
          pointerLocked: pI,
          playable: rI,
          visible: mI
        } = II;
        JI - (null !== iI && void 0 !== iI ? iI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && pI && rI && mI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = II && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (II ? 1 : 0),
          frustration_signals: JI.join(",")
        }
      }
      signal(II, JI, iI) {
        this.signalCount++, this.seen.includes(II) || this.seen.push(II), this.onSignal(II, JI, iI)
      }
    }
    const zJ = OJ.e.indexOf("first_input"),
      BJ = OJ.e.indexOf("first_move"),
      Ii = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Ji {
      constructor(II, JI, iI) {
        this.replay = II, this.quitContext = JI, this.deps = iI, this.ladder = new QJ(OJ.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new hJ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new EI(II), this.frustration = new vJ(((II, JI, iI) => {
          this.onFrustration(II, JI, iI)
        })), JI.setFlowProperties((II => this.quitProperties(II)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var II;
        this.reachStep("page_loaded"), GJ.p.subscribe("sessionReplayStayOpened", (II => {
          this.resendStay(II)
        })), GJ.p.subscribe("pointerLockUpdate", (II => {
          this.pointerLockChanged(II)
        })), GJ.p.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), GJ.p.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), GJ.p.subscribe("controlsTutorialShown", (II => {
          this.controlsTutorialShown(II)
        })), GJ.p.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), GJ.p.subscribe("appManagerUpdated|menuStack", (II => {
          this.menuStackChanged(II)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (II = (0, SJ.d)()) || void 0 === II || II.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(II, JI, iI) {
        const pI = iI && JI === this.lastGameName;
        this.lastGameName = JI, this.stopWatchingMoves();
        const rI = {
          name: JI,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new QJ(OJ.e, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = rI, this.reachStayStep("joined"), II >= 2 && !pI && this.reachStep("second_game"), rI
      }
      gamePlayable() {
        const II = this.currentStay;
        null !== II && (II.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const II = this.currentStay;
        null === II || null === II.playableAtMs || II.ladder.furthestStepIndex >= zJ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Tx() {
        var II, JI, iI;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (JI = null === (iI = this.currentStay) || void 0 === iI ? void 0 : iI.playableAtMs) && void 0 !== JI ? JI : 0),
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
          input: Ii[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(II) {
        const JI = this.menuStack;
        this.menuStack = II;
        const iI = (0, RJ.D)(II);
        if (null === iI || JI.includes(iI)) return;
        if ("dialog" === iI.kind) return void this.menuOpened(iI.menu, "inventory" === iI.menu ? "first_inventory_open" : null);
        const pI = "pause" === iI.kind || iI.page === YJ.r.SETTINGS;
        this.menuOpened("pause" === iI.kind ? "pause" : iI.page, pI ? "first_settings_open" : null), pI && !(0, RJ.g)(JI) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(II) {
        II ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(II) {
        const JI = `controls_tutorial_${II}`;
        this.activations.has(JI) || (this.activations.add(JI), this.replay.capture("controls_tutorial_shown", {
          tutorial: II,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const II = this.currentStay;
        null !== II && II.unboundKeyPresses < OJ.i && (II.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: II.unboundKeyPresses
        }))
      }
      noteFrustration(II) {
        this.frustration.note(II, this.deps.now())
      }
      quitProperties(II) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(II),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var II;
        return {
          furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(II) {
        null !== this.ladder.reach(II) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(pI.q.step, {
          step: OJ.c.indexOf(II)
        }))
      }
      resendStay(II) {
        const JI = this.currentStay;
        var iI;
        null !== JI && JI.name === II && this.deps.publishStayProgress({
          furthestStep: null !== (iI = JI.ladder.furthest) && void 0 !== iI ? iI : void 0,
          unboundKeyPresses: JI.unboundKeyPresses
        })
      }
      reachStayStep(II) {
        var JI;
        const iI = null === (JI = this.currentStay) || void 0 === JI ? void 0 : JI.ladder;
        void 0 !== iI && null !== iI.reach(II) && this.deps.publishStayProgress({
          furthestStep: iI.furthest
        })
      }
      menuOpened(II, JI) {
        this.replay.capture("menu_opened", {
          menu: II
        }), null !== JI && this.activate(JI)
      }
      activate(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(II) || (this.activations.add(II), this.replay.capture(II, {
          ...JI,
          ...this.timing()
        }))
      }
      timing() {
        var II, JI;
        const iI = this.deps.now(),
          pI = null !== (II = null === (JI = this.currentStay) || void 0 === JI ? void 0 : JI.playableAtMs) && void 0 !== II ? II : null;
        return {
          ms_since_page_load: Math.round(iI),
          ms_since_playable: null === pI ? null : Math.round(iI - pI)
        }
      }
      onFrustration(II, JI, iI) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(pI.q.frustration, {
          signal: OJ.d.indexOf(II)
        });
        const rI = this.frustrationThrottle.allow(II, Date.now());
        null !== rI && this.replay.capture("frustration_signal", {
          signal: II,
          count: JI,
          window_ms: iI,
          suppressed_since_last: rI
        })
      }
      watchMoves() {
        var II, JI;
        if (0 === this.moveSubscriptions.length && (null !== (II = null === (JI = this.currentStay) || void 0 === JI ? void 0 : JI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < BJ) {
          const II = () => {
            this.moved()
          };
          this.moveSubscriptions = [GJ.p.subscribe("usedKeyboard", II), GJ.p.subscribe("stickMoved", II)]
        }
      }
      stopWatchingMoves() {
        for (const II of this.moveSubscriptions) GJ.p.unsubscribe(II);
        this.moveSubscriptions = []
      }
    }
    const ii = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      ri = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function mi(II) {
      var JI;
      return null !== (JI = ri.find((JI => II.includes(JI)))) && void 0 !== JI ? JI : "none"
    }

    function Ei(II, JI, iI) {
      return null !== II && JI - II < iI
    }
    class gi {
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
      setFlowProperties(II) {
        this.flowProperties = II
      }
      noteInput(II) {
        this.history.lastInputAtMs = II
      }
      noteHitch(II) {
        this.history.lastHitchAtMs = II
      }
      noteDeath(II) {
        this.history.lastDeathAtMs = II
      }
      noteError(II) {
        this.history.lastErrorAtMs = II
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
      noteAdFinished(II) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = II
      }
      noteLoadStep(II) {
        this.lastLoadStep = II
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(II) {
        const JI = function(II, JI) {
            var iI, pI;
            const rI = [];
            return Ei(JI.lastHitchAtMs, II.nowMs, 15e3) && rI.push("quit_after_hitch"), Ei(JI.lastDeathAtMs, II.nowMs, 15e3) && rI.push("quit_after_death"), II.loading ? rI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || rI.push("quit_in_menu"), Ei(null !== (iI = JI.lastInputAtMs) && void 0 !== iI ? iI : 0, II.nowMs, 6e4) || rI.push("quit_idle"), (!0 === JI.adPlaying || Ei(null !== (pI = JI.lastAdFinishedAtMs) && void 0 !== pI ? pI : null, II.nowMs, 3e4)) && rI.push("quit_after_ad"), rI
          }(II, this.history),
          iI = function(II, JI) {
            var iI;
            return Ei(JI.lastDeathAtMs, II, 1e4) || Ei(null !== (iI = JI.lastErrorAtMs) && void 0 !== iI ? iI : null, II, 1e4)
          }(II.nowMs, this.history),
          pI = {
            quit_from: II.quitFrom,
            in_game: II.inGame,
            quit_reasons: JI.join(","),
            quit_reason: mi(JI),
            rage_quit: iI,
            ...this.flowProperties(iI)
          };
        var rI;
        JI.includes("quit_during_load") && (pI.last_load_step = null !== (rI = this.lastLoadStep) && void 0 !== rI ? rI : "none");
        null !== II.gameName && (pI.game_name_with_variation = II.gameName, pI.game_name = (0, FJ.Xb)(II.gameName));
        for (const mI of ii) pI[mI] = JI.includes(mI);
        return {
          reasons: JI,
          properties: pI
        }
      }
    }
    class wi {
      constructor(II) {
        this.deps = II, this.quitContext = new gi, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(II) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", II)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(II) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: II
        })
      }
      gameLeft(II) {
        const JI = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          iI = this.switching,
          pI = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === II) return;
        if (iI || (this.loading = !1), JI) return void this.quitContext.forgetGame();
        const rI = this.quitContext.quit({
          quitFrom: "game",
          gameName: II,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: pI,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), iI ? this.captureSwitch(rI) : this.startPendingQuit(rI)
      }
      gameReplayOpened(II) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(II), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: II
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
      pageHidden(II) {
        if (this.exited) return;
        this.exited = !0;
        const JI = this.pendingQuit;
        null !== JI && (clearTimeout(JI.timer), this.pendingQuit = null, this.deps.onGameQuit(JI.quit), this.deps.captureOnExit("quit_context", JI.quit.properties, JI.atEpochMs));
        const iI = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          pI = this.quitContext.quit(iI);
        this.inGame && this.deps.onGameQuit(pI), this.deps.captureOnExit("quit_context", {
          ...II,
          ...pI.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(II) {
        this.resolvePendingQuitAsSwitch();
        const JI = {
          quit: II,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === JI && (this.pendingQuit = null, this.deps.onGameQuit(II), this.deps.capture("quit_context", II.properties, JI.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = JI
      }
      resolvePendingQuitAsSwitch() {
        const II = this.pendingQuit;
        null !== II && (clearTimeout(II.timer), this.pendingQuit = null, "string" === typeof II.quit.properties.game_name_with_variation && this.captureSwitch(II.quit))
      }
      captureSwitch(II) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: II.properties.game_name_with_variation,
          from_game_name: II.properties.game_name,
          after_death: II.reasons.includes("quit_after_death"),
          after_hitch: II.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Mi = iI(9704);
    class ui {
      constructor(II) {
        this.replay = II, this.pointerLockThrottle = new hJ({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(II) {
        II.onUnboundKey((II => {
          this.onUnboundKey(II)
        })), II.onPointerLock((II => {
          const JI = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== JI && this.replay.capture("pointer_lock_changed", {
            locked: II,
            in_game: "inGame" === VJ.d.get("gameState"),
            menu_open: (0, tJ.v)(),
            suppressed_since_last: JI
          })
        })), GJ.p.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(II) {
        var JI, iI;
        const pI = (0, jJ.c)().gameNameWithVariation;
        pI !== this.game && (this.flush(!1), this.game = pI);
        const rI = null !== (JI = (0, Mi.f)(II)) && void 0 !== JI ? JI : II;
        this.counts.set(rI, (null !== (iI = this.counts.get(rI)) && void 0 !== iI ? iI : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(II) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const JI = (iI = this.counts, [...iI].sort(((II, JI) => JI[1] - II[1] || (II[0] < JI[0] ? -1 : 1))));
        var iI;
        let pI = 0;
        for (const [, mI] of JI) pI += mI;
        const rI = {
          key_counts: Object.fromEntries(JI),
          keys: JI.map((II => {
            let [JI] = II;
            return JI
          })).join(","),
          top_key: JI[0][0],
          presses: pI,
          game_name: null === this.game ? null : (0, FJ.Xb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), II ? this.replay.captureOnExit("unbound_keys", rI) : this.replay.capture("unbound_keys", rI)
      }
    }
    var xi = iI(765);

    function ki(II) {
      var JI, iI;
      return null !== (JI = null === (iI = xi.n[II]) || void 0 === iI ? void 0 : iI.toLowerCase()) && void 0 !== JI ? JI : String(II)
    }
    class ei {
      constructor(II, JI) {
        this.replay = II, this.quitContext = JI, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(II) {
        if (this.steps.has(II)) return;
        const JI = performance.now();
        this.steps.set(II, JI);
        const iI = ki(II);
        this.quitContext.noteLoadStep(iI), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: iI,
          step_number: II,
          ms_since_page_load: Math.round(JI),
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
        let II = null,
          JI = null;
        for (const [pI, rI] of [...this.steps].sort(((II, JI) => II[1] - JI[1]))) null !== JI && (null === II || rI - JI > II.ms) && (II = {
          step: pI,
          ms: rI - JI
        }), JI = rI;
        const iI = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: iI,
          slowest_load_step: null === II ? null : ki(II.step),
          slowest_load_step_ms: null === II ? null : Math.round(II.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var Pi = iI(822);
    class Di {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(II) {
        if (this.events++, 0 !== II.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: JI,
            deltaY: iI
          } = II;
          0 === JI || 0 === iI || II.shiftKey || this.diagonals++, 0 !== iI && this.addPixelStep(Math.abs(iI))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(II) {
        this.pixelEvents++, 0 === this.notch && II >= 10 && (this.notch = II), (II >= 2 && II === this.previousDelta || this.isWholeNotches(II)) && this.mouseLikeEvents++, this.previousDelta = II
      }
      isWholeNotches(II) {
        if (0 === this.notch || II < 10) return !1;
        const JI = II > this.notch ? II / this.notch : this.notch / II;
        return Math.abs(JI - Math.round(JI)) < .02
      }
      decide() {
        const II = this.pixelEvents >= 20,
          JI = this.sawPinchGesture || this.diagonals > 0,
          iI = this.sawPinchGesture || this.diagonals >= 3 || II && this.mouseLikeEvents <= .3 * this.pixelEvents,
          pI = this.lineEvents >= 3 || II && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return iI && this.lineEvents > 0 || pI && JI ? "unknown" : iI ? "touchpad" : pI ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Li {
      constructor(II) {
        this.replay = II, this.classifier = new Di, this.listening = new AbortController
      }
      start() {
        const II = (0, Pi.b)();
        if ("touchOnly" === II) return;
        const JI = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (II => {
          this.settle(this.classifier.addWheel(II))
        }), JI), "mouseOnly" === II && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), JI)
      }
      settle(II) {
        null !== II && (this.listening.abort(), this.replay.setPointerDevice(II))
      }
    }
    const Xi = ["keydown", "pointerdown", "touchstart"];

    function Hi() {
      return performance.getEntriesByType("navigation")[0]
    }
    class qi {
      constructor(II) {
        this.replay = II, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(II) {
            var JI;
            let iI = !1;
            const pI = (JI, pI, rI) => {
              iI || (iI = !0, II(JI, pI, rI))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (JI = PerformanceObserver.supportedEntryTypes) && void 0 !== JI && JI.includes("first-input")) {
              const II = new PerformanceObserver((JI => {
                const [iI] = JI.getEntries();
                II.disconnect(), pI(iI.name, iI.startTime, !0)
              }));
              return void II.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const rI = new AbortController,
              mI = II => {
                rI.abort(), pI(II.type, II.timeStamp, !1)
              };
            for (const EI of Xi) window.addEventListener(EI, mI, {
              capture: !0,
              passive: !0,
              signal: rI.signal
            })
          }(((II, JI, iI) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", II],
              ["ms_since_page_load", Math.round(JI)],
              ["buffered", iI]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(II, JI) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", II],
          ["ms_since_playable", Math.round(performance.now() - JI)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const II = Hi(),
          JI = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: II ? Math.round(II.responseStart) : null,
          first_contentful_paint_ms: JI ? Math.round(JI.startTime) : null,
          dom_content_loaded_ms: null !== II && void 0 !== II && II.domContentLoadedEventEnd ? Math.round(II.domContentLoadedEventEnd) : null,
          transfer_kb: II ? Math.round(II.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const iI = () => {
          var II, JI;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (II = null === (JI = Hi()) || void 0 === JI ? void 0 : JI.loadEventStart) && void 0 !== II ? II : performance.now())
          })
        };
        "complete" === document.readyState ? iI() : window.addEventListener("load", iI, {
          once: !0
        })
      }
    }
    class Zi {
      constructor(II, JI) {
        this.replay = II, this.quitContext = JI, this.settings = VJ.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        GJ.p.subscribe("purchaseStarted", (II => {
          let {
            product: JI
          } = II;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: JI
          })
        })), GJ.p.subscribe("purchaseEnded", (II => {
          let {
            outcome: JI
          } = II;
          this.replay.capture("purchase_ended", {
            outcome: JI
          })
        })), GJ.p.subscribe("adRequested", (II => {
          let {
            adKind: JI,
            provider: iI
          } = II;
          this.adRequest = {
            adKind: JI,
            provider: iI,
            atMs: performance.now()
          }
        })), GJ.p.subscribe("appManagerUpdated|soundOnFromAd", (II => {
          II && null !== this.playingAd ? this.onAdFinished() : II || null !== this.playingAd || this.onAdStarted()
        })), GJ.p.subscribe("appManagerUpdated|clientEscMenuOptions", (II => {
          VJ.d.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
        }))
      }
      onAdStarted() {
        var II, JI;
        const iI = performance.now(),
          pI = null !== this.adRequest && iI - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (II = null === pI || void 0 === pI ? void 0 : pI.adKind) && void 0 !== II ? II : "unknown",
          provider: null !== (JI = null === pI || void 0 === pI ? void 0 : pI.provider) && void 0 !== JI ? JI : null,
          startedAtMs: iI
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, iI))
      }
      onAdFinished() {
        const II = performance.now(),
          JI = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(II), this.replay.capture("ad_finished", {
          ...this.adProperties(JI, II),
          ad_ms: Math.round(II - JI.startedAtMs)
        })
      }
      adProperties(II, JI) {
        return {
          ad_kind: II.ad_kind,
          provider: II.provider,
          minutes_since_page_load: Math.floor(JI / 6e4),
          in_game: "inGame" === VJ.d.get("gameState")
        }
      }
      onSettingsChanged(II) {
        Object.assign(this.pendingSettings, function(II, JI) {
          const iI = {};
          for (const pI of Object.keys(JI)) II[pI] !== JI[pI] && (iI[pI] = JI[pI]);
          return iI
        }(this.settings, II)), this.settings = II, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Ki(II) {
      switch ((0, nJ.m)(II)) {
        case CJ.c.DISCORD_GUILD:
          return "discord_guild";
        case CJ.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, nJ.w)(II) ? "public" : "private"
      }
    }
    class yi {
      constructor(II) {
        this.replay = II, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new qi(II), this.leaves = new wi({
          capture: (JI, iI, pI) => {
            void 0 === pI ? II.capture(JI, iI) : II.captureAt(JI, iI, pI)
          },
          captureOnExit: (JI, iI, pI) => {
            II.captureOnExit(JI, iI, pI)
          },
          onGameQuit: II => {
            let {
              reasons: JI,
              properties: iI
            } = II;
            const pI = iI.game_name_with_variation;
            GJ.p.Mx("sessionReplayGameQuit", {
              reasons: JI,
              gameName: "string" === typeof pI ? pI : null
            })
          },
          isMenuOpen: tJ.v,
          isJoinAbandoned: sJ.f,
          now: () => performance.now()
        }), this.joinLoad = new ei(II, this.leaves.quitContext), this.flows = function(II, JI) {
          return new Ji(II, JI, {
            now: () => performance.now(),
            isTouchScreen: () => VJ.d.get("isTouchScreen"),
            getInputDevice: () => VJ.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: II => {
              GJ.p.Mx("sessionReplayStayProgress", II)
            }
          })
        }(II, this.leaves.quitContext), this.health = new aJ(II, this.leaves.quitContext, this.flows)
      }
      start() {
        const II = (0, SJ.d)(),
          JI = new ui(this.replay);
        null !== II && JI.start(II), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const iI = VJ.d.get("gameState");
        "inGame" === iI ? this.joinConnectedGame() : "loadingScreen" !== iI && "findingLobby" !== iI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Zi(this.replay, this.leaves.quitContext).start(), new Li(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, oJ.P)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.oq()
        }), 1e3), window.addEventListener("pagehide", (() => {
          JI.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (II => {
          II.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const II = II => {
          var JI, iI;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(II.timeStamp), this.flows.input();
          const pI = null !== (JI = null === (iI = this.flows.stay) || void 0 === iI ? void 0 : iI.playableAtMs) && void 0 !== JI ? JI : null;
          this.pageEvents.firstInGameInputSent || null === pI || this.pageEvents.onFirstInGameInput(II.type, pI)
        };
        for (const JI of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(JI, II, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        GJ.p.subscribe("joinedGame", (II => {
          let {
            gameNameWithVariation: JI,
            lobbyName: iI
          } = II;
          (0, sJ.f)() || this.onJoinedGame(JI, iI)
        })), GJ.p.subscribe("leaveGame", (() => {
          var II, JI;
          const iI = null !== (II = null === (JI = this.flows.stay) || void 0 === JI ? void 0 : JI.name) && void 0 !== II ? II : null;
          this.onLeftGame(), this.leaves.gameLeft(iI)
        })), GJ.p.subscribe("replayViewer|replayLoaded", (() => {
          const II = this.flows.stay;
          null !== II && (this.onLeftGame(), this.leaves.gameReplayOpened(II.name))
        })), GJ.p.subscribe("matchmakeAndPlayStepCompleted", (II => {
          let {
            step: JI
          } = II;
          this.joinLoad.stepCompleted(JI)
        })), GJ.p.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), GJ.p.subscribe("joinFailed", (II => {
          let {
            step: JI,
            severity: iI
          } = II;
          this.leaves.joinFailed({
            step: JI,
            severity: iI,
            game_name_with_variation: (0, jJ.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), GJ.p.subscribe("kickedForAfk", (() => {
          var II, JI;
          this.leaves.kickedForAfk(null !== (II = null === (JI = this.flows.stay) || void 0 === JI ? void 0 : JI.name) && void 0 !== II ? II : null)
        })), GJ.p.subscribe("unwantedLeftGame", (II => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: II.reason,
            can_reconnect: II.canReconnect,
            automatically_reconnect: II.automaticallyReconnect,
            requires_refresh: II.requiresRefresh
          })
        })), GJ.p.subscribe("appManagerUpdated|gameState", (II => {
          "loadingScreen" === II ? this.leaves.joinStarted() : "findingLobby" === II ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: VJ.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === II ? this.onPlayable() : "landingPage" === II && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), GJ.p.subscribe("appManagerUpdated|gameEntrySource", (II => {
          "autoReconnect" !== II && "manualReconnect" !== II || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === II
          })
        })), GJ.p.subscribe("sessionReplayPlayerKill", (II => {
          let {
            killstreak: JI
          } = II;
          this.replay.capture("player_kill", {
            killstreak: JI
          })
        }))
      }
      onPlayable() {
        (0, sJ.f)() || (0, jJ.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, jJ.f)()) return;
        const {
          gameNameWithVariation: II,
          lobbyName: JI
        } = (0, jJ.c)();
        null !== II && null !== JI ? this.onJoinedGame(II, JI) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(II, JI) {
        this.replay.takeFullSnapshot();
        const iI = (0, nJ.w)(JI),
          pI = VJ.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, II, "autoReconnect" === pI || "manualReconnect" === pI), "inGame" === VJ.d.get("gameState") && this.flows.gamePlayable();
        const rI = fJ.clientSidePartyStateManager.getPartyInformation(),
          mI = {
            game_name: (0, FJ.Xb)(II),
            game_name_with_variation: II,
            game_number: this.gamesJoined,
            game_analytics_id: (0, NJ.g)(II, iI),
            is_custom_game: (0, AJ.k)(II),
            lobby_type: Ki(JI),
            in_party: null !== rI,
            party_size: null === rI ? 0 : rI.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(II, mI), this.replay.capture("game_joined", {
          ...mI,
          entry_source: pI
        }), this.replay.capture("$screen", {
          $screen_name: mI.is_custom_game ? `custom: ${mI.game_analytics_id}` : mI.game_name
        }), this.subscribeToDeaths(II)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const II = this.flows.stay;
        null !== II && (this.replay.capture("game_left", {
          game_name_with_variation: II.name,
          duration_ms: Date.now() - II.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(II) {
        this.unsubscribeDeaths();
        let JI = !0;
        this.unsubscribeDeaths = bJ.gameBridge.subscribe("localPlayerAliveSet", (iI => {
          const rI = JI && !iI;
          if (JI = iI, rI) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [JI, iI, rI] = bJ.gameBridge.lookup("localPos", null), mI = {
              x: Math.round(JI),
              y: Math.round(iI),
              z: Math.round(rI)
            }, EI = this.flows.stay, gI = null === EI ? {} : {
              death_number: ++EI.deaths,
              seconds_since_join: Math.round((Date.now() - EI.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...mI,
              game_name_with_variation: II,
              ...gI
            }), this.replay.addReplayMarker(pI.q.death, mI)
          }
        }))
      }
      oq() {
        this.health.attachToRender();
        const II = performance.now(),
          JI = II - this.lastTickMs,
          iI = JI <= 5e3,
          rI = this.flows.stay;
        if (null !== rI && null !== rI.playableAtMs && !document.hidden && iI && rI.visiblePlayedMs < 6e4 && (rI.visiblePlayedMs += JI, rI.visiblePlayedMs >= 6e4)) {
          const JI = Math.round(II);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: rI.name,
            ms_since_page_load: JI,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: JI
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Tx();
        const mI = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(mI && iI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / JI : null);
        const EI = mI ? (0, WJ.c)() : null;
        var gI;
        (null !== EI && this.replay.addPingSample(EI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0) && (mI && (this.inputSinceActiveMarker || !0 === (null === (gI = (0, SJ.d)()) || void 0 === gI ? void 0 : gI.isHeld())) && this.replay.addReplayMarker(pI.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var ci = iI(42876),
      ni = iI(1592),
      Ci = iI(1574),
      Fi = iI(42882),
      Ni = iI(42965);

    function Ai(II) {
      return II.map((II => {
        let {
          event: JI
        } = II;
        return JI.uuid
      }))
    }

    function Vi(II) {
      return II.length + 64
    }
    async function bi() {
      return new Response("{}")
    }

    function Wi(II, JI, iI, pI) {
      return Fi.h.fetch(II, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: JI,
        signal: (0, ni.v)(3e4)
      }, iI, void 0, pI)
    }
    class Gi {
      constructor(II) {
        var JI, iI, pI, rI;
        let mI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (JI = mI.url) && void 0 !== JI ? JI : `${Ci.clientSideServerUrls.indexUrl}${ci.l}`, this.post = null !== (iI = mI.post) && void 0 !== iI ? iI : Wi, this.isHidden = null !== (pI = mI.isHidden) && void 0 !== pI ? pI : () => "hidden" === document.visibilityState, this.journal = null !== (rI = mI.journal) && void 0 !== rI ? rI : null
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
      add(II) {
        var JI;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const iI = function(II) {
            const JI = {
              ...II.properties
            };
            return void 0 !== II.$set && (JI.$set = {
              ...II.properties.$set,
              ...II.$set
            }), void 0 !== II.$set_once && (JI.$set_once = {
              ...II.$set_once,
              ...II.properties.$set_once
            }), void 0 !== II.$unset && (JI.$unset = II.$unset), {
              uuid: II.uuid,
              event: II.event,
              timestampMs: II.timestamp.getTime(),
              properties: JSON.stringify(JI)
            }
          }(II),
          pI = (0, Fi.k)(JSON.stringify(iI));
        iI.properties.length > ci.i || iI.event.length > ci.g || Vi(this.uploadToken) + pI > ci.c ? console.warn(`Session replay timeline event ${iI.event.slice(0,ci.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: iI,
          bytes: pI,
          attempts: 0
        }), null === (JI = this.journal) || void 0 === JI || JI.timelineQueued(iI), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((II, JI) => II.event.timestampMs - JI.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const II = this.takeBatch();
          this.refusedTokens.has(II.uploadToken) ? this.settle(II, II.events) : this.send(II, this.unloading || this.isHidden())
        }
      }
      settle(II, JI) {
        var iI;
        II.journalled && JI.length > 0 && (null === (iI = this.journal) || void 0 === iI || iI.timelineSettled(Ai(JI)))
      }
      rejournal(II, JI) {
        if (!II.journalled) {
          II.journalled = !0;
          for (const {
              event: II
            }
            of JI) {
            var iI;
            null === (iI = this.journal) || void 0 === iI || iI.timelineQueued(II)
          }
        }
      }
      trimToCap() {
        var II;
        let JI = this.retries.length + this.queue.length - 1e3;
        if (JI <= 0) return void(this.overflowWarned = !1);
        const iI = Math.min(JI, this.retries.length),
          pI = this.retries.splice(0, iI);
        JI -= iI, pI.push(...this.queue.splice(0, JI)), null === (II = this.journal) || void 0 === II || II.timelineSettled(Ai(pI)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const II = this.queue.shift(),
          JI = [II];
        let iI = Vi(II.uploadToken) + II.bytes;
        for (; this.queue.length > 0 && JI.length < ci.d && this.queue[0].uploadToken === II.uploadToken && iI + this.queue[0].bytes <= 32768;) {
          const II = this.queue.shift();
          JI.push(II), iI += II.bytes
        }
        return {
          uploadToken: II.uploadToken,
          events: JI,
          journalled: !0
        }
      }
      async send(II, JI) {
        const iI = await this.sendOnce(II, JI ? JI => {
          JI ? (this.settle(II, II.events), II.journalled = !1) : this.rejournal(II, II.events)
        } : void 0);
        if ("refused" === iI && this.refusedTokens.add(II.uploadToken), "retryLater" !== iI) return void this.settle(II, II.events);
        const pI = [],
          rI = [];
        for (const mI of II.events)(++mI.attempts < 3 ? pI : rI).push(mI);
        rI.length > 0 && (this.settle(II, rI), console.error(`Session replay timeline: dropped ${rI.length} events after 3 attempts.`)), this.rejournal(II, pI), this.retries.push(...pI), this.trimToCap()
      }
      async sendOnce(II, JI) {
        const iI = {
            uploadToken: II.uploadToken,
            sentAtMs: Date.now(),
            events: II.events.map((II => II.event))
          },
          pI = JSON.stringify(iI);
        let rI, mI;
        try {
          rI = await this.post(this.url, pI, (0, Fi.k)(pI), JI), mI = await (0, Ni.i)(rI)
        } catch (EI) {
          return console.warn("Session replay timeline upload failed.", EI), "retryLater"
        }
        return "dropped" === mI.outcome ? console.error(`Session replay timeline upload failed with ${rI.status}; dropped ${II.events.length} events.`) : "refused" === mI.outcome && console.warn(`Session replay timeline refused: ${mI.reason}; dropping this recording's events.`), mI.outcome
      }
    }
    var ji = iI(42865),
      oi = iI(7347),
      fi = iI(1696);
    class si {
      constructor(II) {
        var JI;
        this.tags = new cJ, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new EI(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: iI
        } = II;
        this.onDomBatch = II.onDomBatch;
        const gI = null !== II.onDomBatch;
        gI && this.patchRecorder(), this.timeline = new Gi(iI.uploadToken, II.dryRun ? {
            post: bi
          } : {
            journal: II.timelineJournal
          }), this.timeline.start(),
          function(II) {
            const JI = {
                supportedCompression: [rI.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              iI = window;
            iI._POSTHOG_REMOTE_CONFIG = {
              ...iI._POSTHOG_REMOTE_CONFIG,
              [II]: {
                config: JI
              }
            }
          }(II.posthog.projectApiKey), rI.d.init(II.posthog.projectApiKey, dI({
            apiHost: II.posthog.apiHost,
            recordingId: iI.recordingId,
            recordDom: gI,
            ownOrigins: [window.location.origin, new URL(Ci.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: iI.anonymised,
            showsChat: (0, pI.A)(iI),
            showsInputs: (0, pI.B)(iI),
            allowAutomatedBrowsers: (0, oi.b)((0, oi.i)(), !1),
            onTimelineEvent: II => {
              this.timeline.add(II), "$pageview" === II.event && II.properties.$current_url && this.addReplayMarker("$pageview", {
                href: II.properties.$current_url
              })
            },
            onDomBatch: II => {
              this.takeDomBatch(II)
            }
          })), gI && rI.d.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = iI.recordingId, rI.d.onSessionId((II => {
            II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(II, JI) {
            const {
              recording: iI
            } = II, pI = {
              ...iI.tags,
              site_used: eJ.siteUsed,
              subsite_used: null !== eJ.subsiteUsed && void 0 !== eJ.subsiteUsed ? eJ.subsiteUsed : "",
              is_iframed: eJ.isIframed,
              entry_path: location.pathname,
              ...PJ(),
              ...LJ(iI, JI),
              client_build: kJ.c
            };
            rI.d.register(pI), null !== II.videoStatus && rI.d.register({
              replay_video_status: II.videoStatus
            }), rI.d.setPersonProperties(pI, {
              ...XJ("initial_", pI),
              ...DJ(iI)
            })
          }(II, gI), new xJ(this).start(),
          function(II) {
            if (II) return;
            const JI = II => {
                rI.d.register({
                  replay_visit_key: (0, qJ.i)(II)
                })
              },
              iI = (0, HJ.peekVisitSessionId)();
            null !== iI && JI(iI), (0, HJ.onVisitStarted)(JI)
          }(iI.anonymised), this.fpsMonitor = new mI.e({
            onEpisodeStarted: II => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(II)
              }), GJ.p.Mx("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: II => {
              this.capture("low_fps_episode", {
                duration_ms: II.durationMs,
                min_fps: II.minFps,
                avg_fps: II.avgFps
              }), GJ.p.Mx("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new KJ({
            dashboardHost: null !== (JI = II.posthog.dashboardHost) && void 0 !== JI ? JI : II.posthog.apiHost,
            recordingId: iI.recordingId,
            getSessionId: () => rI.d.get_session_id(),
            domRecorded: gI,
            captureError: (II, JI) => {
              this.captureClientError("logged", II, JI)
            }
          }), (0, fi.annotateLoggedErrors)(((II, JI) => this.errorLogLink.annotate(II, JI))), new yi(this).start()
      }
      capture(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        rI.d.capture(II, JI)
      }
      captureAt(II, JI, iI) {
        rI.d.capture(II, JI, {
          timestamp: new Date(iI)
        })
      }
      captureOnExit(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        rI.d.capture(II, JI, {
          timestamp: new Date(iI)
        })
      }
      captureClientError(II, JI, iI) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: II,
          message: qI(JI).slice(0, 300),
          source: null,
          error_name: null,
          ...iI
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const II = performance.now() + 1500,
          JI = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= II) && clearInterval(JI)
          }), 100)
      }
      setVideoStatus(II, JI) {
        rI.d.register({
          replay_video_status: II
        });
        const iI = "stopped_cellular" === II ? "cellular" : "stopped_error" === II ? "error" : null;
        null !== iI ? (this.capture("replay_video_stopped", {
          reason: iI,
          detail: null === JI ? null : qI(JI).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: iI
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(II, JI) {
        this.heldMarkers.add(pI.q.videoPaused, {
          paused: II,
          grabMs: Math.round(10 * JI) / 10
        })
      }
      stopDomRecording() {
        rI.d.stopSessionRecording(), rI.d.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), rI.d.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(II) {
        null !== this.onDomBatch ? this.onDomBatch(II) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var II;
        return !(null === (II = rI.d.sessionRecording) || void 0 === II || !II.started) && (aI().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const II = aI().rrwebPlugins,
            JI = II.getRecordConsolePlugin;
          II.getRecordConsolePlugin = () => JI({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const II = aI().rrweb.record,
          JI = II.takeFullSnapshot;
        II.takeFullSnapshot = II => {
          JI(II), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(pI.q.clock, {
          epochMs: (0, ji.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(II, JI) {
        this.clockMarked && II % JI !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(II) {
        var JI, iI;
        let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || rI.d.sessionRecordingStarted()) && null !== (JI = null === (iI = rI.d.sessionRecording) || void 0 === iI ? void 0 : iI.tryAddCustomEvent(II, pI)) && void 0 !== JI && JI
      }
      gameJoined(II, JI) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(JI), rI.d.register(JI), this.firstGameJoined || (this.firstGameJoined = !0, rI.d.setPersonProperties(void 0, {
          first_game_ever: JI.game_name,
          first_game_ever_with_variation: JI.game_name_with_variation,
          first_game_ever_analytics_id: JI.game_analytics_id
        })), this.tags.gameJoined(II, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(II) {
        this.tags.setFlag(II) && this.updateTags()
      }
      addHitch(II) {
        this.tags.addHitch(II) && this.updateTags()
      }
      setSessionProperties(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        rI.d.register(II), JI && rI.d.setPersonProperties(II)
      }
      addPingSample(II) {
        this.tags.addPingSample(II) && this.updateTags()
      }
      addFpsSample(II) {
        this.fpsMonitor.addSample(II, Date.now());
        const JI = this.fpsMonitor.getTags();
        null !== JI && (this.tags.setFpsTags(JI), this.updateTags())
      }
      addUnboundKeyPresses(II) {
        this.tags.addUnboundKeyPresses(II), this.updateTags()
      }
      setPointerDevice(II) {
        this.tags.setPointerDevice(II) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const II = this.tags.toProperties(),
          JI = JSON.stringify(II);
        JI !== this.lastTagsJson && (this.lastTagsJson = JI, rI.d.register(II), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, rI.d.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const II of this.gameContextKeys) rI.d.unregister(II);
        this.gameContextKeys = []
      }
    }
  },
  42865: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    const pI = 20;
    let rI = Date.now() - performance.now();

    function mI() {
      const II = performance.now(),
        JI = Date.now();
      return Math.abs(JI - (II + rI)) > pI && (rI = JI - II), II + rI
    }
  },
  42882: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      h: () => EI,
      k: () => mI
    });
    var pI = iI(2311);
    const rI = 32768;

    function mI(II) {
      return (new TextEncoder).encode(II).byteLength
    }
    const EI = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(II, JI, iI, rI, mI) {
        if (this.inFlightBytes + iI > 49152) return await fetch(II, JI);
        this.inFlightBytes += iI, this.countLabel(rI, 1), null === mI || void 0 === mI || mI(!0);
        const EI = () => {
          this.inFlightBytes -= iI, this.countLabel(rI, -1)
        };
        let gI;
        try {
          gI = await fetch(II, {
            ...JI,
            keepalive: !0
          })
        } catch (MI) {
          var wI;
          if (EI(), null !== (wI = JI.signal) && void 0 !== wI && wI.aborted || (0, pI.b)()) throw MI;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", MI), null === mI || void 0 === mI || mI(!1), await fetch(II, JI)
        }
        return EI(), gI
      }
      isInFlight(II) {
        var JI;
        return (null !== (JI = this.inFlightLabels.get(II)) && void 0 !== JI ? JI : 0) > 0
      }
      sendBeacon(II, JI) {
        const iI = mI(JI);
        return !(this.inFlightBytes + iI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([JI], {
          type: "text/plain"
        })), iI)
      }
      sendUploadBeacon(II, JI, iI) {
        return !(this.inFlightBytes + iI > 40960) && this.beaconSent(navigator.sendBeacon(II, JI), iI)
      }
      countLabel(II, JI) {
        var iI;
        void 0 !== II && this.inFlightLabels.set(II, (null !== (iI = this.inFlightLabels.get(II)) && void 0 !== iI ? iI : 0) + JI)
      }
      beaconSent(II, JI) {
        return II && (this.inFlightBytes += JI, setTimeout((() => {
          this.inFlightBytes -= JI
        }), 1e4)), II
      }
    }
  },
  42965: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      i: () => gI,
      m: () => EI
    });
    var pI = iI(42882),
      rI = iI(1592);
    const mI = 3e4;

    function EI(II, JI, iI, rI) {
      const mI = (0, pI.k)(JSON.stringify({
          uploadToken: II,
          sentAtMs: rI,
          events: []
        })),
        EI = [];
      let gI = [],
        wI = mI;
      for (const MI of JI) {
        const JI = (0, pI.k)(JSON.stringify(MI)) + 1;
        gI.length > 0 && (gI.length >= iI.maxEvents || wI + JI > iI.maxBodyBytes) && (EI.push({
          uploadToken: II,
          sentAtMs: rI,
          events: gI
        }), gI = [], wI = mI), gI.push(MI), wI += JI
      }
      return gI.length > 0 && EI.push({
        uploadToken: II,
        sentAtMs: rI,
        events: gI
      }), EI
    }
    async function gI(II) {
      if (!II.ok) return {
        outcome: 408 === II.status || 429 === II.status || II.status >= 500 ? "retryLater" : "dropped"
      };
      const JI = await II.json();
      return "rejected" in JI ? {
        outcome: JI.retryable ? "retryLater" : "refused",
        reason: JI.reason
      } : {
        outcome: "sent"
      }
    }
    async function wI(II, JI, iI) {
      const pI = (0, rI.v)(mI);
      try {
        const mI = await fetch(II, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(JI),
            signal: void 0 === iI ? pI : (0, rI.n)([pI, iI])
          }),
          {
            outcome: EI,
            reason: wI
          } = await gI(mI);
        return "refused" === EI || "dropped" === EI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==wI&&void 0!==wI?wI:mI.status}`), EI) : "sent" === EI ? "uploaded" : "retryLater"
      } catch (EI) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", EI), "retryLater"
      }
    }
  },
  9981: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    let pI = null;

    function rI() {
      return pI ??= (async () => {
        try {
          const II = navigator.userAgentData;
          return void 0 === II ? "none (the browser has none)" : await II.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (II) {
          return `failed (${String(II)})`
        }
      })(), pI
    }
  },
  42876: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      d: () => mI,
      g: () => EI,
      i: () => gI,
      l: () => pI
    });
    const pI = "/index/replay/timeline",
      rI = 102400,
      mI = 100,
      EI = 64,
      gI = 32768
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);