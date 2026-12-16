export const id = 74;
export const ids = [74];
export const modules = {
  9753: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      c: () => tw,
      e: () => pw,
      g: () => jw,
      i: () => ow
    });
    var Fw = Uw(1091);
    const Dw = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      uw = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function jw(ww) {
      if ("ios" === ww.os) return function(ww) {
        if (null !== ww.appIosVersion) return {
          version: ww.appIosVersion,
          source: "ios_app"
        };
        const Pw = (0, Fw.e)(ww.userAgent);
        if (null !== Pw) return {
          version: Pw,
          source: "in_app_browser"
        };
        const {
          browser: Uw,
          os: Dw
        } = ww.agent;
        if ("Safari" === Uw.name && Uw.version) return {
          version: Uw.version,
          source: "safari"
        };
        const uw = Dw.version;
        if ("iOS" !== Dw.name || !uw) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [jw, pw = 0] = uw.split(".").map(Number);
        return jw < 18 || 18 === jw && pw < 6 ? {
          version: uw,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${uw}, frozen from iOS 26`
        }
      }(ww);
      const Pw = ww.hintsPlatformVersion;
      if (Pw) return {
        version: Pw,
        source: "client_hints"
      };
      const Uw = ww.agent.os.version;
      return Uw ? {
        version: Uw,
        source: Dw.has(Uw) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function pw(ww) {
      const Pw = jw(ww);
      if ("none" === Pw.source) return Pw.why ? `? (${Pw.why})` : "?";
      const Uw = "client_hints" === Pw.source && "windows" === ww.os ? `${ow(Pw.version)}, ` : "";
      return `${Pw.version} (${Uw}${uw[Pw.source]})`
    }

    function ow(ww) {
      const Pw = parseInt(ww, 10);
      return Pw >= 13 ? "Windows 11" : Pw >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Lw(ww) {
      var Pw;
      return (null !== (Pw = ww.fullVersionList) && void 0 !== Pw ? Pw : []).filter((ww => {
        let {
          brand: Pw
        } = ww;
        return !/not.a.brand/i.test(Pw)
      }))
    }

    function Kw(ww) {
      var Pw;
      const Uw = Lw(ww),
        Fw = null !== (Pw = Uw.find((ww => {
          let {
            brand: Pw
          } = ww;
          return "Chromium" !== Pw
        }))) && void 0 !== Pw ? Pw : Uw[0];
      return null !== Fw && void 0 !== Fw ? Fw : null
    }

    function tw(ww) {
      const Pw = Lw(ww).map((ww => {
        let {
          brand: Pw,
          version: Uw
        } = ww;
        return `${Pw} ${Uw}`
      }));
      return `${ww.platform} ${ww.platformVersion||"?"}, ${Pw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
    }
  },
  42484: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      ReplayPostHog: () => xU
    });
    var Fw = Uw(5631),
      Dw = Uw(42493),
      uw = Uw(42476);
    class jw {
      constructor(ww) {
        this.replay = ww, this.unsent = []
      }
      add(ww, Pw) {
        this.unsent.push({
          tag: ww,
          payload: Pw
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const pw = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      ow = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Lw = "redacted",
      Kw = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      tw = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      ew = /\/play\//i,
      Qw = /lobby|party/i;

    function hw(ww) {
      try {
        return decodeURIComponent(ww)
      } catch {
        return null
      }
    }

    function Ew(ww) {
      const Pw = ww.includes("%") ? hw(ww) : null;
      if (null === Pw || Pw === ww) return ww;
      let Uw = Zw(`?${Pw}`).slice(1);
      return Uw === Pw && (Uw = Ew(Pw)), Uw === Pw ? ww : encodeURIComponent(Uw)
    }

    function Zw(ww) {
      return ww.includes("=") || ew.test(ww) ? ww.replace(Kw, ((ww, Pw, Uw, Fw) => {
        var Dw;
        const uw = (null !== (Dw = hw(Uw)) && void 0 !== Dw ? Dw : Uw).toLowerCase();
        if (pw.has(uw)) return `${Pw}${Uw}=${Lw}`;
        if (ow.has(uw) && "" !== Fw) return `${Pw}${Uw}=<masked>`;
        const jw = Ew(Fw);
        return jw === Fw ? ww : `${Pw}${Uw}=${jw}`
      })).replace(tw, `$1${Lw}`) : ww
    }
    const gw = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Ww(ww, Pw) {
      return gw.has(ww.toLowerCase()) ? Zw(Pw) : Pw
    }

    function nw(ww) {
      return Qw.test(ww) ? Lw : Zw(ww)
    }

    function sw(ww) {
      if (ww)
        for (const [Pw, Uw] of Object.entries(ww)) "string" === typeof Uw && (ww[Pw] = Zw(Uw))
    }

    function aw(ww) {
      var Pw;
      Array.isArray(ww.payload) && (ww.payload = (Pw = ww.payload).some((ww => "string" === typeof ww && Qw.test(ww))) ? [JSON.stringify(Lw)] : Pw.map((ww => "string" === typeof ww ? Zw(ww) : ww))), Array.isArray(ww.trace) && (ww.trace = ww.trace.map((ww => "string" === typeof ww ? Zw(ww) : ww)))
    }

    function Aw(ww) {
      if (null === ww) return null;
      const Pw = ww.properties.$snapshot_data;
      return sw(ww.properties), sw(ww.properties.$set), sw(ww.properties.$set_once), sw(ww.$set), sw(ww.$set_once),
        function(ww) {
          if (Array.isArray(ww))
            for (const Pw of ww) {
              const ww = null === Pw || void 0 === Pw ? void 0 : Pw.data;
              if (!ww || "object" !== typeof ww) continue;
              "string" === typeof ww.href && (ww.href = Zw(ww.href));
              const Uw = ww.payload;
              Uw && "object" === typeof Uw && (Pw.type === Fw.d.Plugin && "string" === typeof ww.plugin && ww.plugin.includes("console") ? aw(Uw) : sw(Uw))
            }
        }(Pw), ww
    }
    const lw = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      dw = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Hw = new Set(["data-pad-key", "data-pad-repeat"]),
      qw = new Set(["href", "src", "srcset", "xlink:href"]),
      Mw = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      mw = "img, picture, video";

    function fw(ww, Pw, Uw) {
      const Fw = ww.toLowerCase();
      return "style" === Fw ? Pw.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : qw.has(Fw) && "A" !== Uw.tagName ? Ww(ww, Pw) : lw.has(Fw) || dw.has(Fw) || Fw.startsWith("data-pad-") && !Hw.has(Fw) ? Pw : Pw.replace(/\S/g, "*")
    }

    function Bw(ww) {
      if (!/^(https?:\/\/|\/)/i.test(ww)) return ww;
      let Pw;
      try {
        Pw = new URL(ww, "https://bloxd.invalid")
      } catch {
        return ww
      }
      const [Uw = "", ...Fw] = Pw.pathname.split("/").slice(1), Dw = `/${Uw}${Fw.some((ww=>""!==ww))?"/*":""}`;
      return ww.startsWith("/") ? Dw : `${Pw.origin}${Dw}`
    }

    function zw(ww) {
      if (ww)
        for (const [Pw, Uw] of Object.entries(ww)) Mw.has(Pw) ? delete ww[Pw] : "string" === typeof Uw && (ww[Pw] = Bw(Uw))
    }

    function Yw(ww) {
      ! function(ww) {
        if (Array.isArray(ww))
          for (const Pw of ww) {
            const ww = null === Pw || void 0 === Pw ? void 0 : Pw.data;
            ww && "object" === typeof ww && ("string" === typeof ww.href && (ww.href = Bw(ww.href)), ww.payload && "object" === typeof ww.payload && zw(ww.payload))
          }
      }(ww.properties.$snapshot_data), zw(ww.properties), "$screen" === ww.event && String(ww.properties.$screen_name).startsWith("custom: ") && (ww.properties.$screen_name = `custom: ${String(ww.properties.game_analytics_id)}`), zw(ww.properties.$set), zw(ww.properties.$set_once), zw(ww.$set), zw(ww.$set_once)
    }
    const Sw = Fw.i.map((ww => `.${ww}`)).join(", "),
      iw = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      kw = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      xw = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", Sw, iw].join(", ");

    function Gw(ww, Pw) {
      try {
        if (Pw && null === Pw.closest(xw)) return ww
      } catch {}
      return "*".repeat(ww.length)
    }

    function vw(ww, Pw, Uw) {
      if (kw.has(ww.toLowerCase())) try {
        if (!Uw || null !== Uw.closest(iw)) return "*".repeat(Pw.length)
      } catch {
        return "*".repeat(Pw.length)
      }
      return Ww(ww, Pw)
    }
    const Cw = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function yw(ww, Pw) {
      return null !== Pw && void 0 !== Pw && Pw.closest(Sw) && !Pw.closest(iw) ? ww : ww.replace(/\S/g, "*")
    }

    function Rw(ww) {
      const Pw = function(ww) {
        return ww.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Cw, mw].join(", "),
            maskTextSelector: "*",
            maskTextFn: ww.showsChat ? yw : null,
            maskAttributeFn: fw,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Cw, (Pw = ww.ownOrigins, `img[src^="http"]${Pw.map((ww=>`:not([src^="${ww}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ww.showsChat ? iw : `${iw}, ${Sw}`,
            maskAttributeFn: vw,
            maskInputFn: ww.showsInputs ? Gw : null
          }
        };
        var Pw
      }(ww);
      return {
        api_host: ww.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ww.recordingId,
          isIdentifiedID: !1,
          sessionID: ww.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...ow],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ww.allowAutomatedBrowsers,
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
        enable_recording_console_log: Pw.enable_recording_console_log,
        before_send: Pw => {
          const Uw = Aw(Pw);
          return null === Uw || (ww.anonymised && Yw(Uw), "$snapshot" === Uw.event ? function(ww, Pw) {
            const {
              $snapshot_data: Uw,
              $window_id: Fw
            } = ww.properties;
            try {
              Pw({
                windowId: Fw,
                events: Uw
              })
            } catch (Dw) {
              console.error("Session replay couldn't take a page recording batch.", Dw)
            }
          }(Uw, ww.onDomBatch) : ww.onTimelineEvent(Uw)), null
        },
        disable_session_recording: !ww.recordDom,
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
          ...Pw.session_recording
        }
      }
    }

    function Ow() {
      return window.__PosthogExtensions__
    }
    var Tw = Uw(5877),
      Jw = Uw(6814),
      Vw = Uw(5834),
      rw = Uw(989),
      Iw = Uw(997),
      Xw = Uw(5854),
      Nw = Uw(2308),
      bw = Uw(9753),
      wP = Uw(9749),
      PP = Uw(127),
      UP = Uw(1002),
      FP = Uw(1098),
      DP = Uw(1004),
      uP = Uw(6842);
    const jP = /^\d{1,10}$/,
      pP = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function oP(ww) {
      return Object.fromEntries(ww.filter((ww => null !== ww[1] && "" !== ww[1])))
    }

    function LP() {
      var ww;
      const Pw = (0, UP.c)();
      return oP([
        ["device_pixel_ratio", Math.round(100 * (0, DP.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (ww = ["rec2020", "p3"].find((ww => matchMedia(`(color-gamut: ${ww})`).matches))) && void 0 !== ww ? ww : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, PP.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === Pw ? null : Pw]
      ])
    }

    function KP() {
      const ww = (0, PP.getGpuVendor)();
      return oP([
        ["gpu_vendor", ww],
        ["gpu_family", (0, Iw.s)()],
        ["gpu_class", (0, rw.m)(ww)],
        ["gpu_model", (0, Iw.v)()]
      ])
    }

    function tP(ww) {
      return void 0 !== ww && pP.test(ww) ? ww : null
    }
    class eP {
      constructor(ww) {
        this.replay = ww, this.refreshHz = null
      }
      start() {
        Promise.all([(0, wP.d)(), (0, uP.t)()]).then((ww => {
          let [Pw] = ww;
          this.tag(function(ww) {
            var Pw, Uw;
            const Fw = (0, PP.getOperatingSystem)(),
              Dw = tP(null === ww || void 0 === ww ? void 0 : ww.platformVersion),
              uw = null === ww ? null : (0, bw.b)(ww),
              jw = tP(null === uw || void 0 === uw ? void 0 : uw.version),
              pw = (0, bw.g)({
                os: Fw,
                userAgent: navigator.userAgent,
                agent: (0, PP.getUserAgentDetails)(),
                appIosVersion: FP.k,
                hintsPlatformVersion: null !== Dw && void 0 !== Dw ? Dw : void 0
              }),
              ow = "none" === pw.source || "frozen_user_agent" === pw.source ? null : pw;
            return oP([
              ["android_model", (0, uP.d)()],
              ["cpu_architecture", (0, uP.k)()],
              ["os_bitness", "32" === (null === ww || void 0 === ww ? void 0 : ww.bitness) || "64" === (null === ww || void 0 === ww ? void 0 : ww.bitness) ? ww.bitness : null],
              ["browser_full_version", null !== uw && null !== jw ? `${uw.brand.slice(0,40)} ${jw}` : null],
              ["real_os_version", null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.version) && void 0 !== Pw ? Pw : null],
              ["real_os_version_source", null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.source) && void 0 !== Uw ? Uw : null],
              ["windows_release", "windows" === Fw && null !== Dw ? (0, bw.i)(Dw) : null]
            ])
          }("string" === typeof Pw ? null : Pw))
        })), Nw.appBridge.ready.then((() => {
          this.tag(function() {
            var ww, Pw;
            const Uw = null !== (ww = null === (Pw = Nw.appBridge.appHello) || void 0 === Pw ? void 0 : Pw.build) && void 0 !== ww ? ww : "";
            return oP([
              ["app_version", (0, Jw.e)()],
              ["app_build", jP.test(Uw) ? Uw : null]
            ])
          }())
        })), (0, Xw.p)((ww => {
          this.onAnalyticsUpdate(ww)
        }))
      }
      onAnalyticsUpdate(ww) {
        const Pw = (0, Tw.l)(ww, "Po");
        if (void 0 === Pw) return;
        const Uw = Math.round(Pw);
        Uw !== this.refreshHz && (this.refreshHz = Uw, this.tag(oP([
          ["refresh_hz", Uw],
          ["refresh_hz_band", (0, Vw.m)(Uw)]
        ])))
      }
      tag(ww) {
        Object.keys(ww).length > 0 && this.replay.setSessionProperties(ww)
      }
    }
    var QP = Uw(802),
      hP = Uw(868);

    function EP() {
      var ww;
      const Pw = navigator,
        Uw = new Date;
      return {
        local_hour: Uw.getHours(),
        local_weekday: Uw.getDay(),
        ...Pw.hardwareConcurrency ? {
          cpu_cores: Pw.hardwareConcurrency
        } : {},
        ...Pw.deviceMemory ? {
          device_memory_gb: Pw.deviceMemory
        } : {},
        ...null !== (ww = Pw.connection) && void 0 !== ww && ww.effectiveType ? {
          network_type: Pw.connection.effectiveType
        } : {},
        ...LP()
      }
    }

    function ZP(ww) {
      var Pw;
      const Uw = ww.tags;
      return {
        panel_entry_reason: null !== (Pw = Uw.recording_reason) && void 0 !== Pw ? Pw : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Uw.sample_rate ? {} : {
          panel_entry_sample_rate: Uw.sample_rate
        }
      }
    }

    function gP(ww, Pw) {
      return {
        recording_id: ww.recordingId,
        recording_scopes: ww.scopes.join(","),
        dom_recorded: Pw
      }
    }

    function WP(ww, Pw) {
      const Uw = {};
      for (const [Fw, Dw] of Object.entries(Pw)) Uw[`${ww}${Fw}`] = Dw;
      return Uw
    }
    var nP = Uw(1235),
      sP = Uw(7292);
    class aP {
      constructor(ww) {
        this.options = ww, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ww, Pw) {
        this.evictExpired(ww, Pw);
        let Uw = this.buckets.get(ww);
        var Fw, Dw;
        (void 0 === Uw || Pw - Uw.startMs >= this.options.windowMs) && (Uw = {
          startMs: Pw,
          count: 0,
          suppressed: null !== (Fw = null === (Dw = Uw) || void 0 === Dw ? void 0 : Dw.suppressed) && void 0 !== Fw ? Fw : 0
        }, this.buckets.set(ww, Uw));
        if (Uw.count >= this.options.maxPerWindow) return Uw.suppressed++, null;
        Uw.count++;
        const uw = Uw.suppressed;
        return Uw.suppressed = 0, uw
      }
      evictExpired(ww, Pw) {
        if (!(Pw - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Pw;
          for (const [Uw, Fw] of this.buckets) {
            const Dw = (Pw - Fw.startMs) / this.options.windowMs;
            Uw !== ww && Dw >= (0 === Fw.suppressed ? 1 : 10) && this.buckets.delete(Uw)
          }
        }
      }
    }

    function AP(ww, Pw, Uw) {
      const Fw = new URL(ww);
      return Fw.pathname = `${Fw.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Pw)}`, Fw.searchParams.set("timestamp", String(Math.round(Uw - 5e3))), Fw.toString()
    }
    class lP {
      constructor(ww) {
        this.options = ww, this.throttle = new aP({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ww, Pw) {
        const Uw = Date.now(),
          Fw = this.throttle.allow("logged", Uw);
        var Dw;
        null !== Fw && this.options.captureError(ww.message || ww.name, {
          error_name: ww.name || null,
          error_fingerprint: null !== (Dw = Pw.fingerprint) && void 0 !== Dw ? Dw : null,
          suppressed_since_last: Fw
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: AP(this.options.dashboardHost, this.options.getSessionId(), Uw)
          } : {}
        }
      }
    }

    function dP(ww) {
      return ww < 50 ? "<50" : ww < 100 ? "50-100" : ww < 200 ? "100-200" : ww < 400 ? "200-400" : "400+"
    }
    class HP {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ww, Pw) {
        this.gamesJoined.includes(ww) || this.gamesJoined.push(ww), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Pw,
          leftAtMs: null
        })
      }
      gameLeft(ww) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ww)
      }
      setFlag(ww) {
        return !this.flags.has(ww) && (this.flags.add(ww), !0)
      }
      setFpsTags(ww) {
        this.fpsTags = ww
      }
      addHitch(ww) {
        return !(ww <= this.maxHitchMs) && (this.maxHitchMs = ww, !0)
      }
      addPingSample(ww) {
        const Pw = this.pingTags();
        this.pingSumMs += ww, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ww);
        const Uw = this.pingTags();
        return (null === Pw || void 0 === Pw ? void 0 : Pw.ping_avg_bucket) !== (null === Uw || void 0 === Uw ? void 0 : Uw.ping_avg_bucket) || (null === Pw || void 0 === Pw ? void 0 : Pw.ping_max_bucket) !== (null === Uw || void 0 === Uw ? void 0 : Uw.ping_max_bucket)
      }
      addUnboundKeyPresses(ww) {
        for (const [Uw, Fw] of ww) {
          var Pw;
          this.unboundKeyPresses.set(Uw, (null !== (Pw = this.unboundKeyPresses.get(Uw)) && void 0 !== Pw ? Pw : 0) + Fw)
        }
      }
      setPointerDevice(ww) {
        const Pw = ww !== this.pointerDevice;
        return this.pointerDevice = ww, Pw
      }
      toProperties() {
        var ww;
        let Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ww = this.gamesJoined[0]) && void 0 !== ww ? ww : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Pw),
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
        let ww = 0,
          Pw = "",
          Uw = 0;
        for (const [Fw, Dw] of this.unboundKeyPresses) ww += Dw, (Dw > Uw || Dw === Uw && Fw < Pw) && (Pw = Fw, Uw = Dw);
        return {
          unbound_key_presses: ww,
          top_unbound_key: Pw
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: dP(this.pingSumMs / this.pingSamples),
          ping_max_bucket: dP(this.maxPingMs)
        }
      }
      isQuickQuit(ww) {
        var Pw;
        if (null === this.firstGame) return !1;
        const Uw = null !== (Pw = this.firstGame.leftAtMs) && void 0 !== Pw ? Pw : ww;
        return null !== Uw && Uw - this.firstGame.joinedAtMs < Fw.s
      }
    }
    var qP = Uw(448),
      MP = Uw(812),
      mP = Uw(472),
      fP = Uw(1366),
      BP = Uw(810),
      zP = Uw(18),
      YP = Uw(2629),
      SP = Uw(1790),
      iP = Uw(25),
      kP = Uw(1784),
      xP = Uw(1644),
      GP = Uw(2005),
      vP = Uw(3046),
      CP = Uw(2162),
      yP = Uw(42460),
      RP = Uw(42458),
      OP = Uw(1710);
    class cP {
      constructor(ww, Pw, Uw) {
        this.replay = ww, this.quitContext = Pw, this.flows = Uw, this.errorThrottle = new aP({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new aP({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ww => {
            const Pw = ww.error;
            this.captureError("error", ww.message, ww.filename ? `${ww.filename}:${ww.lineno}:${ww.colno}` : null, Pw instanceof Error ? Pw.name : null, (0, RP.b)(ww))
          })), window.addEventListener("unhandledrejection", (ww => {
            const Pw = ww.reason;
            this.captureError("unhandled_rejection", Pw instanceof Error ? Pw.message : String(Pw), null, Pw instanceof Error ? Pw.name : null, (0, RP.b)(ww))
          })), iP.l.subscribe("unrecoverableError", (ww => {
            this.captureError("unrecoverable", ww, null, null, !0)
          })),
          function(ww) {
            var Pw, Uw;
            if ("undefined" === typeof PerformanceObserver || null === (Pw = null === (Uw = PerformanceObserver.supportedEntryTypes) || void 0 === Uw ? void 0 : Uw.includes("long-animation-frame")) || void 0 === Pw || !Pw) return;
            let Fw = null;
            new PerformanceObserver((Pw => {
              for (const uw of Pw.getEntries()) {
                var Uw, Dw;
                const Pw = uw,
                  jw = !(null !== Fw && Pw.startTime - Fw.endMs < 50) || Pw.duration >= 3 * (null !== (Uw = null === (Dw = Fw) || void 0 === Dw ? void 0 : Dw.durationMs) && void 0 !== Uw ? Uw : 0);
                Fw = {
                  endMs: Pw.startTime + Pw.duration,
                  durationMs: Pw.duration
                }, !document.hidden && Pw.duration >= 100 && jw && ww({
                  frameMs: Pw.duration,
                  mainThreadMs: (0, OP.l)(Pw)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ww => {
            this.onFrameHitch(ww)
          }))
      }
      attachToRender() {
        var ww;
        if (this.attachedToRender) return;
        const Pw = (0, xP.eb)().gameRender();
        if (null === Pw) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", Pw.renderer]
          ]),
          ...KP()
        });
        const Uw = null !== (ww = Pw.contextEvents) && void 0 !== ww ? ww : Pw.canvas;
        Uw.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Uw.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ww, Pw, Uw, Dw, uw) {
        const jw = nw(Pw).slice(0, 300);
        uw && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const pw = this.errorThrottle.allow(`${ww}:${jw}`, Date.now());
        null !== pw && (this.replay.captureClientError(ww, jw, {
          source: Uw,
          error_name: Dw,
          suppressed_since_last: pw
        }), this.replay.addReplayMarker(Fw.q.error, {
          kind: ww,
          message: jw
        }))
      }
      onFrameHitch(ww) {
        let {
          frameMs: Pw,
          mainThreadMs: Uw
        } = ww;
        const Fw = this.flows.stay;
        if (null === Fw || null === Fw.playableAtMs || performance.now() - Fw.playableAtMs < 2e3) return;
        (0, CP.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Pw));
        const Dw = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Dw && this.replay.capture("frame_hitch", {
          uo: Math.round(Pw),
          main_thread_ms: Math.round(Uw),
          game_name_with_variation: Fw.name,
          suppressed_since_last: Dw
        })
      }
    }
    var TP = Uw(9457),
      JP = Uw(459),
      VP = Uw(1409);
    class rP {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ww, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Pw ? 1 / 0 : ww.indexOf(Pw)
      }
      reach(ww) {
        const Pw = this.steps.indexOf(ww);
        if (Pw > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Pw), null;
        const Uw = Pw === this.gateIndex ? Math.max(Pw, this.heldIndex) : Pw;
        return Uw <= this.furthestIndex ? null : (this.furthestIndex = Uw, Uw)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const IP = {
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
    class XP {
      constructor(ww) {
        this.threshold = ww, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ww) {
        const {
          count: Pw,
          windowMs: Uw
        } = this.threshold;
        if (!this.armed && ww - this.lastAtMs >= Uw && (this.armed = !0), this.lastAtMs = ww, !this.armed) return !1;
        for (this.times.push(ww); this.times.length > 0 && ww - this.times[0] >= Uw;) this.times.shift();
        return !(this.times.length < Pw) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class NP {
      constructor(ww) {
        this.onSignal = ww, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Pw, Uw] of Object.entries(IP)) this.bursts.set(Pw, new XP(Uw))
      }
      note(ww, Pw) {
        if (this.bursts.get(ww).note(Pw)) {
          const {
            count: Pw,
            windowMs: Uw
          } = IP[ww];
          this.signal(ww, Pw, Uw)
        }
      }
      checkIdle(ww) {
        let {
          nowMs: Pw,
          lastInputAtMs: Uw,
          pointerLocked: Fw,
          playable: Dw,
          visible: uw
        } = ww;
        Pw - (null !== Uw && void 0 !== Uw ? Uw : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Fw && Dw && uw && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = ww && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ww ? 1 : 0),
          frustration_signals: Pw.join(",")
        }
      }
      signal(ww, Pw, Uw) {
        this.signalCount++, this.seen.includes(ww) || this.seen.push(ww), this.onSignal(ww, Pw, Uw)
      }
    }
    const bP = TP.j.indexOf("first_input"),
      wU = TP.j.indexOf("first_move"),
      PU = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class UU {
      constructor(ww, Pw, Uw) {
        this.replay = ww, this.quitContext = Pw, this.deps = Uw, this.ladder = new rP(TP.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new aP({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new jw(ww), this.frustration = new NP(((ww, Pw, Uw) => {
          this.onFrustration(ww, Pw, Uw)
        })), Pw.setFlowProperties((ww => this.quitProperties(ww)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ww;
        this.reachStep("page_loaded"), iP.l.subscribe("sessionReplayStayOpened", (ww => {
          this.resendStay(ww)
        })), iP.l.subscribe("pointerLockUpdate", (ww => {
          this.pointerLockChanged(ww)
        })), iP.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), iP.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), iP.l.subscribe("controlsTutorialShown", (ww => {
          this.controlsTutorialShown(ww)
        })), iP.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), iP.l.subscribe("appManagerUpdated|menuStack", (ww => {
          this.menuStackChanged(ww)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ww = (0, yP.e)()) || void 0 === ww || ww.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ww, Pw, Uw) {
        const Fw = Uw && Pw === this.lastGameName;
        this.lastGameName = Pw, this.stopWatchingMoves();
        const Dw = {
          name: Pw,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new rP(TP.j, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Dw, this.reachStayStep("joined"), ww >= 2 && !Fw && this.reachStep("second_game"), Dw
      }
      gamePlayable() {
        const ww = this.currentStay;
        null !== ww && (ww.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ww = this.currentStay;
        null === ww || null === ww.playableAtMs || ww.ladder.furthestStepIndex >= bP || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      yt() {
        var ww, Pw, Uw;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ww = this.quitContext.getLastInputAtMs()) && void 0 !== ww ? ww : 0, null !== (Pw = null === (Uw = this.currentStay) || void 0 === Uw ? void 0 : Uw.playableAtMs) && void 0 !== Pw ? Pw : 0),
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
          input: PU[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(ww) {
        const Pw = this.menuStack;
        this.menuStack = ww;
        const Uw = (0, VP.z)(ww);
        if (null === Uw || Pw.includes(Uw)) return;
        if ("dialog" === Uw.kind) return void this.menuOpened(Uw.menu, "inventory" === Uw.menu ? "first_inventory_open" : null);
        const Fw = "pause" === Uw.kind || Uw.page === JP.p.SETTINGS;
        this.menuOpened("pause" === Uw.kind ? "pause" : Uw.page, Fw ? "first_settings_open" : null), Fw && !(0, VP.f)(Pw) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(ww) {
        ww ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ww) {
        const Pw = `controls_tutorial_${ww}`;
        this.activations.has(Pw) || (this.activations.add(Pw), this.replay.capture("controls_tutorial_shown", {
          tutorial: ww,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ww = this.currentStay;
        null !== ww && ww.unboundKeyPresses < TP.k && (ww.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ww.unboundKeyPresses
        }))
      }
      noteFrustration(ww) {
        this.frustration.note(ww, this.deps.now())
      }
      quitProperties(ww) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ww),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ww;
        return {
          furthest_step: null !== (ww = this.ladder.furthest) && void 0 !== ww ? ww : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ww) {
        null !== this.ladder.reach(ww) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Fw.q.step, {
          step: TP.e.indexOf(ww)
        }))
      }
      resendStay(ww) {
        const Pw = this.currentStay;
        var Uw;
        null !== Pw && Pw.name === ww && this.deps.publishStayProgress({
          furthestStep: null !== (Uw = Pw.ladder.furthest) && void 0 !== Uw ? Uw : void 0,
          unboundKeyPresses: Pw.unboundKeyPresses
        })
      }
      reachStayStep(ww) {
        var Pw;
        const Uw = null === (Pw = this.currentStay) || void 0 === Pw ? void 0 : Pw.ladder;
        void 0 !== Uw && null !== Uw.reach(ww) && this.deps.publishStayProgress({
          furthestStep: Uw.furthest
        })
      }
      menuOpened(ww, Pw) {
        this.replay.capture("menu_opened", {
          menu: ww
        }), null !== Pw && this.activate(Pw)
      }
      activate(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ww) || (this.activations.add(ww), this.replay.capture(ww, {
          ...Pw,
          ...this.timing()
        }))
      }
      timing() {
        var ww, Pw;
        const Uw = this.deps.now(),
          Fw = null !== (ww = null === (Pw = this.currentStay) || void 0 === Pw ? void 0 : Pw.playableAtMs) && void 0 !== ww ? ww : null;
        return {
          ms_since_page_load: Math.round(Uw),
          ms_since_playable: null === Fw ? null : Math.round(Uw - Fw)
        }
      }
      onFrustration(ww, Pw, Uw) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Fw.q.frustration, {
          signal: TP.i.indexOf(ww)
        });
        const Dw = this.frustrationThrottle.allow(ww, Date.now());
        null !== Dw && this.replay.capture("frustration_signal", {
          signal: ww,
          count: Pw,
          window_ms: Uw,
          suppressed_since_last: Dw
        })
      }
      watchMoves() {
        var ww, Pw;
        if (0 === this.moveSubscriptions.length && (null !== (ww = null === (Pw = this.currentStay) || void 0 === Pw ? void 0 : Pw.ladder.furthestStepIndex) && void 0 !== ww ? ww : 1 / 0) < wU) {
          const ww = () => {
            this.moved()
          };
          this.moveSubscriptions = [iP.l.subscribe("usedKeyboard", ww), iP.l.subscribe("stickMoved", ww)]
        }
      }
      stopWatchingMoves() {
        for (const ww of this.moveSubscriptions) iP.l.unsubscribe(ww);
        this.moveSubscriptions = []
      }
    }
    const FU = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      DU = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function uU(ww) {
      var Pw;
      return null !== (Pw = DU.find((Pw => ww.includes(Pw)))) && void 0 !== Pw ? Pw : "none"
    }

    function jU(ww, Pw, Uw) {
      return null !== ww && Pw - ww < Uw
    }
    class pU {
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
      setFlowProperties(ww) {
        this.flowProperties = ww
      }
      noteInput(ww) {
        this.history.lastInputAtMs = ww
      }
      noteHitch(ww) {
        this.history.lastHitchAtMs = ww
      }
      noteDeath(ww) {
        this.history.lastDeathAtMs = ww
      }
      noteError(ww) {
        this.history.lastErrorAtMs = ww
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
      noteAdFinished(ww) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ww
      }
      noteLoadStep(ww) {
        this.lastLoadStep = ww
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ww) {
        const Pw = function(ww, Pw) {
            var Uw, Fw;
            const Dw = [];
            return jU(Pw.lastHitchAtMs, ww.nowMs, 15e3) && Dw.push("quit_after_hitch"), jU(Pw.lastDeathAtMs, ww.nowMs, 15e3) && Dw.push("quit_after_death"), ww.loading ? Dw.push("quit_during_load") : "page" !== ww.quitFrom || ww.inGame && !ww.menuOpen || Dw.push("quit_in_menu"), jU(null !== (Uw = Pw.lastInputAtMs) && void 0 !== Uw ? Uw : 0, ww.nowMs, 6e4) || Dw.push("quit_idle"), (!0 === Pw.adPlaying || jU(null !== (Fw = Pw.lastAdFinishedAtMs) && void 0 !== Fw ? Fw : null, ww.nowMs, 3e4)) && Dw.push("quit_after_ad"), Dw
          }(ww, this.history),
          Uw = function(ww, Pw) {
            var Uw;
            return jU(Pw.lastDeathAtMs, ww, 1e4) || jU(null !== (Uw = Pw.lastErrorAtMs) && void 0 !== Uw ? Uw : null, ww, 1e4)
          }(ww.nowMs, this.history),
          Fw = {
            quit_from: ww.quitFrom,
            in_game: ww.inGame,
            quit_reasons: Pw.join(","),
            quit_reason: uU(Pw),
            rage_quit: Uw,
            ...this.flowProperties(Uw)
          };
        var Dw;
        Pw.includes("quit_during_load") && (Fw.last_load_step = null !== (Dw = this.lastLoadStep) && void 0 !== Dw ? Dw : "none");
        null !== ww.gameName && (Fw.game_name_with_variation = ww.gameName, Fw.game_name = (0, mP.Wb)(ww.gameName));
        for (const uw of FU) Fw[uw] = Pw.includes(uw);
        return {
          reasons: Pw,
          properties: Fw
        }
      }
    }
    class oU {
      constructor(ww) {
        this.deps = ww, this.quitContext = new pU, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(ww) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ww)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ww) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ww
        })
      }
      gameLeft(ww) {
        const Pw = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Uw = this.switching,
          Fw = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ww) return;
        if (Uw || (this.loading = !1), Pw) return void this.quitContext.forgetGame();
        const Dw = this.quitContext.quit({
          quitFrom: "game",
          gameName: ww,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Fw,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Uw ? this.captureSwitch(Dw) : this.startPendingQuit(Dw)
      }
      gameReplayOpened(ww) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ww), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ww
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
      pageHidden(ww) {
        if (this.exited) return;
        this.exited = !0;
        const Pw = this.pendingQuit;
        null !== Pw && (clearTimeout(Pw.timer), this.pendingQuit = null, this.deps.onGameQuit(Pw.quit), this.deps.captureOnExit("quit_context", Pw.quit.properties, Pw.atEpochMs));
        const Uw = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Fw = this.quitContext.quit(Uw);
        this.inGame && this.deps.onGameQuit(Fw), this.deps.captureOnExit("quit_context", {
          ...ww,
          ...Fw.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ww) {
        this.resolvePendingQuitAsSwitch();
        const Pw = {
          quit: ww,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Pw && (this.pendingQuit = null, this.deps.onGameQuit(ww), this.deps.capture("quit_context", ww.properties, Pw.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Pw
      }
      resolvePendingQuitAsSwitch() {
        const ww = this.pendingQuit;
        null !== ww && (clearTimeout(ww.timer), this.pendingQuit = null, "string" === typeof ww.quit.properties.game_name_with_variation && this.captureSwitch(ww.quit))
      }
      captureSwitch(ww) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ww.properties.game_name_with_variation,
          from_game_name: ww.properties.game_name,
          after_death: ww.reasons.includes("quit_after_death"),
          after_hitch: ww.reasons.includes("quit_after_hitch")
        })
      }
    }
    var LU = Uw(9469);
    class KU {
      constructor(ww) {
        this.replay = ww, this.pointerLockThrottle = new aP({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ww) {
        ww.onUnboundKey((ww => {
          this.onUnboundKey(ww)
        })), ww.onPointerLock((ww => {
          const Pw = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Pw && this.replay.capture("pointer_lock_changed", {
            locked: ww,
            in_game: "inGame" === zP.d.get("gameState"),
            menu_open: (0, CP.q)(),
            suppressed_since_last: Pw
          })
        })), iP.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ww) {
        var Pw, Uw;
        const Fw = (0, kP.e)().gameNameWithVariation;
        Fw !== this.game && (this.flush(!1), this.game = Fw);
        const Dw = null !== (Pw = (0, LU.k)(ww)) && void 0 !== Pw ? Pw : ww;
        this.counts.set(Dw, (null !== (Uw = this.counts.get(Dw)) && void 0 !== Uw ? Uw : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ww) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Pw = (Uw = this.counts, [...Uw].sort(((ww, Pw) => Pw[1] - ww[1] || (ww[0] < Pw[0] ? -1 : 1))));
        var Uw;
        let Fw = 0;
        for (const [, uw] of Pw) Fw += uw;
        const Dw = {
          key_counts: Object.fromEntries(Pw),
          keys: Pw.map((ww => {
            let [Pw] = ww;
            return Pw
          })).join(","),
          top_key: Pw[0][0],
          presses: Fw,
          game_name: null === this.game ? null : (0, mP.Wb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ww ? this.replay.captureOnExit("unbound_keys", Dw) : this.replay.capture("unbound_keys", Dw)
      }
    }
    var tU = Uw(776);

    function eU(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = tU.n[ww]) || void 0 === Uw ? void 0 : Uw.toLowerCase()) && void 0 !== Pw ? Pw : String(ww)
    }
    class QU {
      constructor(ww, Pw) {
        this.replay = ww, this.quitContext = Pw, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ww) {
        if (this.steps.has(ww)) return;
        const Pw = performance.now();
        this.steps.set(ww, Pw);
        const Uw = eU(ww);
        this.quitContext.noteLoadStep(Uw), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Uw,
          step_number: ww,
          ms_since_page_load: Math.round(Pw),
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
        let ww = null,
          Pw = null;
        for (const [Fw, Dw] of [...this.steps].sort(((ww, Pw) => ww[1] - Pw[1]))) null !== Pw && (null === ww || Dw - Pw > ww.ms) && (ww = {
          step: Fw,
          ms: Dw - Pw
        }), Pw = Dw;
        const Uw = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Uw,
          slowest_load_step: null === ww ? null : eU(ww.step),
          slowest_load_step_ms: null === ww ? null : Math.round(ww.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var hU = Uw(833);
    class EU {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ww) {
        if (this.events++, 0 !== ww.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Pw,
            deltaY: Uw
          } = ww;
          0 === Pw || 0 === Uw || ww.shiftKey || this.diagonals++, 0 !== Uw && this.addPixelStep(Math.abs(Uw))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ww) {
        this.pixelEvents++, 0 === this.notch && ww >= 10 && (this.notch = ww), (ww >= 2 && ww === this.previousDelta || this.isWholeNotches(ww)) && this.mouseLikeEvents++, this.previousDelta = ww
      }
      isWholeNotches(ww) {
        if (0 === this.notch || ww < 10) return !1;
        const Pw = ww > this.notch ? ww / this.notch : this.notch / ww;
        return Math.abs(Pw - Math.round(Pw)) < .02
      }
      decide() {
        const ww = this.pixelEvents >= 20,
          Pw = this.sawPinchGesture || this.diagonals > 0,
          Uw = this.sawPinchGesture || this.diagonals >= 3 || ww && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Fw = this.lineEvents >= 3 || ww && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Uw && this.lineEvents > 0 || Fw && Pw ? "unknown" : Uw ? "touchpad" : Fw ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class ZU {
      constructor(ww) {
        this.replay = ww, this.classifier = new EU, this.listening = new AbortController
      }
      start() {
        const ww = (0, hU.d)();
        if ("touchOnly" === ww) return;
        const Pw = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ww => {
          this.settle(this.classifier.addWheel(ww))
        }), Pw), "mouseOnly" === ww && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Pw)
      }
      settle(ww) {
        null !== ww && (this.listening.abort(), this.replay.setPointerDevice(ww))
      }
    }
    const gU = ["keydown", "pointerdown", "touchstart"];

    function WU() {
      return performance.getEntriesByType("navigation")[0]
    }
    class nU {
      constructor(ww) {
        this.replay = ww, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ww) {
            var Pw;
            let Uw = !1;
            const Fw = (Pw, Fw, Dw) => {
              Uw || (Uw = !0, ww(Pw, Fw, Dw))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Pw = PerformanceObserver.supportedEntryTypes) && void 0 !== Pw && Pw.includes("first-input")) {
              const ww = new PerformanceObserver((Pw => {
                const [Uw] = Pw.getEntries();
                ww.disconnect(), Fw(Uw.name, Uw.startTime, !0)
              }));
              return void ww.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Dw = new AbortController,
              uw = ww => {
                Dw.abort(), Fw(ww.type, ww.timeStamp, !1)
              };
            for (const jw of gU) window.addEventListener(jw, uw, {
              capture: !0,
              passive: !0,
              signal: Dw.signal
            })
          }(((ww, Pw, Uw) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ww],
              ["ms_since_page_load", Math.round(Pw)],
              ["buffered", Uw]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ww, Pw) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ww],
          ["ms_since_playable", Math.round(performance.now() - Pw)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ww = WU(),
          Pw = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ww ? Math.round(ww.responseStart) : null,
          first_contentful_paint_ms: Pw ? Math.round(Pw.startTime) : null,
          dom_content_loaded_ms: null !== ww && void 0 !== ww && ww.domContentLoadedEventEnd ? Math.round(ww.domContentLoadedEventEnd) : null,
          transfer_kb: ww ? Math.round(ww.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Uw = () => {
          var ww, Pw;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ww = null === (Pw = WU()) || void 0 === Pw ? void 0 : Pw.loadEventStart) && void 0 !== ww ? ww : performance.now())
          })
        };
        "complete" === document.readyState ? Uw() : window.addEventListener("load", Uw, {
          once: !0
        })
      }
    }
    class sU {
      constructor(ww, Pw) {
        this.replay = ww, this.quitContext = Pw, this.settings = zP.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        iP.l.subscribe("purchaseStarted", (ww => {
          let {
            product: Pw
          } = ww;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Pw
          })
        })), iP.l.subscribe("purchaseEnded", (ww => {
          let {
            outcome: Pw
          } = ww;
          this.replay.capture("purchase_ended", {
            outcome: Pw
          })
        })), iP.l.subscribe("adRequested", (ww => {
          let {
            adKind: Pw,
            provider: Uw
          } = ww;
          this.adRequest = {
            adKind: Pw,
            provider: Uw,
            atMs: performance.now()
          }
        })), iP.l.subscribe("appManagerUpdated|soundOnFromAd", (ww => {
          ww && null !== this.playingAd ? this.onAdFinished() : ww || null !== this.playingAd || this.onAdStarted()
        })), iP.l.subscribe("appManagerUpdated|clientEscMenuOptions", (ww => {
          zP.d.isApplyingDefaults ? this.settings = ww : this.onSettingsChanged(ww)
        }))
      }
      onAdStarted() {
        var ww, Pw;
        const Uw = performance.now(),
          Fw = null !== this.adRequest && Uw - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.adKind) && void 0 !== ww ? ww : "unknown",
          provider: null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.provider) && void 0 !== Pw ? Pw : null,
          startedAtMs: Uw
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Uw))
      }
      onAdFinished() {
        const ww = performance.now(),
          Pw = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ww), this.replay.capture("ad_finished", {
          ...this.adProperties(Pw, ww),
          ad_ms: Math.round(ww - Pw.startedAtMs)
        })
      }
      adProperties(ww, Pw) {
        return {
          ad_kind: ww.ad_kind,
          provider: ww.provider,
          minutes_since_page_load: Math.floor(Pw / 6e4),
          in_game: "inGame" === zP.d.get("gameState")
        }
      }
      onSettingsChanged(ww) {
        Object.assign(this.pendingSettings, function(ww, Pw) {
          const Uw = {};
          for (const Fw of Object.keys(Pw)) ww[Fw] !== Pw[Fw] && (Uw[Fw] = Pw[Fw]);
          return Uw
        }(this.settings, ww)), this.settings = ww, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function aU(ww) {
      switch ((0, qP.s)(ww)) {
        case MP.e.DISCORD_GUILD:
          return "discord_guild";
        case MP.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, qP.I)(ww) ? "public" : "private"
      }
    }
    class AU {
      constructor(ww) {
        this.replay = ww, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new nU(ww), this.leaves = new oU({
          capture: (Pw, Uw, Fw) => {
            void 0 === Fw ? ww.capture(Pw, Uw) : ww.captureAt(Pw, Uw, Fw)
          },
          captureOnExit: (Pw, Uw, Fw) => {
            ww.captureOnExit(Pw, Uw, Fw)
          },
          onGameQuit: ww => {
            let {
              reasons: Pw,
              properties: Uw
            } = ww;
            const Fw = Uw.game_name_with_variation;
            iP.l.Kt("sessionReplayGameQuit", {
              reasons: Pw,
              gameName: "string" === typeof Fw ? Fw : null
            })
          },
          isMenuOpen: CP.q,
          isJoinAbandoned: vP.e,
          now: () => performance.now()
        }), this.joinLoad = new QU(ww, this.leaves.quitContext), this.flows = function(ww, Pw) {
          return new UU(ww, Pw, {
            now: () => performance.now(),
            isTouchScreen: () => zP.d.get("isTouchScreen"),
            getInputDevice: () => zP.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ww => {
              iP.l.Kt("sessionReplayStayProgress", ww)
            }
          })
        }(ww, this.leaves.quitContext), this.health = new cP(ww, this.leaves.quitContext, this.flows)
      }
      start() {
        const ww = (0, yP.e)(),
          Pw = new KU(this.replay);
        null !== ww && Pw.start(ww), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Uw = zP.d.get("gameState");
        "inGame" === Uw ? this.joinConnectedGame() : "loadingScreen" !== Uw && "findingLobby" !== Uw || this.leaves.joinStarted(), this.subscribeToGameFlow(), new sU(this.replay, this.leaves.quitContext).start(), new ZU(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, xP.X)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.uH()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Pw.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ww => {
          ww.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ww = ww => {
          var Pw, Uw;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ww.timeStamp), this.flows.input();
          const Fw = null !== (Pw = null === (Uw = this.flows.stay) || void 0 === Uw ? void 0 : Uw.playableAtMs) && void 0 !== Pw ? Pw : null;
          this.pageEvents.firstInGameInputSent || null === Fw || this.pageEvents.onFirstInGameInput(ww.type, Fw)
        };
        for (const Pw of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Pw, ww, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        iP.l.subscribe("joinedGame", (ww => {
          let {
            gameNameWithVariation: Pw,
            lobbyName: Uw
          } = ww;
          (0, vP.e)() || this.onJoinedGame(Pw, Uw)
        })), iP.l.subscribe("leaveGame", (() => {
          var ww, Pw;
          const Uw = null !== (ww = null === (Pw = this.flows.stay) || void 0 === Pw ? void 0 : Pw.name) && void 0 !== ww ? ww : null;
          this.onLeftGame(), this.leaves.gameLeft(Uw)
        })), iP.l.subscribe("replayViewer|replayLoaded", (() => {
          const ww = this.flows.stay;
          null !== ww && (this.onLeftGame(), this.leaves.gameReplayOpened(ww.name))
        })), iP.l.subscribe("matchmakeAndPlayStepCompleted", (ww => {
          let {
            step: Pw
          } = ww;
          this.joinLoad.stepCompleted(Pw)
        })), iP.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), iP.l.subscribe("joinFailed", (ww => {
          let {
            step: Pw,
            severity: Uw
          } = ww;
          this.leaves.joinFailed({
            step: Pw,
            severity: Uw,
            game_name_with_variation: (0, kP.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), iP.l.subscribe("kickedForAfk", (() => {
          var ww, Pw;
          this.leaves.kickedForAfk(null !== (ww = null === (Pw = this.flows.stay) || void 0 === Pw ? void 0 : Pw.name) && void 0 !== ww ? ww : null)
        })), iP.l.subscribe("unwantedLeftGame", (ww => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ww.reason,
            can_reconnect: ww.canReconnect,
            automatically_reconnect: ww.automaticallyReconnect,
            requires_refresh: ww.requiresRefresh
          })
        })), iP.l.subscribe("appManagerUpdated|gameState", (ww => {
          "loadingScreen" === ww ? this.leaves.joinStarted() : "findingLobby" === ww ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: zP.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ww ? this.onPlayable() : "landingPage" === ww && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), iP.l.subscribe("appManagerUpdated|gameEntrySource", (ww => {
          "autoReconnect" !== ww && "manualReconnect" !== ww || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ww
          })
        })), iP.l.subscribe("sessionReplayPlayerKill", (ww => {
          let {
            killstreak: Pw
          } = ww;
          this.replay.capture("player_kill", {
            killstreak: Pw
          })
        }))
      }
      onPlayable() {
        (0, vP.e)() || (0, kP.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, kP.g)()) return;
        const {
          gameNameWithVariation: ww,
          lobbyName: Pw
        } = (0, kP.e)();
        null !== ww && null !== Pw ? this.onJoinedGame(ww, Pw) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ww, Pw) {
        this.replay.takeFullSnapshot();
        const Uw = (0, qP.I)(Pw),
          Fw = zP.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ww, "autoReconnect" === Fw || "manualReconnect" === Fw), "inGame" === zP.d.get("gameState") && this.flows.gamePlayable();
        const Dw = GP.clientSidePartyStateManager.getPartyInformation(),
          uw = {
            game_name: (0, mP.Wb)(ww),
            game_name_with_variation: ww,
            game_number: this.gamesJoined,
            game_analytics_id: (0, fP.f)(ww, Uw),
            is_custom_game: (0, BP.j)(ww),
            lobby_type: aU(Pw),
            in_party: null !== Dw,
            party_size: null === Dw ? 0 : Dw.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ww, uw), this.replay.capture("game_joined", {
          ...uw,
          entry_source: Fw
        }), this.replay.capture("$screen", {
          $screen_name: uw.is_custom_game ? `custom: ${uw.game_analytics_id}` : uw.game_name
        }), this.subscribeToDeaths(ww)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ww = this.flows.stay;
        null !== ww && (this.replay.capture("game_left", {
          game_name_with_variation: ww.name,
          duration_ms: Date.now() - ww.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ww) {
        this.unsubscribeDeaths();
        let Pw = !0;
        this.unsubscribeDeaths = YP.gameBridge.subscribe("localPlayerAliveSet", (Uw => {
          const Dw = Pw && !Uw;
          if (Pw = Uw, Dw) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Pw, Uw, Dw] = YP.gameBridge.lookup("localPos", null), uw = {
              x: Math.round(Pw),
              y: Math.round(Uw),
              z: Math.round(Dw)
            }, jw = this.flows.stay, pw = null === jw ? {} : {
              death_number: ++jw.deaths,
              seconds_since_join: Math.round((Date.now() - jw.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...uw,
              game_name_with_variation: ww,
              ...pw
            }), this.replay.addReplayMarker(Fw.q.death, uw)
          }
        }))
      }
      uH() {
        this.health.attachToRender();
        const ww = performance.now(),
          Pw = ww - this.lastTickMs,
          Uw = Pw <= 5e3,
          Dw = this.flows.stay;
        if (null !== Dw && null !== Dw.playableAtMs && !document.hidden && Uw && Dw.visiblePlayedMs < 6e4 && (Dw.visiblePlayedMs += Pw, Dw.visiblePlayedMs >= 6e4)) {
          const Pw = Math.round(ww);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Dw.name,
            ms_since_page_load: Pw,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Pw
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.yt();
        const uw = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(uw && Uw && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Pw : null);
        const jw = uw ? (0, SP.e)() : null;
        var pw;
        (null !== jw && this.replay.addPingSample(jw), this.framesThisTick = 0, this.lastTickMs = ww, this.ticks++, this.ticks % 2 === 0) && (uw && (this.inputSinceActiveMarker || !0 === (null === (pw = (0, yP.e)()) || void 0 === pw ? void 0 : pw.isHeld())) && this.replay.addReplayMarker(Fw.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var lU = Uw(42421),
      dU = Uw(1555),
      HU = Uw(1538),
      qU = Uw(42423),
      MU = Uw(42495);

    function mU(ww) {
      return ww.map((ww => {
        let {
          event: Pw
        } = ww;
        return Pw.uuid
      }))
    }

    function fU(ww) {
      return ww.length + 64
    }
    async function BU() {
      return new Response("{}")
    }

    function zU(ww, Pw, Uw, Fw) {
      return qU.d.fetch(ww, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Pw,
        signal: (0, dU.t)(3e4)
      }, Uw, void 0, Fw)
    }
    class YU {
      constructor(ww) {
        var Pw, Uw, Fw, Dw;
        let uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ww, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Pw = uw.url) && void 0 !== Pw ? Pw : `${HU.clientSideServerUrls.indexUrl}${lU.o}`, this.post = null !== (Uw = uw.post) && void 0 !== Uw ? Uw : zU, this.isHidden = null !== (Fw = uw.isHidden) && void 0 !== Fw ? Fw : () => "hidden" === document.visibilityState, this.journal = null !== (Dw = uw.journal) && void 0 !== Dw ? Dw : null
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
      add(ww) {
        var Pw;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Uw = function(ww) {
            const Pw = {
              ...ww.properties
            };
            return void 0 !== ww.$set && (Pw.$set = {
              ...ww.properties.$set,
              ...ww.$set
            }), void 0 !== ww.$set_once && (Pw.$set_once = {
              ...ww.$set_once,
              ...ww.properties.$set_once
            }), void 0 !== ww.$unset && (Pw.$unset = ww.$unset), {
              uuid: ww.uuid,
              event: ww.event,
              timestampMs: ww.timestamp.getTime(),
              properties: JSON.stringify(Pw)
            }
          }(ww),
          Fw = (0, qU.h)(JSON.stringify(Uw));
        Uw.properties.length > lU.l || Uw.event.length > lU.k || fU(this.uploadToken) + Fw > lU.c ? console.warn(`Session replay timeline event ${Uw.event.slice(0,lU.k)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Uw,
          bytes: Fw,
          attempts: 0
        }), null === (Pw = this.journal) || void 0 === Pw || Pw.timelineQueued(Uw), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ww, Pw) => ww.event.timestampMs - Pw.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ww = this.takeBatch();
          this.refusedTokens.has(ww.uploadToken) ? this.settle(ww, ww.events) : this.send(ww, this.unloading || this.isHidden())
        }
      }
      settle(ww, Pw) {
        var Uw;
        ww.journalled && Pw.length > 0 && (null === (Uw = this.journal) || void 0 === Uw || Uw.timelineSettled(mU(Pw)))
      }
      rejournal(ww, Pw) {
        if (!ww.journalled) {
          ww.journalled = !0;
          for (const {
              event: ww
            }
            of Pw) {
            var Uw;
            null === (Uw = this.journal) || void 0 === Uw || Uw.timelineQueued(ww)
          }
        }
      }
      trimToCap() {
        var ww;
        let Pw = this.retries.length + this.queue.length - 1e3;
        if (Pw <= 0) return void(this.overflowWarned = !1);
        const Uw = Math.min(Pw, this.retries.length),
          Fw = this.retries.splice(0, Uw);
        Pw -= Uw, Fw.push(...this.queue.splice(0, Pw)), null === (ww = this.journal) || void 0 === ww || ww.timelineSettled(mU(Fw)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ww = this.queue.shift(),
          Pw = [ww];
        let Uw = fU(ww.uploadToken) + ww.bytes;
        for (; this.queue.length > 0 && Pw.length < lU.g && this.queue[0].uploadToken === ww.uploadToken && Uw + this.queue[0].bytes <= 32768;) {
          const ww = this.queue.shift();
          Pw.push(ww), Uw += ww.bytes
        }
        return {
          uploadToken: ww.uploadToken,
          events: Pw,
          journalled: !0
        }
      }
      async send(ww, Pw) {
        const Uw = await this.sendOnce(ww, Pw ? Pw => {
          Pw ? (this.settle(ww, ww.events), ww.journalled = !1) : this.rejournal(ww, ww.events)
        } : void 0);
        if ("refused" === Uw && this.refusedTokens.add(ww.uploadToken), "retryLater" !== Uw) return void this.settle(ww, ww.events);
        const Fw = [],
          Dw = [];
        for (const uw of ww.events)(++uw.attempts < 3 ? Fw : Dw).push(uw);
        Dw.length > 0 && (this.settle(ww, Dw), console.error(`Session replay timeline: dropped ${Dw.length} events after 3 attempts.`)), this.rejournal(ww, Fw), this.retries.push(...Fw), this.trimToCap()
      }
      async sendOnce(ww, Pw) {
        const Uw = {
            uploadToken: ww.uploadToken,
            sentAtMs: Date.now(),
            events: ww.events.map((ww => ww.event))
          },
          Fw = JSON.stringify(Uw);
        let Dw, uw;
        try {
          Dw = await this.post(this.url, Fw, (0, qU.h)(Fw), Pw), uw = await (0, MU.d)(Dw)
        } catch (jw) {
          return console.warn("Session replay timeline upload failed.", jw), "retryLater"
        }
        return "dropped" === uw.outcome ? console.error(`Session replay timeline upload failed with ${Dw.status}; dropped ${ww.events.length} events.`) : "refused" === uw.outcome && console.warn(`Session replay timeline refused: ${uw.reason}; dropping this recording's events.`), uw.outcome
      }
    }
    var SU = Uw(42399),
      iU = Uw(7260),
      kU = Uw(1647);
    class xU {
      constructor(ww) {
        var Pw;
        this.tags = new HP, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new jw(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Uw
        } = ww;
        this.onDomBatch = ww.onDomBatch;
        const pw = null !== ww.onDomBatch;
        pw && this.patchRecorder(), this.timeline = new YU(Uw.uploadToken, ww.dryRun ? {
            post: BU
          } : {
            journal: ww.timelineJournal
          }), this.timeline.start(),
          function(ww) {
            const Pw = {
                supportedCompression: [Dw.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Uw = window;
            Uw._POSTHOG_REMOTE_CONFIG = {
              ...Uw._POSTHOG_REMOTE_CONFIG,
              [ww]: {
                config: Pw
              }
            }
          }(ww.posthog.projectApiKey), Dw.e.init(ww.posthog.projectApiKey, Rw({
            apiHost: ww.posthog.apiHost,
            recordingId: Uw.recordingId,
            recordDom: pw,
            ownOrigins: [window.location.origin, new URL(HU.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Uw.anonymised,
            showsChat: (0, Fw.B)(Uw),
            showsInputs: (0, Fw.D)(Uw),
            allowAutomatedBrowsers: (0, iU.b)((0, iU.i)(), !1),
            onTimelineEvent: ww => {
              this.timeline.add(ww), "$pageview" === ww.event && ww.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ww.properties.$current_url
              })
            },
            onDomBatch: ww => {
              this.takeDomBatch(ww)
            }
          })), pw && Dw.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Uw.recordingId, Dw.e.onSessionId((ww => {
            ww !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ww} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ww, Pw) {
            const {
              recording: Uw
            } = ww, Fw = {
              ...Uw.tags,
              site_used: hP.siteUsed,
              subsite_used: null !== hP.subsiteUsed && void 0 !== hP.subsiteUsed ? hP.subsiteUsed : "",
              is_iframed: hP.isIframed,
              entry_path: location.pathname,
              ...EP(),
              ...gP(Uw, Pw),
              client_build: QP.d
            };
            Dw.e.register(Fw), null !== ww.videoStatus && Dw.e.register({
              replay_video_status: ww.videoStatus
            }), Dw.e.setPersonProperties(Fw, {
              ...WP("initial_", Fw),
              ...ZP(Uw)
            })
          }(ww, pw), new eP(this).start(),
          function(ww) {
            if (ww) return;
            const Pw = ww => {
                Dw.e.register({
                  replay_visit_key: (0, sP.g)(ww)
                })
              },
              Uw = (0, nP.peekVisitSessionId)();
            null !== Uw && Pw(Uw), (0, nP.onVisitStarted)(Pw)
          }(Uw.anonymised), this.fpsMonitor = new uw.d({
            onEpisodeStarted: ww => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ww)
              }), iP.l.Kt("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ww => {
              this.capture("low_fps_episode", {
                duration_ms: ww.durationMs,
                min_fps: ww.minFps,
                avg_fps: ww.avgFps
              }), iP.l.Kt("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new lP({
            dashboardHost: null !== (Pw = ww.posthog.dashboardHost) && void 0 !== Pw ? Pw : ww.posthog.apiHost,
            recordingId: Uw.recordingId,
            getSessionId: () => Dw.e.get_session_id(),
            domRecorded: pw,
            captureError: (ww, Pw) => {
              this.captureClientError("logged", ww, Pw)
            }
          }), (0, kU.annotateLoggedErrors)(((ww, Pw) => this.errorLogLink.annotate(ww, Pw))), new AU(this).start()
      }
      capture(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Dw.e.capture(ww, Pw)
      }
      captureAt(ww, Pw, Uw) {
        Dw.e.capture(ww, Pw, {
          timestamp: new Date(Uw)
        })
      }
      captureOnExit(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Dw.e.capture(ww, Pw, {
          timestamp: new Date(Uw)
        })
      }
      captureClientError(ww, Pw, Uw) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ww,
          message: nw(Pw).slice(0, 300),
          source: null,
          error_name: null,
          ...Uw
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ww = performance.now() + 1500,
          Pw = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ww) && clearInterval(Pw)
          }), 100)
      }
      setVideoStatus(ww, Pw) {
        Dw.e.register({
          replay_video_status: ww
        });
        const Uw = "stopped_cellular" === ww ? "cellular" : "stopped_error" === ww ? "error" : null;
        null !== Uw ? (this.capture("replay_video_stopped", {
          reason: Uw,
          detail: null === Pw ? null : nw(Pw).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Uw
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ww, Pw) {
        this.heldMarkers.add(Fw.q.videoPaused, {
          paused: ww,
          grabMs: Math.round(10 * Pw) / 10
        })
      }
      stopDomRecording() {
        Dw.e.stopSessionRecording(), Dw.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Dw.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ww) {
        null !== this.onDomBatch ? this.onDomBatch(ww) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ww;
        return !(null === (ww = Dw.e.sessionRecording) || void 0 === ww || !ww.started) && (Ow().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ww = Ow().rrwebPlugins,
            Pw = ww.getRecordConsolePlugin;
          ww.getRecordConsolePlugin = () => Pw({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ww = Ow().rrweb.record,
          Pw = ww.takeFullSnapshot;
        ww.takeFullSnapshot = ww => {
          Pw(ww), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Fw.q.clock, {
          epochMs: (0, SU.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ww, Pw) {
        this.clockMarked && ww % Pw !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ww) {
        var Pw, Uw;
        let Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Dw.e.sessionRecordingStarted()) && null !== (Pw = null === (Uw = Dw.e.sessionRecording) || void 0 === Uw ? void 0 : Uw.tryAddCustomEvent(ww, Fw)) && void 0 !== Pw && Pw
      }
      gameJoined(ww, Pw) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Pw), Dw.e.register(Pw), this.firstGameJoined || (this.firstGameJoined = !0, Dw.e.setPersonProperties(void 0, {
          first_game_ever: Pw.game_name,
          first_game_ever_with_variation: Pw.game_name_with_variation,
          first_game_ever_analytics_id: Pw.game_analytics_id
        })), this.tags.gameJoined(ww, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ww) {
        this.tags.setFlag(ww) && this.updateTags()
      }
      addHitch(ww) {
        this.tags.addHitch(ww) && this.updateTags()
      }
      setSessionProperties(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Dw.e.register(ww), Pw && Dw.e.setPersonProperties(ww)
      }
      addPingSample(ww) {
        this.tags.addPingSample(ww) && this.updateTags()
      }
      addFpsSample(ww) {
        this.fpsMonitor.addSample(ww, Date.now());
        const Pw = this.fpsMonitor.getTags();
        null !== Pw && (this.tags.setFpsTags(Pw), this.updateTags())
      }
      addUnboundKeyPresses(ww) {
        this.tags.addUnboundKeyPresses(ww), this.updateTags()
      }
      setPointerDevice(ww) {
        this.tags.setPointerDevice(ww) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ww = this.tags.toProperties(),
          Pw = JSON.stringify(ww);
        Pw !== this.lastTagsJson && (this.lastTagsJson = Pw, Dw.e.register(ww), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Dw.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ww of this.gameContextKeys) Dw.e.unregister(ww);
        this.gameContextKeys = []
      }
    }
  },
  42399: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw
    });
    const Fw = 20;
    let Dw = Date.now() - performance.now();

    function uw() {
      const ww = performance.now(),
        Pw = Date.now();
      return Math.abs(Pw - (ww + Dw)) > Fw && (Dw = Pw - ww), ww + Dw
    }
  },
  42423: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      d: () => jw,
      h: () => uw
    });
    var Fw = Uw(2247);
    const Dw = 32768;

    function uw(ww) {
      return (new TextEncoder).encode(ww).byteLength
    }
    const jw = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ww, Pw, Uw, Dw, uw) {
        if (this.inFlightBytes + Uw > 49152) return await fetch(ww, Pw);
        this.inFlightBytes += Uw, this.countLabel(Dw, 1), null === uw || void 0 === uw || uw(!0);
        const jw = () => {
          this.inFlightBytes -= Uw, this.countLabel(Dw, -1)
        };
        let pw;
        try {
          pw = await fetch(ww, {
            ...Pw,
            keepalive: !0
          })
        } catch (Lw) {
          var ow;
          if (jw(), null !== (ow = Pw.signal) && void 0 !== ow && ow.aborted || (0, Fw.e)()) throw Lw;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Lw), null === uw || void 0 === uw || uw(!1), await fetch(ww, Pw)
        }
        return jw(), pw
      }
      isInFlight(ww) {
        var Pw;
        return (null !== (Pw = this.inFlightLabels.get(ww)) && void 0 !== Pw ? Pw : 0) > 0
      }
      sendBeacon(ww, Pw) {
        const Uw = uw(Pw);
        return !(this.inFlightBytes + Uw > 57344) && this.beaconSent(navigator.sendBeacon(ww, new Blob([Pw], {
          type: "text/plain"
        })), Uw)
      }
      sendUploadBeacon(ww, Pw, Uw) {
        return !(this.inFlightBytes + Uw > 40960) && this.beaconSent(navigator.sendBeacon(ww, Pw), Uw)
      }
      countLabel(ww, Pw) {
        var Uw;
        void 0 !== ww && this.inFlightLabels.set(ww, (null !== (Uw = this.inFlightLabels.get(ww)) && void 0 !== Uw ? Uw : 0) + Pw)
      }
      beaconSent(ww, Pw) {
        return ww && (this.inFlightBytes += Pw, setTimeout((() => {
          this.inFlightBytes -= Pw
        }), 1e4)), ww
      }
    }
  },
  42495: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => pw,
      h: () => jw
    });
    var Fw = Uw(42423),
      Dw = Uw(1555);
    const uw = 3e4;

    function jw(ww, Pw, Uw, Dw) {
      const uw = (0, Fw.h)(JSON.stringify({
          uploadToken: ww,
          sentAtMs: Dw,
          events: []
        })),
        jw = [];
      let pw = [],
        ow = uw;
      for (const Lw of Pw) {
        const Pw = (0, Fw.h)(JSON.stringify(Lw)) + 1;
        pw.length > 0 && (pw.length >= Uw.maxEvents || ow + Pw > Uw.maxBodyBytes) && (jw.push({
          uploadToken: ww,
          sentAtMs: Dw,
          events: pw
        }), pw = [], ow = uw), pw.push(Lw), ow += Pw
      }
      return pw.length > 0 && jw.push({
        uploadToken: ww,
        sentAtMs: Dw,
        events: pw
      }), jw
    }
    async function pw(ww) {
      if (!ww.ok) return {
        outcome: 408 === ww.status || 429 === ww.status || ww.status >= 500 ? "retryLater" : "dropped"
      };
      const Pw = await ww.json();
      return "rejected" in Pw ? {
        outcome: Pw.retryable ? "retryLater" : "refused",
        reason: Pw.reason
      } : {
        outcome: "sent"
      }
    }
    async function ow(ww, Pw, Uw) {
      const Fw = (0, Dw.t)(uw);
      try {
        const uw = await fetch(ww, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Pw),
            signal: void 0 === Uw ? Fw : (0, Dw.m)([Fw, Uw])
          }),
          {
            outcome: jw,
            reason: ow
          } = await pw(uw);
        return "refused" === jw || "dropped" === jw ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ow&&void 0!==ow?ow:uw.status}`), jw) : "sent" === jw ? "uploaded" : "retryLater"
      } catch (jw) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", jw), "retryLater"
      }
    }
  },
  9749: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    let Fw = null;

    function Dw() {
      return Fw ??= (async () => {
        try {
          const ww = navigator.userAgentData;
          return void 0 === ww ? "none (the browser has none)" : await ww.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ww) {
          return `failed (${String(ww)})`
        }
      })(), Fw
    }
  },
  42421: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      g: () => uw,
      k: () => jw,
      l: () => pw,
      o: () => Fw
    });
    const Fw = "/index/replay/timeline",
      Dw = 102400,
      uw = 100,
      jw = 64,
      pw = 32768
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);