export const id = 74;
export const ids = [74];
export const modules = {
  10223: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      d: () => Ak,
      f: () => Tk,
      i: () => wk,
      j: () => ck
    });
    var rk = jk(1074);
    const Yk = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Qk = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function wk(kk) {
      if ("ios" === kk.os) return function(kk) {
        if (null !== kk.appIosVersion) return {
          version: kk.appIosVersion,
          source: "ios_app"
        };
        const Rk = (0, rk.f)(kk.userAgent);
        if (null !== Rk) return {
          version: Rk,
          source: "in_app_browser"
        };
        const {
          browser: jk,
          os: Yk
        } = kk.agent;
        if ("Safari" === jk.name && jk.version) return {
          version: jk.version,
          source: "safari"
        };
        const Qk = Yk.version;
        if ("iOS" !== Yk.name || !Qk) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [wk, Tk = 0] = Qk.split(".").map(Number);
        return wk < 18 || 18 === wk && Tk < 6 ? {
          version: Qk,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Qk}, frozen from iOS 26`
        }
      }(kk);
      const Rk = kk.hintsPlatformVersion;
      if (Rk) return {
        version: Rk,
        source: "client_hints"
      };
      const jk = kk.agent.os.version;
      return jk ? {
        version: jk,
        source: Yk.has(jk) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Tk(kk) {
      const Rk = wk(kk);
      if ("none" === Rk.source) return Rk.why ? `? (${Rk.why})` : "?";
      const jk = "client_hints" === Rk.source && "windows" === kk.os ? `${ck(Rk.version)}, ` : "";
      return `${Rk.version} (${jk}${Qk[Rk.source]})`
    }

    function ck(kk) {
      const Rk = parseInt(kk, 10);
      return Rk >= 13 ? "Windows 11" : Rk >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function yk(kk) {
      var Rk;
      return (null !== (Rk = kk.fullVersionList) && void 0 !== Rk ? Rk : []).filter((kk => {
        let {
          brand: Rk
        } = kk;
        return !/not.a.brand/i.test(Rk)
      }))
    }

    function Uk(kk) {
      var Rk;
      const jk = yk(kk),
        rk = null !== (Rk = jk.find((kk => {
          let {
            brand: Rk
          } = kk;
          return "Chromium" !== Rk
        }))) && void 0 !== Rk ? Rk : jk[0];
      return null !== rk && void 0 !== rk ? rk : null
    }

    function Ak(kk) {
      const Rk = yk(kk).map((kk => {
        let {
          brand: Rk,
          version: jk
        } = kk;
        return `${Rk} ${jk}`
      }));
      return `${kk.platform} ${kk.platformVersion||"?"}, ${Rk.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
    }
  },
  42766: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      ReplayPostHog: () => Jj
    });
    var rk = jk(5652),
      Yk = jk(42769),
      Qk = jk(42751);
    class wk {
      constructor(kk) {
        this.replay = kk, this.unsent = []
      }
      add(kk, Rk) {
        this.unsent.push({
          tag: kk,
          payload: Rk
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Tk = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      ck = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      yk = "redacted",
      Uk = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Ak = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Ck = /\/play\//i,
      Ek = /lobby|party/i;

    function Gk(kk) {
      try {
        return decodeURIComponent(kk)
      } catch {
        return null
      }
    }

    function Lk(kk) {
      const Rk = kk.includes("%") ? Gk(kk) : null;
      if (null === Rk || Rk === kk) return kk;
      let jk = Dk(`?${Rk}`).slice(1);
      return jk === Rk && (jk = Lk(Rk)), jk === Rk ? kk : encodeURIComponent(jk)
    }

    function Dk(kk) {
      return kk.includes("=") || Ck.test(kk) ? kk.replace(Uk, ((kk, Rk, jk, rk) => {
        var Yk;
        const Qk = (null !== (Yk = Gk(jk)) && void 0 !== Yk ? Yk : jk).toLowerCase();
        if (Tk.has(Qk)) return `${Rk}${jk}=${yk}`;
        if (ck.has(Qk) && "" !== rk) return `${Rk}${jk}=<masked>`;
        const wk = Lk(rk);
        return wk === rk ? kk : `${Rk}${jk}=${wk}`
      })).replace(Ak, `$1${yk}`) : kk
    }
    const bk = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Bk(kk, Rk) {
      return bk.has(kk.toLowerCase()) ? Dk(Rk) : Rk
    }

    function Ik(kk) {
      return Ek.test(kk) ? yk : Dk(kk)
    }

    function dk(kk) {
      if (kk)
        for (const [Rk, jk] of Object.entries(kk)) "string" === typeof jk && (kk[Rk] = Dk(jk))
    }

    function lk(kk) {
      var Rk;
      Array.isArray(kk.payload) && (kk.payload = (Rk = kk.payload).some((kk => "string" === typeof kk && Ek.test(kk))) ? [JSON.stringify(yk)] : Rk.map((kk => "string" === typeof kk ? Dk(kk) : kk))), Array.isArray(kk.trace) && (kk.trace = kk.trace.map((kk => "string" === typeof kk ? Dk(kk) : kk)))
    }

    function Sk(kk) {
      if (null === kk) return null;
      const Rk = kk.properties.$snapshot_data;
      return dk(kk.properties), dk(kk.properties.$set), dk(kk.properties.$set_once), dk(kk.$set), dk(kk.$set_once),
        function(kk) {
          if (Array.isArray(kk))
            for (const Rk of kk) {
              const kk = null === Rk || void 0 === Rk ? void 0 : Rk.data;
              if (!kk || "object" !== typeof kk) continue;
              "string" === typeof kk.href && (kk.href = Dk(kk.href));
              const jk = kk.payload;
              jk && "object" === typeof jk && (Rk.type === rk.e.Plugin && "string" === typeof kk.plugin && kk.plugin.includes("console") ? lk(jk) : dk(jk))
            }
        }(Rk), kk
    }
    const qk = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      nk = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Kk = new Set(["data-pad-key", "data-pad-repeat"]),
      ak = new Set(["href", "src", "srcset", "xlink:href"]),
      pk = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      zk = "img, picture, video";

    function Fk(kk, Rk, jk) {
      const rk = kk.toLowerCase();
      return "style" === rk ? Rk.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ak.has(rk) && "A" !== jk.tagName ? Bk(kk, Rk) : qk.has(rk) || nk.has(rk) || rk.startsWith("data-pad-") && !Kk.has(rk) ? Rk : Rk.replace(/\S/g, "*")
    }

    function Hk(kk) {
      if (!/^(https?:\/\/|\/)/i.test(kk)) return kk;
      let Rk;
      try {
        Rk = new URL(kk, "https://bloxd.invalid")
      } catch {
        return kk
      }
      const [jk = "", ...rk] = Rk.pathname.split("/").slice(1), Yk = `/${jk}${rk.some((kk=>""!==kk))?"/*":""}`;
      return kk.startsWith("/") ? Yk : `${Rk.origin}${Yk}`
    }

    function Zk(kk) {
      if (kk)
        for (const [Rk, jk] of Object.entries(kk)) pk.has(Rk) ? delete kk[Rk] : "string" === typeof jk && (kk[Rk] = Hk(jk))
    }

    function tk(kk) {
      ! function(kk) {
        if (Array.isArray(kk))
          for (const Rk of kk) {
            const kk = null === Rk || void 0 === Rk ? void 0 : Rk.data;
            kk && "object" === typeof kk && ("string" === typeof kk.href && (kk.href = Hk(kk.href)), kk.payload && "object" === typeof kk.payload && Zk(kk.payload))
          }
      }(kk.properties.$snapshot_data), Zk(kk.properties), "$screen" === kk.event && String(kk.properties.$screen_name).startsWith("custom: ") && (kk.properties.$screen_name = `custom: ${String(kk.properties.game_analytics_id)}`), Zk(kk.properties.$set), Zk(kk.properties.$set_once), Zk(kk.$set), Zk(kk.$set_once)
    }
    const Xk = rk.j.map((kk => `.${kk}`)).join(", "),
      xk = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      Jk = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      Nk = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", Xk, xk].join(", ");

    function vk(kk, Rk) {
      try {
        if (Rk && null === Rk.closest(Nk)) return kk
      } catch {}
      return "*".repeat(kk.length)
    }

    function fk(kk, Rk, jk) {
      if (Jk.has(kk.toLowerCase())) try {
        if (!jk || null !== jk.closest(xk)) return "*".repeat(Rk.length)
      } catch {
        return "*".repeat(Rk.length)
      }
      return Bk(kk, Rk)
    }
    const ik = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function Vk(kk, Rk) {
      return null !== Rk && void 0 !== Rk && Rk.closest(Xk) && !Rk.closest(xk) ? kk : kk.replace(/\S/g, "*")
    }

    function sk(kk) {
      const Rk = function(kk) {
        return kk.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...ik, zk].join(", "),
            maskTextSelector: "*",
            maskTextFn: kk.showsChat ? Vk : null,
            maskAttributeFn: Fk,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...ik, (Rk = kk.ownOrigins, `img[src^="http"]${Rk.map((kk=>`:not([src^="${kk}/"])`)).join("")}`)].join(", "),
            maskTextSelector: kk.showsChat ? xk : `${xk}, ${Xk}`,
            maskAttributeFn: fk,
            maskInputFn: kk.showsInputs ? vk : null
          }
        };
        var Rk
      }(kk);
      return {
        api_host: kk.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: kk.recordingId,
          isIdentifiedID: !1,
          sessionID: kk.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...ck],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: kk.allowAutomatedBrowsers,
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
        enable_recording_console_log: Rk.enable_recording_console_log,
        before_send: Rk => {
          const jk = Sk(Rk);
          return null === jk || (kk.anonymised && tk(jk), "$snapshot" === jk.event ? function(kk, Rk) {
            const {
              $snapshot_data: jk,
              $window_id: rk
            } = kk.properties;
            try {
              Rk({
                windowId: rk,
                events: jk
              })
            } catch (Yk) {
              console.error("Session replay couldn't take a page recording batch.", Yk)
            }
          }(jk, kk.onDomBatch) : kk.onTimelineEvent(jk)), null
        },
        disable_session_recording: !kk.recordDom,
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
          ...Rk.session_recording
        }
      }
    }

    function uk() {
      return window.__PosthogExtensions__
    }
    var Pk = jk(5912),
      mk = jk(6846),
      hk = jk(5874),
      gk = jk(972),
      ek = jk(975),
      Wk = jk(5896),
      Ok = jk(2324),
      Mk = jk(10223),
      kR = jk(10219),
      RR = jk(117),
      jR = jk(989),
      rR = jk(1089),
      YR = jk(993),
      QR = jk(6883);
    const wR = /^\d{1,10}$/,
      TR = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function cR(kk) {
      return Object.fromEntries(kk.filter((kk => null !== kk[1] && "" !== kk[1])))
    }

    function yR() {
      var kk;
      const Rk = (0, jR.c)();
      return cR([
        ["device_pixel_ratio", Math.round(100 * (0, YR.c)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (kk = ["rec2020", "p3"].find((kk => matchMedia(`(color-gamut: ${kk})`).matches))) && void 0 !== kk ? kk : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, RR.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === Rk ? null : Rk]
      ])
    }

    function UR() {
      const kk = (0, RR.getGpuVendor)();
      return cR([
        ["gpu_vendor", kk],
        ["gpu_family", (0, ek.t)()],
        ["gpu_class", (0, gk.p)(kk)],
        ["gpu_model", (0, ek.w)()]
      ])
    }

    function AR(kk) {
      return void 0 !== kk && TR.test(kk) ? kk : null
    }
    class CR {
      constructor(kk) {
        this.replay = kk, this.refreshHz = null
      }
      start() {
        Promise.all([(0, kR.e)(), (0, QR.u)()]).then((kk => {
          let [Rk] = kk;
          this.tag(function(kk) {
            var Rk, jk;
            const rk = (0, RR.getOperatingSystem)(),
              Yk = AR(null === kk || void 0 === kk ? void 0 : kk.platformVersion),
              Qk = null === kk ? null : (0, Mk.c)(kk),
              wk = AR(null === Qk || void 0 === Qk ? void 0 : Qk.version),
              Tk = (0, Mk.i)({
                os: rk,
                userAgent: navigator.userAgent,
                agent: (0, RR.getUserAgentDetails)(),
                appIosVersion: rR.m,
                hintsPlatformVersion: null !== Yk && void 0 !== Yk ? Yk : void 0
              }),
              ck = "none" === Tk.source || "frozen_user_agent" === Tk.source ? null : Tk;
            return cR([
              ["android_model", (0, QR.e)()],
              ["cpu_architecture", (0, QR.l)()],
              ["os_bitness", "32" === (null === kk || void 0 === kk ? void 0 : kk.bitness) || "64" === (null === kk || void 0 === kk ? void 0 : kk.bitness) ? kk.bitness : null],
              ["browser_full_version", null !== Qk && null !== wk ? `${Qk.brand.slice(0,40)} ${wk}` : null],
              ["real_os_version", null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.version) && void 0 !== Rk ? Rk : null],
              ["real_os_version_source", null !== (jk = null === ck || void 0 === ck ? void 0 : ck.source) && void 0 !== jk ? jk : null],
              ["windows_release", "windows" === rk && null !== Yk ? (0, Mk.j)(Yk) : null]
            ])
          }("string" === typeof Rk ? null : Rk))
        })), Ok.appBridge.ready.then((() => {
          this.tag(function() {
            var kk, Rk;
            const jk = null !== (kk = null === (Rk = Ok.appBridge.appHello) || void 0 === Rk ? void 0 : Rk.build) && void 0 !== kk ? kk : "";
            return cR([
              ["app_version", (0, mk.d)()],
              ["app_build", wR.test(jk) ? jk : null]
            ])
          }())
        })), (0, Wk.m)((kk => {
          this.onAnalyticsUpdate(kk)
        }))
      }
      onAnalyticsUpdate(kk) {
        const Rk = (0, Pk.g)(kk, "bc");
        if (void 0 === Rk) return;
        const jk = Math.round(Rk);
        jk !== this.refreshHz && (this.refreshHz = jk, this.tag(cR([
          ["refresh_hz", jk],
          ["refresh_hz_band", (0, hk.r)(jk)]
        ])))
      }
      tag(kk) {
        Object.keys(kk).length > 0 && this.replay.setSessionProperties(kk)
      }
    }
    var ER = jk(778),
      GR = jk(835);

    function LR() {
      var kk;
      const Rk = navigator,
        jk = new Date;
      return {
        local_hour: jk.getHours(),
        local_weekday: jk.getDay(),
        ...Rk.hardwareConcurrency ? {
          cpu_cores: Rk.hardwareConcurrency
        } : {},
        ...Rk.deviceMemory ? {
          device_memory_gb: Rk.deviceMemory
        } : {},
        ...null !== (kk = Rk.connection) && void 0 !== kk && kk.effectiveType ? {
          network_type: Rk.connection.effectiveType
        } : {},
        ...yR()
      }
    }

    function DR(kk) {
      var Rk;
      const jk = kk.tags;
      return {
        panel_entry_reason: null !== (Rk = jk.recording_reason) && void 0 !== Rk ? Rk : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === jk.sample_rate ? {} : {
          panel_entry_sample_rate: jk.sample_rate
        }
      }
    }

    function bR(kk, Rk) {
      return {
        recording_id: kk.recordingId,
        recording_scopes: kk.scopes.join(","),
        dom_recorded: Rk
      }
    }

    function BR(kk, Rk) {
      const jk = {};
      for (const [rk, Yk] of Object.entries(Rk)) jk[`${kk}${rk}`] = Yk;
      return jk
    }
    var IR = jk(1245),
      dR = jk(7339);
    class lR {
      constructor(kk) {
        this.options = kk, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(kk, Rk) {
        this.evictExpired(kk, Rk);
        let jk = this.buckets.get(kk);
        var rk, Yk;
        (void 0 === jk || Rk - jk.startMs >= this.options.windowMs) && (jk = {
          startMs: Rk,
          count: 0,
          suppressed: null !== (rk = null === (Yk = jk) || void 0 === Yk ? void 0 : Yk.suppressed) && void 0 !== rk ? rk : 0
        }, this.buckets.set(kk, jk));
        if (jk.count >= this.options.maxPerWindow) return jk.suppressed++, null;
        jk.count++;
        const Qk = jk.suppressed;
        return jk.suppressed = 0, Qk
      }
      evictExpired(kk, Rk) {
        if (!(Rk - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Rk;
          for (const [jk, rk] of this.buckets) {
            const Yk = (Rk - rk.startMs) / this.options.windowMs;
            jk !== kk && Yk >= (0 === rk.suppressed ? 1 : 10) && this.buckets.delete(jk)
          }
        }
      }
    }

    function SR(kk, Rk, jk) {
      const rk = new URL(kk);
      return rk.pathname = `${rk.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Rk)}`, rk.searchParams.set("timestamp", String(Math.round(jk - 5e3))), rk.toString()
    }
    class qR {
      constructor(kk) {
        this.options = kk, this.throttle = new lR({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(kk, Rk) {
        const jk = Date.now(),
          rk = this.throttle.allow("logged", jk);
        var Yk;
        null !== rk && this.options.captureError(kk.message || kk.name, {
          error_name: kk.name || null,
          error_fingerprint: null !== (Yk = Rk.fingerprint) && void 0 !== Yk ? Yk : null,
          suppressed_since_last: rk
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: SR(this.options.dashboardHost, this.options.getSessionId(), jk)
          } : {}
        }
      }
    }

    function nR(kk) {
      return kk < 50 ? "<50" : kk < 100 ? "50-100" : kk < 200 ? "100-200" : kk < 400 ? "200-400" : "400+"
    }
    class KR {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(kk, Rk) {
        this.gamesJoined.includes(kk) || this.gamesJoined.push(kk), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Rk,
          leftAtMs: null
        })
      }
      gameLeft(kk) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = kk)
      }
      setFlag(kk) {
        return !this.flags.has(kk) && (this.flags.add(kk), !0)
      }
      setFpsTags(kk) {
        this.fpsTags = kk
      }
      addHitch(kk) {
        return !(kk <= this.maxHitchMs) && (this.maxHitchMs = kk, !0)
      }
      addPingSample(kk) {
        const Rk = this.pingTags();
        this.pingSumMs += kk, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, kk);
        const jk = this.pingTags();
        return (null === Rk || void 0 === Rk ? void 0 : Rk.ping_avg_bucket) !== (null === jk || void 0 === jk ? void 0 : jk.ping_avg_bucket) || (null === Rk || void 0 === Rk ? void 0 : Rk.ping_max_bucket) !== (null === jk || void 0 === jk ? void 0 : jk.ping_max_bucket)
      }
      addUnboundKeyPresses(kk) {
        for (const [jk, rk] of kk) {
          var Rk;
          this.unboundKeyPresses.set(jk, (null !== (Rk = this.unboundKeyPresses.get(jk)) && void 0 !== Rk ? Rk : 0) + rk)
        }
      }
      setPointerDevice(kk) {
        const Rk = kk !== this.pointerDevice;
        return this.pointerDevice = kk, Rk
      }
      toProperties() {
        var kk;
        let Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (kk = this.gamesJoined[0]) && void 0 !== kk ? kk : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Rk),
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
        let kk = 0,
          Rk = "",
          jk = 0;
        for (const [rk, Yk] of this.unboundKeyPresses) kk += Yk, (Yk > jk || Yk === jk && rk < Rk) && (Rk = rk, jk = Yk);
        return {
          unbound_key_presses: kk,
          top_unbound_key: Rk
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: nR(this.pingSumMs / this.pingSamples),
          ping_max_bucket: nR(this.maxPingMs)
        }
      }
      isQuickQuit(kk) {
        var Rk;
        if (null === this.firstGame) return !1;
        const jk = null !== (Rk = this.firstGame.leftAtMs) && void 0 !== Rk ? Rk : kk;
        return null !== jk && jk - this.firstGame.joinedAtMs < rk.u
      }
    }
    var aR = jk(446),
      pR = jk(784),
      zR = jk(472),
      FR = jk(1356),
      HR = jk(782),
      ZR = jk(21),
      oR = jk(2604),
      tR = jk(1807),
      XR = jk(29),
      xR = jk(1802),
      JR = jk(1663),
      NR = jk(2022),
      vR = jk(3052),
      fR = jk(2194),
      iR = jk(42736),
      VR = jk(42727),
      sR = jk(1737);
    class uR {
      constructor(kk, Rk, jk) {
        this.replay = kk, this.quitContext = Rk, this.flows = jk, this.errorThrottle = new lR({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new lR({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (kk => {
            const Rk = kk.error;
            this.captureError("error", kk.message, kk.filename ? `${kk.filename}:${kk.lineno}:${kk.colno}` : null, Rk instanceof Error ? Rk.name : null, (0, VR.b)(kk))
          })), window.addEventListener("unhandledrejection", (kk => {
            const Rk = kk.reason;
            this.captureError("unhandled_rejection", Rk instanceof Error ? Rk.message : String(Rk), null, Rk instanceof Error ? Rk.name : null, (0, VR.b)(kk))
          })), XR.l.subscribe("unrecoverableError", (kk => {
            this.captureError("unrecoverable", kk, null, null, !0)
          })),
          function(kk) {
            var Rk, jk;
            if ("undefined" === typeof PerformanceObserver || null === (Rk = null === (jk = PerformanceObserver.supportedEntryTypes) || void 0 === jk ? void 0 : jk.includes("long-animation-frame")) || void 0 === Rk || !Rk) return;
            let rk = null;
            new PerformanceObserver((Rk => {
              for (const Qk of Rk.getEntries()) {
                var jk, Yk;
                const Rk = Qk,
                  wk = !(null !== rk && Rk.startTime - rk.endMs < 50) || Rk.duration >= 3 * (null !== (jk = null === (Yk = rk) || void 0 === Yk ? void 0 : Yk.durationMs) && void 0 !== jk ? jk : 0);
                rk = {
                  endMs: Rk.startTime + Rk.duration,
                  durationMs: Rk.duration
                }, !document.hidden && Rk.duration >= 100 && wk && kk({
                  frameMs: Rk.duration,
                  mainThreadMs: (0, sR.o)(Rk)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((kk => {
            this.onFrameHitch(kk)
          }))
      }
      attachToRender() {
        var kk;
        if (this.attachedToRender) return;
        const Rk = (0, JR.jb)().gameRender();
        if (null === Rk) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", Rk.renderer]
          ]),
          ...UR()
        });
        const jk = null !== (kk = Rk.contextEvents) && void 0 !== kk ? kk : Rk.canvas;
        jk.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), jk.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(kk, Rk, jk, Yk, Qk) {
        const wk = Ik(Rk).slice(0, 300);
        Qk && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Tk = this.errorThrottle.allow(`${kk}:${wk}`, Date.now());
        null !== Tk && (this.replay.captureClientError(kk, wk, {
          source: jk,
          error_name: Yk,
          suppressed_since_last: Tk
        }), this.replay.addReplayMarker(rk.s.error, {
          kind: kk,
          message: wk
        }))
      }
      onFrameHitch(kk) {
        let {
          frameMs: Rk,
          mainThreadMs: jk
        } = kk;
        const rk = this.flows.stay;
        if (null === rk || null === rk.playableAtMs || performance.now() - rk.playableAtMs < 2e3) return;
        (0, fR.w)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Rk));
        const Yk = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Yk && this.replay.capture("frame_hitch", {
          dc: Math.round(Rk),
          main_thread_ms: Math.round(jk),
          game_name_with_variation: rk.name,
          suppressed_since_last: Yk
        })
      }
    }
    var PR = jk(9588),
      mR = jk(460),
      hR = jk(1397);
    class gR {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = kk, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Rk ? 1 / 0 : kk.indexOf(Rk)
      }
      reach(kk) {
        const Rk = this.steps.indexOf(kk);
        if (Rk > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Rk), null;
        const jk = Rk === this.gateIndex ? Math.max(Rk, this.heldIndex) : Rk;
        return jk <= this.furthestIndex ? null : (this.furthestIndex = jk, jk)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const eR = {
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
    class WR {
      constructor(kk) {
        this.threshold = kk, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(kk) {
        const {
          count: Rk,
          windowMs: jk
        } = this.threshold;
        if (!this.armed && kk - this.lastAtMs >= jk && (this.armed = !0), this.lastAtMs = kk, !this.armed) return !1;
        for (this.times.push(kk); this.times.length > 0 && kk - this.times[0] >= jk;) this.times.shift();
        return !(this.times.length < Rk) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class OR {
      constructor(kk) {
        this.onSignal = kk, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Rk, jk] of Object.entries(eR)) this.bursts.set(Rk, new WR(jk))
      }
      note(kk, Rk) {
        if (this.bursts.get(kk).note(Rk)) {
          const {
            count: Rk,
            windowMs: jk
          } = eR[kk];
          this.signal(kk, Rk, jk)
        }
      }
      checkIdle(kk) {
        let {
          nowMs: Rk,
          lastInputAtMs: jk,
          pointerLocked: rk,
          playable: Yk,
          visible: Qk
        } = kk;
        Rk - (null !== jk && void 0 !== jk ? jk : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && rk && Yk && Qk && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = kk && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (kk ? 1 : 0),
          frustration_signals: Rk.join(",")
        }
      }
      signal(kk, Rk, jk) {
        this.signalCount++, this.seen.includes(kk) || this.seen.push(kk), this.onSignal(kk, Rk, jk)
      }
    }
    const MR = PR.j.indexOf("first_input"),
      kj = PR.j.indexOf("first_move"),
      Rj = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class jj {
      constructor(kk, Rk, jk) {
        this.replay = kk, this.quitContext = Rk, this.deps = jk, this.ladder = new gR(PR.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new lR({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new wk(kk), this.frustration = new OR(((kk, Rk, jk) => {
          this.onFrustration(kk, Rk, jk)
        })), Rk.setFlowProperties((kk => this.quitProperties(kk)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var kk;
        this.reachStep("page_loaded"), XR.l.subscribe("sessionReplayStayOpened", (kk => {
          this.resendStay(kk)
        })), XR.l.subscribe("pointerLockUpdate", (kk => {
          this.pointerLockChanged(kk)
        })), XR.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), XR.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), XR.l.subscribe("controlsTutorialShown", (kk => {
          this.controlsTutorialShown(kk)
        })), XR.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), XR.l.subscribe("appManagerUpdated|menuStack", (kk => {
          this.menuStackChanged(kk)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (kk = (0, iR.d)()) || void 0 === kk || kk.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(kk, Rk, jk) {
        const rk = jk && Rk === this.lastGameName;
        this.lastGameName = Rk, this.stopWatchingMoves();
        const Yk = {
          name: Rk,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new gR(PR.j, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Yk, this.reachStayStep("joined"), kk >= 2 && !rk && this.reachStep("second_game"), Yk
      }
      gamePlayable() {
        const kk = this.currentStay;
        null !== kk && (kk.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const kk = this.currentStay;
        null === kk || null === kk.playableAtMs || kk.ladder.furthestStepIndex >= MR || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      vA() {
        var kk, Rk, jk;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (kk = this.quitContext.getLastInputAtMs()) && void 0 !== kk ? kk : 0, null !== (Rk = null === (jk = this.currentStay) || void 0 === jk ? void 0 : jk.playableAtMs) && void 0 !== Rk ? Rk : 0),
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
          input: Rj[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(kk) {
        const Rk = this.menuStack;
        this.menuStack = kk;
        const jk = (0, hR.z)(kk);
        if (null === jk || Rk.includes(jk)) return;
        if ("dialog" === jk.kind) return void this.menuOpened(jk.menu, "inventory" === jk.menu ? "first_inventory_open" : null);
        const rk = "pause" === jk.kind || jk.page === mR.r.SETTINGS;
        this.menuOpened("pause" === jk.kind ? "pause" : jk.page, rk ? "first_settings_open" : null), rk && !(0, hR.g)(Rk) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(kk) {
        kk ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(kk) {
        const Rk = `controls_tutorial_${kk}`;
        this.activations.has(Rk) || (this.activations.add(Rk), this.replay.capture("controls_tutorial_shown", {
          tutorial: kk,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const kk = this.currentStay;
        null !== kk && kk.unboundKeyPresses < PR.l && (kk.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: kk.unboundKeyPresses
        }))
      }
      noteFrustration(kk) {
        this.frustration.note(kk, this.deps.now())
      }
      quitProperties(kk) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(kk),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var kk;
        return {
          furthest_step: null !== (kk = this.ladder.furthest) && void 0 !== kk ? kk : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(kk) {
        null !== this.ladder.reach(kk) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(rk.s.step, {
          step: PR.d.indexOf(kk)
        }))
      }
      resendStay(kk) {
        const Rk = this.currentStay;
        var jk;
        null !== Rk && Rk.name === kk && this.deps.publishStayProgress({
          furthestStep: null !== (jk = Rk.ladder.furthest) && void 0 !== jk ? jk : void 0,
          unboundKeyPresses: Rk.unboundKeyPresses
        })
      }
      reachStayStep(kk) {
        var Rk;
        const jk = null === (Rk = this.currentStay) || void 0 === Rk ? void 0 : Rk.ladder;
        void 0 !== jk && null !== jk.reach(kk) && this.deps.publishStayProgress({
          furthestStep: jk.furthest
        })
      }
      menuOpened(kk, Rk) {
        this.replay.capture("menu_opened", {
          menu: kk
        }), null !== Rk && this.activate(Rk)
      }
      activate(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(kk) || (this.activations.add(kk), this.replay.capture(kk, {
          ...Rk,
          ...this.timing()
        }))
      }
      timing() {
        var kk, Rk;
        const jk = this.deps.now(),
          rk = null !== (kk = null === (Rk = this.currentStay) || void 0 === Rk ? void 0 : Rk.playableAtMs) && void 0 !== kk ? kk : null;
        return {
          ms_since_page_load: Math.round(jk),
          ms_since_playable: null === rk ? null : Math.round(jk - rk)
        }
      }
      onFrustration(kk, Rk, jk) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(rk.s.frustration, {
          signal: PR.f.indexOf(kk)
        });
        const Yk = this.frustrationThrottle.allow(kk, Date.now());
        null !== Yk && this.replay.capture("frustration_signal", {
          signal: kk,
          count: Rk,
          window_ms: jk,
          suppressed_since_last: Yk
        })
      }
      watchMoves() {
        var kk, Rk;
        if (0 === this.moveSubscriptions.length && (null !== (kk = null === (Rk = this.currentStay) || void 0 === Rk ? void 0 : Rk.ladder.furthestStepIndex) && void 0 !== kk ? kk : 1 / 0) < kj) {
          const kk = () => {
            this.moved()
          };
          this.moveSubscriptions = [XR.l.subscribe("usedKeyboard", kk), XR.l.subscribe("stickMoved", kk)]
        }
      }
      stopWatchingMoves() {
        for (const kk of this.moveSubscriptions) XR.l.unsubscribe(kk);
        this.moveSubscriptions = []
      }
    }
    const rj = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Yj = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Qj(kk) {
      var Rk;
      return null !== (Rk = Yj.find((Rk => kk.includes(Rk)))) && void 0 !== Rk ? Rk : "none"
    }

    function wj(kk, Rk, jk) {
      return null !== kk && Rk - kk < jk
    }
    class Tj {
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
      setFlowProperties(kk) {
        this.flowProperties = kk
      }
      noteInput(kk) {
        this.history.lastInputAtMs = kk
      }
      noteHitch(kk) {
        this.history.lastHitchAtMs = kk
      }
      noteDeath(kk) {
        this.history.lastDeathAtMs = kk
      }
      noteError(kk) {
        this.history.lastErrorAtMs = kk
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
      noteAdFinished(kk) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = kk
      }
      noteLoadStep(kk) {
        this.lastLoadStep = kk
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(kk) {
        const Rk = function(kk, Rk) {
            var jk, rk;
            const Yk = [];
            return wj(Rk.lastHitchAtMs, kk.nowMs, 15e3) && Yk.push("quit_after_hitch"), wj(Rk.lastDeathAtMs, kk.nowMs, 15e3) && Yk.push("quit_after_death"), kk.loading ? Yk.push("quit_during_load") : "page" !== kk.quitFrom || kk.inGame && !kk.menuOpen || Yk.push("quit_in_menu"), wj(null !== (jk = Rk.lastInputAtMs) && void 0 !== jk ? jk : 0, kk.nowMs, 6e4) || Yk.push("quit_idle"), (!0 === Rk.adPlaying || wj(null !== (rk = Rk.lastAdFinishedAtMs) && void 0 !== rk ? rk : null, kk.nowMs, 3e4)) && Yk.push("quit_after_ad"), Yk
          }(kk, this.history),
          jk = function(kk, Rk) {
            var jk;
            return wj(Rk.lastDeathAtMs, kk, 1e4) || wj(null !== (jk = Rk.lastErrorAtMs) && void 0 !== jk ? jk : null, kk, 1e4)
          }(kk.nowMs, this.history),
          rk = {
            quit_from: kk.quitFrom,
            in_game: kk.inGame,
            quit_reasons: Rk.join(","),
            quit_reason: Qj(Rk),
            rage_quit: jk,
            ...this.flowProperties(jk)
          };
        var Yk;
        Rk.includes("quit_during_load") && (rk.last_load_step = null !== (Yk = this.lastLoadStep) && void 0 !== Yk ? Yk : "none");
        null !== kk.gameName && (rk.game_name_with_variation = kk.gameName, rk.game_name = (0, zR.Tb)(kk.gameName));
        for (const Qk of rj) rk[Qk] = Rk.includes(Qk);
        return {
          reasons: Rk,
          properties: rk
        }
      }
    }
    class cj {
      constructor(kk) {
        this.deps = kk, this.quitContext = new Tj, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(kk) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", kk)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(kk) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: kk
        })
      }
      gameLeft(kk) {
        const Rk = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          jk = this.switching,
          rk = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === kk) return;
        if (jk || (this.loading = !1), Rk) return void this.quitContext.forgetGame();
        const Yk = this.quitContext.quit({
          quitFrom: "game",
          gameName: kk,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: rk,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), jk ? this.captureSwitch(Yk) : this.startPendingQuit(Yk)
      }
      gameReplayOpened(kk) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(kk), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: kk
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
      pageHidden(kk) {
        if (this.exited) return;
        this.exited = !0;
        const Rk = this.pendingQuit;
        null !== Rk && (clearTimeout(Rk.timer), this.pendingQuit = null, this.deps.onGameQuit(Rk.quit), this.deps.captureOnExit("quit_context", Rk.quit.properties, Rk.atEpochMs));
        const jk = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          rk = this.quitContext.quit(jk);
        this.inGame && this.deps.onGameQuit(rk), this.deps.captureOnExit("quit_context", {
          ...kk,
          ...rk.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(kk) {
        this.resolvePendingQuitAsSwitch();
        const Rk = {
          quit: kk,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Rk && (this.pendingQuit = null, this.deps.onGameQuit(kk), this.deps.capture("quit_context", kk.properties, Rk.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Rk
      }
      resolvePendingQuitAsSwitch() {
        const kk = this.pendingQuit;
        null !== kk && (clearTimeout(kk.timer), this.pendingQuit = null, "string" === typeof kk.quit.properties.game_name_with_variation && this.captureSwitch(kk.quit))
      }
      captureSwitch(kk) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: kk.properties.game_name_with_variation,
          from_game_name: kk.properties.game_name,
          after_death: kk.reasons.includes("quit_after_death"),
          after_hitch: kk.reasons.includes("quit_after_hitch")
        })
      }
    }
    var yj = jk(9602);
    class Uj {
      constructor(kk) {
        this.replay = kk, this.pointerLockThrottle = new lR({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(kk) {
        kk.onUnboundKey((kk => {
          this.onUnboundKey(kk)
        })), kk.onPointerLock((kk => {
          const Rk = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Rk && this.replay.capture("pointer_lock_changed", {
            locked: kk,
            in_game: "inGame" === ZR.c.get("gameState"),
            menu_open: (0, fR.w)(),
            suppressed_since_last: Rk
          })
        })), XR.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(kk) {
        var Rk, jk;
        const rk = (0, xR.e)().gameNameWithVariation;
        rk !== this.game && (this.flush(!1), this.game = rk);
        const Yk = null !== (Rk = (0, yj.h)(kk)) && void 0 !== Rk ? Rk : kk;
        this.counts.set(Yk, (null !== (jk = this.counts.get(Yk)) && void 0 !== jk ? jk : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(kk) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Rk = (jk = this.counts, [...jk].sort(((kk, Rk) => Rk[1] - kk[1] || (kk[0] < Rk[0] ? -1 : 1))));
        var jk;
        let rk = 0;
        for (const [, Qk] of Rk) rk += Qk;
        const Yk = {
          key_counts: Object.fromEntries(Rk),
          keys: Rk.map((kk => {
            let [Rk] = kk;
            return Rk
          })).join(","),
          top_key: Rk[0][0],
          presses: rk,
          game_name: null === this.game ? null : (0, zR.Tb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), kk ? this.replay.captureOnExit("unbound_keys", Yk) : this.replay.capture("unbound_keys", Yk)
      }
    }
    var Aj = jk(761);

    function Cj(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = Aj.k[kk]) || void 0 === jk ? void 0 : jk.toLowerCase()) && void 0 !== Rk ? Rk : String(kk)
    }
    class Ej {
      constructor(kk, Rk) {
        this.replay = kk, this.quitContext = Rk, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(kk) {
        if (this.steps.has(kk)) return;
        const Rk = performance.now();
        this.steps.set(kk, Rk);
        const jk = Cj(kk);
        this.quitContext.noteLoadStep(jk), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: jk,
          step_number: kk,
          ms_since_page_load: Math.round(Rk),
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
        let kk = null,
          Rk = null;
        for (const [rk, Yk] of [...this.steps].sort(((kk, Rk) => kk[1] - Rk[1]))) null !== Rk && (null === kk || Yk - Rk > kk.ms) && (kk = {
          step: rk,
          ms: Yk - Rk
        }), Rk = Yk;
        const jk = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: jk,
          slowest_load_step: null === kk ? null : Cj(kk.step),
          slowest_load_step_ms: null === kk ? null : Math.round(kk.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var Gj = jk(796);
    class Lj {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(kk) {
        if (this.events++, 0 !== kk.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Rk,
            deltaY: jk
          } = kk;
          0 === Rk || 0 === jk || kk.shiftKey || this.diagonals++, 0 !== jk && this.addPixelStep(Math.abs(jk))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(kk) {
        this.pixelEvents++, 0 === this.notch && kk >= 10 && (this.notch = kk), (kk >= 2 && kk === this.previousDelta || this.isWholeNotches(kk)) && this.mouseLikeEvents++, this.previousDelta = kk
      }
      isWholeNotches(kk) {
        if (0 === this.notch || kk < 10) return !1;
        const Rk = kk > this.notch ? kk / this.notch : this.notch / kk;
        return Math.abs(Rk - Math.round(Rk)) < .02
      }
      decide() {
        const kk = this.pixelEvents >= 20,
          Rk = this.sawPinchGesture || this.diagonals > 0,
          jk = this.sawPinchGesture || this.diagonals >= 3 || kk && this.mouseLikeEvents <= .3 * this.pixelEvents,
          rk = this.lineEvents >= 3 || kk && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return jk && this.lineEvents > 0 || rk && Rk ? "unknown" : jk ? "touchpad" : rk ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Dj {
      constructor(kk) {
        this.replay = kk, this.classifier = new Lj, this.listening = new AbortController
      }
      start() {
        const kk = (0, Gj.b)();
        if ("touchOnly" === kk) return;
        const Rk = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (kk => {
          this.settle(this.classifier.addWheel(kk))
        }), Rk), "mouseOnly" === kk && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Rk)
      }
      settle(kk) {
        null !== kk && (this.listening.abort(), this.replay.setPointerDevice(kk))
      }
    }
    const bj = ["keydown", "pointerdown", "touchstart"];

    function Bj() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Ij {
      constructor(kk) {
        this.replay = kk, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(kk) {
            var Rk;
            let jk = !1;
            const rk = (Rk, rk, Yk) => {
              jk || (jk = !0, kk(Rk, rk, Yk))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Rk = PerformanceObserver.supportedEntryTypes) && void 0 !== Rk && Rk.includes("first-input")) {
              const kk = new PerformanceObserver((Rk => {
                const [jk] = Rk.getEntries();
                kk.disconnect(), rk(jk.name, jk.startTime, !0)
              }));
              return void kk.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Yk = new AbortController,
              Qk = kk => {
                Yk.abort(), rk(kk.type, kk.timeStamp, !1)
              };
            for (const wk of bj) window.addEventListener(wk, Qk, {
              capture: !0,
              passive: !0,
              signal: Yk.signal
            })
          }(((kk, Rk, jk) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", kk],
              ["ms_since_page_load", Math.round(Rk)],
              ["buffered", jk]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(kk, Rk) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", kk],
          ["ms_since_playable", Math.round(performance.now() - Rk)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const kk = Bj(),
          Rk = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: kk ? Math.round(kk.responseStart) : null,
          first_contentful_paint_ms: Rk ? Math.round(Rk.startTime) : null,
          dom_content_loaded_ms: null !== kk && void 0 !== kk && kk.domContentLoadedEventEnd ? Math.round(kk.domContentLoadedEventEnd) : null,
          transfer_kb: kk ? Math.round(kk.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const jk = () => {
          var kk, Rk;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (kk = null === (Rk = Bj()) || void 0 === Rk ? void 0 : Rk.loadEventStart) && void 0 !== kk ? kk : performance.now())
          })
        };
        "complete" === document.readyState ? jk() : window.addEventListener("load", jk, {
          once: !0
        })
      }
    }
    class dj {
      constructor(kk, Rk) {
        this.replay = kk, this.quitContext = Rk, this.settings = ZR.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        XR.l.subscribe("purchaseStarted", (kk => {
          let {
            product: Rk
          } = kk;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Rk
          })
        })), XR.l.subscribe("purchaseEnded", (kk => {
          let {
            outcome: Rk
          } = kk;
          this.replay.capture("purchase_ended", {
            outcome: Rk
          })
        })), XR.l.subscribe("adRequested", (kk => {
          let {
            adKind: Rk,
            provider: jk
          } = kk;
          this.adRequest = {
            adKind: Rk,
            provider: jk,
            atMs: performance.now()
          }
        })), XR.l.subscribe("appManagerUpdated|soundOnFromAd", (kk => {
          kk && null !== this.playingAd ? this.onAdFinished() : kk || null !== this.playingAd || this.onAdStarted()
        })), XR.l.subscribe("appManagerUpdated|clientEscMenuOptions", (kk => {
          ZR.c.isApplyingDefaults ? this.settings = kk : this.onSettingsChanged(kk)
        }))
      }
      onAdStarted() {
        var kk, Rk;
        const jk = performance.now(),
          rk = null !== this.adRequest && jk - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (kk = null === rk || void 0 === rk ? void 0 : rk.adKind) && void 0 !== kk ? kk : "unknown",
          provider: null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.provider) && void 0 !== Rk ? Rk : null,
          startedAtMs: jk
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, jk))
      }
      onAdFinished() {
        const kk = performance.now(),
          Rk = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(kk), this.replay.capture("ad_finished", {
          ...this.adProperties(Rk, kk),
          ad_ms: Math.round(kk - Rk.startedAtMs)
        })
      }
      adProperties(kk, Rk) {
        return {
          ad_kind: kk.ad_kind,
          provider: kk.provider,
          minutes_since_page_load: Math.floor(Rk / 6e4),
          in_game: "inGame" === ZR.c.get("gameState")
        }
      }
      onSettingsChanged(kk) {
        Object.assign(this.pendingSettings, function(kk, Rk) {
          const jk = {};
          for (const rk of Object.keys(Rk)) kk[rk] !== Rk[rk] && (jk[rk] = Rk[rk]);
          return jk
        }(this.settings, kk)), this.settings = kk, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function lj(kk) {
      switch ((0, aR.p)(kk)) {
        case pR.d.DISCORD_GUILD:
          return "discord_guild";
        case pR.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, aR.F)(kk) ? "public" : "private"
      }
    }
    class Sj {
      constructor(kk) {
        this.replay = kk, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Ij(kk), this.leaves = new cj({
          capture: (Rk, jk, rk) => {
            void 0 === rk ? kk.capture(Rk, jk) : kk.captureAt(Rk, jk, rk)
          },
          captureOnExit: (Rk, jk, rk) => {
            kk.captureOnExit(Rk, jk, rk)
          },
          onGameQuit: kk => {
            let {
              reasons: Rk,
              properties: jk
            } = kk;
            const rk = jk.game_name_with_variation;
            XR.l.EA("sessionReplayGameQuit", {
              reasons: Rk,
              gameName: "string" === typeof rk ? rk : null
            })
          },
          isMenuOpen: fR.w,
          isJoinAbandoned: vR.g,
          now: () => performance.now()
        }), this.joinLoad = new Ej(kk, this.leaves.quitContext), this.flows = function(kk, Rk) {
          return new jj(kk, Rk, {
            now: () => performance.now(),
            isTouchScreen: () => ZR.c.get("isTouchScreen"),
            getInputDevice: () => ZR.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: kk => {
              XR.l.EA("sessionReplayStayProgress", kk)
            }
          })
        }(kk, this.leaves.quitContext), this.health = new uR(kk, this.leaves.quitContext, this.flows)
      }
      start() {
        const kk = (0, iR.d)(),
          Rk = new Uj(this.replay);
        null !== kk && Rk.start(kk), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const jk = ZR.c.get("gameState");
        "inGame" === jk ? this.joinConnectedGame() : "loadingScreen" !== jk && "findingLobby" !== jk || this.leaves.joinStarted(), this.subscribeToGameFlow(), new dj(this.replay, this.leaves.quitContext).start(), new Dj(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, JR.$)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.xI()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Rk.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (kk => {
          kk.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const kk = kk => {
          var Rk, jk;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(kk.timeStamp), this.flows.input();
          const rk = null !== (Rk = null === (jk = this.flows.stay) || void 0 === jk ? void 0 : jk.playableAtMs) && void 0 !== Rk ? Rk : null;
          this.pageEvents.firstInGameInputSent || null === rk || this.pageEvents.onFirstInGameInput(kk.type, rk)
        };
        for (const Rk of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Rk, kk, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        XR.l.subscribe("joinedGame", (kk => {
          let {
            gameNameWithVariation: Rk,
            lobbyName: jk
          } = kk;
          (0, vR.g)() || this.onJoinedGame(Rk, jk)
        })), XR.l.subscribe("leaveGame", (() => {
          var kk, Rk;
          const jk = null !== (kk = null === (Rk = this.flows.stay) || void 0 === Rk ? void 0 : Rk.name) && void 0 !== kk ? kk : null;
          this.onLeftGame(), this.leaves.gameLeft(jk)
        })), XR.l.subscribe("replayViewer|replayLoaded", (() => {
          const kk = this.flows.stay;
          null !== kk && (this.onLeftGame(), this.leaves.gameReplayOpened(kk.name))
        })), XR.l.subscribe("matchmakeAndPlayStepCompleted", (kk => {
          let {
            step: Rk
          } = kk;
          this.joinLoad.stepCompleted(Rk)
        })), XR.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), XR.l.subscribe("joinFailed", (kk => {
          let {
            step: Rk,
            severity: jk
          } = kk;
          this.leaves.joinFailed({
            step: Rk,
            severity: jk,
            game_name_with_variation: (0, xR.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), XR.l.subscribe("kickedForAfk", (() => {
          var kk, Rk;
          this.leaves.kickedForAfk(null !== (kk = null === (Rk = this.flows.stay) || void 0 === Rk ? void 0 : Rk.name) && void 0 !== kk ? kk : null)
        })), XR.l.subscribe("unwantedLeftGame", (kk => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: kk.reason,
            can_reconnect: kk.canReconnect,
            automatically_reconnect: kk.automaticallyReconnect,
            requires_refresh: kk.requiresRefresh
          })
        })), XR.l.subscribe("appManagerUpdated|gameState", (kk => {
          "loadingScreen" === kk ? this.leaves.joinStarted() : "findingLobby" === kk ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: ZR.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === kk ? this.onPlayable() : "landingPage" === kk && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), XR.l.subscribe("appManagerUpdated|gameEntrySource", (kk => {
          "autoReconnect" !== kk && "manualReconnect" !== kk || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === kk
          })
        })), XR.l.subscribe("sessionReplayPlayerKill", (kk => {
          let {
            killstreak: Rk
          } = kk;
          this.replay.capture("player_kill", {
            killstreak: Rk
          })
        }))
      }
      onPlayable() {
        (0, vR.g)() || (0, xR.i)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, xR.i)()) return;
        const {
          gameNameWithVariation: kk,
          lobbyName: Rk
        } = (0, xR.e)();
        null !== kk && null !== Rk ? this.onJoinedGame(kk, Rk) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(kk, Rk) {
        this.replay.takeFullSnapshot();
        const jk = (0, aR.F)(Rk),
          rk = ZR.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, kk, "autoReconnect" === rk || "manualReconnect" === rk), "inGame" === ZR.c.get("gameState") && this.flows.gamePlayable();
        const Yk = NR.clientSidePartyStateManager.getPartyInformation(),
          Qk = {
            game_name: (0, zR.Tb)(kk),
            game_name_with_variation: kk,
            game_number: this.gamesJoined,
            game_analytics_id: (0, FR.g)(kk, jk),
            is_custom_game: (0, HR.j)(kk),
            lobby_type: lj(Rk),
            in_party: null !== Yk,
            party_size: null === Yk ? 0 : Yk.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(kk, Qk), this.replay.capture("game_joined", {
          ...Qk,
          entry_source: rk
        }), this.replay.capture("$screen", {
          $screen_name: Qk.is_custom_game ? `custom: ${Qk.game_analytics_id}` : Qk.game_name
        }), this.subscribeToDeaths(kk)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const kk = this.flows.stay;
        null !== kk && (this.replay.capture("game_left", {
          game_name_with_variation: kk.name,
          duration_ms: Date.now() - kk.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(kk) {
        this.unsubscribeDeaths();
        let Rk = !0;
        this.unsubscribeDeaths = oR.gameBridge.subscribe("localPlayerAliveSet", (jk => {
          const Yk = Rk && !jk;
          if (Rk = jk, Yk) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Rk, jk, Yk] = oR.gameBridge.lookup("localPos", null), Qk = {
              x: Math.round(Rk),
              y: Math.round(jk),
              z: Math.round(Yk)
            }, wk = this.flows.stay, Tk = null === wk ? {} : {
              death_number: ++wk.deaths,
              seconds_since_join: Math.round((Date.now() - wk.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Qk,
              game_name_with_variation: kk,
              ...Tk
            }), this.replay.addReplayMarker(rk.s.death, Qk)
          }
        }))
      }
      xI() {
        this.health.attachToRender();
        const kk = performance.now(),
          Rk = kk - this.lastTickMs,
          jk = Rk <= 5e3,
          Yk = this.flows.stay;
        if (null !== Yk && null !== Yk.playableAtMs && !document.hidden && jk && Yk.visiblePlayedMs < 6e4 && (Yk.visiblePlayedMs += Rk, Yk.visiblePlayedMs >= 6e4)) {
          const Rk = Math.round(kk);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Yk.name,
            ms_since_page_load: Rk,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Rk
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.vA();
        const Qk = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Qk && jk && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Rk : null);
        const wk = Qk ? (0, tR.e)() : null;
        var Tk;
        (null !== wk && this.replay.addPingSample(wk), this.framesThisTick = 0, this.lastTickMs = kk, this.ticks++, this.ticks % 2 === 0) && (Qk && (this.inputSinceActiveMarker || !0 === (null === (Tk = (0, iR.d)()) || void 0 === Tk ? void 0 : Tk.isHeld())) && this.replay.addReplayMarker(rk.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var qj = jk(42681),
      nj = jk(1556),
      Kj = jk(1543),
      aj = jk(42689),
      pj = jk(42776);

    function zj(kk) {
      return kk.map((kk => {
        let {
          event: Rk
        } = kk;
        return Rk.uuid
      }))
    }

    function Fj(kk) {
      return kk.length + 64
    }
    async function Hj() {
      return new Response("{}")
    }

    function Zj(kk, Rk, jk, rk) {
      return aj.h.fetch(kk, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Rk,
        signal: (0, nj.v)(3e4)
      }, jk, void 0, rk)
    }
    class oj {
      constructor(kk) {
        var Rk, jk, rk, Yk;
        let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = kk, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Rk = Qk.url) && void 0 !== Rk ? Rk : `${Kj.clientSideServerUrls.indexUrl}${qj.o}`, this.post = null !== (jk = Qk.post) && void 0 !== jk ? jk : Zj, this.isHidden = null !== (rk = Qk.isHidden) && void 0 !== rk ? rk : () => "hidden" === document.visibilityState, this.journal = null !== (Yk = Qk.journal) && void 0 !== Yk ? Yk : null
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
      add(kk) {
        var Rk;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const jk = function(kk) {
            const Rk = {
              ...kk.properties
            };
            return void 0 !== kk.$set && (Rk.$set = {
              ...kk.properties.$set,
              ...kk.$set
            }), void 0 !== kk.$set_once && (Rk.$set_once = {
              ...kk.$set_once,
              ...kk.properties.$set_once
            }), void 0 !== kk.$unset && (Rk.$unset = kk.$unset), {
              uuid: kk.uuid,
              event: kk.event,
              timestampMs: kk.timestamp.getTime(),
              properties: JSON.stringify(Rk)
            }
          }(kk),
          rk = (0, aj.j)(JSON.stringify(jk));
        jk.properties.length > qj.l || jk.event.length > qj.h || Fj(this.uploadToken) + rk > qj.c ? console.warn(`Session replay timeline event ${jk.event.slice(0,qj.h)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: jk,
          bytes: rk,
          attempts: 0
        }), null === (Rk = this.journal) || void 0 === Rk || Rk.timelineQueued(jk), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((kk, Rk) => kk.event.timestampMs - Rk.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const kk = this.takeBatch();
          this.refusedTokens.has(kk.uploadToken) ? this.settle(kk, kk.events) : this.send(kk, this.unloading || this.isHidden())
        }
      }
      settle(kk, Rk) {
        var jk;
        kk.journalled && Rk.length > 0 && (null === (jk = this.journal) || void 0 === jk || jk.timelineSettled(zj(Rk)))
      }
      rejournal(kk, Rk) {
        if (!kk.journalled) {
          kk.journalled = !0;
          for (const {
              event: kk
            }
            of Rk) {
            var jk;
            null === (jk = this.journal) || void 0 === jk || jk.timelineQueued(kk)
          }
        }
      }
      trimToCap() {
        var kk;
        let Rk = this.retries.length + this.queue.length - 1e3;
        if (Rk <= 0) return void(this.overflowWarned = !1);
        const jk = Math.min(Rk, this.retries.length),
          rk = this.retries.splice(0, jk);
        Rk -= jk, rk.push(...this.queue.splice(0, Rk)), null === (kk = this.journal) || void 0 === kk || kk.timelineSettled(zj(rk)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const kk = this.queue.shift(),
          Rk = [kk];
        let jk = Fj(kk.uploadToken) + kk.bytes;
        for (; this.queue.length > 0 && Rk.length < qj.d && this.queue[0].uploadToken === kk.uploadToken && jk + this.queue[0].bytes <= 32768;) {
          const kk = this.queue.shift();
          Rk.push(kk), jk += kk.bytes
        }
        return {
          uploadToken: kk.uploadToken,
          events: Rk,
          journalled: !0
        }
      }
      async send(kk, Rk) {
        const jk = await this.sendOnce(kk, Rk ? Rk => {
          Rk ? (this.settle(kk, kk.events), kk.journalled = !1) : this.rejournal(kk, kk.events)
        } : void 0);
        if ("refused" === jk && this.refusedTokens.add(kk.uploadToken), "retryLater" !== jk) return void this.settle(kk, kk.events);
        const rk = [],
          Yk = [];
        for (const Qk of kk.events)(++Qk.attempts < 3 ? rk : Yk).push(Qk);
        Yk.length > 0 && (this.settle(kk, Yk), console.error(`Session replay timeline: dropped ${Yk.length} events after 3 attempts.`)), this.rejournal(kk, rk), this.retries.push(...rk), this.trimToCap()
      }
      async sendOnce(kk, Rk) {
        const jk = {
            uploadToken: kk.uploadToken,
            sentAtMs: Date.now(),
            events: kk.events.map((kk => kk.event))
          },
          rk = JSON.stringify(jk);
        let Yk, Qk;
        try {
          Yk = await this.post(this.url, rk, (0, aj.j)(rk), Rk), Qk = await (0, pj.e)(Yk)
        } catch (wk) {
          return console.warn("Session replay timeline upload failed.", wk), "retryLater"
        }
        return "dropped" === Qk.outcome ? console.error(`Session replay timeline upload failed with ${Yk.status}; dropped ${kk.events.length} events.`) : "refused" === Qk.outcome && console.warn(`Session replay timeline refused: ${Qk.reason}; dropping this recording's events.`), Qk.outcome
      }
    }
    var tj = jk(42659),
      Xj = jk(7313),
      xj = jk(1671);
    class Jj {
      constructor(kk) {
        var Rk;
        this.tags = new KR, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new wk(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: jk
        } = kk;
        this.onDomBatch = kk.onDomBatch;
        const Tk = null !== kk.onDomBatch;
        Tk && this.patchRecorder(), this.timeline = new oj(jk.uploadToken, kk.dryRun ? {
            post: Hj
          } : {
            journal: kk.timelineJournal
          }), this.timeline.start(),
          function(kk) {
            const Rk = {
                supportedCompression: [Yk.b.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              jk = window;
            jk._POSTHOG_REMOTE_CONFIG = {
              ...jk._POSTHOG_REMOTE_CONFIG,
              [kk]: {
                config: Rk
              }
            }
          }(kk.posthog.projectApiKey), Yk.c.init(kk.posthog.projectApiKey, sk({
            apiHost: kk.posthog.apiHost,
            recordingId: jk.recordingId,
            recordDom: Tk,
            ownOrigins: [window.location.origin, new URL(Kj.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: jk.anonymised,
            showsChat: (0, rk.K)(jk),
            showsInputs: (0, rk.N)(jk),
            allowAutomatedBrowsers: (0, Xj.c)((0, Xj.f)(), !1),
            onTimelineEvent: kk => {
              this.timeline.add(kk), "$pageview" === kk.event && kk.properties.$current_url && this.addReplayMarker("$pageview", {
                href: kk.properties.$current_url
              })
            },
            onDomBatch: kk => {
              this.takeDomBatch(kk)
            }
          })), Tk && Yk.c.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = jk.recordingId, Yk.c.onSessionId((kk => {
            kk !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${kk} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(kk, Rk) {
            const {
              recording: jk
            } = kk, rk = {
              ...jk.tags,
              site_used: GR.siteUsed,
              subsite_used: null !== GR.subsiteUsed && void 0 !== GR.subsiteUsed ? GR.subsiteUsed : "",
              is_iframed: GR.isIframed,
              entry_path: location.pathname,
              ...LR(),
              ...bR(jk, Rk),
              client_build: ER.d
            };
            Yk.c.register(rk), null !== kk.videoStatus && Yk.c.register({
              replay_video_status: kk.videoStatus
            }), Yk.c.setPersonProperties(rk, {
              ...BR("initial_", rk),
              ...DR(jk)
            })
          }(kk, Tk), new CR(this).start(),
          function(kk) {
            if (kk) return;
            const Rk = kk => {
                Yk.c.register({
                  replay_visit_key: (0, dR.f)(kk)
                })
              },
              jk = (0, IR.peekVisitSessionId)();
            null !== jk && Rk(jk), (0, IR.onVisitStarted)(Rk)
          }(jk.anonymised), this.fpsMonitor = new Qk.d({
            onEpisodeStarted: kk => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(kk)
              }), XR.l.EA("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: kk => {
              this.capture("low_fps_episode", {
                duration_ms: kk.durationMs,
                min_fps: kk.minFps,
                avg_fps: kk.avgFps
              }), XR.l.EA("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new qR({
            dashboardHost: null !== (Rk = kk.posthog.dashboardHost) && void 0 !== Rk ? Rk : kk.posthog.apiHost,
            recordingId: jk.recordingId,
            getSessionId: () => Yk.c.get_session_id(),
            domRecorded: Tk,
            captureError: (kk, Rk) => {
              this.captureClientError("logged", kk, Rk)
            }
          }), (0, xj.annotateLoggedErrors)(((kk, Rk) => this.errorLogLink.annotate(kk, Rk))), new Sj(this).start()
      }
      capture(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Yk.c.capture(kk, Rk)
      }
      captureAt(kk, Rk, jk) {
        Yk.c.capture(kk, Rk, {
          timestamp: new Date(jk)
        })
      }
      captureOnExit(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Yk.c.capture(kk, Rk, {
          timestamp: new Date(jk)
        })
      }
      captureClientError(kk, Rk, jk) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: kk,
          message: Ik(Rk).slice(0, 300),
          source: null,
          error_name: null,
          ...jk
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const kk = performance.now() + 1500,
          Rk = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= kk) && clearInterval(Rk)
          }), 100)
      }
      setVideoStatus(kk, Rk) {
        Yk.c.register({
          replay_video_status: kk
        });
        const jk = "stopped_cellular" === kk ? "cellular" : "stopped_error" === kk ? "error" : null;
        null !== jk ? (this.capture("replay_video_stopped", {
          reason: jk,
          detail: null === Rk ? null : Ik(Rk).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: jk
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(kk, Rk) {
        this.heldMarkers.add(rk.s.videoPaused, {
          paused: kk,
          grabMs: Math.round(10 * Rk) / 10
        })
      }
      stopDomRecording() {
        Yk.c.stopSessionRecording(), Yk.c.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Yk.c.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(kk) {
        null !== this.onDomBatch ? this.onDomBatch(kk) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var kk;
        return !(null === (kk = Yk.c.sessionRecording) || void 0 === kk || !kk.started) && (uk().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const kk = uk().rrwebPlugins,
            Rk = kk.getRecordConsolePlugin;
          kk.getRecordConsolePlugin = () => Rk({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const kk = uk().rrweb.record,
          Rk = kk.takeFullSnapshot;
        kk.takeFullSnapshot = kk => {
          Rk(kk), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(rk.s.clock, {
          epochMs: (0, tj.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(kk, Rk) {
        this.clockMarked && kk % Rk !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(kk) {
        var Rk, jk;
        let rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Yk.c.sessionRecordingStarted()) && null !== (Rk = null === (jk = Yk.c.sessionRecording) || void 0 === jk ? void 0 : jk.tryAddCustomEvent(kk, rk)) && void 0 !== Rk && Rk
      }
      gameJoined(kk, Rk) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Rk), Yk.c.register(Rk), this.firstGameJoined || (this.firstGameJoined = !0, Yk.c.setPersonProperties(void 0, {
          first_game_ever: Rk.game_name,
          first_game_ever_with_variation: Rk.game_name_with_variation,
          first_game_ever_analytics_id: Rk.game_analytics_id
        })), this.tags.gameJoined(kk, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(kk) {
        this.tags.setFlag(kk) && this.updateTags()
      }
      addHitch(kk) {
        this.tags.addHitch(kk) && this.updateTags()
      }
      setSessionProperties(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Yk.c.register(kk), Rk && Yk.c.setPersonProperties(kk)
      }
      addPingSample(kk) {
        this.tags.addPingSample(kk) && this.updateTags()
      }
      addFpsSample(kk) {
        this.fpsMonitor.addSample(kk, Date.now());
        const Rk = this.fpsMonitor.getTags();
        null !== Rk && (this.tags.setFpsTags(Rk), this.updateTags())
      }
      addUnboundKeyPresses(kk) {
        this.tags.addUnboundKeyPresses(kk), this.updateTags()
      }
      setPointerDevice(kk) {
        this.tags.setPointerDevice(kk) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const kk = this.tags.toProperties(),
          Rk = JSON.stringify(kk);
        Rk !== this.lastTagsJson && (this.lastTagsJson = Rk, Yk.c.register(kk), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Yk.c.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const kk of this.gameContextKeys) Yk.c.unregister(kk);
        this.gameContextKeys = []
      }
    }
  },
  42659: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk
    });
    const rk = 20;
    let Yk = Date.now() - performance.now();

    function Qk() {
      const kk = performance.now(),
        Rk = Date.now();
      return Math.abs(Rk - (kk + Yk)) > rk && (Yk = Rk - kk), kk + Yk
    }
  },
  42689: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      h: () => wk,
      j: () => Qk
    });
    var rk = jk(2268);
    const Yk = 32768;

    function Qk(kk) {
      return (new TextEncoder).encode(kk).byteLength
    }
    const wk = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(kk, Rk, jk, Yk, Qk) {
        if (this.inFlightBytes + jk > 49152) return await fetch(kk, Rk);
        this.inFlightBytes += jk, this.countLabel(Yk, 1), null === Qk || void 0 === Qk || Qk(!0);
        const wk = () => {
          this.inFlightBytes -= jk, this.countLabel(Yk, -1)
        };
        let Tk;
        try {
          Tk = await fetch(kk, {
            ...Rk,
            keepalive: !0
          })
        } catch (yk) {
          var ck;
          if (wk(), null !== (ck = Rk.signal) && void 0 !== ck && ck.aborted || (0, rk.b)()) throw yk;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", yk), null === Qk || void 0 === Qk || Qk(!1), await fetch(kk, Rk)
        }
        return wk(), Tk
      }
      isInFlight(kk) {
        var Rk;
        return (null !== (Rk = this.inFlightLabels.get(kk)) && void 0 !== Rk ? Rk : 0) > 0
      }
      sendBeacon(kk, Rk) {
        const jk = Qk(Rk);
        return !(this.inFlightBytes + jk > 57344) && this.beaconSent(navigator.sendBeacon(kk, new Blob([Rk], {
          type: "text/plain"
        })), jk)
      }
      sendUploadBeacon(kk, Rk, jk) {
        return !(this.inFlightBytes + jk > 40960) && this.beaconSent(navigator.sendBeacon(kk, Rk), jk)
      }
      countLabel(kk, Rk) {
        var jk;
        void 0 !== kk && this.inFlightLabels.set(kk, (null !== (jk = this.inFlightLabels.get(kk)) && void 0 !== jk ? jk : 0) + Rk)
      }
      beaconSent(kk, Rk) {
        return kk && (this.inFlightBytes += Rk, setTimeout((() => {
          this.inFlightBytes -= Rk
        }), 1e4)), kk
      }
    }
  },
  42776: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      e: () => Tk,
      h: () => wk
    });
    var rk = jk(42689),
      Yk = jk(1556);
    const Qk = 3e4;

    function wk(kk, Rk, jk, Yk) {
      const Qk = (0, rk.j)(JSON.stringify({
          uploadToken: kk,
          sentAtMs: Yk,
          events: []
        })),
        wk = [];
      let Tk = [],
        ck = Qk;
      for (const yk of Rk) {
        const Rk = (0, rk.j)(JSON.stringify(yk)) + 1;
        Tk.length > 0 && (Tk.length >= jk.maxEvents || ck + Rk > jk.maxBodyBytes) && (wk.push({
          uploadToken: kk,
          sentAtMs: Yk,
          events: Tk
        }), Tk = [], ck = Qk), Tk.push(yk), ck += Rk
      }
      return Tk.length > 0 && wk.push({
        uploadToken: kk,
        sentAtMs: Yk,
        events: Tk
      }), wk
    }
    async function Tk(kk) {
      if (!kk.ok) return {
        outcome: 408 === kk.status || 429 === kk.status || kk.status >= 500 ? "retryLater" : "dropped"
      };
      const Rk = await kk.json();
      return "rejected" in Rk ? {
        outcome: Rk.retryable ? "retryLater" : "refused",
        reason: Rk.reason
      } : {
        outcome: "sent"
      }
    }
    async function ck(kk, Rk, jk) {
      const rk = (0, Yk.v)(Qk);
      try {
        const Qk = await fetch(kk, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Rk),
            signal: void 0 === jk ? rk : (0, Yk.n)([rk, jk])
          }),
          {
            outcome: wk,
            reason: ck
          } = await Tk(Qk);
        return "refused" === wk || "dropped" === wk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ck&&void 0!==ck?ck:Qk.status}`), wk) : "sent" === wk ? "uploaded" : "retryLater"
      } catch (wk) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", wk), "retryLater"
      }
    }
  },
  10219: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    let rk = null;

    function Yk() {
      return rk ??= (async () => {
        try {
          const kk = navigator.userAgentData;
          return void 0 === kk ? "none (the browser has none)" : await kk.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (kk) {
          return `failed (${String(kk)})`
        }
      })(), rk
    }
  },
  42681: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      d: () => Qk,
      h: () => wk,
      l: () => Tk,
      o: () => rk
    });
    const rk = "/index/replay/timeline",
      Yk = 102400,
      Qk = 100,
      wk = 64,
      Tk = 32768
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);