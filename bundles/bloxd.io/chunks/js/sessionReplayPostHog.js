export const id = 74;
export const ids = [74];
export const modules = {
  10176: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO,
      f: () => LO,
      h: () => uO,
      k: () => IO,
      o: () => kO
    });
    var TO = MO(1013);
    const SO = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      HO = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function IO(OO) {
      if ("ios" === OO.os) return function(OO) {
        if (null !== OO.appIosVersion) return {
          version: OO.appIosVersion,
          source: "ios_app"
        };
        const DO = (0, TO.g)(OO.userAgent);
        if (null !== DO) return {
          version: DO,
          source: "in_app_browser"
        };
        const {
          browser: MO,
          os: SO
        } = OO.agent;
        if ("Safari" === MO.name && MO.version) return {
          version: MO.version,
          source: "safari"
        };
        const HO = SO.version;
        if ("iOS" !== SO.name || !HO) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [IO, uO = 0] = HO.split(".").map(Number);
        return IO < 18 || 18 === IO && uO < 6 ? {
          version: HO,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${HO}, frozen from iOS 26`
        }
      }(OO);
      const DO = OO.hintsPlatformVersion;
      if (DO) return {
        version: DO,
        source: "client_hints"
      };
      const MO = OO.agent.os.version;
      return MO ? {
        version: MO,
        source: SO.has(MO) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function uO(OO) {
      const DO = IO(OO);
      if ("none" === DO.source) return DO.why ? `? (${DO.why})` : "?";
      const MO = "client_hints" === DO.source && "windows" === OO.os ? `${kO(DO.version)}, ` : "";
      return `${DO.version} (${MO}${HO[DO.source]})`
    }

    function kO(OO) {
      const DO = parseInt(OO, 10);
      return DO >= 13 ? "Windows 11" : DO >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function aO(OO) {
      var DO;
      return (null !== (DO = OO.fullVersionList) && void 0 !== DO ? DO : []).filter((OO => {
        let {
          brand: DO
        } = OO;
        return !/not.a.brand/i.test(DO)
      }))
    }

    function QO(OO) {
      var DO;
      const MO = aO(OO),
        TO = null !== (DO = MO.find((OO => {
          let {
            brand: DO
          } = OO;
          return "Chromium" !== DO
        }))) && void 0 !== DO ? DO : MO[0];
      return null !== TO && void 0 !== TO ? TO : null
    }

    function LO(OO) {
      const DO = aO(OO).map((OO => {
        let {
          brand: DO,
          version: MO
        } = OO;
        return `${DO} ${MO}`
      }));
      return `${OO.platform} ${OO.platformVersion||"?"}, ${DO.join(", ")||"?"}, ${OO.architecture||"?"} ${OO.bitness||"?"}-bit, model ${OO.model||"?"}, mobile ${OO.mobile}`
    }
  },
  42580: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      ReplayPostHog: () => lM
    });
    var TO = MO(5573),
      SO = MO(42589),
      HO = MO(42568);
    class IO {
      constructor(OO) {
        this.replay = OO, this.unsent = []
      }
      add(OO, DO) {
        this.unsent.push({
          tag: OO,
          payload: DO
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const uO = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      kO = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      aO = "redacted",
      QO = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      LO = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      gO = /\/play\//i,
      zO = /lobby|party/i;

    function EO(OO) {
      try {
        return decodeURIComponent(OO)
      } catch {
        return null
      }
    }

    function PO(OO) {
      const DO = OO.includes("%") ? EO(OO) : null;
      if (null === DO || DO === OO) return OO;
      let MO = xO(`?${DO}`).slice(1);
      return MO === DO && (MO = PO(DO)), MO === DO ? OO : encodeURIComponent(MO)
    }

    function xO(OO) {
      return OO.includes("=") || gO.test(OO) ? OO.replace(QO, ((OO, DO, MO, TO) => {
        var SO;
        const HO = (null !== (SO = EO(MO)) && void 0 !== SO ? SO : MO).toLowerCase();
        if (uO.has(HO)) return `${DO}${MO}=${aO}`;
        if (kO.has(HO) && "" !== TO) return `${DO}${MO}=<masked>`;
        const IO = PO(TO);
        return IO === TO ? OO : `${DO}${MO}=${IO}`
      })).replace(LO, `$1${aO}`) : OO
    }
    const XO = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function pO(OO, DO) {
      return XO.has(OO.toLowerCase()) ? xO(DO) : DO
    }

    function wO(OO) {
      return zO.test(OO) ? aO : xO(OO)
    }

    function CO(OO) {
      if (OO)
        for (const [DO, MO] of Object.entries(OO)) "string" === typeof MO && (OO[DO] = xO(MO))
    }

    function ZO(OO) {
      var DO;
      Array.isArray(OO.payload) && (OO.payload = (DO = OO.payload).some((OO => "string" === typeof OO && zO.test(OO))) ? [JSON.stringify(aO)] : DO.map((OO => "string" === typeof OO ? xO(OO) : OO))), Array.isArray(OO.trace) && (OO.trace = OO.trace.map((OO => "string" === typeof OO ? xO(OO) : OO)))
    }

    function KO(OO) {
      if (null === OO) return null;
      const DO = OO.properties.$snapshot_data;
      return CO(OO.properties), CO(OO.properties.$set), CO(OO.properties.$set_once), CO(OO.$set), CO(OO.$set_once),
        function(OO) {
          if (Array.isArray(OO))
            for (const DO of OO) {
              const OO = null === DO || void 0 === DO ? void 0 : DO.data;
              if (!OO || "object" !== typeof OO) continue;
              "string" === typeof OO.href && (OO.href = xO(OO.href));
              const MO = OO.payload;
              MO && "object" === typeof MO && (DO.type === TO.b.Plugin && "string" === typeof OO.plugin && OO.plugin.includes("console") ? ZO(MO) : CO(MO))
            }
        }(DO), OO
    }
    const UO = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      sO = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      AO = new Set(["data-pad-key", "data-pad-repeat"]),
      RO = new Set(["href", "src", "srcset", "xlink:href"]),
      jO = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      eO = "img, picture, video";

    function yO(OO, DO, MO) {
      const TO = OO.toLowerCase();
      return "style" === TO ? DO.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : RO.has(TO) && "A" !== MO.tagName ? pO(OO, DO) : UO.has(TO) || sO.has(TO) || TO.startsWith("data-pad-") && !AO.has(TO) ? DO : DO.replace(/\S/g, "*")
    }

    function iO(OO) {
      if (!/^(https?:\/\/|\/)/i.test(OO)) return OO;
      let DO;
      try {
        DO = new URL(OO, "https://bloxd.invalid")
      } catch {
        return OO
      }
      const [MO = "", ...TO] = DO.pathname.split("/").slice(1), SO = `/${MO}${TO.some((OO=>""!==OO))?"/*":""}`;
      return OO.startsWith("/") ? SO : `${DO.origin}${SO}`
    }

    function YO(OO) {
      if (OO)
        for (const [DO, MO] of Object.entries(OO)) jO.has(DO) ? delete OO[DO] : "string" === typeof MO && (OO[DO] = iO(MO))
    }

    function WO(OO) {
      ! function(OO) {
        if (Array.isArray(OO))
          for (const DO of OO) {
            const OO = null === DO || void 0 === DO ? void 0 : DO.data;
            OO && "object" === typeof OO && ("string" === typeof OO.href && (OO.href = iO(OO.href)), OO.payload && "object" === typeof OO.payload && YO(OO.payload))
          }
      }(OO.properties.$snapshot_data), YO(OO.properties), "$screen" === OO.event && String(OO.properties.$screen_name).startsWith("custom: ") && (OO.properties.$screen_name = `custom: ${String(OO.properties.game_analytics_id)}`), YO(OO.properties.$set), YO(OO.properties.$set_once), YO(OO.$set), YO(OO.$set_once)
    }
    const fO = TO.h.map((OO => `.${OO}`)).join(", "),
      NO = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      lO = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      dO = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", fO, NO].join(", ");

    function qO(OO, DO) {
      try {
        if (DO && null === DO.closest(dO)) return OO
      } catch {}
      return "*".repeat(OO.length)
    }

    function hO(OO, DO, MO) {
      if (lO.has(OO.toLowerCase())) try {
        if (!MO || null !== MO.closest(NO)) return "*".repeat(DO.length)
      } catch {
        return "*".repeat(DO.length)
      }
      return pO(OO, DO)
    }
    const rO = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function cO(OO, DO) {
      return null !== DO && void 0 !== DO && DO.closest(fO) && !DO.closest(NO) ? OO : OO.replace(/\S/g, "*")
    }

    function JO(OO) {
      const DO = function(OO) {
        return OO.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...rO, eO].join(", "),
            maskTextSelector: "*",
            maskTextFn: OO.showsChat ? cO : null,
            maskAttributeFn: yO,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...rO, (DO = OO.ownOrigins, `img[src^="http"]${DO.map((OO=>`:not([src^="${OO}/"])`)).join("")}`)].join(", "),
            maskTextSelector: OO.showsChat ? NO : `${NO}, ${fO}`,
            maskAttributeFn: hO,
            maskInputFn: OO.showsInputs ? qO : null
          }
        };
        var DO
      }(OO);
      return {
        api_host: OO.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: OO.recordingId,
          isIdentifiedID: !1,
          sessionID: OO.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...kO],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: OO.allowAutomatedBrowsers,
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
        enable_recording_console_log: DO.enable_recording_console_log,
        before_send: DO => {
          const MO = KO(DO);
          return null === MO || (OO.anonymised && WO(MO), "$snapshot" === MO.event ? function(OO, DO) {
            const {
              $snapshot_data: MO,
              $window_id: TO
            } = OO.properties;
            try {
              DO({
                windowId: TO,
                events: MO
              })
            } catch (SO) {
              console.error("Session replay couldn't take a page recording batch.", SO)
            }
          }(MO, OO.onDomBatch) : OO.onTimelineEvent(MO)), null
        },
        disable_session_recording: !OO.recordDom,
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
          ...DO.session_recording
        }
      }
    }

    function BO() {
      return window.__PosthogExtensions__
    }
    var mO = MO(5827),
      FO = MO(6818),
      tO = MO(5780),
      oO = MO(897),
      vO = MO(901),
      VO = MO(5805),
      bO = MO(2256),
      GO = MO(10176),
      nO = MO(10174),
      OD = MO(96),
      DD = MO(915),
      MD = MO(1024),
      TD = MO(919),
      SD = MO(6857);
    const HD = /^\d{1,10}$/,
      ID = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function uD(OO) {
      return Object.fromEntries(OO.filter((OO => null !== OO[1] && "" !== OO[1])))
    }

    function kD() {
      var OO;
      const DO = (0, DD.b)();
      return uD([
        ["device_pixel_ratio", Math.round(100 * (0, TD.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (OO = ["rec2020", "p3"].find((OO => matchMedia(`(color-gamut: ${OO})`).matches))) && void 0 !== OO ? OO : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, OD.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === DO ? null : DO]
      ])
    }

    function aD() {
      const OO = (0, OD.getGpuVendor)();
      return uD([
        ["gpu_vendor", OO],
        ["gpu_family", (0, vO.q)()],
        ["gpu_class", (0, oO.q)(OO)],
        ["gpu_model", (0, vO.u)()]
      ])
    }

    function QD(OO) {
      return void 0 !== OO && ID.test(OO) ? OO : null
    }
    class LD {
      constructor(OO) {
        this.replay = OO, this.refreshHz = null
      }
      start() {
        Promise.all([(0, nO.e)(), (0, SD.w)()]).then((OO => {
          let [DO] = OO;
          this.tag(function(OO) {
            var DO, MO;
            const TO = (0, OD.getOperatingSystem)(),
              SO = QD(null === OO || void 0 === OO ? void 0 : OO.platformVersion),
              HO = null === OO ? null : (0, GO.d)(OO),
              IO = QD(null === HO || void 0 === HO ? void 0 : HO.version),
              uO = (0, GO.k)({
                os: TO,
                userAgent: navigator.userAgent,
                agent: (0, OD.getUserAgentDetails)(),
                appIosVersion: MD.k,
                hintsPlatformVersion: null !== SO && void 0 !== SO ? SO : void 0
              }),
              kO = "none" === uO.source || "frozen_user_agent" === uO.source ? null : uO;
            return uD([
              ["android_model", (0, SD.c)()],
              ["cpu_architecture", (0, SD.n)()],
              ["os_bitness", "32" === (null === OO || void 0 === OO ? void 0 : OO.bitness) || "64" === (null === OO || void 0 === OO ? void 0 : OO.bitness) ? OO.bitness : null],
              ["browser_full_version", null !== HO && null !== IO ? `${HO.brand.slice(0,40)} ${IO}` : null],
              ["real_os_version", null !== (DO = null === kO || void 0 === kO ? void 0 : kO.version) && void 0 !== DO ? DO : null],
              ["real_os_version_source", null !== (MO = null === kO || void 0 === kO ? void 0 : kO.source) && void 0 !== MO ? MO : null],
              ["windows_release", "windows" === TO && null !== SO ? (0, GO.o)(SO) : null]
            ])
          }("string" === typeof DO ? null : DO))
        })), bO.appBridge.ready.then((() => {
          this.tag(function() {
            var OO, DO;
            const MO = null !== (OO = null === (DO = bO.appBridge.appHello) || void 0 === DO ? void 0 : DO.build) && void 0 !== OO ? OO : "";
            return uD([
              ["app_version", (0, FO.d)()],
              ["app_build", HD.test(MO) ? MO : null]
            ])
          }())
        })), (0, VO.q)((OO => {
          this.onAnalyticsUpdate(OO)
        }))
      }
      onAnalyticsUpdate(OO) {
        const DO = (0, mO.k)(OO, "qu");
        if (void 0 === DO) return;
        const MO = Math.round(DO);
        MO !== this.refreshHz && (this.refreshHz = MO, this.tag(uD([
          ["refresh_hz", MO],
          ["refresh_hz_band", (0, tO.n)(MO)]
        ])))
      }
      tag(OO) {
        Object.keys(OO).length > 0 && this.replay.setSessionProperties(OO)
      }
    }
    var gD = MO(679),
      zD = MO(761);

    function ED() {
      var OO;
      const DO = navigator,
        MO = new Date;
      return {
        local_hour: MO.getHours(),
        local_weekday: MO.getDay(),
        ...DO.hardwareConcurrency ? {
          cpu_cores: DO.hardwareConcurrency
        } : {},
        ...DO.deviceMemory ? {
          device_memory_gb: DO.deviceMemory
        } : {},
        ...null !== (OO = DO.connection) && void 0 !== OO && OO.effectiveType ? {
          network_type: DO.connection.effectiveType
        } : {},
        ...kD()
      }
    }

    function PD(OO) {
      var DO;
      const MO = OO.tags;
      return {
        panel_entry_reason: null !== (DO = MO.recording_reason) && void 0 !== DO ? DO : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === MO.sample_rate ? {} : {
          panel_entry_sample_rate: MO.sample_rate
        }
      }
    }

    function xD(OO, DO) {
      return {
        recording_id: OO.recordingId,
        recording_scopes: OO.scopes.join(","),
        dom_recorded: DO
      }
    }

    function XD(OO, DO) {
      const MO = {};
      for (const [TO, SO] of Object.entries(DO)) MO[`${OO}${TO}`] = SO;
      return MO
    }
    var pD = MO(1173),
      wD = MO(7286);
    class CD {
      constructor(OO) {
        this.options = OO, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(OO, DO) {
        this.evictExpired(OO, DO);
        let MO = this.buckets.get(OO);
        var TO, SO;
        (void 0 === MO || DO - MO.startMs >= this.options.windowMs) && (MO = {
          startMs: DO,
          count: 0,
          suppressed: null !== (TO = null === (SO = MO) || void 0 === SO ? void 0 : SO.suppressed) && void 0 !== TO ? TO : 0
        }, this.buckets.set(OO, MO));
        if (MO.count >= this.options.maxPerWindow) return MO.suppressed++, null;
        MO.count++;
        const HO = MO.suppressed;
        return MO.suppressed = 0, HO
      }
      evictExpired(OO, DO) {
        if (!(DO - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = DO;
          for (const [MO, TO] of this.buckets) {
            const SO = (DO - TO.startMs) / this.options.windowMs;
            MO !== OO && SO >= (0 === TO.suppressed ? 1 : 10) && this.buckets.delete(MO)
          }
        }
      }
    }

    function ZD(OO, DO, MO) {
      const TO = new URL(OO);
      return TO.pathname = `${TO.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(DO)}`, TO.searchParams.set("timestamp", String(Math.round(MO - 5e3))), TO.toString()
    }
    class KD {
      constructor(OO) {
        this.options = OO, this.throttle = new CD({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(OO, DO) {
        const MO = Date.now(),
          TO = this.throttle.allow("logged", MO);
        var SO;
        null !== TO && this.options.captureError(OO.message || OO.name, {
          error_name: OO.name || null,
          error_fingerprint: null !== (SO = DO.fingerprint) && void 0 !== SO ? SO : null,
          suppressed_since_last: TO
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: ZD(this.options.dashboardHost, this.options.getSessionId(), MO)
          } : {}
        }
      }
    }

    function UD(OO) {
      return OO < 50 ? "<50" : OO < 100 ? "50-100" : OO < 200 ? "100-200" : OO < 400 ? "200-400" : "400+"
    }
    class sD {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(OO, DO) {
        this.gamesJoined.includes(OO) || this.gamesJoined.push(OO), null === this.firstGame && (this.firstGame = {
          joinedAtMs: DO,
          leftAtMs: null
        })
      }
      gameLeft(OO) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = OO)
      }
      setFlag(OO) {
        return !this.flags.has(OO) && (this.flags.add(OO), !0)
      }
      setFpsTags(OO) {
        this.fpsTags = OO
      }
      addHitch(OO) {
        return !(OO <= this.maxHitchMs) && (this.maxHitchMs = OO, !0)
      }
      addPingSample(OO) {
        const DO = this.pingTags();
        this.pingSumMs += OO, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, OO);
        const MO = this.pingTags();
        return (null === DO || void 0 === DO ? void 0 : DO.ping_avg_bucket) !== (null === MO || void 0 === MO ? void 0 : MO.ping_avg_bucket) || (null === DO || void 0 === DO ? void 0 : DO.ping_max_bucket) !== (null === MO || void 0 === MO ? void 0 : MO.ping_max_bucket)
      }
      addUnboundKeyPresses(OO) {
        for (const [MO, TO] of OO) {
          var DO;
          this.unboundKeyPresses.set(MO, (null !== (DO = this.unboundKeyPresses.get(MO)) && void 0 !== DO ? DO : 0) + TO)
        }
      }
      setPointerDevice(OO) {
        const DO = OO !== this.pointerDevice;
        return this.pointerDevice = OO, DO
      }
      toProperties() {
        var OO;
        let DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (OO = this.gamesJoined[0]) && void 0 !== OO ? OO : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(DO),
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
        let OO = 0,
          DO = "",
          MO = 0;
        for (const [TO, SO] of this.unboundKeyPresses) OO += SO, (SO > MO || SO === MO && TO < DO) && (DO = TO, MO = SO);
        return {
          unbound_key_presses: OO,
          top_unbound_key: DO
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: UD(this.pingSumMs / this.pingSamples),
          ping_max_bucket: UD(this.maxPingMs)
        }
      }
      isQuickQuit(OO) {
        var DO;
        if (null === this.firstGame) return !1;
        const MO = null !== (DO = this.firstGame.leftAtMs) && void 0 !== DO ? DO : OO;
        return null !== MO && MO - this.firstGame.joinedAtMs < TO.q
      }
    }
    var AD = MO(372),
      RD = MO(693),
      jD = MO(390),
      eD = MO(1309),
      yD = MO(685),
      iD = MO(13),
      YD = MO(2601),
      WD = MO(1785),
      fD = MO(18),
      ND = MO(1779),
      lD = MO(1624),
      dD = MO(1998),
      qD = MO(2996),
      hD = MO(2146),
      rD = MO(42545),
      cD = MO(42541),
      JD = MO(1707);
    class BD {
      constructor(OO, DO, MO) {
        this.replay = OO, this.quitContext = DO, this.flows = MO, this.errorThrottle = new CD({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new CD({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (OO => {
            const DO = OO.error;
            this.captureError("error", OO.message, OO.filename ? `${OO.filename}:${OO.lineno}:${OO.colno}` : null, DO instanceof Error ? DO.name : null, (0, cD.c)(OO))
          })), window.addEventListener("unhandledrejection", (OO => {
            const DO = OO.reason;
            this.captureError("unhandled_rejection", DO instanceof Error ? DO.message : String(DO), null, DO instanceof Error ? DO.name : null, (0, cD.c)(OO))
          })), fD.k.subscribe("unrecoverableError", (OO => {
            this.captureError("unrecoverable", OO, null, null, !0)
          })),
          function(OO) {
            var DO, MO;
            if ("undefined" === typeof PerformanceObserver || null === (DO = null === (MO = PerformanceObserver.supportedEntryTypes) || void 0 === MO ? void 0 : MO.includes("long-animation-frame")) || void 0 === DO || !DO) return;
            let TO = null;
            new PerformanceObserver((DO => {
              for (const HO of DO.getEntries()) {
                var MO, SO;
                const DO = HO,
                  IO = !(null !== TO && DO.startTime - TO.endMs < 50) || DO.duration >= 3 * (null !== (MO = null === (SO = TO) || void 0 === SO ? void 0 : SO.durationMs) && void 0 !== MO ? MO : 0);
                TO = {
                  endMs: DO.startTime + DO.duration,
                  durationMs: DO.duration
                }, !document.hidden && DO.duration >= 100 && IO && OO({
                  frameMs: DO.duration,
                  mainThreadMs: (0, JD.s)(DO)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((OO => {
            this.onFrameHitch(OO)
          }))
      }
      attachToRender() {
        var OO;
        if (this.attachedToRender) return;
        const DO = (0, lD.fb)().gameRender();
        if (null === DO) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", DO.renderer]
          ]),
          ...aD()
        });
        const MO = null !== (OO = DO.contextEvents) && void 0 !== OO ? OO : DO.canvas;
        MO.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), MO.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(OO, DO, MO, SO, HO) {
        const IO = wO(DO).slice(0, 300);
        HO && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const uO = this.errorThrottle.allow(`${OO}:${IO}`, Date.now());
        null !== uO && (this.replay.captureClientError(OO, IO, {
          source: MO,
          error_name: SO,
          suppressed_since_last: uO
        }), this.replay.addReplayMarker(TO.p.error, {
          kind: OO,
          message: IO
        }))
      }
      onFrameHitch(OO) {
        let {
          frameMs: DO,
          mainThreadMs: MO
        } = OO;
        const TO = this.flows.stay;
        if (null === TO || null === TO.playableAtMs || performance.now() - TO.playableAtMs < 2e3) return;
        (0, hD.v)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(DO));
        const SO = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== SO && this.replay.capture("frame_hitch", {
          cu: Math.round(DO),
          main_thread_ms: Math.round(MO),
          game_name_with_variation: TO.name,
          suppressed_since_last: SO
        })
      }
    }
    var mD = MO(9499),
      FD = MO(383),
      tD = MO(1372);
    class oD {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = OO, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === DO ? 1 / 0 : OO.indexOf(DO)
      }
      reach(OO) {
        const DO = this.steps.indexOf(OO);
        if (DO > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, DO), null;
        const MO = DO === this.gateIndex ? Math.max(DO, this.heldIndex) : DO;
        return MO <= this.furthestIndex ? null : (this.furthestIndex = MO, MO)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const vD = {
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
    class VD {
      constructor(OO) {
        this.threshold = OO, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(OO) {
        const {
          count: DO,
          windowMs: MO
        } = this.threshold;
        if (!this.armed && OO - this.lastAtMs >= MO && (this.armed = !0), this.lastAtMs = OO, !this.armed) return !1;
        for (this.times.push(OO); this.times.length > 0 && OO - this.times[0] >= MO;) this.times.shift();
        return !(this.times.length < DO) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class bD {
      constructor(OO) {
        this.onSignal = OO, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [DO, MO] of Object.entries(vD)) this.bursts.set(DO, new VD(MO))
      }
      note(OO, DO) {
        if (this.bursts.get(OO).note(DO)) {
          const {
            count: DO,
            windowMs: MO
          } = vD[OO];
          this.signal(OO, DO, MO)
        }
      }
      checkIdle(OO) {
        let {
          nowMs: DO,
          lastInputAtMs: MO,
          pointerLocked: TO,
          playable: SO,
          visible: HO
        } = OO;
        DO - (null !== MO && void 0 !== MO ? MO : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && TO && SO && HO && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = OO && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (OO ? 1 : 0),
          frustration_signals: DO.join(",")
        }
      }
      signal(OO, DO, MO) {
        this.signalCount++, this.seen.includes(OO) || this.seen.push(OO), this.onSignal(OO, DO, MO)
      }
    }
    const GD = mD.h.indexOf("first_input"),
      nD = mD.h.indexOf("first_move"),
      OM = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class DM {
      constructor(OO, DO, MO) {
        this.replay = OO, this.quitContext = DO, this.deps = MO, this.ladder = new oD(mD.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new CD({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new IO(OO), this.frustration = new bD(((OO, DO, MO) => {
          this.onFrustration(OO, DO, MO)
        })), DO.setFlowProperties((OO => this.quitProperties(OO)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var OO;
        this.reachStep("page_loaded"), fD.k.subscribe("sessionReplayStayOpened", (OO => {
          this.resendStay(OO)
        })), fD.k.subscribe("pointerLockUpdate", (OO => {
          this.pointerLockChanged(OO)
        })), fD.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), fD.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), fD.k.subscribe("controlsTutorialShown", (OO => {
          this.controlsTutorialShown(OO)
        })), fD.k.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), fD.k.subscribe("appManagerUpdated|menuStack", (OO => {
          this.menuStackChanged(OO)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (OO = (0, rD.c)()) || void 0 === OO || OO.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(OO, DO, MO) {
        const TO = MO && DO === this.lastGameName;
        this.lastGameName = DO, this.stopWatchingMoves();
        const SO = {
          name: DO,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new oD(mD.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = SO, this.reachStayStep("joined"), OO >= 2 && !TO && this.reachStep("second_game"), SO
      }
      gamePlayable() {
        const OO = this.currentStay;
        null !== OO && (OO.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const OO = this.currentStay;
        null === OO || null === OO.playableAtMs || OO.ladder.furthestStepIndex >= GD || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      fL() {
        var OO, DO, MO;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (OO = this.quitContext.getLastInputAtMs()) && void 0 !== OO ? OO : 0, null !== (DO = null === (MO = this.currentStay) || void 0 === MO ? void 0 : MO.playableAtMs) && void 0 !== DO ? DO : 0),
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
          input: OM[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(OO) {
        const DO = this.menuStack;
        this.menuStack = OO;
        const MO = (0, tD.z)(OO);
        if (null === MO || DO.includes(MO)) return;
        if ("dialog" === MO.kind) return void this.menuOpened(MO.menu, "inventory" === MO.menu ? "first_inventory_open" : null);
        const TO = "pause" === MO.kind || MO.page === FD.s.SETTINGS;
        this.menuOpened("pause" === MO.kind ? "pause" : MO.page, TO ? "first_settings_open" : null), TO && !(0, tD.f)(DO) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(OO) {
        OO ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(OO) {
        const DO = `controls_tutorial_${OO}`;
        this.activations.has(DO) || (this.activations.add(DO), this.replay.capture("controls_tutorial_shown", {
          tutorial: OO,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const OO = this.currentStay;
        null !== OO && OO.unboundKeyPresses < mD.k && (OO.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: OO.unboundKeyPresses
        }))
      }
      noteFrustration(OO) {
        this.frustration.note(OO, this.deps.now())
      }
      quitProperties(OO) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(OO),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var OO;
        return {
          furthest_step: null !== (OO = this.ladder.furthest) && void 0 !== OO ? OO : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(OO) {
        null !== this.ladder.reach(OO) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(TO.p.step, {
          step: mD.e.indexOf(OO)
        }))
      }
      resendStay(OO) {
        const DO = this.currentStay;
        var MO;
        null !== DO && DO.name === OO && this.deps.publishStayProgress({
          furthestStep: null !== (MO = DO.ladder.furthest) && void 0 !== MO ? MO : void 0,
          unboundKeyPresses: DO.unboundKeyPresses
        })
      }
      reachStayStep(OO) {
        var DO;
        const MO = null === (DO = this.currentStay) || void 0 === DO ? void 0 : DO.ladder;
        void 0 !== MO && null !== MO.reach(OO) && this.deps.publishStayProgress({
          furthestStep: MO.furthest
        })
      }
      menuOpened(OO, DO) {
        this.replay.capture("menu_opened", {
          menu: OO
        }), null !== DO && this.activate(DO)
      }
      activate(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(OO) || (this.activations.add(OO), this.replay.capture(OO, {
          ...DO,
          ...this.timing()
        }))
      }
      timing() {
        var OO, DO;
        const MO = this.deps.now(),
          TO = null !== (OO = null === (DO = this.currentStay) || void 0 === DO ? void 0 : DO.playableAtMs) && void 0 !== OO ? OO : null;
        return {
          ms_since_page_load: Math.round(MO),
          ms_since_playable: null === TO ? null : Math.round(MO - TO)
        }
      }
      onFrustration(OO, DO, MO) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(TO.p.frustration, {
          signal: mD.g.indexOf(OO)
        });
        const SO = this.frustrationThrottle.allow(OO, Date.now());
        null !== SO && this.replay.capture("frustration_signal", {
          signal: OO,
          count: DO,
          window_ms: MO,
          suppressed_since_last: SO
        })
      }
      watchMoves() {
        var OO, DO;
        if (0 === this.moveSubscriptions.length && (null !== (OO = null === (DO = this.currentStay) || void 0 === DO ? void 0 : DO.ladder.furthestStepIndex) && void 0 !== OO ? OO : 1 / 0) < nD) {
          const OO = () => {
            this.moved()
          };
          this.moveSubscriptions = [fD.k.subscribe("usedKeyboard", OO), fD.k.subscribe("stickMoved", OO)]
        }
      }
      stopWatchingMoves() {
        for (const OO of this.moveSubscriptions) fD.k.unsubscribe(OO);
        this.moveSubscriptions = []
      }
    }
    const MM = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      TM = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function SM(OO) {
      var DO;
      return null !== (DO = TM.find((DO => OO.includes(DO)))) && void 0 !== DO ? DO : "none"
    }

    function HM(OO, DO, MO) {
      return null !== OO && DO - OO < MO
    }
    class IM {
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
      setFlowProperties(OO) {
        this.flowProperties = OO
      }
      noteInput(OO) {
        this.history.lastInputAtMs = OO
      }
      noteHitch(OO) {
        this.history.lastHitchAtMs = OO
      }
      noteDeath(OO) {
        this.history.lastDeathAtMs = OO
      }
      noteError(OO) {
        this.history.lastErrorAtMs = OO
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
      noteAdFinished(OO) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = OO
      }
      noteLoadStep(OO) {
        this.lastLoadStep = OO
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(OO) {
        const DO = function(OO, DO) {
            var MO, TO;
            const SO = [];
            return HM(DO.lastHitchAtMs, OO.nowMs, 15e3) && SO.push("quit_after_hitch"), HM(DO.lastDeathAtMs, OO.nowMs, 15e3) && SO.push("quit_after_death"), OO.loading ? SO.push("quit_during_load") : "page" !== OO.quitFrom || OO.inGame && !OO.menuOpen || SO.push("quit_in_menu"), HM(null !== (MO = DO.lastInputAtMs) && void 0 !== MO ? MO : 0, OO.nowMs, 6e4) || SO.push("quit_idle"), (!0 === DO.adPlaying || HM(null !== (TO = DO.lastAdFinishedAtMs) && void 0 !== TO ? TO : null, OO.nowMs, 3e4)) && SO.push("quit_after_ad"), SO
          }(OO, this.history),
          MO = function(OO, DO) {
            var MO;
            return HM(DO.lastDeathAtMs, OO, 1e4) || HM(null !== (MO = DO.lastErrorAtMs) && void 0 !== MO ? MO : null, OO, 1e4)
          }(OO.nowMs, this.history),
          TO = {
            quit_from: OO.quitFrom,
            in_game: OO.inGame,
            quit_reasons: DO.join(","),
            quit_reason: SM(DO),
            rage_quit: MO,
            ...this.flowProperties(MO)
          };
        var SO;
        DO.includes("quit_during_load") && (TO.last_load_step = null !== (SO = this.lastLoadStep) && void 0 !== SO ? SO : "none");
        null !== OO.gameName && (TO.game_name_with_variation = OO.gameName, TO.game_name = (0, jD.Xb)(OO.gameName));
        for (const HO of MM) TO[HO] = DO.includes(HO);
        return {
          reasons: DO,
          properties: TO
        }
      }
    }
    class uM {
      constructor(OO) {
        this.deps = OO, this.quitContext = new IM, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(OO) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", OO)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(OO) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: OO
        })
      }
      gameLeft(OO) {
        const DO = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          MO = this.switching,
          TO = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === OO) return;
        if (MO || (this.loading = !1), DO) return void this.quitContext.forgetGame();
        const SO = this.quitContext.quit({
          quitFrom: "game",
          gameName: OO,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: TO,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), MO ? this.captureSwitch(SO) : this.startPendingQuit(SO)
      }
      gameReplayOpened(OO) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(OO), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: OO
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
      pageHidden(OO) {
        if (this.exited) return;
        this.exited = !0;
        const DO = this.pendingQuit;
        null !== DO && (clearTimeout(DO.timer), this.pendingQuit = null, this.deps.onGameQuit(DO.quit), this.deps.captureOnExit("quit_context", DO.quit.properties, DO.atEpochMs));
        const MO = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          TO = this.quitContext.quit(MO);
        this.inGame && this.deps.onGameQuit(TO), this.deps.captureOnExit("quit_context", {
          ...OO,
          ...TO.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(OO) {
        this.resolvePendingQuitAsSwitch();
        const DO = {
          quit: OO,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === DO && (this.pendingQuit = null, this.deps.onGameQuit(OO), this.deps.capture("quit_context", OO.properties, DO.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = DO
      }
      resolvePendingQuitAsSwitch() {
        const OO = this.pendingQuit;
        null !== OO && (clearTimeout(OO.timer), this.pendingQuit = null, "string" === typeof OO.quit.properties.game_name_with_variation && this.captureSwitch(OO.quit))
      }
      captureSwitch(OO) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: OO.properties.game_name_with_variation,
          from_game_name: OO.properties.game_name,
          after_death: OO.reasons.includes("quit_after_death"),
          after_hitch: OO.reasons.includes("quit_after_hitch")
        })
      }
    }
    var kM = MO(9505);
    class aM {
      constructor(OO) {
        this.replay = OO, this.pointerLockThrottle = new CD({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(OO) {
        OO.onUnboundKey((OO => {
          this.onUnboundKey(OO)
        })), OO.onPointerLock((OO => {
          const DO = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== DO && this.replay.capture("pointer_lock_changed", {
            locked: OO,
            in_game: "inGame" === iD.e.get("gameState"),
            menu_open: (0, hD.v)(),
            suppressed_since_last: DO
          })
        })), fD.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(OO) {
        var DO, MO;
        const TO = (0, ND.b)().gameNameWithVariation;
        TO !== this.game && (this.flush(!1), this.game = TO);
        const SO = null !== (DO = (0, kM.i)(OO)) && void 0 !== DO ? DO : OO;
        this.counts.set(SO, (null !== (MO = this.counts.get(SO)) && void 0 !== MO ? MO : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(OO) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const DO = (MO = this.counts, [...MO].sort(((OO, DO) => DO[1] - OO[1] || (OO[0] < DO[0] ? -1 : 1))));
        var MO;
        let TO = 0;
        for (const [, HO] of DO) TO += HO;
        const SO = {
          key_counts: Object.fromEntries(DO),
          keys: DO.map((OO => {
            let [DO] = OO;
            return DO
          })).join(","),
          top_key: DO[0][0],
          presses: TO,
          game_name: null === this.game ? null : (0, jD.Xb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), OO ? this.replay.captureOnExit("unbound_keys", SO) : this.replay.capture("unbound_keys", SO)
      }
    }
    var QM = MO(662);

    function LM(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = QM.l[OO]) || void 0 === MO ? void 0 : MO.toLowerCase()) && void 0 !== DO ? DO : String(OO)
    }
    class gM {
      constructor(OO, DO) {
        this.replay = OO, this.quitContext = DO, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(OO) {
        if (this.steps.has(OO)) return;
        const DO = performance.now();
        this.steps.set(OO, DO);
        const MO = LM(OO);
        this.quitContext.noteLoadStep(MO), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: MO,
          step_number: OO,
          ms_since_page_load: Math.round(DO),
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
        let OO = null,
          DO = null;
        for (const [TO, SO] of [...this.steps].sort(((OO, DO) => OO[1] - DO[1]))) null !== DO && (null === OO || SO - DO > OO.ms) && (OO = {
          step: TO,
          ms: SO - DO
        }), DO = SO;
        const MO = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: MO,
          slowest_load_step: null === OO ? null : LM(OO.step),
          slowest_load_step_ms: null === OO ? null : Math.round(OO.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var zM = MO(718);
    class EM {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(OO) {
        if (this.events++, 0 !== OO.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: DO,
            deltaY: MO
          } = OO;
          0 === DO || 0 === MO || OO.shiftKey || this.diagonals++, 0 !== MO && this.addPixelStep(Math.abs(MO))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(OO) {
        this.pixelEvents++, 0 === this.notch && OO >= 10 && (this.notch = OO), (OO >= 2 && OO === this.previousDelta || this.isWholeNotches(OO)) && this.mouseLikeEvents++, this.previousDelta = OO
      }
      isWholeNotches(OO) {
        if (0 === this.notch || OO < 10) return !1;
        const DO = OO > this.notch ? OO / this.notch : this.notch / OO;
        return Math.abs(DO - Math.round(DO)) < .02
      }
      decide() {
        const OO = this.pixelEvents >= 20,
          DO = this.sawPinchGesture || this.diagonals > 0,
          MO = this.sawPinchGesture || this.diagonals >= 3 || OO && this.mouseLikeEvents <= .3 * this.pixelEvents,
          TO = this.lineEvents >= 3 || OO && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return MO && this.lineEvents > 0 || TO && DO ? "unknown" : MO ? "touchpad" : TO ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class PM {
      constructor(OO) {
        this.replay = OO, this.classifier = new EM, this.listening = new AbortController
      }
      start() {
        const OO = (0, zM.c)();
        if ("touchOnly" === OO) return;
        const DO = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (OO => {
          this.settle(this.classifier.addWheel(OO))
        }), DO), "mouseOnly" === OO && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), DO)
      }
      settle(OO) {
        null !== OO && (this.listening.abort(), this.replay.setPointerDevice(OO))
      }
    }
    const xM = ["keydown", "pointerdown", "touchstart"];

    function XM() {
      return performance.getEntriesByType("navigation")[0]
    }
    class pM {
      constructor(OO) {
        this.replay = OO, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(OO) {
            var DO;
            let MO = !1;
            const TO = (DO, TO, SO) => {
              MO || (MO = !0, OO(DO, TO, SO))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (DO = PerformanceObserver.supportedEntryTypes) && void 0 !== DO && DO.includes("first-input")) {
              const OO = new PerformanceObserver((DO => {
                const [MO] = DO.getEntries();
                OO.disconnect(), TO(MO.name, MO.startTime, !0)
              }));
              return void OO.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const SO = new AbortController,
              HO = OO => {
                SO.abort(), TO(OO.type, OO.timeStamp, !1)
              };
            for (const IO of xM) window.addEventListener(IO, HO, {
              capture: !0,
              passive: !0,
              signal: SO.signal
            })
          }(((OO, DO, MO) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", OO],
              ["ms_since_page_load", Math.round(DO)],
              ["buffered", MO]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(OO, DO) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", OO],
          ["ms_since_playable", Math.round(performance.now() - DO)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const OO = XM(),
          DO = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: OO ? Math.round(OO.responseStart) : null,
          first_contentful_paint_ms: DO ? Math.round(DO.startTime) : null,
          dom_content_loaded_ms: null !== OO && void 0 !== OO && OO.domContentLoadedEventEnd ? Math.round(OO.domContentLoadedEventEnd) : null,
          transfer_kb: OO ? Math.round(OO.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const MO = () => {
          var OO, DO;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (OO = null === (DO = XM()) || void 0 === DO ? void 0 : DO.loadEventStart) && void 0 !== OO ? OO : performance.now())
          })
        };
        "complete" === document.readyState ? MO() : window.addEventListener("load", MO, {
          once: !0
        })
      }
    }
    class wM {
      constructor(OO, DO) {
        this.replay = OO, this.quitContext = DO, this.settings = iD.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        fD.k.subscribe("purchaseStarted", (OO => {
          let {
            product: DO
          } = OO;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: DO
          })
        })), fD.k.subscribe("purchaseEnded", (OO => {
          let {
            outcome: DO
          } = OO;
          this.replay.capture("purchase_ended", {
            outcome: DO
          })
        })), fD.k.subscribe("adRequested", (OO => {
          let {
            adKind: DO,
            provider: MO
          } = OO;
          this.adRequest = {
            adKind: DO,
            provider: MO,
            atMs: performance.now()
          }
        })), fD.k.subscribe("appManagerUpdated|soundOnFromAd", (OO => {
          OO && null !== this.playingAd ? this.onAdFinished() : OO || null !== this.playingAd || this.onAdStarted()
        })), fD.k.subscribe("appManagerUpdated|clientEscMenuOptions", (OO => {
          iD.e.isApplyingDefaults ? this.settings = OO : this.onSettingsChanged(OO)
        }))
      }
      onAdStarted() {
        var OO, DO;
        const MO = performance.now(),
          TO = null !== this.adRequest && MO - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (OO = null === TO || void 0 === TO ? void 0 : TO.adKind) && void 0 !== OO ? OO : "unknown",
          provider: null !== (DO = null === TO || void 0 === TO ? void 0 : TO.provider) && void 0 !== DO ? DO : null,
          startedAtMs: MO
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, MO))
      }
      onAdFinished() {
        const OO = performance.now(),
          DO = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(OO), this.replay.capture("ad_finished", {
          ...this.adProperties(DO, OO),
          ad_ms: Math.round(OO - DO.startedAtMs)
        })
      }
      adProperties(OO, DO) {
        return {
          ad_kind: OO.ad_kind,
          provider: OO.provider,
          minutes_since_page_load: Math.floor(DO / 6e4),
          in_game: "inGame" === iD.e.get("gameState")
        }
      }
      onSettingsChanged(OO) {
        Object.assign(this.pendingSettings, function(OO, DO) {
          const MO = {};
          for (const TO of Object.keys(DO)) OO[TO] !== DO[TO] && (MO[TO] = DO[TO]);
          return MO
        }(this.settings, OO)), this.settings = OO, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function CM(OO) {
      switch ((0, AD.q)(OO)) {
        case RD.b.DISCORD_GUILD:
          return "discord_guild";
        case RD.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, AD.H)(OO) ? "public" : "private"
      }
    }
    class ZM {
      constructor(OO) {
        this.replay = OO, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new pM(OO), this.leaves = new uM({
          capture: (DO, MO, TO) => {
            void 0 === TO ? OO.capture(DO, MO) : OO.captureAt(DO, MO, TO)
          },
          captureOnExit: (DO, MO, TO) => {
            OO.captureOnExit(DO, MO, TO)
          },
          onGameQuit: OO => {
            let {
              reasons: DO,
              properties: MO
            } = OO;
            const TO = MO.game_name_with_variation;
            fD.k.kL("sessionReplayGameQuit", {
              reasons: DO,
              gameName: "string" === typeof TO ? TO : null
            })
          },
          isMenuOpen: hD.v,
          isJoinAbandoned: qD.e,
          now: () => performance.now()
        }), this.joinLoad = new gM(OO, this.leaves.quitContext), this.flows = function(OO, DO) {
          return new DM(OO, DO, {
            now: () => performance.now(),
            isTouchScreen: () => iD.e.get("isTouchScreen"),
            getInputDevice: () => iD.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: OO => {
              fD.k.kL("sessionReplayStayProgress", OO)
            }
          })
        }(OO, this.leaves.quitContext), this.health = new BD(OO, this.leaves.quitContext, this.flows)
      }
      start() {
        const OO = (0, rD.c)(),
          DO = new aM(this.replay);
        null !== OO && DO.start(OO), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const MO = iD.e.get("gameState");
        "inGame" === MO ? this.joinConnectedGame() : "loadingScreen" !== MO && "findingLobby" !== MO || this.leaves.joinStarted(), this.subscribeToGameFlow(), new wM(this.replay, this.leaves.quitContext).start(), new PM(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, lD.W)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.Gw()
        }), 1e3), window.addEventListener("pagehide", (() => {
          DO.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (OO => {
          OO.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const OO = OO => {
          var DO, MO;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(OO.timeStamp), this.flows.input();
          const TO = null !== (DO = null === (MO = this.flows.stay) || void 0 === MO ? void 0 : MO.playableAtMs) && void 0 !== DO ? DO : null;
          this.pageEvents.firstInGameInputSent || null === TO || this.pageEvents.onFirstInGameInput(OO.type, TO)
        };
        for (const DO of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(DO, OO, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        fD.k.subscribe("joinedGame", (OO => {
          let {
            gameNameWithVariation: DO,
            lobbyName: MO
          } = OO;
          (0, qD.e)() || this.onJoinedGame(DO, MO)
        })), fD.k.subscribe("leaveGame", (() => {
          var OO, DO;
          const MO = null !== (OO = null === (DO = this.flows.stay) || void 0 === DO ? void 0 : DO.name) && void 0 !== OO ? OO : null;
          this.onLeftGame(), this.leaves.gameLeft(MO)
        })), fD.k.subscribe("replayViewer|replayLoaded", (() => {
          const OO = this.flows.stay;
          null !== OO && (this.onLeftGame(), this.leaves.gameReplayOpened(OO.name))
        })), fD.k.subscribe("matchmakeAndPlayStepCompleted", (OO => {
          let {
            step: DO
          } = OO;
          this.joinLoad.stepCompleted(DO)
        })), fD.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), fD.k.subscribe("joinFailed", (OO => {
          let {
            step: DO,
            severity: MO
          } = OO;
          this.leaves.joinFailed({
            step: DO,
            severity: MO,
            game_name_with_variation: (0, ND.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), fD.k.subscribe("kickedForAfk", (() => {
          var OO, DO;
          this.leaves.kickedForAfk(null !== (OO = null === (DO = this.flows.stay) || void 0 === DO ? void 0 : DO.name) && void 0 !== OO ? OO : null)
        })), fD.k.subscribe("unwantedLeftGame", (OO => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: OO.reason,
            can_reconnect: OO.canReconnect,
            automatically_reconnect: OO.automaticallyReconnect,
            requires_refresh: OO.requiresRefresh
          })
        })), fD.k.subscribe("appManagerUpdated|gameState", (OO => {
          "loadingScreen" === OO ? this.leaves.joinStarted() : "findingLobby" === OO ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: iD.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === OO ? this.onPlayable() : "landingPage" === OO && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), fD.k.subscribe("appManagerUpdated|gameEntrySource", (OO => {
          "autoReconnect" !== OO && "manualReconnect" !== OO || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === OO
          })
        })), fD.k.subscribe("sessionReplayPlayerKill", (OO => {
          let {
            killstreak: DO
          } = OO;
          this.replay.capture("player_kill", {
            killstreak: DO
          })
        }))
      }
      onPlayable() {
        (0, qD.e)() || (0, ND.c)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, ND.c)()) return;
        const {
          gameNameWithVariation: OO,
          lobbyName: DO
        } = (0, ND.b)();
        null !== OO && null !== DO ? this.onJoinedGame(OO, DO) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(OO, DO) {
        this.replay.takeFullSnapshot();
        const MO = (0, AD.H)(DO),
          TO = iD.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, OO, "autoReconnect" === TO || "manualReconnect" === TO), "inGame" === iD.e.get("gameState") && this.flows.gamePlayable();
        const SO = dD.clientSidePartyStateManager.getPartyInformation(),
          HO = {
            game_name: (0, jD.Xb)(OO),
            game_name_with_variation: OO,
            game_number: this.gamesJoined,
            game_analytics_id: (0, eD.i)(OO, MO),
            is_custom_game: (0, yD.m)(OO),
            lobby_type: CM(DO),
            in_party: null !== SO,
            party_size: null === SO ? 0 : SO.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(OO, HO), this.replay.capture("game_joined", {
          ...HO,
          entry_source: TO
        }), this.replay.capture("$screen", {
          $screen_name: HO.is_custom_game ? `custom: ${HO.game_analytics_id}` : HO.game_name
        }), this.subscribeToDeaths(OO)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const OO = this.flows.stay;
        null !== OO && (this.replay.capture("game_left", {
          game_name_with_variation: OO.name,
          duration_ms: Date.now() - OO.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(OO) {
        this.unsubscribeDeaths();
        let DO = !0;
        this.unsubscribeDeaths = YD.gameBridge.subscribe("localPlayerAliveSet", (MO => {
          const SO = DO && !MO;
          if (DO = MO, SO) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [DO, MO, SO] = YD.gameBridge.lookup("localPos", null), HO = {
              x: Math.round(DO),
              y: Math.round(MO),
              z: Math.round(SO)
            }, IO = this.flows.stay, uO = null === IO ? {} : {
              death_number: ++IO.deaths,
              seconds_since_join: Math.round((Date.now() - IO.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...HO,
              game_name_with_variation: OO,
              ...uO
            }), this.replay.addReplayMarker(TO.p.death, HO)
          }
        }))
      }
      Gw() {
        this.health.attachToRender();
        const OO = performance.now(),
          DO = OO - this.lastTickMs,
          MO = DO <= 5e3,
          SO = this.flows.stay;
        if (null !== SO && null !== SO.playableAtMs && !document.hidden && MO && SO.visiblePlayedMs < 6e4 && (SO.visiblePlayedMs += DO, SO.visiblePlayedMs >= 6e4)) {
          const DO = Math.round(OO);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: SO.name,
            ms_since_page_load: DO,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: DO
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.fL();
        const HO = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(HO && MO && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / DO : null);
        const IO = HO ? (0, WD.g)() : null;
        var uO;
        (null !== IO && this.replay.addPingSample(IO), this.framesThisTick = 0, this.lastTickMs = OO, this.ticks++, this.ticks % 2 === 0) && (HO && (this.inputSinceActiveMarker || !0 === (null === (uO = (0, rD.c)()) || void 0 === uO ? void 0 : uO.isHeld())) && this.replay.addReplayMarker(TO.p.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var KM = MO(42505),
      UM = MO(1520),
      sM = MO(1501),
      AM = MO(42509),
      RM = MO(42598);

    function jM(OO) {
      return OO.map((OO => {
        let {
          event: DO
        } = OO;
        return DO.uuid
      }))
    }

    function eM(OO) {
      return OO.length + 64
    }
    async function yM() {
      return new Response("{}")
    }

    function iM(OO, DO, MO, TO) {
      return AM.f.fetch(OO, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: DO,
        signal: (0, UM.A)(3e4)
      }, MO, void 0, TO)
    }
    class YM {
      constructor(OO) {
        var DO, MO, TO, SO;
        let HO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = OO, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (DO = HO.url) && void 0 !== DO ? DO : `${sM.clientSideServerUrls.indexUrl}${KM.j}`, this.post = null !== (MO = HO.post) && void 0 !== MO ? MO : iM, this.isHidden = null !== (TO = HO.isHidden) && void 0 !== TO ? TO : () => "hidden" === document.visibilityState, this.journal = null !== (SO = HO.journal) && void 0 !== SO ? SO : null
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
      add(OO) {
        var DO;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const MO = function(OO) {
            const DO = {
              ...OO.properties
            };
            return void 0 !== OO.$set && (DO.$set = {
              ...OO.properties.$set,
              ...OO.$set
            }), void 0 !== OO.$set_once && (DO.$set_once = {
              ...OO.$set_once,
              ...OO.properties.$set_once
            }), void 0 !== OO.$unset && (DO.$unset = OO.$unset), {
              uuid: OO.uuid,
              event: OO.event,
              timestampMs: OO.timestamp.getTime(),
              properties: JSON.stringify(DO)
            }
          }(OO),
          TO = (0, AM.i)(JSON.stringify(MO));
        MO.properties.length > KM.h || MO.event.length > KM.f || eM(this.uploadToken) + TO > KM.c ? console.warn(`Session replay timeline event ${MO.event.slice(0,KM.f)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: MO,
          bytes: TO,
          attempts: 0
        }), null === (DO = this.journal) || void 0 === DO || DO.timelineQueued(MO), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((OO, DO) => OO.event.timestampMs - DO.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const OO = this.takeBatch();
          this.refusedTokens.has(OO.uploadToken) ? this.settle(OO, OO.events) : this.send(OO, this.unloading || this.isHidden())
        }
      }
      settle(OO, DO) {
        var MO;
        OO.journalled && DO.length > 0 && (null === (MO = this.journal) || void 0 === MO || MO.timelineSettled(jM(DO)))
      }
      rejournal(OO, DO) {
        if (!OO.journalled) {
          OO.journalled = !0;
          for (const {
              event: OO
            }
            of DO) {
            var MO;
            null === (MO = this.journal) || void 0 === MO || MO.timelineQueued(OO)
          }
        }
      }
      trimToCap() {
        var OO;
        let DO = this.retries.length + this.queue.length - 1e3;
        if (DO <= 0) return void(this.overflowWarned = !1);
        const MO = Math.min(DO, this.retries.length),
          TO = this.retries.splice(0, MO);
        DO -= MO, TO.push(...this.queue.splice(0, DO)), null === (OO = this.journal) || void 0 === OO || OO.timelineSettled(jM(TO)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const OO = this.queue.shift(),
          DO = [OO];
        let MO = eM(OO.uploadToken) + OO.bytes;
        for (; this.queue.length > 0 && DO.length < KM.e && this.queue[0].uploadToken === OO.uploadToken && MO + this.queue[0].bytes <= 32768;) {
          const OO = this.queue.shift();
          DO.push(OO), MO += OO.bytes
        }
        return {
          uploadToken: OO.uploadToken,
          events: DO,
          journalled: !0
        }
      }
      async send(OO, DO) {
        const MO = await this.sendOnce(OO, DO ? DO => {
          DO ? (this.settle(OO, OO.events), OO.journalled = !1) : this.rejournal(OO, OO.events)
        } : void 0);
        if ("refused" === MO && this.refusedTokens.add(OO.uploadToken), "retryLater" !== MO) return void this.settle(OO, OO.events);
        const TO = [],
          SO = [];
        for (const HO of OO.events)(++HO.attempts < 3 ? TO : SO).push(HO);
        SO.length > 0 && (this.settle(OO, SO), console.error(`Session replay timeline: dropped ${SO.length} events after 3 attempts.`)), this.rejournal(OO, TO), this.retries.push(...TO), this.trimToCap()
      }
      async sendOnce(OO, DO) {
        const MO = {
            uploadToken: OO.uploadToken,
            sentAtMs: Date.now(),
            events: OO.events.map((OO => OO.event))
          },
          TO = JSON.stringify(MO);
        let SO, HO;
        try {
          SO = await this.post(this.url, TO, (0, AM.i)(TO), DO), HO = await (0, RM.h)(SO)
        } catch (IO) {
          return console.warn("Session replay timeline upload failed.", IO), "retryLater"
        }
        return "dropped" === HO.outcome ? console.error(`Session replay timeline upload failed with ${SO.status}; dropped ${OO.events.length} events.`) : "refused" === HO.outcome && console.warn(`Session replay timeline refused: ${HO.reason}; dropping this recording's events.`), HO.outcome
      }
    }
    var WM = MO(42485),
      fM = MO(7260),
      NM = MO(1627);
    class lM {
      constructor(OO) {
        var DO;
        this.tags = new sD, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new IO(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: MO
        } = OO;
        this.onDomBatch = OO.onDomBatch;
        const uO = null !== OO.onDomBatch;
        uO && this.patchRecorder(), this.timeline = new YM(MO.uploadToken, OO.dryRun ? {
            post: yM
          } : {
            journal: OO.timelineJournal
          }), this.timeline.start(),
          function(OO) {
            const DO = {
                supportedCompression: [SO.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              MO = window;
            MO._POSTHOG_REMOTE_CONFIG = {
              ...MO._POSTHOG_REMOTE_CONFIG,
              [OO]: {
                config: DO
              }
            }
          }(OO.posthog.projectApiKey), SO.d.init(OO.posthog.projectApiKey, JO({
            apiHost: OO.posthog.apiHost,
            recordingId: MO.recordingId,
            recordDom: uO,
            ownOrigins: [window.location.origin, new URL(sM.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: MO.anonymised,
            showsChat: (0, TO.C)(MO),
            showsInputs: (0, TO.F)(MO),
            allowAutomatedBrowsers: (0, fM.d)((0, fM.h)(), !1),
            onTimelineEvent: OO => {
              this.timeline.add(OO), "$pageview" === OO.event && OO.properties.$current_url && this.addReplayMarker("$pageview", {
                href: OO.properties.$current_url
              })
            },
            onDomBatch: OO => {
              this.takeDomBatch(OO)
            }
          })), uO && SO.d.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = MO.recordingId, SO.d.onSessionId((OO => {
            OO !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${OO} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(OO, DO) {
            const {
              recording: MO
            } = OO, TO = {
              ...MO.tags,
              site_used: zD.siteUsed,
              subsite_used: null !== zD.subsiteUsed && void 0 !== zD.subsiteUsed ? zD.subsiteUsed : "",
              is_iframed: zD.isIframed,
              entry_path: location.pathname,
              ...ED(),
              ...xD(MO, DO),
              client_build: gD.b
            };
            SO.d.register(TO), null !== OO.videoStatus && SO.d.register({
              replay_video_status: OO.videoStatus
            }), SO.d.setPersonProperties(TO, {
              ...XD("initial_", TO),
              ...PD(MO)
            })
          }(OO, uO), new LD(this).start(),
          function(OO) {
            if (OO) return;
            const DO = OO => {
                SO.d.register({
                  replay_visit_key: (0, wD.g)(OO)
                })
              },
              MO = (0, pD.peekVisitSessionId)();
            null !== MO && DO(MO), (0, pD.onVisitStarted)(DO)
          }(MO.anonymised), this.fpsMonitor = new HO.c({
            onEpisodeStarted: OO => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(OO)
              }), fD.k.kL("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: OO => {
              this.capture("low_fps_episode", {
                duration_ms: OO.durationMs,
                min_fps: OO.minFps,
                avg_fps: OO.avgFps
              }), fD.k.kL("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new KD({
            dashboardHost: null !== (DO = OO.posthog.dashboardHost) && void 0 !== DO ? DO : OO.posthog.apiHost,
            recordingId: MO.recordingId,
            getSessionId: () => SO.d.get_session_id(),
            domRecorded: uO,
            captureError: (OO, DO) => {
              this.captureClientError("logged", OO, DO)
            }
          }), (0, NM.annotateLoggedErrors)(((OO, DO) => this.errorLogLink.annotate(OO, DO))), new ZM(this).start()
      }
      capture(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        SO.d.capture(OO, DO)
      }
      captureAt(OO, DO, MO) {
        SO.d.capture(OO, DO, {
          timestamp: new Date(MO)
        })
      }
      captureOnExit(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        SO.d.capture(OO, DO, {
          timestamp: new Date(MO)
        })
      }
      captureClientError(OO, DO, MO) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: OO,
          message: wO(DO).slice(0, 300),
          source: null,
          error_name: null,
          ...MO
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const OO = performance.now() + 1500,
          DO = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= OO) && clearInterval(DO)
          }), 100)
      }
      setVideoStatus(OO, DO) {
        SO.d.register({
          replay_video_status: OO
        });
        const MO = "stopped_cellular" === OO ? "cellular" : "stopped_error" === OO ? "error" : null;
        null !== MO ? (this.capture("replay_video_stopped", {
          reason: MO,
          detail: null === DO ? null : wO(DO).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: MO
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(OO, DO) {
        this.heldMarkers.add(TO.p.videoPaused, {
          paused: OO,
          grabMs: Math.round(10 * DO) / 10
        })
      }
      stopDomRecording() {
        SO.d.stopSessionRecording(), SO.d.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), SO.d.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(OO) {
        null !== this.onDomBatch ? this.onDomBatch(OO) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var OO;
        return !(null === (OO = SO.d.sessionRecording) || void 0 === OO || !OO.started) && (BO().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const OO = BO().rrwebPlugins,
            DO = OO.getRecordConsolePlugin;
          OO.getRecordConsolePlugin = () => DO({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const OO = BO().rrweb.record,
          DO = OO.takeFullSnapshot;
        OO.takeFullSnapshot = OO => {
          DO(OO), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(TO.p.clock, {
          epochMs: (0, WM.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(OO, DO) {
        this.clockMarked && OO % DO !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(OO) {
        var DO, MO;
        let TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || SO.d.sessionRecordingStarted()) && null !== (DO = null === (MO = SO.d.sessionRecording) || void 0 === MO ? void 0 : MO.tryAddCustomEvent(OO, TO)) && void 0 !== DO && DO
      }
      gameJoined(OO, DO) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(DO), SO.d.register(DO), this.firstGameJoined || (this.firstGameJoined = !0, SO.d.setPersonProperties(void 0, {
          first_game_ever: DO.game_name,
          first_game_ever_with_variation: DO.game_name_with_variation,
          first_game_ever_analytics_id: DO.game_analytics_id
        })), this.tags.gameJoined(OO, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(OO) {
        this.tags.setFlag(OO) && this.updateTags()
      }
      addHitch(OO) {
        this.tags.addHitch(OO) && this.updateTags()
      }
      setSessionProperties(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        SO.d.register(OO), DO && SO.d.setPersonProperties(OO)
      }
      addPingSample(OO) {
        this.tags.addPingSample(OO) && this.updateTags()
      }
      addFpsSample(OO) {
        this.fpsMonitor.addSample(OO, Date.now());
        const DO = this.fpsMonitor.getTags();
        null !== DO && (this.tags.setFpsTags(DO), this.updateTags())
      }
      addUnboundKeyPresses(OO) {
        this.tags.addUnboundKeyPresses(OO), this.updateTags()
      }
      setPointerDevice(OO) {
        this.tags.setPointerDevice(OO) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const OO = this.tags.toProperties(),
          DO = JSON.stringify(OO);
        DO !== this.lastTagsJson && (this.lastTagsJson = DO, SO.d.register(OO), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, SO.d.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const OO of this.gameContextKeys) SO.d.unregister(OO);
        this.gameContextKeys = []
      }
    }
  },
  42485: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    const TO = 20;
    let SO = Date.now() - performance.now();

    function HO() {
      const OO = performance.now(),
        DO = Date.now();
      return Math.abs(DO - (OO + SO)) > TO && (SO = DO - OO), OO + SO
    }
  },
  42509: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      f: () => IO,
      i: () => HO
    });
    var TO = MO(2198);
    const SO = 32768;

    function HO(OO) {
      return (new TextEncoder).encode(OO).byteLength
    }
    const IO = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(OO, DO, MO, SO, HO) {
        if (this.inFlightBytes + MO > 49152) return await fetch(OO, DO);
        this.inFlightBytes += MO, this.countLabel(SO, 1), null === HO || void 0 === HO || HO(!0);
        const IO = () => {
          this.inFlightBytes -= MO, this.countLabel(SO, -1)
        };
        let uO;
        try {
          uO = await fetch(OO, {
            ...DO,
            keepalive: !0
          })
        } catch (aO) {
          var kO;
          if (IO(), null !== (kO = DO.signal) && void 0 !== kO && kO.aborted || (0, TO.d)()) throw aO;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", aO), null === HO || void 0 === HO || HO(!1), await fetch(OO, DO)
        }
        return IO(), uO
      }
      isInFlight(OO) {
        var DO;
        return (null !== (DO = this.inFlightLabels.get(OO)) && void 0 !== DO ? DO : 0) > 0
      }
      sendBeacon(OO, DO) {
        const MO = HO(DO);
        return !(this.inFlightBytes + MO > 57344) && this.beaconSent(navigator.sendBeacon(OO, new Blob([DO], {
          type: "text/plain"
        })), MO)
      }
      sendUploadBeacon(OO, DO, MO) {
        return !(this.inFlightBytes + MO > 40960) && this.beaconSent(navigator.sendBeacon(OO, DO), MO)
      }
      countLabel(OO, DO) {
        var MO;
        void 0 !== OO && this.inFlightLabels.set(OO, (null !== (MO = this.inFlightLabels.get(OO)) && void 0 !== MO ? MO : 0) + DO)
      }
      beaconSent(OO, DO) {
        return OO && (this.inFlightBytes += DO, setTimeout((() => {
          this.inFlightBytes -= DO
        }), 1e4)), OO
      }
    }
  },
  42598: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      h: () => uO,
      i: () => IO
    });
    var TO = MO(42509),
      SO = MO(1520);
    const HO = 3e4;

    function IO(OO, DO, MO, SO) {
      const HO = (0, TO.i)(JSON.stringify({
          uploadToken: OO,
          sentAtMs: SO,
          events: []
        })),
        IO = [];
      let uO = [],
        kO = HO;
      for (const aO of DO) {
        const DO = (0, TO.i)(JSON.stringify(aO)) + 1;
        uO.length > 0 && (uO.length >= MO.maxEvents || kO + DO > MO.maxBodyBytes) && (IO.push({
          uploadToken: OO,
          sentAtMs: SO,
          events: uO
        }), uO = [], kO = HO), uO.push(aO), kO += DO
      }
      return uO.length > 0 && IO.push({
        uploadToken: OO,
        sentAtMs: SO,
        events: uO
      }), IO
    }
    async function uO(OO) {
      if (!OO.ok) return {
        outcome: 408 === OO.status || 429 === OO.status || OO.status >= 500 ? "retryLater" : "dropped"
      };
      const DO = await OO.json();
      return "rejected" in DO ? {
        outcome: DO.retryable ? "retryLater" : "refused",
        reason: DO.reason
      } : {
        outcome: "sent"
      }
    }
    async function kO(OO, DO, MO) {
      const TO = (0, SO.A)(HO);
      try {
        const HO = await fetch(OO, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(DO),
            signal: void 0 === MO ? TO : (0, SO.n)([TO, MO])
          }),
          {
            outcome: IO,
            reason: kO
          } = await uO(HO);
        return "refused" === IO || "dropped" === IO ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==kO&&void 0!==kO?kO:HO.status}`), IO) : "sent" === IO ? "uploaded" : "retryLater"
      } catch (IO) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", IO), "retryLater"
      }
    }
  },
  10174: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    let TO = null;

    function SO() {
      return TO ??= (async () => {
        try {
          const OO = navigator.userAgentData;
          return void 0 === OO ? "none (the browser has none)" : await OO.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (OO) {
          return `failed (${String(OO)})`
        }
      })(), TO
    }
  },
  42505: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      e: () => HO,
      f: () => IO,
      h: () => uO,
      j: () => TO
    });
    const TO = "/index/replay/timeline",
      SO = 102400,
      HO = 100,
      IO = 64,
      uO = 32768
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);