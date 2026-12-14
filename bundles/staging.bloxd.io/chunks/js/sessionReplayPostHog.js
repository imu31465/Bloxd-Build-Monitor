export const id = 69;
export const ids = [69];
export const modules = {
  9546: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      g: () => ZY,
      i: () => BY,
      m: () => qY,
      q: () => VY
    });
    var lY = bY(1086);
    const HY = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      vY = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function qY(YY) {
      if ("ios" === YY.os) return function(YY) {
        if (null !== YY.appIosVersion) return {
          version: YY.appIosVersion,
          source: "ios_app"
        };
        const QY = (0, lY.d)(YY.userAgent);
        if (null !== QY) return {
          version: QY,
          source: "in_app_browser"
        };
        const {
          browser: bY,
          os: HY
        } = YY.agent;
        if ("Safari" === bY.name && bY.version) return {
          version: bY.version,
          source: "safari"
        };
        const vY = HY.version;
        if ("iOS" !== HY.name || !vY) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [qY, BY = 0] = vY.split(".").map(Number);
        return qY < 18 || 18 === qY && BY < 6 ? {
          version: vY,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${vY}, frozen from iOS 26`
        }
      }(YY);
      const QY = YY.hintsPlatformVersion;
      if (QY) return {
        version: QY,
        source: "client_hints"
      };
      const bY = YY.agent.os.version;
      return bY ? {
        version: bY,
        source: HY.has(bY) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function BY(YY) {
      const QY = qY(YY);
      if ("none" === QY.source) return QY.why ? `? (${QY.why})` : "?";
      const bY = "client_hints" === QY.source && "windows" === YY.os ? `${VY(QY.version)}, ` : "";
      return `${QY.version} (${bY}${vY[QY.source]})`
    }

    function VY(YY) {
      const QY = parseInt(YY, 10);
      return QY >= 13 ? "Windows 11" : QY >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function yY(YY) {
      var QY;
      return (null !== (QY = YY.fullVersionList) && void 0 !== QY ? QY : []).filter((YY => {
        let {
          brand: QY
        } = YY;
        return !/not.a.brand/i.test(QY)
      }))
    }

    function pY(YY) {
      var QY;
      const bY = yY(YY),
        lY = null !== (QY = bY.find((YY => {
          let {
            brand: QY
          } = YY;
          return "Chromium" !== QY
        }))) && void 0 !== QY ? QY : bY[0];
      return null !== lY && void 0 !== lY ? lY : null
    }

    function ZY(YY) {
      const QY = yY(YY).map((YY => {
        let {
          brand: QY,
          version: bY
        } = YY;
        return `${QY} ${bY}`
      }));
      return `${YY.platform} ${YY.platformVersion||"?"}, ${QY.join(", ")||"?"}, ${YY.architecture||"?"} ${YY.bitness||"?"}-bit, model ${YY.model||"?"}, mobile ${YY.mobile}`
    }
  },
  42183: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      ReplayPostHog: () => gb
    });
    var lY = bY(5418),
      HY = bY(42189),
      vY = bY(42171);
    class qY {
      constructor(YY) {
        this.replay = YY, this.unsent = []
      }
      add(YY, QY) {
        this.unsent.push({
          tag: YY,
          payload: QY
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const BY = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      VY = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      yY = "redacted",
      pY = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      ZY = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      fY = /\/play\//i,
      CY = /lobby|party/i;

    function oY(YY) {
      try {
        return decodeURIComponent(YY)
      } catch {
        return null
      }
    }

    function FY(YY) {
      const QY = YY.includes("%") ? oY(YY) : null;
      if (null === QY || QY === YY) return YY;
      let bY = xY(`?${QY}`).slice(1);
      return bY === QY && (bY = FY(QY)), bY === QY ? YY : encodeURIComponent(bY)
    }

    function xY(YY) {
      return YY.includes("=") || fY.test(YY) ? YY.replace(pY, ((YY, QY, bY, lY) => {
        var HY;
        const vY = (null !== (HY = oY(bY)) && void 0 !== HY ? HY : bY).toLowerCase();
        if (BY.has(vY)) return `${QY}${bY}=${yY}`;
        if (VY.has(vY) && "" !== lY) return `${QY}${bY}=<masked>`;
        const qY = FY(lY);
        return qY === lY ? YY : `${QY}${bY}=${qY}`
      })).replace(ZY, `$1${yY}`) : YY
    }
    const KY = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function eY(YY, QY) {
      return KY.has(YY.toLowerCase()) ? xY(QY) : QY
    }

    function DY(YY) {
      return CY.test(YY) ? yY : xY(YY)
    }

    function GY(YY) {
      if (YY)
        for (const [QY, bY] of Object.entries(YY)) "string" === typeof bY && (YY[QY] = xY(bY))
    }

    function AY(YY) {
      var QY;
      Array.isArray(YY.payload) && (YY.payload = (QY = YY.payload).some((YY => "string" === typeof YY && CY.test(YY))) ? [JSON.stringify(yY)] : QY.map((YY => "string" === typeof YY ? xY(YY) : YY))), Array.isArray(YY.trace) && (YY.trace = YY.trace.map((YY => "string" === typeof YY ? xY(YY) : YY)))
    }

    function LY(YY) {
      if (null === YY) return null;
      const QY = YY.properties.$snapshot_data;
      return GY(YY.properties), GY(YY.properties.$set), GY(YY.properties.$set_once), GY(YY.$set), GY(YY.$set_once),
        function(YY) {
          if (Array.isArray(YY))
            for (const QY of YY) {
              const YY = null === QY || void 0 === QY ? void 0 : QY.data;
              if (!YY || "object" !== typeof YY) continue;
              "string" === typeof YY.href && (YY.href = xY(YY.href));
              const bY = YY.payload;
              bY && "object" === typeof bY && (QY.type === lY.c.Plugin && "string" === typeof YY.plugin && YY.plugin.includes("console") ? AY(bY) : GY(bY))
            }
        }(QY), YY
    }
    const mY = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      PY = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      rY = new Set(["data-pad-key", "data-pad-repeat"]),
      jY = new Set(["href", "src", "srcset", "xlink:href"]),
      cY = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      hY = "img, picture, video";

    function wY(YY, QY, bY) {
      const lY = YY.toLowerCase();
      return "style" === lY ? QY.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : jY.has(lY) && "A" !== bY.tagName ? eY(YY, QY) : mY.has(lY) || PY.has(lY) || lY.startsWith("data-pad-") && !rY.has(lY) ? QY : QY.replace(/\S/g, "*")
    }

    function dY(YY) {
      if (!/^(https?:\/\/|\/)/i.test(YY)) return YY;
      let QY;
      try {
        QY = new URL(YY, "https://bloxd.invalid")
      } catch {
        return YY
      }
      const [bY = "", ...lY] = QY.pathname.split("/").slice(1), HY = `/${bY}${lY.some((YY=>""!==YY))?"/*":""}`;
      return YY.startsWith("/") ? HY : `${QY.origin}${HY}`
    }

    function gY(YY) {
      if (YY)
        for (const [QY, bY] of Object.entries(YY)) cY.has(QY) ? delete YY[QY] : "string" === typeof bY && (YY[QY] = dY(bY))
    }

    function zY(YY) {
      ! function(YY) {
        if (Array.isArray(YY))
          for (const QY of YY) {
            const YY = null === QY || void 0 === QY ? void 0 : QY.data;
            YY && "object" === typeof YY && ("string" === typeof YY.href && (YY.href = dY(YY.href)), YY.payload && "object" === typeof YY.payload && gY(YY.payload))
          }
      }(YY.properties.$snapshot_data), gY(YY.properties), "$screen" === YY.event && String(YY.properties.$screen_name).startsWith("custom: ") && (YY.properties.$screen_name = `custom: ${String(YY.properties.game_analytics_id)}`), gY(YY.properties.$set), gY(YY.properties.$set_once), gY(YY.$set), gY(YY.$set_once)
    }
    const iY = lY.h.map((YY => `.${YY}`)).join(", "),
      uY = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      OY = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function WY(YY, QY) {
      return null !== QY && void 0 !== QY && QY.closest(iY) ? YY : YY.replace(/\S/g, "*")
    }

    function tY(YY) {
      const QY = function(YY) {
        return YY.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...uY, hY].join(", "),
            maskTextSelector: "*",
            maskTextFn: YY.showsChat ? WY : null,
            maskAttributeFn: wY
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...uY, (QY = YY.ownOrigins, `img[src^="http"]${QY.map((YY=>`:not([src^="${YY}/"])`)).join("")}`)].join(", "),
            maskTextSelector: YY.showsChat ? OY : `${OY}, ${iY}`,
            maskAttributeFn: eY
          }
        };
        var QY
      }(YY);
      return {
        api_host: YY.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: YY.recordingId,
          isIdentifiedID: !1,
          sessionID: YY.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...VY],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: YY.allowAutomatedBrowsers,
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
        enable_recording_console_log: QY.enable_recording_console_log,
        before_send: QY => {
          const bY = LY(QY);
          return null === bY || (YY.anonymised && zY(bY), "$snapshot" === bY.event ? function(YY, QY) {
            const {
              $snapshot_data: bY,
              $window_id: lY
            } = YY.properties;
            try {
              QY({
                windowId: lY,
                events: bY
              })
            } catch (HY) {
              console.error("Session replay couldn't take a page recording batch.", HY)
            }
          }(bY, YY.onDomBatch) : YY.onTimelineEvent(bY)), null
        },
        disable_session_recording: !YY.recordDom,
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
          ...QY.session_recording
        }
      }
    }

    function EY() {
      return window.__PosthogExtensions__
    }
    var UY = bY(5652),
      NY = bY(6518),
      IY = bY(5613),
      sY = bY(955),
      nY = bY(962),
      MY = bY(5638),
      aY = bY(2235),
      XY = bY(9546),
      TY = bY(9540),
      RY = bY(105),
      SY = bY(991),
      JY = bY(1101),
      kY = bY(997),
      YQ = bY(6546);
    const QQ = /^\d{1,10}$/,
      bQ = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function lQ(YY) {
      return Object.fromEntries(YY.filter((YY => null !== YY[1] && "" !== YY[1])))
    }

    function HQ() {
      var YY;
      const QY = (0, SY.b)();
      return lQ([
        ["device_pixel_ratio", Math.round(100 * (0, kY.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (YY = ["rec2020", "p3"].find((YY => matchMedia(`(color-gamut: ${YY})`).matches))) && void 0 !== YY ? YY : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, RY.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === QY ? null : QY]
      ])
    }

    function vQ() {
      const YY = (0, RY.getGpuVendor)();
      return lQ([
        ["gpu_vendor", YY],
        ["gpu_family", (0, nY.v)()],
        ["gpu_class", (0, sY.s)(YY)],
        ["gpu_model", (0, nY.z)()]
      ])
    }

    function qQ(YY) {
      return void 0 !== YY && bQ.test(YY) ? YY : null
    }
    class BQ {
      constructor(YY) {
        this.replay = YY, this.refreshHz = null
      }
      start() {
        Promise.all([(0, TY.e)(), (0, YQ.v)()]).then((YY => {
          let [QY] = YY;
          this.tag(function(YY) {
            var QY, bY;
            const lY = (0, RY.getOperatingSystem)(),
              HY = qQ(null === YY || void 0 === YY ? void 0 : YY.platformVersion),
              vY = null === YY ? null : (0, XY.d)(YY),
              qY = qQ(null === vY || void 0 === vY ? void 0 : vY.version),
              BY = (0, XY.m)({
                os: lY,
                userAgent: navigator.userAgent,
                agent: (0, RY.getUserAgentDetails)(),
                appIosVersion: JY.g,
                hintsPlatformVersion: null !== HY && void 0 !== HY ? HY : void 0
              }),
              VY = "none" === BY.source || "frozen_user_agent" === BY.source ? null : BY;
            return lQ([
              ["android_model", (0, YQ.c)()],
              ["cpu_architecture", (0, YQ.l)()],
              ["os_bitness", "32" === (null === YY || void 0 === YY ? void 0 : YY.bitness) || "64" === (null === YY || void 0 === YY ? void 0 : YY.bitness) ? YY.bitness : null],
              ["browser_full_version", null !== vY && null !== qY ? `${vY.brand.slice(0,40)} ${qY}` : null],
              ["real_os_version", null !== (QY = null === VY || void 0 === VY ? void 0 : VY.version) && void 0 !== QY ? QY : null],
              ["real_os_version_source", null !== (bY = null === VY || void 0 === VY ? void 0 : VY.source) && void 0 !== bY ? bY : null],
              ["windows_release", "windows" === lY && null !== HY ? (0, XY.q)(HY) : null]
            ])
          }("string" === typeof QY ? null : QY))
        })), aY.appBridge.ready.then((() => {
          this.tag(function() {
            var YY, QY;
            const bY = null !== (YY = null === (QY = aY.appBridge.appHello) || void 0 === QY ? void 0 : QY.build) && void 0 !== YY ? YY : "";
            return lQ([
              ["app_version", (0, NY.b)()],
              ["app_build", QQ.test(bY) ? bY : null]
            ])
          }())
        })), (0, MY.l)((YY => {
          this.onAnalyticsUpdate(YY)
        }))
      }
      onAnalyticsUpdate(YY) {
        const QY = (0, UY.i)(YY, "qy");
        if (void 0 === QY) return;
        const bY = Math.round(QY);
        bY !== this.refreshHz && (this.refreshHz = bY, this.tag(lQ([
          ["refresh_hz", bY],
          ["refresh_hz_band", (0, IY.q)(bY)]
        ])))
      }
      tag(YY) {
        Object.keys(YY).length > 0 && this.replay.setSessionProperties(YY)
      }
    }
    var VQ = bY(745),
      yQ = bY(802);

    function pQ() {
      var YY;
      const QY = navigator,
        bY = new Date;
      return {
        local_hour: bY.getHours(),
        local_weekday: bY.getDay(),
        ...QY.hardwareConcurrency ? {
          cpu_cores: QY.hardwareConcurrency
        } : {},
        ...QY.deviceMemory ? {
          device_memory_gb: QY.deviceMemory
        } : {},
        ...null !== (YY = QY.connection) && void 0 !== YY && YY.effectiveType ? {
          network_type: QY.connection.effectiveType
        } : {},
        ...HQ()
      }
    }

    function ZQ(YY) {
      var QY;
      const bY = YY.tags;
      return {
        panel_entry_reason: null !== (QY = bY.recording_reason) && void 0 !== QY ? QY : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === bY.sample_rate ? {} : {
          panel_entry_sample_rate: bY.sample_rate
        }
      }
    }

    function fQ(YY, QY) {
      return {
        recording_id: YY.recordingId,
        recording_scopes: YY.scopes.join(","),
        dom_recorded: QY
      }
    }

    function CQ(YY, QY) {
      const bY = {};
      for (const [lY, HY] of Object.entries(QY)) bY[`${YY}${lY}`] = HY;
      return bY
    }
    var oQ = bY(1263),
      FQ = bY(7004);
    class xQ {
      constructor(YY) {
        this.options = YY, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(YY, QY) {
        this.evictExpired(YY, QY);
        let bY = this.buckets.get(YY);
        var lY, HY;
        (void 0 === bY || QY - bY.startMs >= this.options.windowMs) && (bY = {
          startMs: QY,
          count: 0,
          suppressed: null !== (lY = null === (HY = bY) || void 0 === HY ? void 0 : HY.suppressed) && void 0 !== lY ? lY : 0
        }, this.buckets.set(YY, bY));
        if (bY.count >= this.options.maxPerWindow) return bY.suppressed++, null;
        bY.count++;
        const vY = bY.suppressed;
        return bY.suppressed = 0, vY
      }
      evictExpired(YY, QY) {
        if (!(QY - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = QY;
          for (const [bY, lY] of this.buckets) {
            const HY = (QY - lY.startMs) / this.options.windowMs;
            bY !== YY && HY >= (0 === lY.suppressed ? 1 : 10) && this.buckets.delete(bY)
          }
        }
      }
    }

    function KQ(YY, QY, bY) {
      const lY = new URL(YY);
      return lY.pathname = `${lY.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(QY)}`, lY.searchParams.set("timestamp", String(Math.round(bY - 5e3))), lY.toString()
    }
    class eQ {
      constructor(YY) {
        this.options = YY, this.throttle = new xQ({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(YY, QY) {
        const bY = Date.now(),
          lY = this.throttle.allow("logged", bY);
        var HY;
        null !== lY && this.options.captureError(YY.message || YY.name, {
          error_name: YY.name || null,
          error_fingerprint: null !== (HY = QY.fingerprint) && void 0 !== HY ? HY : null,
          suppressed_since_last: lY
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: KQ(this.options.dashboardHost, this.options.getSessionId(), bY)
          } : {}
        }
      }
    }

    function DQ(YY) {
      return YY < 50 ? "<50" : YY < 100 ? "50-100" : YY < 200 ? "100-200" : YY < 400 ? "200-400" : "400+"
    }
    class GQ {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(YY, QY) {
        this.gamesJoined.includes(YY) || this.gamesJoined.push(YY), null === this.firstGame && (this.firstGame = {
          joinedAtMs: QY,
          leftAtMs: null
        })
      }
      gameLeft(YY) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = YY)
      }
      setFlag(YY) {
        return !this.flags.has(YY) && (this.flags.add(YY), !0)
      }
      setFpsTags(YY) {
        this.fpsTags = YY
      }
      addHitch(YY) {
        return !(YY <= this.maxHitchMs) && (this.maxHitchMs = YY, !0)
      }
      addPingSample(YY) {
        const QY = this.pingTags();
        this.pingSumMs += YY, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, YY);
        const bY = this.pingTags();
        return (null === QY || void 0 === QY ? void 0 : QY.ping_avg_bucket) !== (null === bY || void 0 === bY ? void 0 : bY.ping_avg_bucket) || (null === QY || void 0 === QY ? void 0 : QY.ping_max_bucket) !== (null === bY || void 0 === bY ? void 0 : bY.ping_max_bucket)
      }
      addUnboundKeyPresses(YY) {
        for (const [bY, lY] of YY) {
          var QY;
          this.unboundKeyPresses.set(bY, (null !== (QY = this.unboundKeyPresses.get(bY)) && void 0 !== QY ? QY : 0) + lY)
        }
      }
      setPointerDevice(YY) {
        const QY = YY !== this.pointerDevice;
        return this.pointerDevice = YY, QY
      }
      toProperties() {
        var YY;
        let QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (YY = this.gamesJoined[0]) && void 0 !== YY ? YY : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(QY),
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
        let YY = 0,
          QY = "",
          bY = 0;
        for (const [lY, HY] of this.unboundKeyPresses) YY += HY, (HY > bY || HY === bY && lY < QY) && (QY = lY, bY = HY);
        return {
          unbound_key_presses: YY,
          top_unbound_key: QY
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: DQ(this.pingSumMs / this.pingSamples),
          ping_max_bucket: DQ(this.maxPingMs)
        }
      }
      isQuickQuit(YY) {
        var QY;
        if (null === this.firstGame) return !1;
        const bY = null !== (QY = this.firstGame.leftAtMs) && void 0 !== QY ? QY : YY;
        return null !== bY && bY - this.firstGame.joinedAtMs < lY.s
      }
    }
    var AQ = bY(425),
      LQ = bY(760),
      mQ = bY(446),
      PQ = bY(1354),
      rQ = bY(753),
      jQ = bY(16),
      cQ = bY(2547),
      hQ = bY(1767),
      wQ = bY(18),
      dQ = bY(1765),
      gQ = bY(1636),
      zQ = bY(1961),
      iQ = bY(2903),
      uQ = bY(2092),
      OQ = bY(42152),
      WQ = bY(42149),
      tQ = bY(1707);
    class EQ {
      constructor(YY, QY, bY) {
        this.replay = YY, this.quitContext = QY, this.flows = bY, this.errorThrottle = new xQ({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new xQ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (YY => {
            const QY = YY.error;
            this.captureError("error", YY.message, YY.filename ? `${YY.filename}:${YY.lineno}:${YY.colno}` : null, QY instanceof Error ? QY.name : null, (0, WQ.c)(YY))
          })), window.addEventListener("unhandledrejection", (YY => {
            const QY = YY.reason;
            this.captureError("unhandled_rejection", QY instanceof Error ? QY.message : String(QY), null, QY instanceof Error ? QY.name : null, (0, WQ.c)(YY))
          })), wQ.n.subscribe("unrecoverableError", (YY => {
            this.captureError("unrecoverable", YY, null, null, !0)
          })),
          function(YY) {
            var QY, bY;
            if ("undefined" === typeof PerformanceObserver || null === (QY = null === (bY = PerformanceObserver.supportedEntryTypes) || void 0 === bY ? void 0 : bY.includes("long-animation-frame")) || void 0 === QY || !QY) return;
            let lY = null;
            new PerformanceObserver((QY => {
              for (const vY of QY.getEntries()) {
                var bY, HY;
                const QY = vY,
                  qY = !(null !== lY && QY.startTime - lY.endMs < 50) || QY.duration >= 3 * (null !== (bY = null === (HY = lY) || void 0 === HY ? void 0 : HY.durationMs) && void 0 !== bY ? bY : 0);
                lY = {
                  endMs: QY.startTime + QY.duration,
                  durationMs: QY.duration
                }, !document.hidden && QY.duration >= 100 && qY && YY({
                  frameMs: QY.duration,
                  mainThreadMs: (0, tQ.m)(QY)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((YY => {
            this.onFrameHitch(YY)
          }))
      }
      attachToRender() {
        var YY;
        if (this.attachedToRender) return;
        const QY = (0, gQ.Y)().gameRender();
        if (null === QY) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", QY.renderer]
          ]),
          ...vQ()
        });
        const bY = null !== (YY = QY.contextEvents) && void 0 !== YY ? YY : QY.canvas;
        bY.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), bY.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(YY, QY, bY, HY, vY) {
        const qY = DY(QY).slice(0, 300);
        vY && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const BY = this.errorThrottle.allow(`${YY}:${qY}`, Date.now());
        null !== BY && (this.replay.captureClientError(YY, qY, {
          source: bY,
          error_name: HY,
          suppressed_since_last: BY
        }), this.replay.addReplayMarker(lY.o.error, {
          kind: YY,
          message: qY
        }))
      }
      onFrameHitch(YY) {
        let {
          frameMs: QY,
          mainThreadMs: bY
        } = YY;
        const lY = this.flows.stay;
        if (null === lY || null === lY.playableAtMs || performance.now() - lY.playableAtMs < 2e3) return;
        (0, uQ.w)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(QY));
        const HY = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== HY && this.replay.capture("frame_hitch", {
          yy: Math.round(QY),
          main_thread_ms: Math.round(bY),
          game_name_with_variation: lY.name,
          suppressed_since_last: HY
        })
      }
    }
    var UQ = bY(9300),
      NQ = bY(438),
      IQ = bY(1406);
    class sQ {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = YY, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === QY ? 1 / 0 : YY.indexOf(QY)
      }
      reach(YY) {
        const QY = this.steps.indexOf(YY);
        if (QY > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, QY), null;
        const bY = QY === this.gateIndex ? Math.max(QY, this.heldIndex) : QY;
        return bY <= this.furthestIndex ? null : (this.furthestIndex = bY, bY)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const nQ = {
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
    class MQ {
      constructor(YY) {
        this.threshold = YY, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(YY) {
        const {
          count: QY,
          windowMs: bY
        } = this.threshold;
        if (!this.armed && YY - this.lastAtMs >= bY && (this.armed = !0), this.lastAtMs = YY, !this.armed) return !1;
        for (this.times.push(YY); this.times.length > 0 && YY - this.times[0] >= bY;) this.times.shift();
        return !(this.times.length < QY) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class aQ {
      constructor(YY) {
        this.onSignal = YY, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [QY, bY] of Object.entries(nQ)) this.bursts.set(QY, new MQ(bY))
      }
      note(YY, QY) {
        if (this.bursts.get(YY).note(QY)) {
          const {
            count: QY,
            windowMs: bY
          } = nQ[YY];
          this.signal(YY, QY, bY)
        }
      }
      checkIdle(YY) {
        let {
          nowMs: QY,
          lastInputAtMs: bY,
          pointerLocked: lY,
          playable: HY,
          visible: vY
        } = YY;
        QY - (null !== bY && void 0 !== bY ? bY : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && lY && HY && vY && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = YY && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (YY ? 1 : 0),
          frustration_signals: QY.join(",")
        }
      }
      signal(YY, QY, bY) {
        this.signalCount++, this.seen.includes(YY) || this.seen.push(YY), this.onSignal(YY, QY, bY)
      }
    }
    const XQ = UQ.h.indexOf("first_input"),
      TQ = UQ.h.indexOf("first_move"),
      RQ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class SQ {
      constructor(YY, QY, bY) {
        this.replay = YY, this.quitContext = QY, this.deps = bY, this.ladder = new sQ(UQ.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new xQ({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new qY(YY), this.frustration = new aQ(((YY, QY, bY) => {
          this.onFrustration(YY, QY, bY)
        })), QY.setFlowProperties((YY => this.quitProperties(YY)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var YY;
        this.reachStep("page_loaded"), wQ.n.subscribe("sessionReplayStayOpened", (YY => {
          this.resendStay(YY)
        })), wQ.n.subscribe("pointerLockUpdate", (YY => {
          this.pointerLockChanged(YY)
        })), wQ.n.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), wQ.n.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), wQ.n.subscribe("controlsTutorialShown", (YY => {
          this.controlsTutorialShown(YY)
        })), wQ.n.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), wQ.n.subscribe("appManagerUpdated|menuStack", (YY => {
          this.menuStackChanged(YY)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (YY = (0, OQ.b)()) || void 0 === YY || YY.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(YY, QY, bY) {
        const lY = bY && QY === this.lastGameName;
        this.lastGameName = QY, this.stopWatchingMoves();
        const HY = {
          name: QY,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new sQ(UQ.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = HY, this.reachStayStep("joined"), YY >= 2 && !lY && this.reachStep("second_game"), HY
      }
      gamePlayable() {
        const YY = this.currentStay;
        null !== YY && (YY.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const YY = this.currentStay;
        null === YY || null === YY.playableAtMs || YY.ladder.furthestStepIndex >= XQ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      AZ() {
        var YY, QY, bY;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (YY = this.quitContext.getLastInputAtMs()) && void 0 !== YY ? YY : 0, null !== (QY = null === (bY = this.currentStay) || void 0 === bY ? void 0 : bY.playableAtMs) && void 0 !== QY ? QY : 0),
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
          input: RQ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(YY) {
        const QY = this.menuStack;
        this.menuStack = YY;
        const bY = (0, IQ.D)(YY);
        if (null === bY || QY.includes(bY)) return;
        if ("dialog" === bY.kind) return void this.menuOpened(bY.menu, "inventory" === bY.menu ? "first_inventory_open" : null);
        const lY = "pause" === bY.kind || bY.page === NQ.n.SETTINGS;
        this.menuOpened("pause" === bY.kind ? "pause" : bY.page, lY ? "first_settings_open" : null), lY && !(0, IQ.j)(QY) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(YY) {
        YY ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(YY) {
        const QY = `controls_tutorial_${YY}`;
        this.activations.has(QY) || (this.activations.add(QY), this.replay.capture("controls_tutorial_shown", {
          tutorial: YY,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const YY = this.currentStay;
        null !== YY && YY.unboundKeyPresses < UQ.i && (YY.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: YY.unboundKeyPresses
        }))
      }
      noteFrustration(YY) {
        this.frustration.note(YY, this.deps.now())
      }
      quitProperties(YY) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(YY),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var YY;
        return {
          furthest_step: null !== (YY = this.ladder.furthest) && void 0 !== YY ? YY : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(YY) {
        null !== this.ladder.reach(YY) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(lY.o.step, {
          step: UQ.e.indexOf(YY)
        }))
      }
      resendStay(YY) {
        const QY = this.currentStay;
        var bY;
        null !== QY && QY.name === YY && this.deps.publishStayProgress({
          furthestStep: null !== (bY = QY.ladder.furthest) && void 0 !== bY ? bY : void 0,
          unboundKeyPresses: QY.unboundKeyPresses
        })
      }
      reachStayStep(YY) {
        var QY;
        const bY = null === (QY = this.currentStay) || void 0 === QY ? void 0 : QY.ladder;
        void 0 !== bY && null !== bY.reach(YY) && this.deps.publishStayProgress({
          furthestStep: bY.furthest
        })
      }
      menuOpened(YY, QY) {
        this.replay.capture("menu_opened", {
          menu: YY
        }), null !== QY && this.activate(QY)
      }
      activate(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(YY) || (this.activations.add(YY), this.replay.capture(YY, {
          ...QY,
          ...this.timing()
        }))
      }
      timing() {
        var YY, QY;
        const bY = this.deps.now(),
          lY = null !== (YY = null === (QY = this.currentStay) || void 0 === QY ? void 0 : QY.playableAtMs) && void 0 !== YY ? YY : null;
        return {
          ms_since_page_load: Math.round(bY),
          ms_since_playable: null === lY ? null : Math.round(bY - lY)
        }
      }
      onFrustration(YY, QY, bY) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(lY.o.frustration, {
          signal: UQ.f.indexOf(YY)
        });
        const HY = this.frustrationThrottle.allow(YY, Date.now());
        null !== HY && this.replay.capture("frustration_signal", {
          signal: YY,
          count: QY,
          window_ms: bY,
          suppressed_since_last: HY
        })
      }
      watchMoves() {
        var YY, QY;
        if (0 === this.moveSubscriptions.length && (null !== (YY = null === (QY = this.currentStay) || void 0 === QY ? void 0 : QY.ladder.furthestStepIndex) && void 0 !== YY ? YY : 1 / 0) < TQ) {
          const YY = () => {
            this.moved()
          };
          this.moveSubscriptions = [wQ.n.subscribe("usedKeyboard", YY), wQ.n.subscribe("stickMoved", YY)]
        }
      }
      stopWatchingMoves() {
        for (const YY of this.moveSubscriptions) wQ.n.unsubscribe(YY);
        this.moveSubscriptions = []
      }
    }
    const JQ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      kQ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Yb(YY) {
      var QY;
      return null !== (QY = kQ.find((QY => YY.includes(QY)))) && void 0 !== QY ? QY : "none"
    }

    function Qb(YY, QY, bY) {
      return null !== YY && QY - YY < bY
    }
    class bb {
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
      setFlowProperties(YY) {
        this.flowProperties = YY
      }
      noteInput(YY) {
        this.history.lastInputAtMs = YY
      }
      noteHitch(YY) {
        this.history.lastHitchAtMs = YY
      }
      noteDeath(YY) {
        this.history.lastDeathAtMs = YY
      }
      noteError(YY) {
        this.history.lastErrorAtMs = YY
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
      noteAdFinished(YY) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = YY
      }
      noteLoadStep(YY) {
        this.lastLoadStep = YY
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(YY) {
        const QY = function(YY, QY) {
            var bY, lY;
            const HY = [];
            return Qb(QY.lastHitchAtMs, YY.nowMs, 15e3) && HY.push("quit_after_hitch"), Qb(QY.lastDeathAtMs, YY.nowMs, 15e3) && HY.push("quit_after_death"), YY.loading ? HY.push("quit_during_load") : "page" !== YY.quitFrom || YY.inGame && !YY.menuOpen || HY.push("quit_in_menu"), Qb(null !== (bY = QY.lastInputAtMs) && void 0 !== bY ? bY : 0, YY.nowMs, 6e4) || HY.push("quit_idle"), (!0 === QY.adPlaying || Qb(null !== (lY = QY.lastAdFinishedAtMs) && void 0 !== lY ? lY : null, YY.nowMs, 3e4)) && HY.push("quit_after_ad"), HY
          }(YY, this.history),
          bY = function(YY, QY) {
            var bY;
            return Qb(QY.lastDeathAtMs, YY, 1e4) || Qb(null !== (bY = QY.lastErrorAtMs) && void 0 !== bY ? bY : null, YY, 1e4)
          }(YY.nowMs, this.history),
          lY = {
            quit_from: YY.quitFrom,
            in_game: YY.inGame,
            quit_reasons: QY.join(","),
            quit_reason: Yb(QY),
            rage_quit: bY,
            ...this.flowProperties(bY)
          };
        var HY;
        QY.includes("quit_during_load") && (lY.last_load_step = null !== (HY = this.lastLoadStep) && void 0 !== HY ? HY : "none");
        null !== YY.gameName && (lY.game_name_with_variation = YY.gameName, lY.game_name = (0, mQ.Wb)(YY.gameName));
        for (const vY of JQ) lY[vY] = QY.includes(vY);
        return {
          reasons: QY,
          properties: lY
        }
      }
    }
    class lb {
      constructor(YY) {
        this.deps = YY, this.quitContext = new bb, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(YY) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", YY)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(YY) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: YY
        })
      }
      gameLeft(YY) {
        const QY = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          bY = this.switching,
          lY = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === YY) return;
        if (bY || (this.loading = !1), QY) return void this.quitContext.forgetGame();
        const HY = this.quitContext.quit({
          quitFrom: "game",
          gameName: YY,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: lY,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), bY ? this.captureSwitch(HY) : this.startPendingQuit(HY)
      }
      gameReplayOpened(YY) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(YY), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: YY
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
      pageHidden(YY) {
        if (this.exited) return;
        this.exited = !0;
        const QY = this.pendingQuit;
        null !== QY && (clearTimeout(QY.timer), this.pendingQuit = null, this.deps.onGameQuit(QY.quit), this.deps.captureOnExit("quit_context", QY.quit.properties, QY.atEpochMs));
        const bY = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          lY = this.quitContext.quit(bY);
        this.inGame && this.deps.onGameQuit(lY), this.deps.captureOnExit("quit_context", {
          ...YY,
          ...lY.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(YY) {
        this.resolvePendingQuitAsSwitch();
        const QY = {
          quit: YY,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === QY && (this.pendingQuit = null, this.deps.onGameQuit(YY), this.deps.capture("quit_context", YY.properties, QY.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = QY
      }
      resolvePendingQuitAsSwitch() {
        const YY = this.pendingQuit;
        null !== YY && (clearTimeout(YY.timer), this.pendingQuit = null, "string" === typeof YY.quit.properties.game_name_with_variation && this.captureSwitch(YY.quit))
      }
      captureSwitch(YY) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: YY.properties.game_name_with_variation,
          from_game_name: YY.properties.game_name,
          after_death: YY.reasons.includes("quit_after_death"),
          after_hitch: YY.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Hb = bY(9307);
    class vb {
      constructor(YY) {
        this.replay = YY, this.pointerLockThrottle = new xQ({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(YY) {
        YY.onUnboundKey((YY => {
          this.onUnboundKey(YY)
        })), YY.onPointerLock((YY => {
          const QY = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== QY && this.replay.capture("pointer_lock_changed", {
            locked: YY,
            in_game: "inGame" === jQ.d.get("gameState"),
            menu_open: (0, uQ.w)(),
            suppressed_since_last: QY
          })
        })), wQ.n.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(YY) {
        var QY, bY;
        const lY = (0, dQ.e)().gameNameWithVariation;
        lY !== this.game && (this.flush(!1), this.game = lY);
        const HY = null !== (QY = (0, Hb.i)(YY)) && void 0 !== QY ? QY : YY;
        this.counts.set(HY, (null !== (bY = this.counts.get(HY)) && void 0 !== bY ? bY : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(YY) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const QY = (bY = this.counts, [...bY].sort(((YY, QY) => QY[1] - YY[1] || (YY[0] < QY[0] ? -1 : 1))));
        var bY;
        let lY = 0;
        for (const [, vY] of QY) lY += vY;
        const HY = {
          key_counts: Object.fromEntries(QY),
          keys: QY.map((YY => {
            let [QY] = YY;
            return QY
          })).join(","),
          top_key: QY[0][0],
          presses: lY,
          game_name: null === this.game ? null : (0, mQ.Wb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), YY ? this.replay.captureOnExit("unbound_keys", HY) : this.replay.capture("unbound_keys", HY)
      }
    }
    var qb = bY(720);

    function Bb(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = qb.l[YY]) || void 0 === bY ? void 0 : bY.toLowerCase()) && void 0 !== QY ? QY : String(YY)
    }
    class Vb {
      constructor(YY, QY) {
        this.replay = YY, this.quitContext = QY, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(YY) {
        if (this.steps.has(YY)) return;
        const QY = performance.now();
        this.steps.set(YY, QY);
        const bY = Bb(YY);
        this.quitContext.noteLoadStep(bY), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: bY,
          step_number: YY,
          ms_since_page_load: Math.round(QY),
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
        let YY = null,
          QY = null;
        for (const [lY, HY] of [...this.steps].sort(((YY, QY) => YY[1] - QY[1]))) null !== QY && (null === YY || HY - QY > YY.ms) && (YY = {
          step: lY,
          ms: HY - QY
        }), QY = HY;
        const bY = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: bY,
          slowest_load_step: null === YY ? null : Bb(YY.step),
          slowest_load_step_ms: null === YY ? null : Math.round(YY.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var yb = bY(781);
    class pb {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(YY) {
        if (this.events++, 0 !== YY.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: QY,
            deltaY: bY
          } = YY;
          0 === QY || 0 === bY || YY.shiftKey || this.diagonals++, 0 !== bY && this.addPixelStep(Math.abs(bY))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(YY) {
        this.pixelEvents++, 0 === this.notch && YY >= 10 && (this.notch = YY), (YY >= 2 && YY === this.previousDelta || this.isWholeNotches(YY)) && this.mouseLikeEvents++, this.previousDelta = YY
      }
      isWholeNotches(YY) {
        if (0 === this.notch || YY < 10) return !1;
        const QY = YY > this.notch ? YY / this.notch : this.notch / YY;
        return Math.abs(QY - Math.round(QY)) < .02
      }
      decide() {
        const YY = this.pixelEvents >= 20,
          QY = this.sawPinchGesture || this.diagonals > 0,
          bY = this.sawPinchGesture || this.diagonals >= 3 || YY && this.mouseLikeEvents <= .3 * this.pixelEvents,
          lY = this.lineEvents >= 3 || YY && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return bY && this.lineEvents > 0 || lY && QY ? "unknown" : bY ? "touchpad" : lY ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Zb {
      constructor(YY) {
        this.replay = YY, this.classifier = new pb, this.listening = new AbortController
      }
      start() {
        const YY = (0, yb.c)();
        if ("touchOnly" === YY) return;
        const QY = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (YY => {
          this.settle(this.classifier.addWheel(YY))
        }), QY), "mouseOnly" === YY && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), QY)
      }
      settle(YY) {
        null !== YY && (this.listening.abort(), this.replay.setPointerDevice(YY))
      }
    }
    const fb = ["keydown", "pointerdown", "touchstart"];

    function Cb() {
      return performance.getEntriesByType("navigation")[0]
    }
    class ob {
      constructor(YY) {
        this.replay = YY, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(YY) {
            var QY;
            let bY = !1;
            const lY = (QY, lY, HY) => {
              bY || (bY = !0, YY(QY, lY, HY))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (QY = PerformanceObserver.supportedEntryTypes) && void 0 !== QY && QY.includes("first-input")) {
              const YY = new PerformanceObserver((QY => {
                const [bY] = QY.getEntries();
                YY.disconnect(), lY(bY.name, bY.startTime, !0)
              }));
              return void YY.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const HY = new AbortController,
              vY = YY => {
                HY.abort(), lY(YY.type, YY.timeStamp, !1)
              };
            for (const qY of fb) window.addEventListener(qY, vY, {
              capture: !0,
              passive: !0,
              signal: HY.signal
            })
          }(((YY, QY, bY) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", YY],
              ["ms_since_page_load", Math.round(QY)],
              ["buffered", bY]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(YY, QY) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", YY],
          ["ms_since_playable", Math.round(performance.now() - QY)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const YY = Cb(),
          QY = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: YY ? Math.round(YY.responseStart) : null,
          first_contentful_paint_ms: QY ? Math.round(QY.startTime) : null,
          dom_content_loaded_ms: null !== YY && void 0 !== YY && YY.domContentLoadedEventEnd ? Math.round(YY.domContentLoadedEventEnd) : null,
          transfer_kb: YY ? Math.round(YY.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const bY = () => {
          var YY, QY;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (YY = null === (QY = Cb()) || void 0 === QY ? void 0 : QY.loadEventStart) && void 0 !== YY ? YY : performance.now())
          })
        };
        "complete" === document.readyState ? bY() : window.addEventListener("load", bY, {
          once: !0
        })
      }
    }
    class Fb {
      constructor(YY, QY) {
        this.replay = YY, this.quitContext = QY, this.settings = jQ.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        wQ.n.subscribe("purchaseStarted", (YY => {
          let {
            product: QY
          } = YY;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: QY
          })
        })), wQ.n.subscribe("purchaseEnded", (YY => {
          let {
            outcome: QY
          } = YY;
          this.replay.capture("purchase_ended", {
            outcome: QY
          })
        })), wQ.n.subscribe("adRequested", (YY => {
          let {
            adKind: QY,
            provider: bY
          } = YY;
          this.adRequest = {
            adKind: QY,
            provider: bY,
            atMs: performance.now()
          }
        })), wQ.n.subscribe("appManagerUpdated|soundOnFromAd", (YY => {
          YY && null !== this.playingAd ? this.onAdFinished() : YY || null !== this.playingAd || this.onAdStarted()
        })), wQ.n.subscribe("appManagerUpdated|clientEscMenuOptions", (YY => {
          jQ.d.isApplyingDefaults ? this.settings = YY : this.onSettingsChanged(YY)
        }))
      }
      onAdStarted() {
        var YY, QY;
        const bY = performance.now(),
          lY = null !== this.adRequest && bY - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (YY = null === lY || void 0 === lY ? void 0 : lY.adKind) && void 0 !== YY ? YY : "unknown",
          provider: null !== (QY = null === lY || void 0 === lY ? void 0 : lY.provider) && void 0 !== QY ? QY : null,
          startedAtMs: bY
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, bY))
      }
      onAdFinished() {
        const YY = performance.now(),
          QY = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(YY), this.replay.capture("ad_finished", {
          ...this.adProperties(QY, YY),
          ad_ms: Math.round(YY - QY.startedAtMs)
        })
      }
      adProperties(YY, QY) {
        return {
          ad_kind: YY.ad_kind,
          provider: YY.provider,
          minutes_since_page_load: Math.floor(QY / 6e4),
          in_game: "inGame" === jQ.d.get("gameState")
        }
      }
      onSettingsChanged(YY) {
        Object.assign(this.pendingSettings, function(YY, QY) {
          const bY = {};
          for (const lY of Object.keys(QY)) YY[lY] !== QY[lY] && (bY[lY] = QY[lY]);
          return bY
        }(this.settings, YY)), this.settings = YY, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function xb(YY) {
      switch ((0, AQ.m)(YY)) {
        case LQ.d.DISCORD_GUILD:
          return "discord_guild";
        case LQ.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, AQ.B)(YY) ? "public" : "private"
      }
    }
    class Kb {
      constructor(YY) {
        this.replay = YY, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new ob(YY), this.leaves = new lb({
          capture: (QY, bY, lY) => {
            void 0 === lY ? YY.capture(QY, bY) : YY.captureAt(QY, bY, lY)
          },
          captureOnExit: (QY, bY, lY) => {
            YY.captureOnExit(QY, bY, lY)
          },
          onGameQuit: YY => {
            let {
              reasons: QY,
              properties: bY
            } = YY;
            const lY = bY.game_name_with_variation;
            wQ.n.Rp("sessionReplayGameQuit", {
              reasons: QY,
              gameName: "string" === typeof lY ? lY : null
            })
          },
          isMenuOpen: uQ.w,
          isJoinAbandoned: iQ.g,
          now: () => performance.now()
        }), this.joinLoad = new Vb(YY, this.leaves.quitContext), this.flows = function(YY, QY) {
          return new SQ(YY, QY, {
            now: () => performance.now(),
            isTouchScreen: () => jQ.d.get("isTouchScreen"),
            getInputDevice: () => jQ.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: YY => {
              wQ.n.Rp("sessionReplayStayProgress", YY)
            }
          })
        }(YY, this.leaves.quitContext), this.health = new EQ(YY, this.leaves.quitContext, this.flows)
      }
      start() {
        const YY = (0, OQ.b)(),
          QY = new vb(this.replay);
        null !== YY && QY.start(YY), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const bY = jQ.d.get("gameState");
        "inGame" === bY ? this.joinConnectedGame() : "loadingScreen" !== bY && "findingLobby" !== bY || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Fb(this.replay, this.leaves.quitContext).start(), new Zb(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, gQ.Q)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.eD()
        }), 1e3), window.addEventListener("pagehide", (() => {
          QY.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (YY => {
          YY.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const YY = YY => {
          var QY, bY;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(YY.timeStamp), this.flows.input();
          const lY = null !== (QY = null === (bY = this.flows.stay) || void 0 === bY ? void 0 : bY.playableAtMs) && void 0 !== QY ? QY : null;
          this.pageEvents.firstInGameInputSent || null === lY || this.pageEvents.onFirstInGameInput(YY.type, lY)
        };
        for (const QY of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(QY, YY, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        wQ.n.subscribe("joinedGame", (YY => {
          let {
            gameNameWithVariation: QY,
            lobbyName: bY
          } = YY;
          (0, iQ.g)() || this.onJoinedGame(QY, bY)
        })), wQ.n.subscribe("leaveGame", (() => {
          var YY, QY;
          const bY = null !== (YY = null === (QY = this.flows.stay) || void 0 === QY ? void 0 : QY.name) && void 0 !== YY ? YY : null;
          this.onLeftGame(), this.leaves.gameLeft(bY)
        })), wQ.n.subscribe("replayViewer|replayLoaded", (() => {
          const YY = this.flows.stay;
          null !== YY && (this.onLeftGame(), this.leaves.gameReplayOpened(YY.name))
        })), wQ.n.subscribe("matchmakeAndPlayStepCompleted", (YY => {
          let {
            step: QY
          } = YY;
          this.joinLoad.stepCompleted(QY)
        })), wQ.n.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), wQ.n.subscribe("joinFailed", (YY => {
          let {
            step: QY,
            severity: bY
          } = YY;
          this.leaves.joinFailed({
            step: QY,
            severity: bY,
            game_name_with_variation: (0, dQ.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), wQ.n.subscribe("kickedForAfk", (() => {
          var YY, QY;
          this.leaves.kickedForAfk(null !== (YY = null === (QY = this.flows.stay) || void 0 === QY ? void 0 : QY.name) && void 0 !== YY ? YY : null)
        })), wQ.n.subscribe("unwantedLeftGame", (YY => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: YY.reason,
            can_reconnect: YY.canReconnect,
            automatically_reconnect: YY.automaticallyReconnect,
            requires_refresh: YY.requiresRefresh
          })
        })), wQ.n.subscribe("appManagerUpdated|gameState", (YY => {
          "loadingScreen" === YY ? this.leaves.joinStarted() : "findingLobby" === YY ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: jQ.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === YY ? this.onPlayable() : "landingPage" === YY && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), wQ.n.subscribe("appManagerUpdated|gameEntrySource", (YY => {
          "autoReconnect" !== YY && "manualReconnect" !== YY || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === YY
          })
        })), wQ.n.subscribe("sessionReplayPlayerKill", (YY => {
          let {
            killstreak: QY
          } = YY;
          this.replay.capture("player_kill", {
            killstreak: QY
          })
        }))
      }
      onPlayable() {
        (0, iQ.g)() || (0, dQ.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, dQ.g)()) return;
        const {
          gameNameWithVariation: YY,
          lobbyName: QY
        } = (0, dQ.e)();
        null !== YY && null !== QY ? this.onJoinedGame(YY, QY) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(YY, QY) {
        this.replay.takeFullSnapshot();
        const bY = (0, AQ.B)(QY),
          lY = jQ.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, YY, "autoReconnect" === lY || "manualReconnect" === lY), "inGame" === jQ.d.get("gameState") && this.flows.gamePlayable();
        const HY = zQ.clientSidePartyStateManager.getPartyInformation(),
          vY = {
            game_name: (0, mQ.Wb)(YY),
            game_name_with_variation: YY,
            game_number: this.gamesJoined,
            game_analytics_id: (0, PQ.i)(YY, bY),
            is_custom_game: (0, rQ.m)(YY),
            lobby_type: xb(QY),
            in_party: null !== HY,
            party_size: null === HY ? 0 : HY.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(YY, vY), this.replay.capture("game_joined", {
          ...vY,
          entry_source: lY
        }), this.replay.capture("$screen", {
          $screen_name: vY.is_custom_game ? `custom: ${vY.game_analytics_id}` : vY.game_name
        }), this.subscribeToDeaths(YY)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const YY = this.flows.stay;
        null !== YY && (this.replay.capture("game_left", {
          game_name_with_variation: YY.name,
          duration_ms: Date.now() - YY.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(YY) {
        this.unsubscribeDeaths();
        let QY = !0;
        this.unsubscribeDeaths = cQ.gameBridge.subscribe("localPlayerAliveSet", (bY => {
          const HY = QY && !bY;
          if (QY = bY, HY) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [QY, bY, HY] = cQ.gameBridge.lookup("localPos", null), vY = {
              x: Math.round(QY),
              y: Math.round(bY),
              z: Math.round(HY)
            }, qY = this.flows.stay, BY = null === qY ? {} : {
              death_number: ++qY.deaths,
              seconds_since_join: Math.round((Date.now() - qY.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...vY,
              game_name_with_variation: YY,
              ...BY
            }), this.replay.addReplayMarker(lY.o.death, vY)
          }
        }))
      }
      eD() {
        this.health.attachToRender();
        const YY = performance.now(),
          QY = YY - this.lastTickMs,
          bY = QY <= 5e3,
          HY = this.flows.stay;
        if (null !== HY && null !== HY.playableAtMs && !document.hidden && bY && HY.visiblePlayedMs < 6e4 && (HY.visiblePlayedMs += QY, HY.visiblePlayedMs >= 6e4)) {
          const QY = Math.round(YY);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: HY.name,
            ms_since_page_load: QY,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: QY
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.AZ();
        const vY = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(vY && bY && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / QY : null);
        const qY = vY ? (0, hQ.f)() : null;
        var BY;
        (null !== qY && this.replay.addPingSample(qY), this.framesThisTick = 0, this.lastTickMs = YY, this.ticks++, this.ticks % 2 === 0) && (vY && (this.inputSinceActiveMarker || !0 === (null === (BY = (0, OQ.b)()) || void 0 === BY ? void 0 : BY.isHeld())) && this.replay.addReplayMarker(lY.o.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var eb = bY(42107),
      Db = bY(1538),
      Gb = bY(1521),
      Ab = bY(42116),
      Lb = bY(42191);

    function mb(YY) {
      return YY.map((YY => {
        let {
          event: QY
        } = YY;
        return QY.uuid
      }))
    }

    function Pb(YY) {
      return YY.length + 64
    }
    async function rb() {
      return new Response("{}")
    }

    function jb(YY, QY, bY, lY) {
      return Ab.f.fetch(YY, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: QY,
        signal: (0, Db.q)(3e4)
      }, bY, void 0, lY)
    }
    class cb {
      constructor(YY) {
        var QY, bY, lY, HY;
        let vY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = YY, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (QY = vY.url) && void 0 !== QY ? QY : `${Gb.clientSideServerUrls.indexUrl}${eb.m}`, this.post = null !== (bY = vY.post) && void 0 !== bY ? bY : jb, this.isHidden = null !== (lY = vY.isHidden) && void 0 !== lY ? lY : () => "hidden" === document.visibilityState, this.journal = null !== (HY = vY.journal) && void 0 !== HY ? HY : null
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
      add(YY) {
        var QY;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const bY = function(YY) {
            const QY = {
              ...YY.properties
            };
            return void 0 !== YY.$set && (QY.$set = {
              ...YY.properties.$set,
              ...YY.$set
            }), void 0 !== YY.$set_once && (QY.$set_once = {
              ...YY.$set_once,
              ...YY.properties.$set_once
            }), void 0 !== YY.$unset && (QY.$unset = YY.$unset), {
              uuid: YY.uuid,
              event: YY.event,
              timestampMs: YY.timestamp.getTime(),
              properties: JSON.stringify(QY)
            }
          }(YY),
          lY = (0, Ab.g)(JSON.stringify(bY));
        bY.properties.length > eb.l || bY.event.length > eb.i || Pb(this.uploadToken) + lY > eb.c ? console.warn(`Session replay timeline event ${bY.event.slice(0,eb.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: bY,
          bytes: lY,
          attempts: 0
        }), null === (QY = this.journal) || void 0 === QY || QY.timelineQueued(bY), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((YY, QY) => YY.event.timestampMs - QY.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const YY = this.takeBatch();
          this.refusedTokens.has(YY.uploadToken) ? this.settle(YY, YY.events) : this.send(YY, this.unloading || this.isHidden())
        }
      }
      settle(YY, QY) {
        var bY;
        YY.journalled && QY.length > 0 && (null === (bY = this.journal) || void 0 === bY || bY.timelineSettled(mb(QY)))
      }
      rejournal(YY, QY) {
        if (!YY.journalled) {
          YY.journalled = !0;
          for (const {
              event: YY
            }
            of QY) {
            var bY;
            null === (bY = this.journal) || void 0 === bY || bY.timelineQueued(YY)
          }
        }
      }
      trimToCap() {
        var YY;
        let QY = this.retries.length + this.queue.length - 1e3;
        if (QY <= 0) return void(this.overflowWarned = !1);
        const bY = Math.min(QY, this.retries.length),
          lY = this.retries.splice(0, bY);
        QY -= bY, lY.push(...this.queue.splice(0, QY)), null === (YY = this.journal) || void 0 === YY || YY.timelineSettled(mb(lY)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const YY = this.queue.shift(),
          QY = [YY];
        let bY = Pb(YY.uploadToken) + YY.bytes;
        for (; this.queue.length > 0 && QY.length < eb.g && this.queue[0].uploadToken === YY.uploadToken && bY + this.queue[0].bytes <= 32768;) {
          const YY = this.queue.shift();
          QY.push(YY), bY += YY.bytes
        }
        return {
          uploadToken: YY.uploadToken,
          events: QY,
          journalled: !0
        }
      }
      async send(YY, QY) {
        const bY = await this.sendOnce(YY, QY ? QY => {
          QY ? (this.settle(YY, YY.events), YY.journalled = !1) : this.rejournal(YY, YY.events)
        } : void 0);
        if ("refused" === bY && this.refusedTokens.add(YY.uploadToken), "retryLater" !== bY) return void this.settle(YY, YY.events);
        const lY = [],
          HY = [];
        for (const vY of YY.events)(++vY.attempts < 3 ? lY : HY).push(vY);
        HY.length > 0 && (this.settle(YY, HY), console.error(`Session replay timeline: dropped ${HY.length} events after 3 attempts.`)), this.rejournal(YY, lY), this.retries.push(...lY), this.trimToCap()
      }
      async sendOnce(YY, QY) {
        const bY = {
            uploadToken: YY.uploadToken,
            sentAtMs: Date.now(),
            events: YY.events.map((YY => YY.event))
          },
          lY = JSON.stringify(bY);
        let HY, vY;
        try {
          HY = await this.post(this.url, lY, (0, Ab.g)(lY), QY), vY = await (0, Lb.c)(HY)
        } catch (qY) {
          return console.warn("Session replay timeline upload failed.", qY), "retryLater"
        }
        return "dropped" === vY.outcome ? console.error(`Session replay timeline upload failed with ${HY.status}; dropped ${YY.events.length} events.`) : "refused" === vY.outcome && console.warn(`Session replay timeline refused: ${vY.reason}; dropping this recording's events.`), vY.outcome
      }
    }
    var hb = bY(42085),
      wb = bY(6971),
      db = bY(1644);
    class gb {
      constructor(YY) {
        var QY;
        this.tags = new GQ, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new qY(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: bY
        } = YY;
        this.onDomBatch = YY.onDomBatch;
        const BY = null !== YY.onDomBatch;
        BY && this.patchRecorder(), this.timeline = new cb(bY.uploadToken, YY.dryRun ? {
            post: rb
          } : {
            journal: YY.timelineJournal
          }), this.timeline.start(),
          function(YY) {
            const QY = {
                supportedCompression: [HY.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              bY = window;
            bY._POSTHOG_REMOTE_CONFIG = {
              ...bY._POSTHOG_REMOTE_CONFIG,
              [YY]: {
                config: QY
              }
            }
          }(YY.posthog.projectApiKey), HY.e.init(YY.posthog.projectApiKey, tY({
            apiHost: YY.posthog.apiHost,
            recordingId: bY.recordingId,
            recordDom: BY,
            ownOrigins: [window.location.origin, new URL(Gb.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: bY.anonymised,
            showsChat: (0, lY.G)(bY),
            allowAutomatedBrowsers: (0, wb.c)((0, wb.h)(), !1),
            onTimelineEvent: YY => {
              this.timeline.add(YY), "$pageview" === YY.event && YY.properties.$current_url && this.addReplayMarker("$pageview", {
                href: YY.properties.$current_url
              })
            },
            onDomBatch: YY => {
              this.takeDomBatch(YY)
            }
          })), BY && HY.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = bY.recordingId, HY.e.onSessionId((YY => {
            YY !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${YY} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(YY, QY) {
            const {
              recording: bY
            } = YY, lY = {
              ...bY.tags,
              site_used: yQ.siteUsed,
              subsite_used: null !== yQ.subsiteUsed && void 0 !== yQ.subsiteUsed ? yQ.subsiteUsed : "",
              is_iframed: yQ.isIframed,
              entry_path: location.pathname,
              ...pQ(),
              ...fQ(bY, QY),
              client_build: VQ.e
            };
            HY.e.register(lY), null !== YY.videoStatus && HY.e.register({
              replay_video_status: YY.videoStatus
            }), HY.e.setPersonProperties(lY, {
              ...CQ("initial_", lY),
              ...ZQ(bY)
            })
          }(YY, BY), new BQ(this).start(),
          function(YY) {
            if (YY) return;
            const QY = YY => {
                HY.e.register({
                  replay_visit_key: (0, FQ.e)(YY)
                })
              },
              bY = (0, oQ.peekVisitSessionId)();
            null !== bY && QY(bY), (0, oQ.onVisitStarted)(QY)
          }(bY.anonymised), this.fpsMonitor = new vY.b({
            onEpisodeStarted: YY => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(YY)
              }), wQ.n.Rp("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: YY => {
              this.capture("low_fps_episode", {
                duration_ms: YY.durationMs,
                min_fps: YY.minFps,
                avg_fps: YY.avgFps
              }), wQ.n.Rp("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new eQ({
            dashboardHost: null !== (QY = YY.posthog.dashboardHost) && void 0 !== QY ? QY : YY.posthog.apiHost,
            recordingId: bY.recordingId,
            getSessionId: () => HY.e.get_session_id(),
            domRecorded: BY,
            captureError: (YY, QY) => {
              this.captureClientError("logged", YY, QY)
            }
          }), (0, db.annotateLoggedErrors)(((YY, QY) => this.errorLogLink.annotate(YY, QY))), new Kb(this).start()
      }
      capture(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        HY.e.capture(YY, QY)
      }
      captureAt(YY, QY, bY) {
        HY.e.capture(YY, QY, {
          timestamp: new Date(bY)
        })
      }
      captureOnExit(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        HY.e.capture(YY, QY, {
          timestamp: new Date(bY)
        })
      }
      captureClientError(YY, QY, bY) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: YY,
          message: DY(QY).slice(0, 300),
          source: null,
          error_name: null,
          ...bY
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const YY = performance.now() + 1500,
          QY = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= YY) && clearInterval(QY)
          }), 100)
      }
      setVideoStatus(YY, QY) {
        HY.e.register({
          replay_video_status: YY
        });
        const bY = "stopped_cellular" === YY ? "cellular" : "stopped_error" === YY ? "error" : null;
        null !== bY ? (this.capture("replay_video_stopped", {
          reason: bY,
          detail: null === QY ? null : DY(QY).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: bY
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(YY, QY) {
        this.heldMarkers.add(lY.o.videoPaused, {
          paused: YY,
          grabMs: Math.round(10 * QY) / 10
        })
      }
      stopDomRecording() {
        HY.e.stopSessionRecording(), HY.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), HY.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(YY) {
        null !== this.onDomBatch ? this.onDomBatch(YY) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var YY;
        return !(null === (YY = HY.e.sessionRecording) || void 0 === YY || !YY.started) && (EY().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const YY = EY().rrwebPlugins,
            QY = YY.getRecordConsolePlugin;
          YY.getRecordConsolePlugin = () => QY({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const YY = EY().rrweb.record,
          QY = YY.takeFullSnapshot;
        YY.takeFullSnapshot = YY => {
          QY(YY), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(lY.o.clock, {
          epochMs: (0, hb.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(YY, QY) {
        this.clockMarked && YY % QY !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(YY) {
        var QY, bY;
        let lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || HY.e.sessionRecordingStarted()) && null !== (QY = null === (bY = HY.e.sessionRecording) || void 0 === bY ? void 0 : bY.tryAddCustomEvent(YY, lY)) && void 0 !== QY && QY
      }
      gameJoined(YY, QY) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(QY), HY.e.register(QY), this.firstGameJoined || (this.firstGameJoined = !0, HY.e.setPersonProperties(void 0, {
          first_game_ever: QY.game_name,
          first_game_ever_with_variation: QY.game_name_with_variation,
          first_game_ever_analytics_id: QY.game_analytics_id
        })), this.tags.gameJoined(YY, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(YY) {
        this.tags.setFlag(YY) && this.updateTags()
      }
      addHitch(YY) {
        this.tags.addHitch(YY) && this.updateTags()
      }
      setSessionProperties(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        HY.e.register(YY), QY && HY.e.setPersonProperties(YY)
      }
      addPingSample(YY) {
        this.tags.addPingSample(YY) && this.updateTags()
      }
      addFpsSample(YY) {
        this.fpsMonitor.addSample(YY, Date.now());
        const QY = this.fpsMonitor.getTags();
        null !== QY && (this.tags.setFpsTags(QY), this.updateTags())
      }
      addUnboundKeyPresses(YY) {
        this.tags.addUnboundKeyPresses(YY), this.updateTags()
      }
      setPointerDevice(YY) {
        this.tags.setPointerDevice(YY) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const YY = this.tags.toProperties(),
          QY = JSON.stringify(YY);
        QY !== this.lastTagsJson && (this.lastTagsJson = QY, HY.e.register(YY), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, HY.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const YY of this.gameContextKeys) HY.e.unregister(YY);
        this.gameContextKeys = []
      }
    }
  },
  42085: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    const lY = 20;
    let HY = Date.now() - performance.now();

    function vY() {
      const YY = performance.now(),
        QY = Date.now();
      return Math.abs(QY - (YY + HY)) > lY && (HY = QY - YY), YY + HY
    }
  },
  42116: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      f: () => qY,
      g: () => vY
    });
    var lY = bY(2174);
    const HY = 32768;

    function vY(YY) {
      return (new TextEncoder).encode(YY).byteLength
    }
    const qY = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(YY, QY, bY, HY, vY) {
        if (this.inFlightBytes + bY > 49152) return await fetch(YY, QY);
        this.inFlightBytes += bY, this.countLabel(HY, 1), null === vY || void 0 === vY || vY(!0);
        const qY = () => {
          this.inFlightBytes -= bY, this.countLabel(HY, -1)
        };
        let BY;
        try {
          BY = await fetch(YY, {
            ...QY,
            keepalive: !0
          })
        } catch (yY) {
          var VY;
          if (qY(), null !== (VY = QY.signal) && void 0 !== VY && VY.aborted || (0, lY.e)()) throw yY;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", yY), null === vY || void 0 === vY || vY(!1), await fetch(YY, QY)
        }
        return qY(), BY
      }
      isInFlight(YY) {
        var QY;
        return (null !== (QY = this.inFlightLabels.get(YY)) && void 0 !== QY ? QY : 0) > 0
      }
      sendBeacon(YY, QY) {
        const bY = vY(QY);
        return !(this.inFlightBytes + bY > 57344) && this.beaconSent(navigator.sendBeacon(YY, new Blob([QY], {
          type: "text/plain"
        })), bY)
      }
      sendUploadBeacon(YY, QY, bY) {
        return !(this.inFlightBytes + bY > 40960) && this.beaconSent(navigator.sendBeacon(YY, QY), bY)
      }
      countLabel(YY, QY) {
        var bY;
        void 0 !== YY && this.inFlightLabels.set(YY, (null !== (bY = this.inFlightLabels.get(YY)) && void 0 !== bY ? bY : 0) + QY)
      }
      beaconSent(YY, QY) {
        return YY && (this.inFlightBytes += QY, setTimeout((() => {
          this.inFlightBytes -= QY
        }), 1e4)), YY
      }
    }
  },
  42191: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      c: () => BY,
      d: () => qY
    });
    var lY = bY(42116),
      HY = bY(1538);
    const vY = 3e4;

    function qY(YY, QY, bY, HY) {
      const vY = (0, lY.g)(JSON.stringify({
          uploadToken: YY,
          sentAtMs: HY,
          events: []
        })),
        qY = [];
      let BY = [],
        VY = vY;
      for (const yY of QY) {
        const QY = (0, lY.g)(JSON.stringify(yY)) + 1;
        BY.length > 0 && (BY.length >= bY.maxEvents || VY + QY > bY.maxBodyBytes) && (qY.push({
          uploadToken: YY,
          sentAtMs: HY,
          events: BY
        }), BY = [], VY = vY), BY.push(yY), VY += QY
      }
      return BY.length > 0 && qY.push({
        uploadToken: YY,
        sentAtMs: HY,
        events: BY
      }), qY
    }
    async function BY(YY) {
      if (!YY.ok) return {
        outcome: 408 === YY.status || 429 === YY.status || YY.status >= 500 ? "retryLater" : "dropped"
      };
      const QY = await YY.json();
      return "rejected" in QY ? {
        outcome: QY.retryable ? "retryLater" : "refused",
        reason: QY.reason
      } : {
        outcome: "sent"
      }
    }
    async function VY(YY, QY, bY) {
      const lY = (0, HY.q)(vY);
      try {
        const vY = await fetch(YY, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(QY),
            signal: void 0 === bY ? lY : (0, HY.i)([lY, bY])
          }),
          {
            outcome: qY,
            reason: VY
          } = await BY(vY);
        return "refused" === qY || "dropped" === qY ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==VY&&void 0!==VY?VY:vY.status}`), qY) : "sent" === qY ? "uploaded" : "retryLater"
      } catch (qY) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", qY), "retryLater"
      }
    }
  },
  9540: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    let lY = null;

    function HY() {
      return lY ??= (async () => {
        try {
          const YY = navigator.userAgentData;
          return void 0 === YY ? "none (the browser has none)" : await YY.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (YY) {
          return `failed (${String(YY)})`
        }
      })(), lY
    }
  },
  42107: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      g: () => vY,
      i: () => qY,
      l: () => BY,
      m: () => lY
    });
    const lY = "/index/replay/timeline",
      HY = 102400,
      vY = 100,
      qY = 64,
      BY = 32768
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);