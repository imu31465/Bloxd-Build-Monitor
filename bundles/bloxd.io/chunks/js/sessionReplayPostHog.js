export const id = 69;
export const ids = [69];
export const modules = {
  9284: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => hO,
      i: () => dO,
      j: () => nO,
      m: () => BO
    });
    var kO = EO(975);
    const LO = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      zO = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function nO(OO) {
      if ("ios" === OO.os) return function(OO) {
        if (null !== OO.appIosVersion) return {
          version: OO.appIosVersion,
          source: "ios_app"
        };
        const yO = (0, kO.g)(OO.userAgent);
        if (null !== yO) return {
          version: yO,
          source: "in_app_browser"
        };
        const {
          browser: EO,
          os: LO
        } = OO.agent;
        if ("Safari" === EO.name && EO.version) return {
          version: EO.version,
          source: "safari"
        };
        const zO = LO.version;
        if ("iOS" !== LO.name || !zO) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [nO, dO = 0] = zO.split(".").map(Number);
        return nO < 18 || 18 === nO && dO < 6 ? {
          version: zO,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${zO}, frozen from iOS 26`
        }
      }(OO);
      const yO = OO.hintsPlatformVersion;
      if (yO) return {
        version: yO,
        source: "client_hints"
      };
      const EO = OO.agent.os.version;
      return EO ? {
        version: EO,
        source: LO.has(EO) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function dO(OO) {
      const yO = nO(OO);
      if ("none" === yO.source) return yO.why ? `? (${yO.why})` : "?";
      const EO = "client_hints" === yO.source && "windows" === OO.os ? `${BO(yO.version)}, ` : "";
      return `${yO.version} (${EO}${zO[yO.source]})`
    }

    function BO(OO) {
      const yO = parseInt(OO, 10);
      return yO >= 13 ? "Windows 11" : yO >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function HO(OO) {
      var yO;
      return (null !== (yO = OO.fullVersionList) && void 0 !== yO ? yO : []).filter((OO => {
        let {
          brand: yO
        } = OO;
        return !/not.a.brand/i.test(yO)
      }))
    }

    function QO(OO) {
      var yO;
      const EO = HO(OO),
        kO = null !== (yO = EO.find((OO => {
          let {
            brand: yO
          } = OO;
          return "Chromium" !== yO
        }))) && void 0 !== yO ? yO : EO[0];
      return null !== kO && void 0 !== kO ? kO : null
    }

    function hO(OO) {
      const yO = HO(OO).map((OO => {
        let {
          brand: yO,
          version: EO
        } = OO;
        return `${yO} ${EO}`
      }));
      return `${OO.platform} ${OO.platformVersion||"?"}, ${yO.join(", ")||"?"}, ${OO.architecture||"?"} ${OO.bitness||"?"}-bit, model ${OO.model||"?"}, mobile ${OO.mobile}`
    }
  },
  41823: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      ReplayPostHog: () => sE
    });
    var kO = EO(5292),
      LO = EO(41828),
      zO = EO(41814);
    class nO {
      constructor(OO) {
        this.replay = OO, this.unsent = []
      }
      add(OO, yO) {
        this.unsent.push({
          tag: OO,
          payload: yO
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const dO = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      BO = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      HO = "redacted",
      QO = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      hO = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      VO = /\/play\//i,
      tO = /lobby|party/i;

    function gO(OO) {
      try {
        return decodeURIComponent(OO)
      } catch {
        return null
      }
    }

    function wO(OO) {
      const yO = OO.includes("%") ? gO(OO) : null;
      if (null === yO || yO === OO) return OO;
      let EO = bO(`?${yO}`).slice(1);
      return EO === yO && (EO = wO(yO)), EO === yO ? OO : encodeURIComponent(EO)
    }

    function bO(OO) {
      return OO.includes("=") || VO.test(OO) ? OO.replace(QO, ((OO, yO, EO, kO) => {
        var LO;
        const zO = (null !== (LO = gO(EO)) && void 0 !== LO ? LO : EO).toLowerCase();
        if (dO.has(zO)) return `${yO}${EO}=${HO}`;
        if (BO.has(zO) && "" !== kO) return `${yO}${EO}=<masked>`;
        const nO = wO(kO);
        return nO === kO ? OO : `${yO}${EO}=${nO}`
      })).replace(hO, `$1${HO}`) : OO
    }
    const DO = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function UO(OO, yO) {
      return DO.has(OO.toLowerCase()) ? bO(yO) : yO
    }

    function RO(OO) {
      return tO.test(OO) ? HO : bO(OO)
    }

    function KO(OO) {
      if (OO)
        for (const [yO, EO] of Object.entries(OO)) "string" === typeof EO && (OO[yO] = bO(EO))
    }

    function cO(OO) {
      var yO;
      Array.isArray(OO.payload) && (OO.payload = (yO = OO.payload).some((OO => "string" === typeof OO && tO.test(OO))) ? [JSON.stringify(HO)] : yO.map((OO => "string" === typeof OO ? bO(OO) : OO))), Array.isArray(OO.trace) && (OO.trace = OO.trace.map((OO => "string" === typeof OO ? bO(OO) : OO)))
    }

    function FO(OO) {
      if (null === OO) return null;
      const yO = OO.properties.$snapshot_data;
      return KO(OO.properties), KO(OO.properties.$set), KO(OO.properties.$set_once), KO(OO.$set), KO(OO.$set_once),
        function(OO) {
          if (Array.isArray(OO))
            for (const yO of OO) {
              const OO = null === yO || void 0 === yO ? void 0 : yO.data;
              if (!OO || "object" !== typeof OO) continue;
              "string" === typeof OO.href && (OO.href = bO(OO.href));
              const EO = OO.payload;
              EO && "object" === typeof EO && (yO.type === kO.e.Plugin && "string" === typeof OO.plugin && OO.plugin.includes("console") ? cO(EO) : KO(EO))
            }
        }(yO), OO
    }
    const fO = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      GO = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ZO = new Set(["data-pad-key", "data-pad-repeat"]),
      vO = new Set(["href", "src", "srcset", "xlink:href"]),
      JO = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      pO = "img, picture, video";

    function mO(OO, yO, EO) {
      const kO = OO.toLowerCase();
      return "style" === kO ? yO.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : vO.has(kO) && "A" !== EO.tagName ? UO(OO, yO) : fO.has(kO) || GO.has(kO) || kO.startsWith("data-pad-") && !ZO.has(kO) ? yO : yO.replace(/\S/g, "*")
    }

    function jO(OO) {
      if (!/^(https?:\/\/|\/)/i.test(OO)) return OO;
      let yO;
      try {
        yO = new URL(OO, "https://bloxd.invalid")
      } catch {
        return OO
      }
      const [EO = "", ...kO] = yO.pathname.split("/").slice(1), LO = `/${EO}${kO.some((OO=>""!==OO))?"/*":""}`;
      return OO.startsWith("/") ? LO : `${yO.origin}${LO}`
    }

    function sO(OO) {
      if (OO)
        for (const [yO, EO] of Object.entries(OO)) JO.has(yO) ? delete OO[yO] : "string" === typeof EO && (OO[yO] = jO(EO))
    }

    function oO(OO) {
      ! function(OO) {
        if (Array.isArray(OO))
          for (const yO of OO) {
            const OO = null === yO || void 0 === yO ? void 0 : yO.data;
            OO && "object" === typeof OO && ("string" === typeof OO.href && (OO.href = jO(OO.href)), OO.payload && "object" === typeof OO.payload && sO(OO.payload))
          }
      }(OO.properties.$snapshot_data), sO(OO.properties), "$screen" === OO.event && String(OO.properties.$screen_name).startsWith("custom: ") && (OO.properties.$screen_name = `custom: ${String(OO.properties.game_analytics_id)}`), sO(OO.properties.$set), sO(OO.properties.$set_once), sO(OO.$set), sO(OO.$set_once)
    }
    const iO = kO.g.map((OO => `.${OO}`)).join(", "),
      lO = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      TO = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function uO(OO, yO) {
      return null !== yO && void 0 !== yO && yO.closest(iO) ? OO : OO.replace(/\S/g, "*")
    }

    function qO(OO) {
      const yO = function(OO) {
        return OO.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...lO, pO].join(", "),
            maskTextSelector: "*",
            maskTextFn: OO.showsChat ? uO : null,
            maskAttributeFn: mO
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...lO, (yO = OO.ownOrigins, `img[src^="http"]${yO.map((OO=>`:not([src^="${OO}/"])`)).join("")}`)].join(", "),
            maskTextSelector: OO.showsChat ? TO : `${TO}, ${iO}`,
            maskAttributeFn: UO
          }
        };
        var yO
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
        custom_personal_data_properties: [...BO],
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
        enable_recording_console_log: yO.enable_recording_console_log,
        before_send: yO => {
          const EO = FO(yO);
          return null === EO || (OO.anonymised && oO(EO), "$snapshot" === EO.event ? function(OO, yO) {
            const {
              $snapshot_data: EO,
              $window_id: kO
            } = OO.properties;
            try {
              yO({
                windowId: kO,
                events: EO
              })
            } catch (LO) {
              console.error("Session replay couldn't take a page recording batch.", LO)
            }
          }(EO, OO.onDomBatch) : OO.onTimelineEvent(EO)), null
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
          ...yO.session_recording
        }
      }
    }

    function xO() {
      return window.__PosthogExtensions__
    }
    var NO = EO(5531),
      IO = EO(6336),
      YO = EO(5493),
      XO = EO(846),
      aO = EO(849),
      CO = EO(5519),
      PO = EO(2096),
      rO = EO(9284),
      WO = EO(9281),
      AO = EO(92),
      eO = EO(874),
      SO = EO(986),
      MO = EO(877),
      Oy = EO(6368);
    const yy = /^\d{1,10}$/,
      Ey = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function ky(OO) {
      return Object.fromEntries(OO.filter((OO => null !== OO[1] && "" !== OO[1])))
    }

    function Ly() {
      var OO;
      const yO = (0, eO.b)();
      return ky([
        ["device_pixel_ratio", Math.round(100 * (0, MO.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (OO = ["rec2020", "p3"].find((OO => matchMedia(`(color-gamut: ${OO})`).matches))) && void 0 !== OO ? OO : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, AO.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === yO ? null : yO]
      ])
    }

    function zy() {
      const OO = (0, AO.getGpuVendor)();
      return ky([
        ["gpu_vendor", OO],
        ["gpu_family", (0, aO.p)()],
        ["gpu_class", (0, XO.n)(OO)],
        ["gpu_model", (0, aO.t)()]
      ])
    }

    function ny(OO) {
      return void 0 !== OO && Ey.test(OO) ? OO : null
    }
    class dy {
      constructor(OO) {
        this.replay = OO, this.refreshHz = null
      }
      start() {
        Promise.all([(0, WO.c)(), (0, Oy.x)()]).then((OO => {
          let [yO] = OO;
          this.tag(function(OO) {
            var yO, EO;
            const kO = (0, AO.getOperatingSystem)(),
              LO = ny(null === OO || void 0 === OO ? void 0 : OO.platformVersion),
              zO = null === OO ? null : (0, rO.d)(OO),
              nO = ny(null === zO || void 0 === zO ? void 0 : zO.version),
              dO = (0, rO.j)({
                os: kO,
                userAgent: navigator.userAgent,
                agent: (0, AO.getUserAgentDetails)(),
                appIosVersion: SO.h,
                hintsPlatformVersion: null !== LO && void 0 !== LO ? LO : void 0
              }),
              BO = "none" === dO.source || "frozen_user_agent" === dO.source ? null : dO;
            return ky([
              ["android_model", (0, Oy.c)()],
              ["cpu_architecture", (0, Oy.k)()],
              ["os_bitness", "32" === (null === OO || void 0 === OO ? void 0 : OO.bitness) || "64" === (null === OO || void 0 === OO ? void 0 : OO.bitness) ? OO.bitness : null],
              ["browser_full_version", null !== zO && null !== nO ? `${zO.brand.slice(0,40)} ${nO}` : null],
              ["real_os_version", null !== (yO = null === BO || void 0 === BO ? void 0 : BO.version) && void 0 !== yO ? yO : null],
              ["real_os_version_source", null !== (EO = null === BO || void 0 === BO ? void 0 : BO.source) && void 0 !== EO ? EO : null],
              ["windows_release", "windows" === kO && null !== LO ? (0, rO.m)(LO) : null]
            ])
          }("string" === typeof yO ? null : yO))
        })), PO.appBridge.ready.then((() => {
          this.tag(function() {
            var OO, yO;
            const EO = null !== (OO = null === (yO = PO.appBridge.appHello) || void 0 === yO ? void 0 : yO.build) && void 0 !== OO ? OO : "";
            return ky([
              ["app_version", (0, IO.c)()],
              ["app_build", yy.test(EO) ? EO : null]
            ])
          }())
        })), (0, CO.n)((OO => {
          this.onAnalyticsUpdate(OO)
        }))
      }
      onAnalyticsUpdate(OO) {
        const yO = (0, NO.g)(OO, "fH");
        if (void 0 === yO) return;
        const EO = Math.round(yO);
        EO !== this.refreshHz && (this.refreshHz = EO, this.tag(ky([
          ["refresh_hz", EO],
          ["refresh_hz_band", (0, YO.o)(EO)]
        ])))
      }
      tag(OO) {
        Object.keys(OO).length > 0 && this.replay.setSessionProperties(OO)
      }
    }
    var By = EO(696),
      Hy = EO(741);

    function Qy() {
      var OO;
      const yO = navigator,
        EO = new Date;
      return {
        local_hour: EO.getHours(),
        local_weekday: EO.getDay(),
        ...yO.hardwareConcurrency ? {
          cpu_cores: yO.hardwareConcurrency
        } : {},
        ...yO.deviceMemory ? {
          device_memory_gb: yO.deviceMemory
        } : {},
        ...null !== (OO = yO.connection) && void 0 !== OO && OO.effectiveType ? {
          network_type: yO.connection.effectiveType
        } : {},
        ...Ly()
      }
    }

    function hy(OO) {
      var yO;
      const EO = OO.tags;
      return {
        panel_entry_reason: null !== (yO = EO.recording_reason) && void 0 !== yO ? yO : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === EO.sample_rate ? {} : {
          panel_entry_sample_rate: EO.sample_rate
        }
      }
    }

    function Vy(OO, yO) {
      return {
        recording_id: OO.recordingId,
        recording_scopes: OO.scopes.join(","),
        dom_recorded: yO
      }
    }

    function ty(OO, yO) {
      const EO = {};
      for (const [kO, LO] of Object.entries(yO)) EO[`${OO}${kO}`] = LO;
      return EO
    }
    var gy = EO(1136),
      wy = EO(6795);
    class by {
      constructor(OO) {
        this.options = OO, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(OO, yO) {
        this.evictExpired(OO, yO);
        let EO = this.buckets.get(OO);
        var kO, LO;
        (void 0 === EO || yO - EO.startMs >= this.options.windowMs) && (EO = {
          startMs: yO,
          count: 0,
          suppressed: null !== (kO = null === (LO = EO) || void 0 === LO ? void 0 : LO.suppressed) && void 0 !== kO ? kO : 0
        }, this.buckets.set(OO, EO));
        if (EO.count >= this.options.maxPerWindow) return EO.suppressed++, null;
        EO.count++;
        const zO = EO.suppressed;
        return EO.suppressed = 0, zO
      }
      evictExpired(OO, yO) {
        if (!(yO - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = yO;
          for (const [EO, kO] of this.buckets) {
            const LO = (yO - kO.startMs) / this.options.windowMs;
            EO !== OO && LO >= (0 === kO.suppressed ? 1 : 10) && this.buckets.delete(EO)
          }
        }
      }
    }

    function Dy(OO, yO, EO) {
      const kO = new URL(OO);
      return kO.pathname = `${kO.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(yO)}`, kO.searchParams.set("timestamp", String(Math.round(EO - 5e3))), kO.toString()
    }
    class Uy {
      constructor(OO) {
        this.options = OO, this.throttle = new by({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(OO, yO) {
        const EO = Date.now(),
          kO = this.throttle.allow("logged", EO);
        var LO;
        null !== kO && this.options.captureError(OO.message || OO.name, {
          error_name: OO.name || null,
          error_fingerprint: null !== (LO = yO.fingerprint) && void 0 !== LO ? LO : null,
          suppressed_since_last: kO
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Dy(this.options.dashboardHost, this.options.getSessionId(), EO)
          } : {}
        }
      }
    }

    function Ry(OO) {
      return OO < 50 ? "<50" : OO < 100 ? "50-100" : OO < 200 ? "100-200" : OO < 400 ? "200-400" : "400+"
    }
    class Ky {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(OO, yO) {
        this.gamesJoined.includes(OO) || this.gamesJoined.push(OO), null === this.firstGame && (this.firstGame = {
          joinedAtMs: yO,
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
        const yO = this.pingTags();
        this.pingSumMs += OO, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, OO);
        const EO = this.pingTags();
        return (null === yO || void 0 === yO ? void 0 : yO.ping_avg_bucket) !== (null === EO || void 0 === EO ? void 0 : EO.ping_avg_bucket) || (null === yO || void 0 === yO ? void 0 : yO.ping_max_bucket) !== (null === EO || void 0 === EO ? void 0 : EO.ping_max_bucket)
      }
      addUnboundKeyPresses(OO) {
        for (const [EO, kO] of OO) {
          var yO;
          this.unboundKeyPresses.set(EO, (null !== (yO = this.unboundKeyPresses.get(EO)) && void 0 !== yO ? yO : 0) + kO)
        }
      }
      setPointerDevice(OO) {
        const yO = OO !== this.pointerDevice;
        return this.pointerDevice = OO, yO
      }
      toProperties() {
        var OO;
        let yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (OO = this.gamesJoined[0]) && void 0 !== OO ? OO : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(yO),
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
          yO = "",
          EO = 0;
        for (const [kO, LO] of this.unboundKeyPresses) OO += LO, (LO > EO || LO === EO && kO < yO) && (yO = kO, EO = LO);
        return {
          unbound_key_presses: OO,
          top_unbound_key: yO
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Ry(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Ry(this.maxPingMs)
        }
      }
      isQuickQuit(OO) {
        var yO;
        if (null === this.firstGame) return !1;
        const EO = null !== (yO = this.firstGame.leftAtMs) && void 0 !== yO ? yO : OO;
        return null !== EO && EO - this.firstGame.joinedAtMs < kO.s
      }
    }
    var cy = EO(393),
      Fy = EO(701),
      fy = EO(404),
      Gy = EO(1213),
      Zy = EO(699),
      vy = EO(21),
      Jy = EO(2436),
      py = EO(1618),
      my = EO(24),
      jy = EO(1611),
      sy = EO(1478),
      oy = EO(1819),
      iy = EO(2803),
      ly = EO(1962),
      Ty = EO(41790),
      uy = EO(41781),
      qy = EO(1541);
    class xy {
      constructor(OO, yO, EO) {
        this.replay = OO, this.quitContext = yO, this.flows = EO, this.errorThrottle = new by({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new by({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (OO => {
            const yO = OO.error;
            this.captureError("error", OO.message, OO.filename ? `${OO.filename}:${OO.lineno}:${OO.colno}` : null, yO instanceof Error ? yO.name : null, (0, uy.b)(OO))
          })), window.addEventListener("unhandledrejection", (OO => {
            const yO = OO.reason;
            this.captureError("unhandled_rejection", yO instanceof Error ? yO.message : String(yO), null, yO instanceof Error ? yO.name : null, (0, uy.b)(OO))
          })), my.l.subscribe("unrecoverableError", (OO => {
            this.captureError("unrecoverable", OO, null, null, !0)
          })),
          function(OO) {
            var yO, EO;
            if ("undefined" === typeof PerformanceObserver || null === (yO = null === (EO = PerformanceObserver.supportedEntryTypes) || void 0 === EO ? void 0 : EO.includes("long-animation-frame")) || void 0 === yO || !yO) return;
            let kO = null;
            new PerformanceObserver((yO => {
              for (const zO of yO.getEntries()) {
                var EO, LO;
                const yO = zO,
                  nO = !(null !== kO && yO.startTime - kO.endMs < 50) || yO.duration >= 3 * (null !== (EO = null === (LO = kO) || void 0 === LO ? void 0 : LO.durationMs) && void 0 !== EO ? EO : 0);
                kO = {
                  endMs: yO.startTime + yO.duration,
                  durationMs: yO.duration
                }, !document.hidden && yO.duration >= 100 && nO && OO({
                  frameMs: yO.duration,
                  mainThreadMs: (0, qy.m)(yO)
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
        const yO = (0, sy.T)().gameRender();
        if (null === yO) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", yO.renderer]
          ]),
          ...zy()
        });
        const EO = null !== (OO = yO.contextEvents) && void 0 !== OO ? OO : yO.canvas;
        EO.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), EO.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(OO, yO, EO, LO, zO) {
        const nO = RO(yO).slice(0, 300);
        zO && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const dO = this.errorThrottle.allow(`${OO}:${nO}`, Date.now());
        null !== dO && (this.replay.captureClientError(OO, nO, {
          source: EO,
          error_name: LO,
          suppressed_since_last: dO
        }), this.replay.addReplayMarker(kO.p.error, {
          kind: OO,
          message: nO
        }))
      }
      onFrameHitch(OO) {
        let {
          frameMs: yO,
          mainThreadMs: EO
        } = OO;
        const kO = this.flows.stay;
        if (null === kO || null === kO.playableAtMs || performance.now() - kO.playableAtMs < 2e3) return;
        (0, ly.o)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(yO));
        const LO = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== LO && this.replay.capture("frame_hitch", {
          vH: Math.round(yO),
          main_thread_ms: Math.round(EO),
          game_name_with_variation: kO.name,
          suppressed_since_last: LO
        })
      }
    }
    var Ny = EO(9006),
      Iy = EO(399),
      Yy = EO(1245);
    class Xy {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = OO, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === yO ? 1 / 0 : OO.indexOf(yO)
      }
      reach(OO) {
        const yO = this.steps.indexOf(OO);
        if (yO > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, yO), null;
        const EO = yO === this.gateIndex ? Math.max(yO, this.heldIndex) : yO;
        return EO <= this.furthestIndex ? null : (this.furthestIndex = EO, EO)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const ay = {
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
    class Cy {
      constructor(OO) {
        this.threshold = OO, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(OO) {
        const {
          count: yO,
          windowMs: EO
        } = this.threshold;
        if (!this.armed && OO - this.lastAtMs >= EO && (this.armed = !0), this.lastAtMs = OO, !this.armed) return !1;
        for (this.times.push(OO); this.times.length > 0 && OO - this.times[0] >= EO;) this.times.shift();
        return !(this.times.length < yO) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Py {
      constructor(OO) {
        this.onSignal = OO, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [yO, EO] of Object.entries(ay)) this.bursts.set(yO, new Cy(EO))
      }
      note(OO, yO) {
        if (this.bursts.get(OO).note(yO)) {
          const {
            count: yO,
            windowMs: EO
          } = ay[OO];
          this.signal(OO, yO, EO)
        }
      }
      checkIdle(OO) {
        let {
          nowMs: yO,
          lastInputAtMs: EO,
          pointerLocked: kO,
          playable: LO,
          visible: zO
        } = OO;
        yO - (null !== EO && void 0 !== EO ? EO : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && kO && LO && zO && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = OO && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (OO ? 1 : 0),
          frustration_signals: yO.join(",")
        }
      }
      signal(OO, yO, EO) {
        this.signalCount++, this.seen.includes(OO) || this.seen.push(OO), this.onSignal(OO, yO, EO)
      }
    }
    const ry = Ny.l.indexOf("first_input"),
      Wy = Ny.l.indexOf("first_move"),
      Ay = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class ey {
      constructor(OO, yO, EO) {
        this.replay = OO, this.quitContext = yO, this.deps = EO, this.ladder = new Xy(Ny.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new by({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new nO(OO), this.frustration = new Py(((OO, yO, EO) => {
          this.onFrustration(OO, yO, EO)
        })), yO.setFlowProperties((OO => this.quitProperties(OO)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var OO;
        this.reachStep("page_loaded"), my.l.subscribe("sessionReplayStayOpened", (OO => {
          this.resendStay(OO)
        })), my.l.subscribe("pointerLockUpdate", (OO => {
          this.pointerLockChanged(OO)
        })), my.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), my.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), my.l.subscribe("controlsTutorialShown", (OO => {
          this.controlsTutorialShown(OO)
        })), my.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), my.l.subscribe("appManagerUpdated|menuStack", (OO => {
          this.menuStackChanged(OO)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (OO = (0, Ty.c)()) || void 0 === OO || OO.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(OO, yO, EO) {
        const kO = EO && yO === this.lastGameName;
        this.lastGameName = yO, this.stopWatchingMoves();
        const LO = {
          name: yO,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Xy(Ny.l, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = LO, this.reachStayStep("joined"), OO >= 2 && !kO && this.reachStep("second_game"), LO
      }
      gamePlayable() {
        const OO = this.currentStay;
        null !== OO && (OO.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const OO = this.currentStay;
        null === OO || null === OO.playableAtMs || OO.ladder.furthestStepIndex >= ry || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      xh() {
        var OO, yO, EO;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (OO = this.quitContext.getLastInputAtMs()) && void 0 !== OO ? OO : 0, null !== (yO = null === (EO = this.currentStay) || void 0 === EO ? void 0 : EO.playableAtMs) && void 0 !== yO ? yO : 0),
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
          input: Ay[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(OO) {
        const yO = this.menuStack;
        this.menuStack = OO;
        const EO = (0, Yy.E)(OO);
        if (null === EO || yO.includes(EO)) return;
        if ("dialog" === EO.kind) return void this.menuOpened(EO.menu, "inventory" === EO.menu ? "first_inventory_open" : null);
        const kO = "pause" === EO.kind || EO.page === Iy.m.SETTINGS;
        this.menuOpened("pause" === EO.kind ? "pause" : EO.page, kO ? "first_settings_open" : null), kO && !(0, Yy.h)(yO) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(OO) {
        OO ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(OO) {
        const yO = `controls_tutorial_${OO}`;
        this.activations.has(yO) || (this.activations.add(yO), this.replay.capture("controls_tutorial_shown", {
          tutorial: OO,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const OO = this.currentStay;
        null !== OO && OO.unboundKeyPresses < Ny.o && (OO.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(OO) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(kO.p.step, {
          step: Ny.e.indexOf(OO)
        }))
      }
      resendStay(OO) {
        const yO = this.currentStay;
        var EO;
        null !== yO && yO.name === OO && this.deps.publishStayProgress({
          furthestStep: null !== (EO = yO.ladder.furthest) && void 0 !== EO ? EO : void 0,
          unboundKeyPresses: yO.unboundKeyPresses
        })
      }
      reachStayStep(OO) {
        var yO;
        const EO = null === (yO = this.currentStay) || void 0 === yO ? void 0 : yO.ladder;
        void 0 !== EO && null !== EO.reach(OO) && this.deps.publishStayProgress({
          furthestStep: EO.furthest
        })
      }
      menuOpened(OO, yO) {
        this.replay.capture("menu_opened", {
          menu: OO
        }), null !== yO && this.activate(yO)
      }
      activate(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(OO) || (this.activations.add(OO), this.replay.capture(OO, {
          ...yO,
          ...this.timing()
        }))
      }
      timing() {
        var OO, yO;
        const EO = this.deps.now(),
          kO = null !== (OO = null === (yO = this.currentStay) || void 0 === yO ? void 0 : yO.playableAtMs) && void 0 !== OO ? OO : null;
        return {
          ms_since_page_load: Math.round(EO),
          ms_since_playable: null === kO ? null : Math.round(EO - kO)
        }
      }
      onFrustration(OO, yO, EO) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(kO.p.frustration, {
          signal: Ny.i.indexOf(OO)
        });
        const LO = this.frustrationThrottle.allow(OO, Date.now());
        null !== LO && this.replay.capture("frustration_signal", {
          signal: OO,
          count: yO,
          window_ms: EO,
          suppressed_since_last: LO
        })
      }
      watchMoves() {
        var OO, yO;
        if (0 === this.moveSubscriptions.length && (null !== (OO = null === (yO = this.currentStay) || void 0 === yO ? void 0 : yO.ladder.furthestStepIndex) && void 0 !== OO ? OO : 1 / 0) < Wy) {
          const OO = () => {
            this.moved()
          };
          this.moveSubscriptions = [my.l.subscribe("usedKeyboard", OO), my.l.subscribe("stickMoved", OO)]
        }
      }
      stopWatchingMoves() {
        for (const OO of this.moveSubscriptions) my.l.unsubscribe(OO);
        this.moveSubscriptions = []
      }
    }
    const Sy = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      My = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function OE(OO) {
      var yO;
      return null !== (yO = My.find((yO => OO.includes(yO)))) && void 0 !== yO ? yO : "none"
    }

    function yE(OO, yO, EO) {
      return null !== OO && yO - OO < EO
    }
    class EE {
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
        const yO = function(OO, yO) {
            var EO, kO;
            const LO = [];
            return yE(yO.lastHitchAtMs, OO.nowMs, 15e3) && LO.push("quit_after_hitch"), yE(yO.lastDeathAtMs, OO.nowMs, 15e3) && LO.push("quit_after_death"), OO.loading ? LO.push("quit_during_load") : "page" !== OO.quitFrom || OO.inGame && !OO.menuOpen || LO.push("quit_in_menu"), yE(null !== (EO = yO.lastInputAtMs) && void 0 !== EO ? EO : 0, OO.nowMs, 6e4) || LO.push("quit_idle"), (!0 === yO.adPlaying || yE(null !== (kO = yO.lastAdFinishedAtMs) && void 0 !== kO ? kO : null, OO.nowMs, 3e4)) && LO.push("quit_after_ad"), LO
          }(OO, this.history),
          EO = function(OO, yO) {
            var EO;
            return yE(yO.lastDeathAtMs, OO, 1e4) || yE(null !== (EO = yO.lastErrorAtMs) && void 0 !== EO ? EO : null, OO, 1e4)
          }(OO.nowMs, this.history),
          kO = {
            quit_from: OO.quitFrom,
            in_game: OO.inGame,
            quit_reasons: yO.join(","),
            quit_reason: OE(yO),
            rage_quit: EO,
            ...this.flowProperties(EO)
          };
        var LO;
        yO.includes("quit_during_load") && (kO.last_load_step = null !== (LO = this.lastLoadStep) && void 0 !== LO ? LO : "none");
        null !== OO.gameName && (kO.game_name_with_variation = OO.gameName, kO.game_name = (0, fy.Cb)(OO.gameName));
        for (const zO of Sy) kO[zO] = yO.includes(zO);
        return {
          reasons: yO,
          properties: kO
        }
      }
    }
    class kE {
      constructor(OO) {
        this.deps = OO, this.quitContext = new EE, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const yO = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          EO = this.switching,
          kO = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === OO) return;
        if (EO || (this.loading = !1), yO) return void this.quitContext.forgetGame();
        const LO = this.quitContext.quit({
          quitFrom: "game",
          gameName: OO,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: kO,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), EO ? this.captureSwitch(LO) : this.startPendingQuit(LO)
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
        const yO = this.pendingQuit;
        null !== yO && (clearTimeout(yO.timer), this.pendingQuit = null, this.deps.onGameQuit(yO.quit), this.deps.captureOnExit("quit_context", yO.quit.properties, yO.atEpochMs));
        const EO = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          kO = this.quitContext.quit(EO);
        this.inGame && this.deps.onGameQuit(kO), this.deps.captureOnExit("quit_context", {
          ...OO,
          ...kO.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(OO) {
        this.resolvePendingQuitAsSwitch();
        const yO = {
          quit: OO,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === yO && (this.pendingQuit = null, this.deps.onGameQuit(OO), this.deps.capture("quit_context", OO.properties, yO.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = yO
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
    var LE = EO(9021);
    class zE {
      constructor(OO) {
        this.replay = OO, this.pointerLockThrottle = new by({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(OO) {
        OO.onUnboundKey((OO => {
          this.onUnboundKey(OO)
        })), OO.onPointerLock((OO => {
          const yO = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== yO && this.replay.capture("pointer_lock_changed", {
            locked: OO,
            in_game: "inGame" === vy.e.get("gameState"),
            menu_open: (0, ly.o)(),
            suppressed_since_last: yO
          })
        })), my.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(OO) {
        var yO, EO;
        const kO = (0, jy.e)().gameNameWithVariation;
        kO !== this.game && (this.flush(!1), this.game = kO);
        const LO = null !== (yO = (0, LE.h)(OO)) && void 0 !== yO ? yO : OO;
        this.counts.set(LO, (null !== (EO = this.counts.get(LO)) && void 0 !== EO ? EO : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(OO) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const yO = (EO = this.counts, [...EO].sort(((OO, yO) => yO[1] - OO[1] || (OO[0] < yO[0] ? -1 : 1))));
        var EO;
        let kO = 0;
        for (const [, zO] of yO) kO += zO;
        const LO = {
          key_counts: Object.fromEntries(yO),
          keys: yO.map((OO => {
            let [yO] = OO;
            return yO
          })).join(","),
          top_key: yO[0][0],
          presses: kO,
          game_name: null === this.game ? null : (0, fy.Cb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), OO ? this.replay.captureOnExit("unbound_keys", LO) : this.replay.capture("unbound_keys", LO)
      }
    }
    var nE = EO(685);

    function dE(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = nE.n[OO]) || void 0 === EO ? void 0 : EO.toLowerCase()) && void 0 !== yO ? yO : String(OO)
    }
    class BE {
      constructor(OO, yO) {
        this.replay = OO, this.quitContext = yO, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(OO) {
        if (this.steps.has(OO)) return;
        const yO = performance.now();
        this.steps.set(OO, yO);
        const EO = dE(OO);
        this.quitContext.noteLoadStep(EO), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: EO,
          step_number: OO,
          ms_since_page_load: Math.round(yO),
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
          yO = null;
        for (const [kO, LO] of [...this.steps].sort(((OO, yO) => OO[1] - yO[1]))) null !== yO && (null === OO || LO - yO > OO.ms) && (OO = {
          step: kO,
          ms: LO - yO
        }), yO = LO;
        const EO = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: EO,
          slowest_load_step: null === OO ? null : dE(OO.step),
          slowest_load_step_ms: null === OO ? null : Math.round(OO.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var HE = EO(718);
    class QE {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(OO) {
        if (this.events++, 0 !== OO.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: yO,
            deltaY: EO
          } = OO;
          0 === yO || 0 === EO || OO.shiftKey || this.diagonals++, 0 !== EO && this.addPixelStep(Math.abs(EO))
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
        const yO = OO > this.notch ? OO / this.notch : this.notch / OO;
        return Math.abs(yO - Math.round(yO)) < .02
      }
      decide() {
        const OO = this.pixelEvents >= 20,
          yO = this.sawPinchGesture || this.diagonals > 0,
          EO = this.sawPinchGesture || this.diagonals >= 3 || OO && this.mouseLikeEvents <= .3 * this.pixelEvents,
          kO = this.lineEvents >= 3 || OO && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return EO && this.lineEvents > 0 || kO && yO ? "unknown" : EO ? "touchpad" : kO ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class hE {
      constructor(OO) {
        this.replay = OO, this.classifier = new QE, this.listening = new AbortController
      }
      start() {
        const OO = (0, HE.d)();
        if ("touchOnly" === OO) return;
        const yO = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (OO => {
          this.settle(this.classifier.addWheel(OO))
        }), yO), "mouseOnly" === OO && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), yO)
      }
      settle(OO) {
        null !== OO && (this.listening.abort(), this.replay.setPointerDevice(OO))
      }
    }
    const VE = ["keydown", "pointerdown", "touchstart"];

    function tE() {
      return performance.getEntriesByType("navigation")[0]
    }
    class gE {
      constructor(OO) {
        this.replay = OO, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(OO) {
            var yO;
            let EO = !1;
            const kO = (yO, kO, LO) => {
              EO || (EO = !0, OO(yO, kO, LO))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (yO = PerformanceObserver.supportedEntryTypes) && void 0 !== yO && yO.includes("first-input")) {
              const OO = new PerformanceObserver((yO => {
                const [EO] = yO.getEntries();
                OO.disconnect(), kO(EO.name, EO.startTime, !0)
              }));
              return void OO.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const LO = new AbortController,
              zO = OO => {
                LO.abort(), kO(OO.type, OO.timeStamp, !1)
              };
            for (const nO of VE) window.addEventListener(nO, zO, {
              capture: !0,
              passive: !0,
              signal: LO.signal
            })
          }(((OO, yO, EO) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", OO],
              ["ms_since_page_load", Math.round(yO)],
              ["buffered", EO]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(OO, yO) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", OO],
          ["ms_since_playable", Math.round(performance.now() - yO)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const OO = tE(),
          yO = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: OO ? Math.round(OO.responseStart) : null,
          first_contentful_paint_ms: yO ? Math.round(yO.startTime) : null,
          dom_content_loaded_ms: null !== OO && void 0 !== OO && OO.domContentLoadedEventEnd ? Math.round(OO.domContentLoadedEventEnd) : null,
          transfer_kb: OO ? Math.round(OO.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const EO = () => {
          var OO, yO;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (OO = null === (yO = tE()) || void 0 === yO ? void 0 : yO.loadEventStart) && void 0 !== OO ? OO : performance.now())
          })
        };
        "complete" === document.readyState ? EO() : window.addEventListener("load", EO, {
          once: !0
        })
      }
    }
    class wE {
      constructor(OO, yO) {
        this.replay = OO, this.quitContext = yO, this.settings = vy.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        my.l.subscribe("purchaseStarted", (OO => {
          let {
            product: yO
          } = OO;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: yO
          })
        })), my.l.subscribe("purchaseEnded", (OO => {
          let {
            outcome: yO
          } = OO;
          this.replay.capture("purchase_ended", {
            outcome: yO
          })
        })), my.l.subscribe("adRequested", (OO => {
          let {
            adKind: yO,
            provider: EO
          } = OO;
          this.adRequest = {
            adKind: yO,
            provider: EO,
            atMs: performance.now()
          }
        })), my.l.subscribe("appManagerUpdated|soundOnFromAd", (OO => {
          OO && null !== this.playingAd ? this.onAdFinished() : OO || null !== this.playingAd || this.onAdStarted()
        })), my.l.subscribe("appManagerUpdated|clientEscMenuOptions", (OO => {
          vy.e.isApplyingDefaults ? this.settings = OO : this.onSettingsChanged(OO)
        }))
      }
      onAdStarted() {
        var OO, yO;
        const EO = performance.now(),
          kO = null !== this.adRequest && EO - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (OO = null === kO || void 0 === kO ? void 0 : kO.adKind) && void 0 !== OO ? OO : "unknown",
          provider: null !== (yO = null === kO || void 0 === kO ? void 0 : kO.provider) && void 0 !== yO ? yO : null,
          startedAtMs: EO
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, EO))
      }
      onAdFinished() {
        const OO = performance.now(),
          yO = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(OO), this.replay.capture("ad_finished", {
          ...this.adProperties(yO, OO),
          ad_ms: Math.round(OO - yO.startedAtMs)
        })
      }
      adProperties(OO, yO) {
        return {
          ad_kind: OO.ad_kind,
          provider: OO.provider,
          minutes_since_page_load: Math.floor(yO / 6e4),
          in_game: "inGame" === vy.e.get("gameState")
        }
      }
      onSettingsChanged(OO) {
        Object.assign(this.pendingSettings, function(OO, yO) {
          const EO = {};
          for (const kO of Object.keys(yO)) OO[kO] !== yO[kO] && (EO[kO] = yO[kO]);
          return EO
        }(this.settings, OO)), this.settings = OO, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function bE(OO) {
      switch ((0, cy.n)(OO)) {
        case Fy.e.DISCORD_GUILD:
          return "discord_guild";
        case Fy.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, cy.E)(OO) ? "public" : "private"
      }
    }
    class DE {
      constructor(OO) {
        this.replay = OO, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new gE(OO), this.leaves = new kE({
          capture: (yO, EO, kO) => {
            void 0 === kO ? OO.capture(yO, EO) : OO.captureAt(yO, EO, kO)
          },
          captureOnExit: (yO, EO, kO) => {
            OO.captureOnExit(yO, EO, kO)
          },
          onGameQuit: OO => {
            let {
              reasons: yO,
              properties: EO
            } = OO;
            const kO = EO.game_name_with_variation;
            my.l.Bh("sessionReplayGameQuit", {
              reasons: yO,
              gameName: "string" === typeof kO ? kO : null
            })
          },
          isMenuOpen: ly.o,
          isJoinAbandoned: iy.f,
          now: () => performance.now()
        }), this.joinLoad = new BE(OO, this.leaves.quitContext), this.flows = function(OO, yO) {
          return new ey(OO, yO, {
            now: () => performance.now(),
            isTouchScreen: () => vy.e.get("isTouchScreen"),
            getInputDevice: () => vy.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: OO => {
              my.l.Bh("sessionReplayStayProgress", OO)
            }
          })
        }(OO, this.leaves.quitContext), this.health = new xy(OO, this.leaves.quitContext, this.flows)
      }
      start() {
        const OO = (0, Ty.c)(),
          yO = new zE(this.replay);
        null !== OO && yO.start(OO), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const EO = vy.e.get("gameState");
        "inGame" === EO ? this.joinConnectedGame() : "loadingScreen" !== EO && "findingLobby" !== EO || this.leaves.joinStarted(), this.subscribeToGameFlow(), new wE(this.replay, this.leaves.quitContext).start(), new hE(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, sy.M)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.pR()
        }), 1e3), window.addEventListener("pagehide", (() => {
          yO.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (OO => {
          OO.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const OO = OO => {
          var yO, EO;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(OO.timeStamp), this.flows.input();
          const kO = null !== (yO = null === (EO = this.flows.stay) || void 0 === EO ? void 0 : EO.playableAtMs) && void 0 !== yO ? yO : null;
          this.pageEvents.firstInGameInputSent || null === kO || this.pageEvents.onFirstInGameInput(OO.type, kO)
        };
        for (const yO of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(yO, OO, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        my.l.subscribe("joinedGame", (OO => {
          let {
            gameNameWithVariation: yO,
            lobbyName: EO
          } = OO;
          (0, iy.f)() || this.onJoinedGame(yO, EO)
        })), my.l.subscribe("leaveGame", (() => {
          var OO, yO;
          const EO = null !== (OO = null === (yO = this.flows.stay) || void 0 === yO ? void 0 : yO.name) && void 0 !== OO ? OO : null;
          this.onLeftGame(), this.leaves.gameLeft(EO)
        })), my.l.subscribe("replayViewer|replayLoaded", (() => {
          const OO = this.flows.stay;
          null !== OO && (this.onLeftGame(), this.leaves.gameReplayOpened(OO.name))
        })), my.l.subscribe("matchmakeAndPlayStepCompleted", (OO => {
          let {
            step: yO
          } = OO;
          this.joinLoad.stepCompleted(yO)
        })), my.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), my.l.subscribe("joinFailed", (OO => {
          let {
            step: yO,
            severity: EO
          } = OO;
          this.leaves.joinFailed({
            step: yO,
            severity: EO,
            game_name_with_variation: (0, jy.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), my.l.subscribe("kickedForAfk", (() => {
          var OO, yO;
          this.leaves.kickedForAfk(null !== (OO = null === (yO = this.flows.stay) || void 0 === yO ? void 0 : yO.name) && void 0 !== OO ? OO : null)
        })), my.l.subscribe("unwantedLeftGame", (OO => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: OO.reason,
            can_reconnect: OO.canReconnect,
            automatically_reconnect: OO.automaticallyReconnect,
            requires_refresh: OO.requiresRefresh
          })
        })), my.l.subscribe("appManagerUpdated|gameState", (OO => {
          "loadingScreen" === OO ? this.leaves.joinStarted() : "findingLobby" === OO ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: vy.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === OO ? this.onPlayable() : "landingPage" === OO && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), my.l.subscribe("appManagerUpdated|gameEntrySource", (OO => {
          "autoReconnect" !== OO && "manualReconnect" !== OO || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === OO
          })
        })), my.l.subscribe("sessionReplayPlayerKill", (OO => {
          let {
            killstreak: yO
          } = OO;
          this.replay.capture("player_kill", {
            killstreak: yO
          })
        }))
      }
      onPlayable() {
        (0, iy.f)() || (0, jy.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, jy.f)()) return;
        const {
          gameNameWithVariation: OO,
          lobbyName: yO
        } = (0, jy.e)();
        null !== OO && null !== yO ? this.onJoinedGame(OO, yO) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(OO, yO) {
        this.replay.takeFullSnapshot();
        const EO = (0, cy.E)(yO),
          kO = vy.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, OO, "autoReconnect" === kO || "manualReconnect" === kO), "inGame" === vy.e.get("gameState") && this.flows.gamePlayable();
        const LO = oy.clientSidePartyStateManager.getPartyInformation(),
          zO = {
            game_name: (0, fy.Cb)(OO),
            game_name_with_variation: OO,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Gy.f)(OO, EO),
            is_custom_game: (0, Zy.k)(OO),
            lobby_type: bE(yO),
            in_party: null !== LO,
            party_size: null === LO ? 0 : LO.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(OO, zO), this.replay.capture("game_joined", {
          ...zO,
          entry_source: kO
        }), this.replay.capture("$screen", {
          $screen_name: zO.is_custom_game ? `custom: ${zO.game_analytics_id}` : zO.game_name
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
        let yO = !0;
        this.unsubscribeDeaths = Jy.gameBridge.subscribe("localPlayerAliveSet", (EO => {
          const LO = yO && !EO;
          if (yO = EO, LO) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [yO, EO, LO] = Jy.gameBridge.lookup("localPos", null), zO = {
              x: Math.round(yO),
              y: Math.round(EO),
              z: Math.round(LO)
            }, nO = this.flows.stay, dO = null === nO ? {} : {
              death_number: ++nO.deaths,
              seconds_since_join: Math.round((Date.now() - nO.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...zO,
              game_name_with_variation: OO,
              ...dO
            }), this.replay.addReplayMarker(kO.p.death, zO)
          }
        }))
      }
      pR() {
        this.health.attachToRender();
        const OO = performance.now(),
          yO = OO - this.lastTickMs,
          EO = yO <= 5e3,
          LO = this.flows.stay;
        if (null !== LO && null !== LO.playableAtMs && !document.hidden && EO && LO.visiblePlayedMs < 6e4 && (LO.visiblePlayedMs += yO, LO.visiblePlayedMs >= 6e4)) {
          const yO = Math.round(OO);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: LO.name,
            ms_since_page_load: yO,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: yO
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.xh();
        const zO = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(zO && EO && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / yO : null);
        const nO = zO ? (0, py.g)() : null;
        var dO;
        (null !== nO && this.replay.addPingSample(nO), this.framesThisTick = 0, this.lastTickMs = OO, this.ticks++, this.ticks % 2 === 0) && (zO && (this.inputSinceActiveMarker || !0 === (null === (dO = (0, Ty.c)()) || void 0 === dO ? void 0 : dO.isHeld())) && this.replay.addReplayMarker(kO.p.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var UE = EO(41750),
      RE = EO(1378),
      KE = EO(1363),
      cE = EO(41755),
      FE = EO(41836);

    function fE(OO) {
      return OO.map((OO => {
        let {
          event: yO
        } = OO;
        return yO.uuid
      }))
    }

    function GE(OO) {
      return OO.length + 64
    }
    async function ZE() {
      return new Response("{}")
    }

    function vE(OO, yO, EO, kO) {
      return cE.f.fetch(OO, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: yO,
        signal: (0, RE.B)(3e4)
      }, EO, void 0, kO)
    }
    class JE {
      constructor(OO) {
        var yO, EO, kO, LO;
        let zO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = OO, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (yO = zO.url) && void 0 !== yO ? yO : `${KE.clientSideServerUrls.indexUrl}${UE.j}`, this.post = null !== (EO = zO.post) && void 0 !== EO ? EO : vE, this.isHidden = null !== (kO = zO.isHidden) && void 0 !== kO ? kO : () => "hidden" === document.visibilityState, this.journal = null !== (LO = zO.journal) && void 0 !== LO ? LO : null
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
        var yO;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const EO = function(OO) {
            const yO = {
              ...OO.properties
            };
            return void 0 !== OO.$set && (yO.$set = {
              ...OO.properties.$set,
              ...OO.$set
            }), void 0 !== OO.$set_once && (yO.$set_once = {
              ...OO.$set_once,
              ...OO.properties.$set_once
            }), void 0 !== OO.$unset && (yO.$unset = OO.$unset), {
              uuid: OO.uuid,
              event: OO.event,
              timestampMs: OO.timestamp.getTime(),
              properties: JSON.stringify(yO)
            }
          }(OO),
          kO = (0, cE.h)(JSON.stringify(EO));
        EO.properties.length > UE.h || EO.event.length > UE.e || GE(this.uploadToken) + kO > UE.c ? console.warn(`Session replay timeline event ${EO.event.slice(0,UE.e)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: EO,
          bytes: kO,
          attempts: 0
        }), null === (yO = this.journal) || void 0 === yO || yO.timelineQueued(EO), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((OO, yO) => OO.event.timestampMs - yO.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const OO = this.takeBatch();
          this.refusedTokens.has(OO.uploadToken) ? this.settle(OO, OO.events) : this.send(OO, this.unloading || this.isHidden())
        }
      }
      settle(OO, yO) {
        var EO;
        OO.journalled && yO.length > 0 && (null === (EO = this.journal) || void 0 === EO || EO.timelineSettled(fE(yO)))
      }
      rejournal(OO, yO) {
        if (!OO.journalled) {
          OO.journalled = !0;
          for (const {
              event: OO
            }
            of yO) {
            var EO;
            null === (EO = this.journal) || void 0 === EO || EO.timelineQueued(OO)
          }
        }
      }
      trimToCap() {
        var OO;
        let yO = this.retries.length + this.queue.length - 1e3;
        if (yO <= 0) return void(this.overflowWarned = !1);
        const EO = Math.min(yO, this.retries.length),
          kO = this.retries.splice(0, EO);
        yO -= EO, kO.push(...this.queue.splice(0, yO)), null === (OO = this.journal) || void 0 === OO || OO.timelineSettled(fE(kO)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const OO = this.queue.shift(),
          yO = [OO];
        let EO = GE(OO.uploadToken) + OO.bytes;
        for (; this.queue.length > 0 && yO.length < UE.d && this.queue[0].uploadToken === OO.uploadToken && EO + this.queue[0].bytes <= 32768;) {
          const OO = this.queue.shift();
          yO.push(OO), EO += OO.bytes
        }
        return {
          uploadToken: OO.uploadToken,
          events: yO,
          journalled: !0
        }
      }
      async send(OO, yO) {
        const EO = await this.sendOnce(OO, yO ? yO => {
          yO ? (this.settle(OO, OO.events), OO.journalled = !1) : this.rejournal(OO, OO.events)
        } : void 0);
        if ("refused" === EO && this.refusedTokens.add(OO.uploadToken), "retryLater" !== EO) return void this.settle(OO, OO.events);
        const kO = [],
          LO = [];
        for (const zO of OO.events)(++zO.attempts < 3 ? kO : LO).push(zO);
        LO.length > 0 && (this.settle(OO, LO), console.error(`Session replay timeline: dropped ${LO.length} events after 3 attempts.`)), this.rejournal(OO, kO), this.retries.push(...kO), this.trimToCap()
      }
      async sendOnce(OO, yO) {
        const EO = {
            uploadToken: OO.uploadToken,
            sentAtMs: Date.now(),
            events: OO.events.map((OO => OO.event))
          },
          kO = JSON.stringify(EO);
        let LO, zO;
        try {
          LO = await this.post(this.url, kO, (0, cE.h)(kO), yO), zO = await (0, FE.f)(LO)
        } catch (nO) {
          return console.warn("Session replay timeline upload failed.", nO), "retryLater"
        }
        return "dropped" === zO.outcome ? console.error(`Session replay timeline upload failed with ${LO.status}; dropped ${OO.events.length} events.`) : "refused" === zO.outcome && console.warn(`Session replay timeline refused: ${zO.reason}; dropping this recording's events.`), zO.outcome
      }
    }
    var pE = EO(41735),
      mE = EO(6770),
      jE = EO(1484);
    class sE {
      constructor(OO) {
        var yO;
        this.tags = new Ky, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new nO(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: EO
        } = OO;
        this.onDomBatch = OO.onDomBatch;
        const dO = null !== OO.onDomBatch;
        dO && this.patchRecorder(), this.timeline = new JE(EO.uploadToken, OO.dryRun ? {
            post: ZE
          } : {
            journal: OO.timelineJournal
          }), this.timeline.start(),
          function(OO) {
            const yO = {
                supportedCompression: [LO.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              EO = window;
            EO._POSTHOG_REMOTE_CONFIG = {
              ...EO._POSTHOG_REMOTE_CONFIG,
              [OO]: {
                config: yO
              }
            }
          }(OO.posthog.projectApiKey), LO.f.init(OO.posthog.projectApiKey, qO({
            apiHost: OO.posthog.apiHost,
            recordingId: EO.recordingId,
            recordDom: dO,
            ownOrigins: [window.location.origin, new URL(KE.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: EO.anonymised,
            showsChat: (0, kO.G)(EO),
            allowAutomatedBrowsers: (0, mE.e)((0, mE.i)(), !1),
            onTimelineEvent: OO => {
              this.timeline.add(OO), "$pageview" === OO.event && OO.properties.$current_url && this.addReplayMarker("$pageview", {
                href: OO.properties.$current_url
              })
            },
            onDomBatch: OO => {
              this.takeDomBatch(OO)
            }
          })), dO && LO.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = EO.recordingId, LO.f.onSessionId((OO => {
            OO !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${OO} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(OO, yO) {
            const {
              recording: EO
            } = OO, kO = {
              ...EO.tags,
              site_used: Hy.siteUsed,
              subsite_used: null !== Hy.subsiteUsed && void 0 !== Hy.subsiteUsed ? Hy.subsiteUsed : "",
              is_iframed: Hy.isIframed,
              entry_path: location.pathname,
              ...Qy(),
              ...Vy(EO, yO),
              client_build: By.b
            };
            LO.f.register(kO), null !== OO.videoStatus && LO.f.register({
              replay_video_status: OO.videoStatus
            }), LO.f.setPersonProperties(kO, {
              ...ty("initial_", kO),
              ...hy(EO)
            })
          }(OO, dO), new dy(this).start(),
          function(OO) {
            if (OO) return;
            const yO = OO => {
                LO.f.register({
                  replay_visit_key: (0, wy.i)(OO)
                })
              },
              EO = (0, gy.peekVisitSessionId)();
            null !== EO && yO(EO), (0, gy.onVisitStarted)(yO)
          }(EO.anonymised), this.fpsMonitor = new zO.d({
            onEpisodeStarted: OO => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(OO)
              }), my.l.Bh("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: OO => {
              this.capture("low_fps_episode", {
                duration_ms: OO.durationMs,
                min_fps: OO.minFps,
                avg_fps: OO.avgFps
              }), my.l.Bh("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Uy({
            dashboardHost: null !== (yO = OO.posthog.dashboardHost) && void 0 !== yO ? yO : OO.posthog.apiHost,
            recordingId: EO.recordingId,
            getSessionId: () => LO.f.get_session_id(),
            domRecorded: dO,
            captureError: (OO, yO) => {
              this.captureClientError("logged", OO, yO)
            }
          }), (0, jE.annotateLoggedErrors)(((OO, yO) => this.errorLogLink.annotate(OO, yO))), new DE(this).start()
      }
      capture(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        LO.f.capture(OO, yO)
      }
      captureAt(OO, yO, EO) {
        LO.f.capture(OO, yO, {
          timestamp: new Date(EO)
        })
      }
      captureOnExit(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        LO.f.capture(OO, yO, {
          timestamp: new Date(EO)
        })
      }
      captureClientError(OO, yO, EO) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: OO,
          message: RO(yO).slice(0, 300),
          source: null,
          error_name: null,
          ...EO
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const OO = performance.now() + 1500,
          yO = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= OO) && clearInterval(yO)
          }), 100)
      }
      setVideoStatus(OO, yO) {
        LO.f.register({
          replay_video_status: OO
        });
        const EO = "stopped_cellular" === OO ? "cellular" : "stopped_error" === OO ? "error" : null;
        null !== EO ? (this.capture("replay_video_stopped", {
          reason: EO,
          detail: null === yO ? null : RO(yO).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: EO
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(OO, yO) {
        this.heldMarkers.add(kO.p.videoPaused, {
          paused: OO,
          grabMs: Math.round(10 * yO) / 10
        })
      }
      stopDomRecording() {
        LO.f.stopSessionRecording(), LO.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), LO.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(OO) {
        null !== this.onDomBatch ? this.onDomBatch(OO) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var OO;
        return !(null === (OO = LO.f.sessionRecording) || void 0 === OO || !OO.started) && (xO().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const OO = xO().rrwebPlugins,
            yO = OO.getRecordConsolePlugin;
          OO.getRecordConsolePlugin = () => yO({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const OO = xO().rrweb.record,
          yO = OO.takeFullSnapshot;
        OO.takeFullSnapshot = OO => {
          yO(OO), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(kO.p.clock, {
          epochMs: (0, pE.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(OO, yO) {
        this.clockMarked && OO % yO !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(OO) {
        var yO, EO;
        let kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || LO.f.sessionRecordingStarted()) && null !== (yO = null === (EO = LO.f.sessionRecording) || void 0 === EO ? void 0 : EO.tryAddCustomEvent(OO, kO)) && void 0 !== yO && yO
      }
      gameJoined(OO, yO) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(yO), LO.f.register(yO), this.firstGameJoined || (this.firstGameJoined = !0, LO.f.setPersonProperties(void 0, {
          first_game_ever: yO.game_name,
          first_game_ever_with_variation: yO.game_name_with_variation,
          first_game_ever_analytics_id: yO.game_analytics_id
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
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        LO.f.register(OO), yO && LO.f.setPersonProperties(OO)
      }
      addPingSample(OO) {
        this.tags.addPingSample(OO) && this.updateTags()
      }
      addFpsSample(OO) {
        this.fpsMonitor.addSample(OO, Date.now());
        const yO = this.fpsMonitor.getTags();
        null !== yO && (this.tags.setFpsTags(yO), this.updateTags())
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
          yO = JSON.stringify(OO);
        yO !== this.lastTagsJson && (this.lastTagsJson = yO, LO.f.register(OO), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, LO.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const OO of this.gameContextKeys) LO.f.unregister(OO);
        this.gameContextKeys = []
      }
    }
  },
  41735: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    const kO = 20;
    let LO = Date.now() - performance.now();

    function zO() {
      const OO = performance.now(),
        yO = Date.now();
      return Math.abs(yO - (OO + LO)) > kO && (LO = yO - OO), OO + LO
    }
  },
  41755: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      f: () => nO,
      h: () => zO
    });
    var kO = EO(2040);
    const LO = 32768;

    function zO(OO) {
      return (new TextEncoder).encode(OO).byteLength
    }
    const nO = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(OO, yO, EO, LO, zO) {
        if (this.inFlightBytes + EO > 49152) return await fetch(OO, yO);
        this.inFlightBytes += EO, this.countLabel(LO, 1), null === zO || void 0 === zO || zO(!0);
        const nO = () => {
          this.inFlightBytes -= EO, this.countLabel(LO, -1)
        };
        let dO;
        try {
          dO = await fetch(OO, {
            ...yO,
            keepalive: !0
          })
        } catch (HO) {
          var BO;
          if (nO(), null !== (BO = yO.signal) && void 0 !== BO && BO.aborted || (0, kO.c)()) throw HO;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", HO), null === zO || void 0 === zO || zO(!1), await fetch(OO, yO)
        }
        return nO(), dO
      }
      isInFlight(OO) {
        var yO;
        return (null !== (yO = this.inFlightLabels.get(OO)) && void 0 !== yO ? yO : 0) > 0
      }
      sendBeacon(OO, yO) {
        const EO = zO(yO);
        return !(this.inFlightBytes + EO > 57344) && this.beaconSent(navigator.sendBeacon(OO, new Blob([yO], {
          type: "text/plain"
        })), EO)
      }
      sendUploadBeacon(OO, yO, EO) {
        return !(this.inFlightBytes + EO > 40960) && this.beaconSent(navigator.sendBeacon(OO, yO), EO)
      }
      countLabel(OO, yO) {
        var EO;
        void 0 !== OO && this.inFlightLabels.set(OO, (null !== (EO = this.inFlightLabels.get(OO)) && void 0 !== EO ? EO : 0) + yO)
      }
      beaconSent(OO, yO) {
        return OO && (this.inFlightBytes += yO, setTimeout((() => {
          this.inFlightBytes -= yO
        }), 1e4)), OO
      }
    }
  },
  41836: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => dO,
      j: () => nO
    });
    var kO = EO(41755),
      LO = EO(1378);
    const zO = 3e4;

    function nO(OO, yO, EO, LO) {
      const zO = (0, kO.h)(JSON.stringify({
          uploadToken: OO,
          sentAtMs: LO,
          events: []
        })),
        nO = [];
      let dO = [],
        BO = zO;
      for (const HO of yO) {
        const yO = (0, kO.h)(JSON.stringify(HO)) + 1;
        dO.length > 0 && (dO.length >= EO.maxEvents || BO + yO > EO.maxBodyBytes) && (nO.push({
          uploadToken: OO,
          sentAtMs: LO,
          events: dO
        }), dO = [], BO = zO), dO.push(HO), BO += yO
      }
      return dO.length > 0 && nO.push({
        uploadToken: OO,
        sentAtMs: LO,
        events: dO
      }), nO
    }
    async function dO(OO) {
      if (!OO.ok) return {
        outcome: 408 === OO.status || 429 === OO.status || OO.status >= 500 ? "retryLater" : "dropped"
      };
      const yO = await OO.json();
      return "rejected" in yO ? {
        outcome: yO.retryable ? "retryLater" : "refused",
        reason: yO.reason
      } : {
        outcome: "sent"
      }
    }
    async function BO(OO, yO, EO) {
      const kO = (0, LO.B)(zO);
      try {
        const zO = await fetch(OO, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(yO),
            signal: void 0 === EO ? kO : (0, LO.p)([kO, EO])
          }),
          {
            outcome: nO,
            reason: BO
          } = await dO(zO);
        return "refused" === nO || "dropped" === nO ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==BO&&void 0!==BO?BO:zO.status}`), nO) : "sent" === nO ? "uploaded" : "retryLater"
      } catch (nO) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", nO), "retryLater"
      }
    }
  },
  9281: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    let kO = null;

    function LO() {
      return kO ??= (async () => {
        try {
          const OO = navigator.userAgentData;
          return void 0 === OO ? "none (the browser has none)" : await OO.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (OO) {
          return `failed (${String(OO)})`
        }
      })(), kO
    }
  },
  41750: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      d: () => zO,
      e: () => nO,
      h: () => dO,
      j: () => kO
    });
    const kO = "/index/replay/timeline",
      LO = 102400,
      zO = 100,
      nO = 64,
      dO = 32768
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);