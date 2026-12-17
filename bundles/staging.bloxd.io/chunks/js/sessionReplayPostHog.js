export const id = 74;
export const ids = [74];
export const modules = {
  10505: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      d: () => uU,
      f: () => KU,
      h: () => pU,
      j: () => TU
    });
    var nU = eU(1085);
    const FU = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      OU = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function pU(UU) {
      if ("ios" === UU.os) return function(UU) {
        if (null !== UU.appIosVersion) return {
          version: UU.appIosVersion,
          source: "ios_app"
        };
        const jU = (0, nU.f)(UU.userAgent);
        if (null !== jU) return {
          version: jU,
          source: "in_app_browser"
        };
        const {
          browser: eU,
          os: FU
        } = UU.agent;
        if ("Safari" === eU.name && eU.version) return {
          version: eU.version,
          source: "safari"
        };
        const OU = FU.version;
        if ("iOS" !== FU.name || !OU) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [pU, KU = 0] = OU.split(".").map(Number);
        return pU < 18 || 18 === pU && KU < 6 ? {
          version: OU,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${OU}, frozen from iOS 26`
        }
      }(UU);
      const jU = UU.hintsPlatformVersion;
      if (jU) return {
        version: jU,
        source: "client_hints"
      };
      const eU = UU.agent.os.version;
      return eU ? {
        version: eU,
        source: FU.has(eU) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function KU(UU) {
      const jU = pU(UU);
      if ("none" === jU.source) return jU.why ? `? (${jU.why})` : "?";
      const eU = "client_hints" === jU.source && "windows" === UU.os ? `${TU(jU.version)}, ` : "";
      return `${jU.version} (${eU}${OU[jU.source]})`
    }

    function TU(UU) {
      const jU = parseInt(UU, 10);
      return jU >= 13 ? "Windows 11" : jU >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function wU(UU) {
      var jU;
      return (null !== (jU = UU.fullVersionList) && void 0 !== jU ? jU : []).filter((UU => {
        let {
          brand: jU
        } = UU;
        return !/not.a.brand/i.test(jU)
      }))
    }

    function qU(UU) {
      var jU;
      const eU = wU(UU),
        nU = null !== (jU = eU.find((UU => {
          let {
            brand: jU
          } = UU;
          return "Chromium" !== jU
        }))) && void 0 !== jU ? jU : eU[0];
      return null !== nU && void 0 !== nU ? nU : null
    }

    function uU(UU) {
      const jU = wU(UU).map((UU => {
        let {
          brand: jU,
          version: eU
        } = UU;
        return `${jU} ${eU}`
      }));
      return `${UU.platform} ${UU.platformVersion||"?"}, ${jU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
    }
  },
  42927: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      ReplayPostHog: () => Ge
    });
    var nU = eU(5778),
      FU = eU(42934),
      OU = eU(42921);
    class pU {
      constructor(UU) {
        this.replay = UU, this.unsent = []
      }
      add(UU, jU) {
        this.unsent.push({
          tag: UU,
          payload: jU
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const KU = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      TU = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      wU = "redacted",
      qU = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      uU = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      AU = /\/play\//i,
      lU = /lobby|party/i;

    function JU(UU) {
      try {
        return decodeURIComponent(UU)
      } catch {
        return null
      }
    }

    function WU(UU) {
      const jU = UU.includes("%") ? JU(UU) : null;
      if (null === jU || jU === UU) return UU;
      let eU = aU(`?${jU}`).slice(1);
      return eU === jU && (eU = WU(jU)), eU === jU ? UU : encodeURIComponent(eU)
    }

    function aU(UU) {
      return UU.includes("=") || AU.test(UU) ? UU.replace(qU, ((UU, jU, eU, nU) => {
        var FU;
        const OU = (null !== (FU = JU(eU)) && void 0 !== FU ? FU : eU).toLowerCase();
        if (KU.has(OU)) return `${jU}${eU}=${wU}`;
        if (TU.has(OU) && "" !== nU) return `${jU}${eU}=<masked>`;
        const pU = WU(nU);
        return pU === nU ? UU : `${jU}${eU}=${pU}`
      })).replace(uU, `$1${wU}`) : UU
    }
    const zU = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function fU(UU, jU) {
      return zU.has(UU.toLowerCase()) ? aU(jU) : jU
    }

    function tU(UU) {
      return lU.test(UU) ? wU : aU(UU)
    }

    function HU(UU) {
      if (UU)
        for (const [jU, eU] of Object.entries(UU)) "string" === typeof eU && (UU[jU] = aU(eU))
    }

    function DU(UU) {
      var jU;
      Array.isArray(UU.payload) && (UU.payload = (jU = UU.payload).some((UU => "string" === typeof UU && lU.test(UU))) ? [JSON.stringify(wU)] : jU.map((UU => "string" === typeof UU ? aU(UU) : UU))), Array.isArray(UU.trace) && (UU.trace = UU.trace.map((UU => "string" === typeof UU ? aU(UU) : UU)))
    }

    function RU(UU) {
      if (null === UU) return null;
      const jU = UU.properties.$snapshot_data;
      return HU(UU.properties), HU(UU.properties.$set), HU(UU.properties.$set_once), HU(UU.$set), HU(UU.$set_once),
        function(UU) {
          if (Array.isArray(UU))
            for (const jU of UU) {
              const UU = null === jU || void 0 === jU ? void 0 : jU.data;
              if (!UU || "object" !== typeof UU) continue;
              "string" === typeof UU.href && (UU.href = aU(UU.href));
              const eU = UU.payload;
              eU && "object" === typeof eU && (jU.type === nU.c.Plugin && "string" === typeof UU.plugin && UU.plugin.includes("console") ? DU(eU) : HU(eU))
            }
        }(jU), UU
    }
    const LU = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      SU = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      cU = new Set(["data-pad-key", "data-pad-repeat"]),
      NU = new Set(["href", "src", "srcset", "xlink:href"]),
      XU = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      oU = "img, picture, video";

    function EU(UU, jU, eU) {
      const nU = UU.toLowerCase();
      return "style" === nU ? jU.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : NU.has(nU) && "A" !== eU.tagName ? fU(UU, jU) : LU.has(nU) || SU.has(nU) || nU.startsWith("data-pad-") && !cU.has(nU) ? jU : jU.replace(/\S/g, "*")
    }

    function BU(UU) {
      if (!/^(https?:\/\/|\/)/i.test(UU)) return UU;
      let jU;
      try {
        jU = new URL(UU, "https://bloxd.invalid")
      } catch {
        return UU
      }
      const [eU = "", ...nU] = jU.pathname.split("/").slice(1), FU = `/${eU}${nU.some((UU=>""!==UU))?"/*":""}`;
      return UU.startsWith("/") ? FU : `${jU.origin}${FU}`
    }

    function ZU(UU) {
      if (UU)
        for (const [jU, eU] of Object.entries(UU)) XU.has(jU) ? delete UU[jU] : "string" === typeof eU && (UU[jU] = BU(eU))
    }

    function rU(UU) {
      ! function(UU) {
        if (Array.isArray(UU))
          for (const jU of UU) {
            const UU = null === jU || void 0 === jU ? void 0 : jU.data;
            UU && "object" === typeof UU && ("string" === typeof UU.href && (UU.href = BU(UU.href)), UU.payload && "object" === typeof UU.payload && ZU(UU.payload))
          }
      }(UU.properties.$snapshot_data), ZU(UU.properties), "$screen" === UU.event && String(UU.properties.$screen_name).startsWith("custom: ") && (UU.properties.$screen_name = `custom: ${String(UU.properties.game_analytics_id)}`), ZU(UU.properties.$set), ZU(UU.properties.$set_once), ZU(UU.$set), ZU(UU.$set_once)
    }
    const YU = nU.h.map((UU => `.${UU}`)).join(", "),
      IU = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      GU = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      hU = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", YU, IU].join(", ");

    function VU(UU, jU) {
      try {
        if (jU && null === jU.closest(hU)) return UU
      } catch {}
      return "*".repeat(UU.length)
    }

    function yU(UU, jU, eU) {
      if (GU.has(UU.toLowerCase())) try {
        if (!eU || null !== eU.closest(IU)) return "*".repeat(jU.length)
      } catch {
        return "*".repeat(jU.length)
      }
      return fU(UU, jU)
    }
    const iU = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function gU(UU, jU) {
      return null !== jU && void 0 !== jU && jU.closest(YU) && !jU.closest(IU) ? UU : UU.replace(/\S/g, "*")
    }

    function QU(UU) {
      const jU = function(UU) {
        return UU.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...iU, oU].join(", "),
            maskTextSelector: "*",
            maskTextFn: UU.showsChat ? gU : null,
            maskAttributeFn: EU,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...iU, (jU = UU.ownOrigins, `img[src^="http"]${jU.map((UU=>`:not([src^="${UU}/"])`)).join("")}`)].join(", "),
            maskTextSelector: UU.showsChat ? IU : `${IU}, ${YU}`,
            maskAttributeFn: yU,
            maskInputFn: UU.showsInputs ? VU : null
          }
        };
        var jU
      }(UU);
      return {
        api_host: UU.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: UU.recordingId,
          isIdentifiedID: !1,
          sessionID: UU.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...TU],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: UU.allowAutomatedBrowsers,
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
        enable_recording_console_log: jU.enable_recording_console_log,
        before_send: jU => {
          const eU = RU(jU);
          return null === eU || (UU.anonymised && rU(eU), "$snapshot" === eU.event ? function(UU, jU) {
            const {
              $snapshot_data: eU,
              $window_id: nU
            } = UU.properties;
            try {
              jU({
                windowId: nU,
                events: eU
              })
            } catch (FU) {
              console.error("Session replay couldn't take a page recording batch.", FU)
            }
          }(eU, UU.onDomBatch) : UU.onTimelineEvent(eU)), null
        },
        disable_session_recording: !UU.recordDom,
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
          ...jU.session_recording
        }
      }
    }

    function CU() {
      return window.__PosthogExtensions__
    }
    var mU = eU(6013),
      kU = eU(6979),
      sU = eU(5969),
      bU = eU(974),
      MU = eU(977),
      xU = eU(6e3),
      vU = eU(2367),
      PU = eU(10505),
      dU = eU(10499),
      Uj = eU(113),
      jj = eU(986),
      ej = eU(1099),
      nj = eU(991),
      Fj = eU(7017);
    const Oj = /^\d{1,10}$/,
      pj = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Kj(UU) {
      return Object.fromEntries(UU.filter((UU => null !== UU[1] && "" !== UU[1])))
    }

    function Tj() {
      var UU;
      const jU = (0, jj.e)();
      return Kj([
        ["device_pixel_ratio", Math.round(100 * (0, nj.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (UU = ["rec2020", "p3"].find((UU => matchMedia(`(color-gamut: ${UU})`).matches))) && void 0 !== UU ? UU : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, Uj.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === jU ? null : jU]
      ])
    }

    function wj() {
      const UU = (0, Uj.getGpuVendor)();
      return Kj([
        ["gpu_vendor", UU],
        ["gpu_family", (0, MU.x)()],
        ["gpu_class", (0, bU.o)(UU)],
        ["gpu_model", (0, MU.y)()]
      ])
    }

    function qj(UU) {
      return void 0 !== UU && pj.test(UU) ? UU : null
    }
    class uj {
      constructor(UU) {
        this.replay = UU, this.refreshHz = null
      }
      start() {
        Promise.all([(0, dU.d)(), (0, Fj.s)()]).then((UU => {
          let [jU] = UU;
          this.tag(function(UU) {
            var jU, eU;
            const nU = (0, Uj.getOperatingSystem)(),
              FU = qj(null === UU || void 0 === UU ? void 0 : UU.platformVersion),
              OU = null === UU ? null : (0, PU.b)(UU),
              pU = qj(null === OU || void 0 === OU ? void 0 : OU.version),
              KU = (0, PU.h)({
                os: nU,
                userAgent: navigator.userAgent,
                agent: (0, Uj.getUserAgentDetails)(),
                appIosVersion: ej.j,
                hintsPlatformVersion: null !== FU && void 0 !== FU ? FU : void 0
              }),
              TU = "none" === KU.source || "frozen_user_agent" === KU.source ? null : KU;
            return Kj([
              ["android_model", (0, Fj.b)()],
              ["cpu_architecture", (0, Fj.l)()],
              ["os_bitness", "32" === (null === UU || void 0 === UU ? void 0 : UU.bitness) || "64" === (null === UU || void 0 === UU ? void 0 : UU.bitness) ? UU.bitness : null],
              ["browser_full_version", null !== OU && null !== pU ? `${OU.brand.slice(0,40)} ${pU}` : null],
              ["real_os_version", null !== (jU = null === TU || void 0 === TU ? void 0 : TU.version) && void 0 !== jU ? jU : null],
              ["real_os_version_source", null !== (eU = null === TU || void 0 === TU ? void 0 : TU.source) && void 0 !== eU ? eU : null],
              ["windows_release", "windows" === nU && null !== FU ? (0, PU.j)(FU) : null]
            ])
          }("string" === typeof jU ? null : jU))
        })), vU.appBridge.ready.then((() => {
          this.tag(function() {
            var UU, jU;
            const eU = null !== (UU = null === (jU = vU.appBridge.appHello) || void 0 === jU ? void 0 : jU.build) && void 0 !== UU ? UU : "";
            return Kj([
              ["app_version", (0, kU.b)()],
              ["app_build", Oj.test(eU) ? eU : null]
            ])
          }())
        })), (0, xU.n)((UU => {
          this.onAnalyticsUpdate(UU)
        }))
      }
      onAnalyticsUpdate(UU) {
        const jU = (0, mU.i)(UU, "QK");
        if (void 0 === jU) return;
        const eU = Math.round(jU);
        eU !== this.refreshHz && (this.refreshHz = eU, this.tag(Kj([
          ["refresh_hz", eU],
          ["refresh_hz_band", (0, sU.m)(eU)]
        ])))
      }
      tag(UU) {
        Object.keys(UU).length > 0 && this.replay.setSessionProperties(UU)
      }
    }
    var Aj = eU(785),
      lj = eU(858);

    function Jj() {
      var UU;
      const jU = navigator,
        eU = new Date;
      return {
        local_hour: eU.getHours(),
        local_weekday: eU.getDay(),
        ...jU.hardwareConcurrency ? {
          cpu_cores: jU.hardwareConcurrency
        } : {},
        ...jU.deviceMemory ? {
          device_memory_gb: jU.deviceMemory
        } : {},
        ...null !== (UU = jU.connection) && void 0 !== UU && UU.effectiveType ? {
          network_type: jU.connection.effectiveType
        } : {},
        ...Tj()
      }
    }

    function Wj(UU) {
      var jU;
      const eU = UU.tags;
      return {
        panel_entry_reason: null !== (jU = eU.recording_reason) && void 0 !== jU ? jU : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === eU.sample_rate ? {} : {
          panel_entry_sample_rate: eU.sample_rate
        }
      }
    }

    function aj(UU, jU) {
      return {
        recording_id: UU.recordingId,
        recording_scopes: UU.scopes.join(","),
        dom_recorded: jU
      }
    }

    function zj(UU, jU) {
      const eU = {};
      for (const [nU, FU] of Object.entries(jU)) eU[`${UU}${nU}`] = FU;
      return eU
    }
    var fj = eU(1246),
      tj = eU(7467);
    class Hj {
      constructor(UU) {
        this.options = UU, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(UU, jU) {
        this.evictExpired(UU, jU);
        let eU = this.buckets.get(UU);
        var nU, FU;
        (void 0 === eU || jU - eU.startMs >= this.options.windowMs) && (eU = {
          startMs: jU,
          count: 0,
          suppressed: null !== (nU = null === (FU = eU) || void 0 === FU ? void 0 : FU.suppressed) && void 0 !== nU ? nU : 0
        }, this.buckets.set(UU, eU));
        if (eU.count >= this.options.maxPerWindow) return eU.suppressed++, null;
        eU.count++;
        const OU = eU.suppressed;
        return eU.suppressed = 0, OU
      }
      evictExpired(UU, jU) {
        if (!(jU - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = jU;
          for (const [eU, nU] of this.buckets) {
            const FU = (jU - nU.startMs) / this.options.windowMs;
            eU !== UU && FU >= (0 === nU.suppressed ? 1 : 10) && this.buckets.delete(eU)
          }
        }
      }
    }

    function Dj(UU, jU, eU) {
      const nU = new URL(UU);
      return nU.pathname = `${nU.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(jU)}`, nU.searchParams.set("timestamp", String(Math.round(eU - 5e3))), nU.toString()
    }
    class Rj {
      constructor(UU) {
        this.options = UU, this.throttle = new Hj({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(UU, jU) {
        const eU = Date.now(),
          nU = this.throttle.allow("logged", eU);
        var FU;
        null !== nU && this.options.captureError(UU.message || UU.name, {
          error_name: UU.name || null,
          error_fingerprint: null !== (FU = jU.fingerprint) && void 0 !== FU ? FU : null,
          suppressed_since_last: nU
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Dj(this.options.dashboardHost, this.options.getSessionId(), eU)
          } : {}
        }
      }
    }

    function Lj(UU) {
      return UU < 50 ? "<50" : UU < 100 ? "50-100" : UU < 200 ? "100-200" : UU < 400 ? "200-400" : "400+"
    }
    class Sj {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(UU, jU) {
        this.gamesJoined.includes(UU) || this.gamesJoined.push(UU), null === this.firstGame && (this.firstGame = {
          joinedAtMs: jU,
          leftAtMs: null
        })
      }
      gameLeft(UU) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = UU)
      }
      setFlag(UU) {
        return !this.flags.has(UU) && (this.flags.add(UU), !0)
      }
      setFpsTags(UU) {
        this.fpsTags = UU
      }
      addHitch(UU) {
        return !(UU <= this.maxHitchMs) && (this.maxHitchMs = UU, !0)
      }
      addPingSample(UU) {
        const jU = this.pingTags();
        this.pingSumMs += UU, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, UU);
        const eU = this.pingTags();
        return (null === jU || void 0 === jU ? void 0 : jU.ping_avg_bucket) !== (null === eU || void 0 === eU ? void 0 : eU.ping_avg_bucket) || (null === jU || void 0 === jU ? void 0 : jU.ping_max_bucket) !== (null === eU || void 0 === eU ? void 0 : eU.ping_max_bucket)
      }
      addUnboundKeyPresses(UU) {
        for (const [eU, nU] of UU) {
          var jU;
          this.unboundKeyPresses.set(eU, (null !== (jU = this.unboundKeyPresses.get(eU)) && void 0 !== jU ? jU : 0) + nU)
        }
      }
      setPointerDevice(UU) {
        const jU = UU !== this.pointerDevice;
        return this.pointerDevice = UU, jU
      }
      toProperties() {
        var UU;
        let jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (UU = this.gamesJoined[0]) && void 0 !== UU ? UU : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(jU),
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
        let UU = 0,
          jU = "",
          eU = 0;
        for (const [nU, FU] of this.unboundKeyPresses) UU += FU, (FU > eU || FU === eU && nU < jU) && (jU = nU, eU = FU);
        return {
          unbound_key_presses: UU,
          top_unbound_key: jU
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Lj(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Lj(this.maxPingMs)
        }
      }
      isQuickQuit(UU) {
        var jU;
        if (null === this.firstGame) return !1;
        const eU = null !== (jU = this.firstGame.leftAtMs) && void 0 !== jU ? jU : UU;
        return null !== eU && eU - this.firstGame.joinedAtMs < nU.r
      }
    }
    var cj = eU(448),
      Nj = eU(794),
      Xj = eU(474),
      oj = eU(1383),
      Ej = eU(789),
      Bj = eU(15),
      Zj = eU(2690),
      rj = eU(1836),
      Yj = eU(22),
      Ij = eU(1827),
      Gj = eU(1679),
      hj = eU(2029),
      Vj = eU(3119),
      yj = eU(2228),
      ij = eU(42895),
      gj = eU(42889),
      Qj = eU(1747);
    class Cj {
      constructor(UU, jU, eU) {
        this.replay = UU, this.quitContext = jU, this.flows = eU, this.errorThrottle = new Hj({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Hj({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (UU => {
            const jU = UU.error;
            this.captureError("error", UU.message, UU.filename ? `${UU.filename}:${UU.lineno}:${UU.colno}` : null, jU instanceof Error ? jU.name : null, (0, gj.e)(UU))
          })), window.addEventListener("unhandledrejection", (UU => {
            const jU = UU.reason;
            this.captureError("unhandled_rejection", jU instanceof Error ? jU.message : String(jU), null, jU instanceof Error ? jU.name : null, (0, gj.e)(UU))
          })), Yj.m.subscribe("unrecoverableError", (UU => {
            this.captureError("unrecoverable", UU, null, null, !0)
          })),
          function(UU) {
            var jU, eU;
            if ("undefined" === typeof PerformanceObserver || null === (jU = null === (eU = PerformanceObserver.supportedEntryTypes) || void 0 === eU ? void 0 : eU.includes("long-animation-frame")) || void 0 === jU || !jU) return;
            let nU = null;
            new PerformanceObserver((jU => {
              for (const OU of jU.getEntries()) {
                var eU, FU;
                const jU = OU,
                  pU = !(null !== nU && jU.startTime - nU.endMs < 50) || jU.duration >= 3 * (null !== (eU = null === (FU = nU) || void 0 === FU ? void 0 : FU.durationMs) && void 0 !== eU ? eU : 0);
                nU = {
                  endMs: jU.startTime + jU.duration,
                  durationMs: jU.duration
                }, !document.hidden && jU.duration >= 100 && pU && UU({
                  frameMs: jU.duration,
                  mainThreadMs: (0, Qj.p)(jU)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((UU => {
            this.onFrameHitch(UU)
          }))
      }
      attachToRender() {
        var UU;
        if (this.attachedToRender) return;
        const jU = (0, Gj._)().gameRender();
        if (null === jU) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", jU.renderer]
          ]),
          ...wj()
        });
        const eU = null !== (UU = jU.contextEvents) && void 0 !== UU ? UU : jU.canvas;
        eU.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), eU.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(UU, jU, eU, FU, OU) {
        const pU = tU(jU).slice(0, 300);
        OU && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const KU = this.errorThrottle.allow(`${UU}:${pU}`, Date.now());
        null !== KU && (this.replay.captureClientError(UU, pU, {
          source: eU,
          error_name: FU,
          suppressed_since_last: KU
        }), this.replay.addReplayMarker(nU.o.error, {
          kind: UU,
          message: pU
        }))
      }
      onFrameHitch(UU) {
        let {
          frameMs: jU,
          mainThreadMs: eU
        } = UU;
        const nU = this.flows.stay;
        if (null === nU || null === nU.playableAtMs || performance.now() - nU.playableAtMs < 2e3) return;
        (0, yj.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(jU));
        const FU = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== FU && this.replay.capture("frame_hitch", {
          kK: Math.round(jU),
          main_thread_ms: Math.round(eU),
          game_name_with_variation: nU.name,
          suppressed_since_last: FU
        })
      }
    }
    var mj = eU(9859),
      kj = eU(460),
      sj = eU(1424);
    class bj {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = UU, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === jU ? 1 / 0 : UU.indexOf(jU)
      }
      reach(UU) {
        const jU = this.steps.indexOf(UU);
        if (jU > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, jU), null;
        const eU = jU === this.gateIndex ? Math.max(jU, this.heldIndex) : jU;
        return eU <= this.furthestIndex ? null : (this.furthestIndex = eU, eU)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Mj = {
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
    class xj {
      constructor(UU) {
        this.threshold = UU, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(UU) {
        const {
          count: jU,
          windowMs: eU
        } = this.threshold;
        if (!this.armed && UU - this.lastAtMs >= eU && (this.armed = !0), this.lastAtMs = UU, !this.armed) return !1;
        for (this.times.push(UU); this.times.length > 0 && UU - this.times[0] >= eU;) this.times.shift();
        return !(this.times.length < jU) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class vj {
      constructor(UU) {
        this.onSignal = UU, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [jU, eU] of Object.entries(Mj)) this.bursts.set(jU, new xj(eU))
      }
      note(UU, jU) {
        if (this.bursts.get(UU).note(jU)) {
          const {
            count: jU,
            windowMs: eU
          } = Mj[UU];
          this.signal(UU, jU, eU)
        }
      }
      checkIdle(UU) {
        let {
          nowMs: jU,
          lastInputAtMs: eU,
          pointerLocked: nU,
          playable: FU,
          visible: OU
        } = UU;
        jU - (null !== eU && void 0 !== eU ? eU : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && nU && FU && OU && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = UU && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (UU ? 1 : 0),
          frustration_signals: jU.join(",")
        }
      }
      signal(UU, jU, eU) {
        this.signalCount++, this.seen.includes(UU) || this.seen.push(UU), this.onSignal(UU, jU, eU)
      }
    }
    const Pj = mj.h.indexOf("first_input"),
      dj = mj.h.indexOf("first_move"),
      Ue = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class je {
      constructor(UU, jU, eU) {
        this.replay = UU, this.quitContext = jU, this.deps = eU, this.ladder = new bj(mj.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Hj({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new pU(UU), this.frustration = new vj(((UU, jU, eU) => {
          this.onFrustration(UU, jU, eU)
        })), jU.setFlowProperties((UU => this.quitProperties(UU)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var UU;
        this.reachStep("page_loaded"), Yj.m.subscribe("sessionReplayStayOpened", (UU => {
          this.resendStay(UU)
        })), Yj.m.subscribe("pointerLockUpdate", (UU => {
          this.pointerLockChanged(UU)
        })), Yj.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Yj.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Yj.m.subscribe("controlsTutorialShown", (UU => {
          this.controlsTutorialShown(UU)
        })), Yj.m.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Yj.m.subscribe("appManagerUpdated|menuStack", (UU => {
          this.menuStackChanged(UU)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (UU = (0, ij.e)()) || void 0 === UU || UU.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(UU, jU, eU) {
        const nU = eU && jU === this.lastGameName;
        this.lastGameName = jU, this.stopWatchingMoves();
        const FU = {
          name: jU,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new bj(mj.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = FU, this.reachStayStep("joined"), UU >= 2 && !nU && this.reachStep("second_game"), FU
      }
      gamePlayable() {
        const UU = this.currentStay;
        null !== UU && (UU.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const UU = this.currentStay;
        null === UU || null === UU.playableAtMs || UU.ladder.furthestStepIndex >= Pj || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      yu() {
        var UU, jU, eU;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (UU = this.quitContext.getLastInputAtMs()) && void 0 !== UU ? UU : 0, null !== (jU = null === (eU = this.currentStay) || void 0 === eU ? void 0 : eU.playableAtMs) && void 0 !== jU ? jU : 0),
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
          input: Ue[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(UU) {
        const jU = this.menuStack;
        this.menuStack = UU;
        const eU = (0, sj.z)(UU);
        if (null === eU || jU.includes(eU)) return;
        if ("dialog" === eU.kind) return void this.menuOpened(eU.menu, "inventory" === eU.menu ? "first_inventory_open" : null);
        const nU = "pause" === eU.kind || eU.page === kj.q.SETTINGS;
        this.menuOpened("pause" === eU.kind ? "pause" : eU.page, nU ? "first_settings_open" : null), nU && !(0, sj.e)(jU) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(UU) {
        UU ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(UU) {
        const jU = `controls_tutorial_${UU}`;
        this.activations.has(jU) || (this.activations.add(jU), this.replay.capture("controls_tutorial_shown", {
          tutorial: UU,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const UU = this.currentStay;
        null !== UU && UU.unboundKeyPresses < mj.l && (UU.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: UU.unboundKeyPresses
        }))
      }
      noteFrustration(UU) {
        this.frustration.note(UU, this.deps.now())
      }
      quitProperties(UU) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(UU),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var UU;
        return {
          furthest_step: null !== (UU = this.ladder.furthest) && void 0 !== UU ? UU : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(UU) {
        null !== this.ladder.reach(UU) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(nU.o.step, {
          step: mj.e.indexOf(UU)
        }))
      }
      resendStay(UU) {
        const jU = this.currentStay;
        var eU;
        null !== jU && jU.name === UU && this.deps.publishStayProgress({
          furthestStep: null !== (eU = jU.ladder.furthest) && void 0 !== eU ? eU : void 0,
          unboundKeyPresses: jU.unboundKeyPresses
        })
      }
      reachStayStep(UU) {
        var jU;
        const eU = null === (jU = this.currentStay) || void 0 === jU ? void 0 : jU.ladder;
        void 0 !== eU && null !== eU.reach(UU) && this.deps.publishStayProgress({
          furthestStep: eU.furthest
        })
      }
      menuOpened(UU, jU) {
        this.replay.capture("menu_opened", {
          menu: UU
        }), null !== jU && this.activate(jU)
      }
      activate(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(UU) || (this.activations.add(UU), this.replay.capture(UU, {
          ...jU,
          ...this.timing()
        }))
      }
      timing() {
        var UU, jU;
        const eU = this.deps.now(),
          nU = null !== (UU = null === (jU = this.currentStay) || void 0 === jU ? void 0 : jU.playableAtMs) && void 0 !== UU ? UU : null;
        return {
          ms_since_page_load: Math.round(eU),
          ms_since_playable: null === nU ? null : Math.round(eU - nU)
        }
      }
      onFrustration(UU, jU, eU) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(nU.o.frustration, {
          signal: mj.f.indexOf(UU)
        });
        const FU = this.frustrationThrottle.allow(UU, Date.now());
        null !== FU && this.replay.capture("frustration_signal", {
          signal: UU,
          count: jU,
          window_ms: eU,
          suppressed_since_last: FU
        })
      }
      watchMoves() {
        var UU, jU;
        if (0 === this.moveSubscriptions.length && (null !== (UU = null === (jU = this.currentStay) || void 0 === jU ? void 0 : jU.ladder.furthestStepIndex) && void 0 !== UU ? UU : 1 / 0) < dj) {
          const UU = () => {
            this.moved()
          };
          this.moveSubscriptions = [Yj.m.subscribe("usedKeyboard", UU), Yj.m.subscribe("stickMoved", UU)]
        }
      }
      stopWatchingMoves() {
        for (const UU of this.moveSubscriptions) Yj.m.unsubscribe(UU);
        this.moveSubscriptions = []
      }
    }
    const ee = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      ne = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Fe(UU) {
      var jU;
      return null !== (jU = ne.find((jU => UU.includes(jU)))) && void 0 !== jU ? jU : "none"
    }

    function Oe(UU, jU, eU) {
      return null !== UU && jU - UU < eU
    }
    class pe {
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
      setFlowProperties(UU) {
        this.flowProperties = UU
      }
      noteInput(UU) {
        this.history.lastInputAtMs = UU
      }
      noteHitch(UU) {
        this.history.lastHitchAtMs = UU
      }
      noteDeath(UU) {
        this.history.lastDeathAtMs = UU
      }
      noteError(UU) {
        this.history.lastErrorAtMs = UU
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
      noteAdFinished(UU) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = UU
      }
      noteLoadStep(UU) {
        this.lastLoadStep = UU
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(UU) {
        const jU = function(UU, jU) {
            var eU, nU;
            const FU = [];
            return Oe(jU.lastHitchAtMs, UU.nowMs, 15e3) && FU.push("quit_after_hitch"), Oe(jU.lastDeathAtMs, UU.nowMs, 15e3) && FU.push("quit_after_death"), UU.loading ? FU.push("quit_during_load") : "page" !== UU.quitFrom || UU.inGame && !UU.menuOpen || FU.push("quit_in_menu"), Oe(null !== (eU = jU.lastInputAtMs) && void 0 !== eU ? eU : 0, UU.nowMs, 6e4) || FU.push("quit_idle"), (!0 === jU.adPlaying || Oe(null !== (nU = jU.lastAdFinishedAtMs) && void 0 !== nU ? nU : null, UU.nowMs, 3e4)) && FU.push("quit_after_ad"), FU
          }(UU, this.history),
          eU = function(UU, jU) {
            var eU;
            return Oe(jU.lastDeathAtMs, UU, 1e4) || Oe(null !== (eU = jU.lastErrorAtMs) && void 0 !== eU ? eU : null, UU, 1e4)
          }(UU.nowMs, this.history),
          nU = {
            quit_from: UU.quitFrom,
            in_game: UU.inGame,
            quit_reasons: jU.join(","),
            quit_reason: Fe(jU),
            rage_quit: eU,
            ...this.flowProperties(eU)
          };
        var FU;
        jU.includes("quit_during_load") && (nU.last_load_step = null !== (FU = this.lastLoadStep) && void 0 !== FU ? FU : "none");
        null !== UU.gameName && (nU.game_name_with_variation = UU.gameName, nU.game_name = (0, Xj.Nb)(UU.gameName));
        for (const OU of ee) nU[OU] = jU.includes(OU);
        return {
          reasons: jU,
          properties: nU
        }
      }
    }
    class Ke {
      constructor(UU) {
        this.deps = UU, this.quitContext = new pe, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(UU) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", UU)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(UU) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: UU
        })
      }
      gameLeft(UU) {
        const jU = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          eU = this.switching,
          nU = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === UU) return;
        if (eU || (this.loading = !1), jU) return void this.quitContext.forgetGame();
        const FU = this.quitContext.quit({
          quitFrom: "game",
          gameName: UU,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: nU,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), eU ? this.captureSwitch(FU) : this.startPendingQuit(FU)
      }
      gameReplayOpened(UU) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(UU), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: UU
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
      pageHidden(UU) {
        if (this.exited) return;
        this.exited = !0;
        const jU = this.pendingQuit;
        null !== jU && (clearTimeout(jU.timer), this.pendingQuit = null, this.deps.onGameQuit(jU.quit), this.deps.captureOnExit("quit_context", jU.quit.properties, jU.atEpochMs));
        const eU = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          nU = this.quitContext.quit(eU);
        this.inGame && this.deps.onGameQuit(nU), this.deps.captureOnExit("quit_context", {
          ...UU,
          ...nU.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(UU) {
        this.resolvePendingQuitAsSwitch();
        const jU = {
          quit: UU,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === jU && (this.pendingQuit = null, this.deps.onGameQuit(UU), this.deps.capture("quit_context", UU.properties, jU.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = jU
      }
      resolvePendingQuitAsSwitch() {
        const UU = this.pendingQuit;
        null !== UU && (clearTimeout(UU.timer), this.pendingQuit = null, "string" === typeof UU.quit.properties.game_name_with_variation && this.captureSwitch(UU.quit))
      }
      captureSwitch(UU) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: UU.properties.game_name_with_variation,
          from_game_name: UU.properties.game_name,
          after_death: UU.reasons.includes("quit_after_death"),
          after_hitch: UU.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Te = eU(9865);
    class we {
      constructor(UU) {
        this.replay = UU, this.pointerLockThrottle = new Hj({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(UU) {
        UU.onUnboundKey((UU => {
          this.onUnboundKey(UU)
        })), UU.onPointerLock((UU => {
          const jU = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== jU && this.replay.capture("pointer_lock_changed", {
            locked: UU,
            in_game: "inGame" === Bj.e.get("gameState"),
            menu_open: (0, yj.s)(),
            suppressed_since_last: jU
          })
        })), Yj.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(UU) {
        var jU, eU;
        const nU = (0, Ij.d)().gameNameWithVariation;
        nU !== this.game && (this.flush(!1), this.game = nU);
        const FU = null !== (jU = (0, Te.f)(UU)) && void 0 !== jU ? jU : UU;
        this.counts.set(FU, (null !== (eU = this.counts.get(FU)) && void 0 !== eU ? eU : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(UU) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const jU = (eU = this.counts, [...eU].sort(((UU, jU) => jU[1] - UU[1] || (UU[0] < jU[0] ? -1 : 1))));
        var eU;
        let nU = 0;
        for (const [, OU] of jU) nU += OU;
        const FU = {
          key_counts: Object.fromEntries(jU),
          keys: jU.map((UU => {
            let [jU] = UU;
            return jU
          })).join(","),
          top_key: jU[0][0],
          presses: nU,
          game_name: null === this.game ? null : (0, Xj.Nb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), UU ? this.replay.captureOnExit("unbound_keys", FU) : this.replay.capture("unbound_keys", FU)
      }
    }
    var qe = eU(769);

    function ue(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = qe.n[UU]) || void 0 === eU ? void 0 : eU.toLowerCase()) && void 0 !== jU ? jU : String(UU)
    }
    class Ae {
      constructor(UU, jU) {
        this.replay = UU, this.quitContext = jU, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(UU) {
        if (this.steps.has(UU)) return;
        const jU = performance.now();
        this.steps.set(UU, jU);
        const eU = ue(UU);
        this.quitContext.noteLoadStep(eU), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: eU,
          step_number: UU,
          ms_since_page_load: Math.round(jU),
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
        let UU = null,
          jU = null;
        for (const [nU, FU] of [...this.steps].sort(((UU, jU) => UU[1] - jU[1]))) null !== jU && (null === UU || FU - jU > UU.ms) && (UU = {
          step: nU,
          ms: FU - jU
        }), jU = FU;
        const eU = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: eU,
          slowest_load_step: null === UU ? null : ue(UU.step),
          slowest_load_step_ms: null === UU ? null : Math.round(UU.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var le = eU(819);
    class Je {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(UU) {
        if (this.events++, 0 !== UU.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: jU,
            deltaY: eU
          } = UU;
          0 === jU || 0 === eU || UU.shiftKey || this.diagonals++, 0 !== eU && this.addPixelStep(Math.abs(eU))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(UU) {
        this.pixelEvents++, 0 === this.notch && UU >= 10 && (this.notch = UU), (UU >= 2 && UU === this.previousDelta || this.isWholeNotches(UU)) && this.mouseLikeEvents++, this.previousDelta = UU
      }
      isWholeNotches(UU) {
        if (0 === this.notch || UU < 10) return !1;
        const jU = UU > this.notch ? UU / this.notch : this.notch / UU;
        return Math.abs(jU - Math.round(jU)) < .02
      }
      decide() {
        const UU = this.pixelEvents >= 20,
          jU = this.sawPinchGesture || this.diagonals > 0,
          eU = this.sawPinchGesture || this.diagonals >= 3 || UU && this.mouseLikeEvents <= .3 * this.pixelEvents,
          nU = this.lineEvents >= 3 || UU && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return eU && this.lineEvents > 0 || nU && jU ? "unknown" : eU ? "touchpad" : nU ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class We {
      constructor(UU) {
        this.replay = UU, this.classifier = new Je, this.listening = new AbortController
      }
      start() {
        const UU = (0, le.d)();
        if ("touchOnly" === UU) return;
        const jU = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (UU => {
          this.settle(this.classifier.addWheel(UU))
        }), jU), "mouseOnly" === UU && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), jU)
      }
      settle(UU) {
        null !== UU && (this.listening.abort(), this.replay.setPointerDevice(UU))
      }
    }
    const ae = ["keydown", "pointerdown", "touchstart"];

    function ze() {
      return performance.getEntriesByType("navigation")[0]
    }
    class fe {
      constructor(UU) {
        this.replay = UU, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(UU) {
            var jU;
            let eU = !1;
            const nU = (jU, nU, FU) => {
              eU || (eU = !0, UU(jU, nU, FU))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (jU = PerformanceObserver.supportedEntryTypes) && void 0 !== jU && jU.includes("first-input")) {
              const UU = new PerformanceObserver((jU => {
                const [eU] = jU.getEntries();
                UU.disconnect(), nU(eU.name, eU.startTime, !0)
              }));
              return void UU.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const FU = new AbortController,
              OU = UU => {
                FU.abort(), nU(UU.type, UU.timeStamp, !1)
              };
            for (const pU of ae) window.addEventListener(pU, OU, {
              capture: !0,
              passive: !0,
              signal: FU.signal
            })
          }(((UU, jU, eU) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", UU],
              ["ms_since_page_load", Math.round(jU)],
              ["buffered", eU]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(UU, jU) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", UU],
          ["ms_since_playable", Math.round(performance.now() - jU)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const UU = ze(),
          jU = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: UU ? Math.round(UU.responseStart) : null,
          first_contentful_paint_ms: jU ? Math.round(jU.startTime) : null,
          dom_content_loaded_ms: null !== UU && void 0 !== UU && UU.domContentLoadedEventEnd ? Math.round(UU.domContentLoadedEventEnd) : null,
          transfer_kb: UU ? Math.round(UU.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const eU = () => {
          var UU, jU;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (UU = null === (jU = ze()) || void 0 === jU ? void 0 : jU.loadEventStart) && void 0 !== UU ? UU : performance.now())
          })
        };
        "complete" === document.readyState ? eU() : window.addEventListener("load", eU, {
          once: !0
        })
      }
    }
    class te {
      constructor(UU, jU) {
        this.replay = UU, this.quitContext = jU, this.settings = Bj.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Yj.m.subscribe("purchaseStarted", (UU => {
          let {
            product: jU
          } = UU;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: jU
          })
        })), Yj.m.subscribe("purchaseEnded", (UU => {
          let {
            outcome: jU
          } = UU;
          this.replay.capture("purchase_ended", {
            outcome: jU
          })
        })), Yj.m.subscribe("adRequested", (UU => {
          let {
            adKind: jU,
            provider: eU
          } = UU;
          this.adRequest = {
            adKind: jU,
            provider: eU,
            atMs: performance.now()
          }
        })), Yj.m.subscribe("appManagerUpdated|soundOnFromAd", (UU => {
          UU && null !== this.playingAd ? this.onAdFinished() : UU || null !== this.playingAd || this.onAdStarted()
        })), Yj.m.subscribe("appManagerUpdated|clientEscMenuOptions", (UU => {
          Bj.e.isApplyingDefaults ? this.settings = UU : this.onSettingsChanged(UU)
        }))
      }
      onAdStarted() {
        var UU, jU;
        const eU = performance.now(),
          nU = null !== this.adRequest && eU - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (UU = null === nU || void 0 === nU ? void 0 : nU.adKind) && void 0 !== UU ? UU : "unknown",
          provider: null !== (jU = null === nU || void 0 === nU ? void 0 : nU.provider) && void 0 !== jU ? jU : null,
          startedAtMs: eU
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, eU))
      }
      onAdFinished() {
        const UU = performance.now(),
          jU = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(UU), this.replay.capture("ad_finished", {
          ...this.adProperties(jU, UU),
          ad_ms: Math.round(UU - jU.startedAtMs)
        })
      }
      adProperties(UU, jU) {
        return {
          ad_kind: UU.ad_kind,
          provider: UU.provider,
          minutes_since_page_load: Math.floor(jU / 6e4),
          in_game: "inGame" === Bj.e.get("gameState")
        }
      }
      onSettingsChanged(UU) {
        Object.assign(this.pendingSettings, function(UU, jU) {
          const eU = {};
          for (const nU of Object.keys(jU)) UU[nU] !== jU[nU] && (eU[nU] = jU[nU]);
          return eU
        }(this.settings, UU)), this.settings = UU, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function He(UU) {
      switch ((0, cj.j)(UU)) {
        case Nj.b.DISCORD_GUILD:
          return "discord_guild";
        case Nj.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, cj.z)(UU) ? "public" : "private"
      }
    }
    class De {
      constructor(UU) {
        this.replay = UU, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new fe(UU), this.leaves = new Ke({
          capture: (jU, eU, nU) => {
            void 0 === nU ? UU.capture(jU, eU) : UU.captureAt(jU, eU, nU)
          },
          captureOnExit: (jU, eU, nU) => {
            UU.captureOnExit(jU, eU, nU)
          },
          onGameQuit: UU => {
            let {
              reasons: jU,
              properties: eU
            } = UU;
            const nU = eU.game_name_with_variation;
            Yj.m.Au("sessionReplayGameQuit", {
              reasons: jU,
              gameName: "string" === typeof nU ? nU : null
            })
          },
          isMenuOpen: yj.s,
          isJoinAbandoned: Vj.i,
          now: () => performance.now()
        }), this.joinLoad = new Ae(UU, this.leaves.quitContext), this.flows = function(UU, jU) {
          return new je(UU, jU, {
            now: () => performance.now(),
            isTouchScreen: () => Bj.e.get("isTouchScreen"),
            getInputDevice: () => Bj.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: UU => {
              Yj.m.Au("sessionReplayStayProgress", UU)
            }
          })
        }(UU, this.leaves.quitContext), this.health = new Cj(UU, this.leaves.quitContext, this.flows)
      }
      start() {
        const UU = (0, ij.e)(),
          jU = new we(this.replay);
        null !== UU && jU.start(UU), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const eU = Bj.e.get("gameState");
        "inGame" === eU ? this.joinConnectedGame() : "loadingScreen" !== eU && "findingLobby" !== eU || this.leaves.joinStarted(), this.subscribeToGameFlow(), new te(this.replay, this.leaves.quitContext).start(), new We(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Gj.O)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.PD()
        }), 1e3), window.addEventListener("pagehide", (() => {
          jU.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (UU => {
          UU.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const UU = UU => {
          var jU, eU;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(UU.timeStamp), this.flows.input();
          const nU = null !== (jU = null === (eU = this.flows.stay) || void 0 === eU ? void 0 : eU.playableAtMs) && void 0 !== jU ? jU : null;
          this.pageEvents.firstInGameInputSent || null === nU || this.pageEvents.onFirstInGameInput(UU.type, nU)
        };
        for (const jU of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(jU, UU, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Yj.m.subscribe("joinedGame", (UU => {
          let {
            gameNameWithVariation: jU,
            lobbyName: eU
          } = UU;
          (0, Vj.i)() || this.onJoinedGame(jU, eU)
        })), Yj.m.subscribe("leaveGame", (() => {
          var UU, jU;
          const eU = null !== (UU = null === (jU = this.flows.stay) || void 0 === jU ? void 0 : jU.name) && void 0 !== UU ? UU : null;
          this.onLeftGame(), this.leaves.gameLeft(eU)
        })), Yj.m.subscribe("replayViewer|replayLoaded", (() => {
          const UU = this.flows.stay;
          null !== UU && (this.onLeftGame(), this.leaves.gameReplayOpened(UU.name))
        })), Yj.m.subscribe("matchmakeAndPlayStepCompleted", (UU => {
          let {
            step: jU
          } = UU;
          this.joinLoad.stepCompleted(jU)
        })), Yj.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Yj.m.subscribe("joinFailed", (UU => {
          let {
            step: jU,
            severity: eU
          } = UU;
          this.leaves.joinFailed({
            step: jU,
            severity: eU,
            game_name_with_variation: (0, Ij.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Yj.m.subscribe("kickedForAfk", (() => {
          var UU, jU;
          this.leaves.kickedForAfk(null !== (UU = null === (jU = this.flows.stay) || void 0 === jU ? void 0 : jU.name) && void 0 !== UU ? UU : null)
        })), Yj.m.subscribe("unwantedLeftGame", (UU => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: UU.reason,
            can_reconnect: UU.canReconnect,
            automatically_reconnect: UU.automaticallyReconnect,
            requires_refresh: UU.requiresRefresh
          })
        })), Yj.m.subscribe("appManagerUpdated|gameState", (UU => {
          "loadingScreen" === UU ? this.leaves.joinStarted() : "findingLobby" === UU ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Bj.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === UU ? this.onPlayable() : "landingPage" === UU && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Yj.m.subscribe("appManagerUpdated|gameEntrySource", (UU => {
          "autoReconnect" !== UU && "manualReconnect" !== UU || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === UU
          })
        })), Yj.m.subscribe("sessionReplayPlayerKill", (UU => {
          let {
            killstreak: jU
          } = UU;
          this.replay.capture("player_kill", {
            killstreak: jU
          })
        }))
      }
      onPlayable() {
        (0, Vj.i)() || (0, Ij.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Ij.f)()) return;
        const {
          gameNameWithVariation: UU,
          lobbyName: jU
        } = (0, Ij.d)();
        null !== UU && null !== jU ? this.onJoinedGame(UU, jU) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(UU, jU) {
        this.replay.takeFullSnapshot();
        const eU = (0, cj.z)(jU),
          nU = Bj.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, UU, "autoReconnect" === nU || "manualReconnect" === nU), "inGame" === Bj.e.get("gameState") && this.flows.gamePlayable();
        const FU = hj.clientSidePartyStateManager.getPartyInformation(),
          OU = {
            game_name: (0, Xj.Nb)(UU),
            game_name_with_variation: UU,
            game_number: this.gamesJoined,
            game_analytics_id: (0, oj.h)(UU, eU),
            is_custom_game: (0, Ej.i)(UU),
            lobby_type: He(jU),
            in_party: null !== FU,
            party_size: null === FU ? 0 : FU.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(UU, OU), this.replay.capture("game_joined", {
          ...OU,
          entry_source: nU
        }), this.replay.capture("$screen", {
          $screen_name: OU.is_custom_game ? `custom: ${OU.game_analytics_id}` : OU.game_name
        }), this.subscribeToDeaths(UU)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const UU = this.flows.stay;
        null !== UU && (this.replay.capture("game_left", {
          game_name_with_variation: UU.name,
          duration_ms: Date.now() - UU.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(UU) {
        this.unsubscribeDeaths();
        let jU = !0;
        this.unsubscribeDeaths = Zj.gameBridge.subscribe("localPlayerAliveSet", (eU => {
          const FU = jU && !eU;
          if (jU = eU, FU) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [jU, eU, FU] = Zj.gameBridge.lookup("localPos", null), OU = {
              x: Math.round(jU),
              y: Math.round(eU),
              z: Math.round(FU)
            }, pU = this.flows.stay, KU = null === pU ? {} : {
              death_number: ++pU.deaths,
              seconds_since_join: Math.round((Date.now() - pU.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...OU,
              game_name_with_variation: UU,
              ...KU
            }), this.replay.addReplayMarker(nU.o.death, OU)
          }
        }))
      }
      PD() {
        this.health.attachToRender();
        const UU = performance.now(),
          jU = UU - this.lastTickMs,
          eU = jU <= 5e3,
          FU = this.flows.stay;
        if (null !== FU && null !== FU.playableAtMs && !document.hidden && eU && FU.visiblePlayedMs < 6e4 && (FU.visiblePlayedMs += jU, FU.visiblePlayedMs >= 6e4)) {
          const jU = Math.round(UU);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: FU.name,
            ms_since_page_load: jU,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: jU
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.yu();
        const OU = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(OU && eU && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / jU : null);
        const pU = OU ? (0, rj.h)() : null;
        var KU;
        (null !== pU && this.replay.addPingSample(pU), this.framesThisTick = 0, this.lastTickMs = UU, this.ticks++, this.ticks % 2 === 0) && (OU && (this.inputSinceActiveMarker || !0 === (null === (KU = (0, ij.e)()) || void 0 === KU ? void 0 : KU.isHeld())) && this.replay.addReplayMarker(nU.o.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Re = eU(42856),
      Le = eU(1560),
      Se = eU(1538),
      ce = eU(42860),
      Ne = eU(42938);

    function Xe(UU) {
      return UU.map((UU => {
        let {
          event: jU
        } = UU;
        return jU.uuid
      }))
    }

    function oe(UU) {
      return UU.length + 64
    }
    async function Ee() {
      return new Response("{}")
    }

    function Be(UU, jU, eU, nU) {
      return ce.e.fetch(UU, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: jU,
        signal: (0, Le.x)(3e4)
      }, eU, void 0, nU)
    }
    class Ze {
      constructor(UU) {
        var jU, eU, nU, FU;
        let OU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = UU, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (jU = OU.url) && void 0 !== jU ? jU : `${Se.clientSideServerUrls.indexUrl}${Re.m}`, this.post = null !== (eU = OU.post) && void 0 !== eU ? eU : Be, this.isHidden = null !== (nU = OU.isHidden) && void 0 !== nU ? nU : () => "hidden" === document.visibilityState, this.journal = null !== (FU = OU.journal) && void 0 !== FU ? FU : null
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
      add(UU) {
        var jU;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const eU = function(UU) {
            const jU = {
              ...UU.properties
            };
            return void 0 !== UU.$set && (jU.$set = {
              ...UU.properties.$set,
              ...UU.$set
            }), void 0 !== UU.$set_once && (jU.$set_once = {
              ...UU.$set_once,
              ...UU.properties.$set_once
            }), void 0 !== UU.$unset && (jU.$unset = UU.$unset), {
              uuid: UU.uuid,
              event: UU.event,
              timestampMs: UU.timestamp.getTime(),
              properties: JSON.stringify(jU)
            }
          }(UU),
          nU = (0, ce.h)(JSON.stringify(eU));
        eU.properties.length > Re.k || eU.event.length > Re.i || oe(this.uploadToken) + nU > Re.d ? console.warn(`Session replay timeline event ${eU.event.slice(0,Re.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: eU,
          bytes: nU,
          attempts: 0
        }), null === (jU = this.journal) || void 0 === jU || jU.timelineQueued(eU), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((UU, jU) => UU.event.timestampMs - jU.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const UU = this.takeBatch();
          this.refusedTokens.has(UU.uploadToken) ? this.settle(UU, UU.events) : this.send(UU, this.unloading || this.isHidden())
        }
      }
      settle(UU, jU) {
        var eU;
        UU.journalled && jU.length > 0 && (null === (eU = this.journal) || void 0 === eU || eU.timelineSettled(Xe(jU)))
      }
      rejournal(UU, jU) {
        if (!UU.journalled) {
          UU.journalled = !0;
          for (const {
              event: UU
            }
            of jU) {
            var eU;
            null === (eU = this.journal) || void 0 === eU || eU.timelineQueued(UU)
          }
        }
      }
      trimToCap() {
        var UU;
        let jU = this.retries.length + this.queue.length - 1e3;
        if (jU <= 0) return void(this.overflowWarned = !1);
        const eU = Math.min(jU, this.retries.length),
          nU = this.retries.splice(0, eU);
        jU -= eU, nU.push(...this.queue.splice(0, jU)), null === (UU = this.journal) || void 0 === UU || UU.timelineSettled(Xe(nU)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const UU = this.queue.shift(),
          jU = [UU];
        let eU = oe(UU.uploadToken) + UU.bytes;
        for (; this.queue.length > 0 && jU.length < Re.e && this.queue[0].uploadToken === UU.uploadToken && eU + this.queue[0].bytes <= 32768;) {
          const UU = this.queue.shift();
          jU.push(UU), eU += UU.bytes
        }
        return {
          uploadToken: UU.uploadToken,
          events: jU,
          journalled: !0
        }
      }
      async send(UU, jU) {
        const eU = await this.sendOnce(UU, jU ? jU => {
          jU ? (this.settle(UU, UU.events), UU.journalled = !1) : this.rejournal(UU, UU.events)
        } : void 0);
        if ("refused" === eU && this.refusedTokens.add(UU.uploadToken), "retryLater" !== eU) return void this.settle(UU, UU.events);
        const nU = [],
          FU = [];
        for (const OU of UU.events)(++OU.attempts < 3 ? nU : FU).push(OU);
        FU.length > 0 && (this.settle(UU, FU), console.error(`Session replay timeline: dropped ${FU.length} events after 3 attempts.`)), this.rejournal(UU, nU), this.retries.push(...nU), this.trimToCap()
      }
      async sendOnce(UU, jU) {
        const eU = {
            uploadToken: UU.uploadToken,
            sentAtMs: Date.now(),
            events: UU.events.map((UU => UU.event))
          },
          nU = JSON.stringify(eU);
        let FU, OU;
        try {
          FU = await this.post(this.url, nU, (0, ce.h)(nU), jU), OU = await (0, Ne.g)(FU)
        } catch (pU) {
          return console.warn("Session replay timeline upload failed.", pU), "retryLater"
        }
        return "dropped" === OU.outcome ? console.error(`Session replay timeline upload failed with ${FU.status}; dropped ${UU.events.length} events.`) : "refused" === OU.outcome && console.warn(`Session replay timeline refused: ${OU.reason}; dropping this recording's events.`), OU.outcome
      }
    }
    var re = eU(42839),
      Ye = eU(7440),
      Ie = eU(1686);
    class Ge {
      constructor(UU) {
        var jU;
        this.tags = new Sj, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new pU(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: eU
        } = UU;
        this.onDomBatch = UU.onDomBatch;
        const KU = null !== UU.onDomBatch;
        KU && this.patchRecorder(), this.timeline = new Ze(eU.uploadToken, UU.dryRun ? {
            post: Ee
          } : {
            journal: UU.timelineJournal
          }), this.timeline.start(),
          function(UU) {
            const jU = {
                supportedCompression: [FU.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              eU = window;
            eU._POSTHOG_REMOTE_CONFIG = {
              ...eU._POSTHOG_REMOTE_CONFIG,
              [UU]: {
                config: jU
              }
            }
          }(UU.posthog.projectApiKey), FU.i.init(UU.posthog.projectApiKey, QU({
            apiHost: UU.posthog.apiHost,
            recordingId: eU.recordingId,
            recordDom: KU,
            ownOrigins: [window.location.origin, new URL(Se.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: eU.anonymised,
            showsChat: (0, nU.E)(eU),
            showsInputs: (0, nU.F)(eU),
            allowAutomatedBrowsers: (0, Ye.d)((0, Ye.h)(), !1),
            onTimelineEvent: UU => {
              this.timeline.add(UU), "$pageview" === UU.event && UU.properties.$current_url && this.addReplayMarker("$pageview", {
                href: UU.properties.$current_url
              })
            },
            onDomBatch: UU => {
              this.takeDomBatch(UU)
            }
          })), KU && FU.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = eU.recordingId, FU.i.onSessionId((UU => {
            UU !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${UU} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(UU, jU) {
            const {
              recording: eU
            } = UU, nU = {
              ...eU.tags,
              site_used: lj.siteUsed,
              subsite_used: null !== lj.subsiteUsed && void 0 !== lj.subsiteUsed ? lj.subsiteUsed : "",
              is_iframed: lj.isIframed,
              entry_path: location.pathname,
              ...Jj(),
              ...aj(eU, jU),
              client_build: Aj.b
            };
            FU.i.register(nU), null !== UU.videoStatus && FU.i.register({
              replay_video_status: UU.videoStatus
            }), FU.i.setPersonProperties(nU, {
              ...zj("initial_", nU),
              ...Wj(eU)
            })
          }(UU, KU), new uj(this).start(),
          function(UU) {
            if (UU) return;
            const jU = UU => {
                FU.i.register({
                  replay_visit_key: (0, tj.h)(UU)
                })
              },
              eU = (0, fj.peekVisitSessionId)();
            null !== eU && jU(eU), (0, fj.onVisitStarted)(jU)
          }(eU.anonymised), this.fpsMonitor = new OU.c({
            onEpisodeStarted: UU => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(UU)
              }), Yj.m.Au("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: UU => {
              this.capture("low_fps_episode", {
                duration_ms: UU.durationMs,
                min_fps: UU.minFps,
                avg_fps: UU.avgFps
              }), Yj.m.Au("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Rj({
            dashboardHost: null !== (jU = UU.posthog.dashboardHost) && void 0 !== jU ? jU : UU.posthog.apiHost,
            recordingId: eU.recordingId,
            getSessionId: () => FU.i.get_session_id(),
            domRecorded: KU,
            captureError: (UU, jU) => {
              this.captureClientError("logged", UU, jU)
            }
          }), (0, Ie.annotateLoggedErrors)(((UU, jU) => this.errorLogLink.annotate(UU, jU))), new De(this).start()
      }
      capture(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        FU.i.capture(UU, jU)
      }
      captureAt(UU, jU, eU) {
        FU.i.capture(UU, jU, {
          timestamp: new Date(eU)
        })
      }
      captureOnExit(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        FU.i.capture(UU, jU, {
          timestamp: new Date(eU)
        })
      }
      captureClientError(UU, jU, eU) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: UU,
          message: tU(jU).slice(0, 300),
          source: null,
          error_name: null,
          ...eU
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const UU = performance.now() + 1500,
          jU = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= UU) && clearInterval(jU)
          }), 100)
      }
      setVideoStatus(UU, jU) {
        FU.i.register({
          replay_video_status: UU
        });
        const eU = "stopped_cellular" === UU ? "cellular" : "stopped_error" === UU ? "error" : null;
        null !== eU ? (this.capture("replay_video_stopped", {
          reason: eU,
          detail: null === jU ? null : tU(jU).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: eU
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(UU, jU) {
        this.heldMarkers.add(nU.o.videoPaused, {
          paused: UU,
          grabMs: Math.round(10 * jU) / 10
        })
      }
      stopDomRecording() {
        FU.i.stopSessionRecording(), FU.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), FU.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(UU) {
        null !== this.onDomBatch ? this.onDomBatch(UU) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var UU;
        return !(null === (UU = FU.i.sessionRecording) || void 0 === UU || !UU.started) && (CU().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const UU = CU().rrwebPlugins,
            jU = UU.getRecordConsolePlugin;
          UU.getRecordConsolePlugin = () => jU({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const UU = CU().rrweb.record,
          jU = UU.takeFullSnapshot;
        UU.takeFullSnapshot = UU => {
          jU(UU), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(nU.o.clock, {
          epochMs: (0, re.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(UU, jU) {
        this.clockMarked && UU % jU !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(UU) {
        var jU, eU;
        let nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || FU.i.sessionRecordingStarted()) && null !== (jU = null === (eU = FU.i.sessionRecording) || void 0 === eU ? void 0 : eU.tryAddCustomEvent(UU, nU)) && void 0 !== jU && jU
      }
      gameJoined(UU, jU) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(jU), FU.i.register(jU), this.firstGameJoined || (this.firstGameJoined = !0, FU.i.setPersonProperties(void 0, {
          first_game_ever: jU.game_name,
          first_game_ever_with_variation: jU.game_name_with_variation,
          first_game_ever_analytics_id: jU.game_analytics_id
        })), this.tags.gameJoined(UU, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(UU) {
        this.tags.setFlag(UU) && this.updateTags()
      }
      addHitch(UU) {
        this.tags.addHitch(UU) && this.updateTags()
      }
      setSessionProperties(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        FU.i.register(UU), jU && FU.i.setPersonProperties(UU)
      }
      addPingSample(UU) {
        this.tags.addPingSample(UU) && this.updateTags()
      }
      addFpsSample(UU) {
        this.fpsMonitor.addSample(UU, Date.now());
        const jU = this.fpsMonitor.getTags();
        null !== jU && (this.tags.setFpsTags(jU), this.updateTags())
      }
      addUnboundKeyPresses(UU) {
        this.tags.addUnboundKeyPresses(UU), this.updateTags()
      }
      setPointerDevice(UU) {
        this.tags.setPointerDevice(UU) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const UU = this.tags.toProperties(),
          jU = JSON.stringify(UU);
        jU !== this.lastTagsJson && (this.lastTagsJson = jU, FU.i.register(UU), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, FU.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const UU of this.gameContextKeys) FU.i.unregister(UU);
        this.gameContextKeys = []
      }
    }
  },
  42839: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    const nU = 20;
    let FU = Date.now() - performance.now();

    function OU() {
      const UU = performance.now(),
        jU = Date.now();
      return Math.abs(jU - (UU + FU)) > nU && (FU = jU - UU), UU + FU
    }
  },
  42860: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      e: () => pU,
      h: () => OU
    });
    var nU = eU(2305);
    const FU = 32768;

    function OU(UU) {
      return (new TextEncoder).encode(UU).byteLength
    }
    const pU = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(UU, jU, eU, FU, OU) {
        if (this.inFlightBytes + eU > 49152) return await fetch(UU, jU);
        this.inFlightBytes += eU, this.countLabel(FU, 1), null === OU || void 0 === OU || OU(!0);
        const pU = () => {
          this.inFlightBytes -= eU, this.countLabel(FU, -1)
        };
        let KU;
        try {
          KU = await fetch(UU, {
            ...jU,
            keepalive: !0
          })
        } catch (wU) {
          var TU;
          if (pU(), null !== (TU = jU.signal) && void 0 !== TU && TU.aborted || (0, nU.b)()) throw wU;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", wU), null === OU || void 0 === OU || OU(!1), await fetch(UU, jU)
        }
        return pU(), KU
      }
      isInFlight(UU) {
        var jU;
        return (null !== (jU = this.inFlightLabels.get(UU)) && void 0 !== jU ? jU : 0) > 0
      }
      sendBeacon(UU, jU) {
        const eU = OU(jU);
        return !(this.inFlightBytes + eU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([jU], {
          type: "text/plain"
        })), eU)
      }
      sendUploadBeacon(UU, jU, eU) {
        return !(this.inFlightBytes + eU > 40960) && this.beaconSent(navigator.sendBeacon(UU, jU), eU)
      }
      countLabel(UU, jU) {
        var eU;
        void 0 !== UU && this.inFlightLabels.set(UU, (null !== (eU = this.inFlightLabels.get(UU)) && void 0 !== eU ? eU : 0) + jU)
      }
      beaconSent(UU, jU) {
        return UU && (this.inFlightBytes += jU, setTimeout((() => {
          this.inFlightBytes -= jU
        }), 1e4)), UU
      }
    }
  },
  42938: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      g: () => KU,
      k: () => pU
    });
    var nU = eU(42860),
      FU = eU(1560);
    const OU = 3e4;

    function pU(UU, jU, eU, FU) {
      const OU = (0, nU.h)(JSON.stringify({
          uploadToken: UU,
          sentAtMs: FU,
          events: []
        })),
        pU = [];
      let KU = [],
        TU = OU;
      for (const wU of jU) {
        const jU = (0, nU.h)(JSON.stringify(wU)) + 1;
        KU.length > 0 && (KU.length >= eU.maxEvents || TU + jU > eU.maxBodyBytes) && (pU.push({
          uploadToken: UU,
          sentAtMs: FU,
          events: KU
        }), KU = [], TU = OU), KU.push(wU), TU += jU
      }
      return KU.length > 0 && pU.push({
        uploadToken: UU,
        sentAtMs: FU,
        events: KU
      }), pU
    }
    async function KU(UU) {
      if (!UU.ok) return {
        outcome: 408 === UU.status || 429 === UU.status || UU.status >= 500 ? "retryLater" : "dropped"
      };
      const jU = await UU.json();
      return "rejected" in jU ? {
        outcome: jU.retryable ? "retryLater" : "refused",
        reason: jU.reason
      } : {
        outcome: "sent"
      }
    }
    async function TU(UU, jU, eU) {
      const nU = (0, FU.x)(OU);
      try {
        const OU = await fetch(UU, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(jU),
            signal: void 0 === eU ? nU : (0, FU.p)([nU, eU])
          }),
          {
            outcome: pU,
            reason: TU
          } = await KU(OU);
        return "refused" === pU || "dropped" === pU ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==TU&&void 0!==TU?TU:OU.status}`), pU) : "sent" === pU ? "uploaded" : "retryLater"
      } catch (pU) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", pU), "retryLater"
      }
    }
  },
  10499: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    let nU = null;

    function FU() {
      return nU ??= (async () => {
        try {
          const UU = navigator.userAgentData;
          return void 0 === UU ? "none (the browser has none)" : await UU.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (UU) {
          return `failed (${String(UU)})`
        }
      })(), nU
    }
  },
  42856: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      e: () => OU,
      i: () => pU,
      k: () => KU,
      m: () => nU
    });
    const nU = "/index/replay/timeline",
      FU = 102400,
      OU = 100,
      pU = 64,
      KU = 32768
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);