export const id = 72;
export const ids = [72];
export const modules = {
  14322: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      g: () => dk,
      i: () => ik,
      m: () => wk,
      o: () => Gk
    });
    var Xk = Ck(1075);
    const Sk = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Tk = {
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
        const ek = (0, Xk.e)(kk.userAgent);
        if (null !== ek) return {
          version: ek,
          source: "in_app_browser"
        };
        const {
          browser: Ck,
          os: Sk
        } = kk.agent;
        if ("Safari" === Ck.name && Ck.version) return {
          version: Ck.version,
          source: "safari"
        };
        const Tk = Sk.version;
        if ("iOS" !== Sk.name || !Tk) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [wk, ik = 0] = Tk.split(".").map(Number);
        return wk < 18 || 18 === wk && ik < 6 ? {
          version: Tk,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Tk}, frozen from iOS 26`
        }
      }(kk);
      const ek = kk.hintsPlatformVersion;
      if (ek) return {
        version: ek,
        source: "client_hints"
      };
      const Ck = kk.agent.os.version;
      return Ck ? {
        version: Ck,
        source: Sk.has(Ck) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function ik(kk) {
      const ek = wk(kk);
      if ("none" === ek.source) return ek.why ? `? (${ek.why})` : "?";
      const Ck = "client_hints" === ek.source && "windows" === kk.os ? `${Gk(ek.version)}, ` : "";
      return `${ek.version} (${Ck}${Tk[ek.source]})`
    }

    function Gk(kk) {
      const ek = parseInt(kk, 10);
      return ek >= 13 ? "Windows 11" : ek >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Vk(kk) {
      var ek;
      return (null !== (ek = kk.fullVersionList) && void 0 !== ek ? ek : []).filter((kk => {
        let {
          brand: ek
        } = kk;
        return !/not.a.brand/i.test(ek)
      }))
    }

    function Yk(kk) {
      var ek;
      const Ck = Vk(kk),
        Xk = null !== (ek = Ck.find((kk => {
          let {
            brand: ek
          } = kk;
          return "Chromium" !== ek
        }))) && void 0 !== ek ? ek : Ck[0];
      return null !== Xk && void 0 !== Xk ? Xk : null
    }

    function dk(kk) {
      const ek = Vk(kk).map((kk => {
        let {
          brand: ek,
          version: Ck
        } = kk;
        return `${ek} ${Ck}`
      }));
      return `${kk.platform} ${kk.platformVersion||"?"}, ${ek.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
    }
  },
  43585: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ReplayPostHog: () => zC
    });
    var Xk = Ck(6347),
      Sk = Ck(43594),
      Tk = Ck(43567);
    class wk {
      constructor(kk) {
        this.replay = kk, this.unsent = []
      }
      add(kk, ek) {
        this.unsent.push({
          tag: kk,
          payload: ek
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const ik = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Gk = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Vk = "redacted",
      Yk = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      dk = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      uk = /\/play\//i,
      Kk = /lobby|party/i;

    function Qk(kk) {
      try {
        return decodeURIComponent(kk)
      } catch {
        return null
      }
    }

    function Jk(kk) {
      const ek = kk.includes("%") ? Qk(kk) : null;
      if (null === ek || ek === kk) return kk;
      let Ck = Pk(`?${ek}`).slice(1);
      return Ck === ek && (Ck = Jk(ek)), Ck === ek ? kk : encodeURIComponent(Ck)
    }

    function Pk(kk) {
      return kk.includes("=") || uk.test(kk) ? kk.replace(Yk, ((kk, ek, Ck, Xk) => {
        var Sk;
        const Tk = (null !== (Sk = Qk(Ck)) && void 0 !== Sk ? Sk : Ck).toLowerCase();
        if (ik.has(Tk)) return `${ek}${Ck}=${Vk}`;
        if (Gk.has(Tk) && "" !== Xk) return `${ek}${Ck}=<masked>`;
        const wk = Jk(Xk);
        return wk === Xk ? kk : `${ek}${Ck}=${wk}`
      })).replace(dk, `$1${Vk}`) : kk
    }
    const xk = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function ck(kk, ek) {
      return xk.has(kk.toLowerCase()) ? Pk(ek) : ek
    }

    function Ak(kk) {
      return Kk.test(kk) ? Vk : Pk(kk)
    }

    function yk(kk) {
      if (kk)
        for (const [ek, Ck] of Object.entries(kk)) "string" === typeof Ck && (kk[ek] = Pk(Ck))
    }

    function Uk(kk) {
      var ek;
      Array.isArray(kk.payload) && (kk.payload = (ek = kk.payload).some((kk => "string" === typeof kk && Kk.test(kk))) ? [JSON.stringify(Vk)] : ek.map((kk => "string" === typeof kk ? Pk(kk) : kk))), Array.isArray(kk.trace) && (kk.trace = kk.trace.map((kk => "string" === typeof kk ? Pk(kk) : kk)))
    }

    function Rk(kk) {
      if (null === kk) return null;
      const ek = kk.properties.$snapshot_data;
      return yk(kk.properties), yk(kk.properties.$set), yk(kk.properties.$set_once), yk(kk.$set), yk(kk.$set_once),
        function(kk) {
          if (Array.isArray(kk))
            for (const ek of kk) {
              const kk = null === ek || void 0 === ek ? void 0 : ek.data;
              if (!kk || "object" !== typeof kk) continue;
              "string" === typeof kk.href && (kk.href = Pk(kk.href));
              const Ck = kk.payload;
              Ck && "object" === typeof Ck && (ek.type === Xk.e.Plugin && "string" === typeof kk.plugin && kk.plugin.includes("console") ? Uk(Ck) : yk(Ck))
            }
        }(ek), kk
    }
    const lk = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      pk = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      nk = new Set(["data-pad-key", "data-pad-repeat"]),
      fk = new Set(["href", "src", "srcset", "xlink:href"]),
      Zk = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      ak = "img, picture, video";

    function qk(kk, ek, Ck) {
      const Xk = kk.toLowerCase();
      return "style" === Xk ? ek.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : fk.has(Xk) && "A" !== Ck.tagName ? ck(kk, ek) : lk.has(Xk) || pk.has(Xk) || Xk.startsWith("data-pad-") && !nk.has(Xk) ? ek : ek.replace(/\S/g, "*")
    }

    function bk(kk) {
      if (!/^(https?:\/\/|\/)/i.test(kk)) return kk;
      let ek;
      try {
        ek = new URL(kk, "https://bloxd.invalid")
      } catch {
        return kk
      }
      const [Ck = "", ...Xk] = ek.pathname.split("/").slice(1), Sk = `/${Ck}${Xk.some((kk=>""!==kk))?"/*":""}`;
      return kk.startsWith("/") ? Sk : `${ek.origin}${Sk}`
    }

    function rk(kk) {
      if (kk)
        for (const [ek, Ck] of Object.entries(kk)) Zk.has(ek) ? delete kk[ek] : "string" === typeof Ck && (kk[ek] = bk(Ck))
    }

    function Mk(kk) {
      ! function(kk) {
        if (Array.isArray(kk))
          for (const ek of kk) {
            const kk = null === ek || void 0 === ek ? void 0 : ek.data;
            kk && "object" === typeof kk && ("string" === typeof kk.href && (kk.href = bk(kk.href)), kk.payload && "object" === typeof kk.payload && rk(kk.payload))
          }
      }(kk.properties.$snapshot_data), rk(kk.properties), "$screen" === kk.event && String(kk.properties.$screen_name).startsWith("custom: ") && (kk.properties.$screen_name = `custom: ${String(kk.properties.game_analytics_id)}`), rk(kk.properties.$set), rk(kk.properties.$set_once), rk(kk.$set), rk(kk.$set_once)
    }
    const jk = Xk.j.map((kk => `.${kk}`)).join(", "),
      Lk = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      zk = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      hk = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", jk, Lk].join(", ");

    function Dk(kk, ek) {
      try {
        if (ek && null === ek.closest(hk)) return kk
      } catch {}
      return "*".repeat(kk.length)
    }

    function Ek(kk, ek, Ck) {
      if (zk.has(kk.toLowerCase())) try {
        if (!Ck || null !== Ck.closest(Lk)) return "*".repeat(ek.length)
      } catch {
        return "*".repeat(ek.length)
      }
      return ck(kk, ek)
    }
    const sk = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function Ik(kk, ek) {
      return null !== ek && void 0 !== ek && ek.closest(jk) && !ek.closest(Lk) ? kk : kk.replace(/\S/g, "*")
    }

    function tk(kk) {
      const ek = function(kk) {
        return kk.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...sk, ak].join(", "),
            maskTextSelector: "*",
            maskTextFn: kk.showsChat ? Ik : null,
            maskAttributeFn: qk,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...sk, (ek = kk.ownOrigins, `img[src^="http"]${ek.map((kk=>`:not([src^="${kk}/"])`)).join("")}`)].join(", "),
            maskTextSelector: kk.showsChat ? Lk : `${Lk}, ${jk}`,
            maskAttributeFn: Ek,
            maskInputFn: kk.showsInputs ? Dk : null
          }
        };
        var ek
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
        custom_personal_data_properties: [...Gk],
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
        enable_recording_console_log: ek.enable_recording_console_log,
        before_send: ek => {
          const Ck = Rk(ek);
          return null === Ck || (kk.anonymised && Mk(Ck), "$snapshot" === Ck.event ? function(kk, ek) {
            const {
              $snapshot_data: Ck,
              $window_id: Xk
            } = kk.properties;
            try {
              ek({
                windowId: Xk,
                events: Ck
              })
            } catch (Sk) {
              console.error("Session replay couldn't take a page recording batch.", Sk)
            }
          }(Ck, kk.onDomBatch) : kk.onTimelineEvent(Ck)), null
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
          ...ek.session_recording
        }
      }
    }

    function Wk() {
      return window.__PosthogExtensions__
    }
    var Hk = Ck(6429),
      vk = Ck(7527),
      mk = Ck(7545),
      Ok = Ck(937),
      gk = Ck(946),
      Nk = Ck(6405),
      Bk = Ck(2421),
      Fk = Ck(14322),
      ke = Ck(14320),
      ee = Ck(116),
      Ce = Ck(959),
      Xe = Ck(1086),
      Se = Ck(963),
      oe = Ck(7563);
    const Te = /^\d{1,10}$/,
      we = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function ie(kk) {
      return Object.fromEntries(kk.filter((kk => null !== kk[1] && "" !== kk[1])))
    }

    function Ge() {
      var kk;
      const ek = (0, Ce.e)();
      return ie([
        ["device_pixel_ratio", Math.round(100 * (0, Se.c)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (kk = ["rec2020", "p3"].find((kk => matchMedia(`(color-gamut: ${kk})`).matches))) && void 0 !== kk ? kk : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, ee.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === ek ? null : ek]
      ])
    }

    function Ve() {
      const kk = (0, ee.getGpuVendor)();
      return ie([
        ["gpu_vendor", kk],
        ["gpu_family", (0, gk.A)()],
        ["gpu_class", (0, Ok.r)(kk)],
        ["gpu_model", (0, gk.D)()]
      ])
    }

    function Ye(kk) {
      return void 0 !== kk && we.test(kk) ? kk : null
    }
    class de {
      constructor(kk) {
        this.replay = kk, this.refreshHz = null
      }
      start() {
        Promise.all([(0, ke.c)(), (0, oe.q)()]).then((kk => {
          let [ek] = kk;
          this.tag(function(kk) {
            var ek, Ck;
            const Xk = (0, ee.getOperatingSystem)(),
              Sk = Ye(null === kk || void 0 === kk ? void 0 : kk.platformVersion),
              Tk = null === kk ? null : (0, Fk.e)(kk),
              wk = Ye(null === Tk || void 0 === Tk ? void 0 : Tk.version),
              ik = (0, Fk.m)({
                os: Xk,
                userAgent: navigator.userAgent,
                agent: (0, ee.getUserAgentDetails)(),
                appIosVersion: Xe.o,
                hintsPlatformVersion: null !== Sk && void 0 !== Sk ? Sk : void 0
              }),
              Gk = "none" === ik.source || "frozen_user_agent" === ik.source ? null : ik;
            return ie([
              ["android_model", (0, oe.d)()],
              ["cpu_architecture", (0, oe.h)()],
              ["os_bitness", "32" === (null === kk || void 0 === kk ? void 0 : kk.bitness) || "64" === (null === kk || void 0 === kk ? void 0 : kk.bitness) ? kk.bitness : null],
              ["browser_full_version", null !== Tk && null !== wk ? `${Tk.brand.slice(0,40)} ${wk}` : null],
              ["real_os_version", null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.version) && void 0 !== ek ? ek : null],
              ["real_os_version_source", null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.source) && void 0 !== Ck ? Ck : null],
              ["windows_release", "windows" === Xk && null !== Sk ? (0, Fk.o)(Sk) : null]
            ])
          }("string" === typeof ek ? null : ek))
        })), Bk.appBridge.ready.then((() => {
          this.tag(function() {
            var kk, ek;
            const Ck = null !== (kk = null === (ek = Bk.appBridge.appHello) || void 0 === ek ? void 0 : ek.build) && void 0 !== kk ? kk : "";
            return ie([
              ["app_version", (0, vk.e)()],
              ["app_build", Te.test(Ck) ? Ck : null]
            ])
          }())
        })), (0, Nk.k)((kk => {
          this.onAnalyticsUpdate(kk)
        }))
      }
      onAnalyticsUpdate(kk) {
        const ek = (0, Hk.h)(kk, "TV");
        if (void 0 === ek) return;
        const Ck = Math.round(ek);
        Ck !== this.refreshHz && (this.refreshHz = Ck, this.tag(ie([
          ["refresh_hz", Ck],
          ["refresh_hz_band", (0, mk.l)(Ck)]
        ])))
      }
      tag(kk) {
        Object.keys(kk).length > 0 && this.replay.setSessionProperties(kk)
      }
    }
    var ue = Ck(438),
      Ke = Ck(814);

    function Qe() {
      var kk;
      const ek = navigator,
        Ck = new Date;
      return {
        local_hour: Ck.getHours(),
        local_weekday: Ck.getDay(),
        ...ek.hardwareConcurrency ? {
          cpu_cores: ek.hardwareConcurrency
        } : {},
        ...ek.deviceMemory ? {
          device_memory_gb: ek.deviceMemory
        } : {},
        ...null !== (kk = ek.connection) && void 0 !== kk && kk.effectiveType ? {
          network_type: ek.connection.effectiveType
        } : {},
        ...Ge()
      }
    }

    function Je(kk) {
      var ek;
      const Ck = kk.tags;
      return {
        panel_entry_reason: null !== (ek = Ck.recording_reason) && void 0 !== ek ? ek : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Ck.sample_rate ? {} : {
          panel_entry_sample_rate: Ck.sample_rate
        }
      }
    }

    function Pe(kk, ek) {
      return {
        recording_id: kk.recordingId,
        recording_scopes: kk.scopes.join(","),
        dom_recorded: ek
      }
    }

    function xe(kk, ek) {
      const Ck = {};
      for (const [Xk, Sk] of Object.entries(ek)) Ck[`${kk}${Xk}`] = Sk;
      return Ck
    }
    var ce = Ck(1227),
      Ae = Ck(8021);
    class ye {
      constructor(kk) {
        this.options = kk, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(kk, ek) {
        this.evictExpired(kk, ek);
        let Ck = this.buckets.get(kk);
        var Xk, Sk;
        (void 0 === Ck || ek - Ck.startMs >= this.options.windowMs) && (Ck = {
          startMs: ek,
          count: 0,
          suppressed: null !== (Xk = null === (Sk = Ck) || void 0 === Sk ? void 0 : Sk.suppressed) && void 0 !== Xk ? Xk : 0
        }, this.buckets.set(kk, Ck));
        if (Ck.count >= this.options.maxPerWindow) return Ck.suppressed++, null;
        Ck.count++;
        const Tk = Ck.suppressed;
        return Ck.suppressed = 0, Tk
      }
      evictExpired(kk, ek) {
        if (!(ek - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = ek;
          for (const [Ck, Xk] of this.buckets) {
            const Sk = (ek - Xk.startMs) / this.options.windowMs;
            Ck !== kk && Sk >= (0 === Xk.suppressed ? 1 : 10) && this.buckets.delete(Ck)
          }
        }
      }
    }

    function Ue(kk, ek, Ck) {
      const Xk = new URL(kk);
      return Xk.pathname = `${Xk.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ek)}`, Xk.searchParams.set("timestamp", String(Math.round(Ck - 5e3))), Xk.toString()
    }
    class Re {
      constructor(kk) {
        this.options = kk, this.throttle = new ye({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(kk, ek) {
        const Ck = Date.now(),
          Xk = this.throttle.allow("logged", Ck);
        var Sk;
        null !== Xk && this.options.captureError(kk.message || kk.name, {
          error_name: kk.name || null,
          error_fingerprint: null !== (Sk = ek.fingerprint) && void 0 !== Sk ? Sk : null,
          suppressed_since_last: Xk
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Ue(this.options.dashboardHost, this.options.getSessionId(), Ck)
          } : {}
        }
      }
    }

    function le(kk) {
      return kk < 50 ? "<50" : kk < 100 ? "50-100" : kk < 200 ? "100-200" : kk < 400 ? "200-400" : "400+"
    }
    class pe {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(kk, ek) {
        this.gamesJoined.includes(kk) || this.gamesJoined.push(kk), null === this.firstGame && (this.firstGame = {
          joinedAtMs: ek,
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
        const ek = this.pingTags();
        this.pingSumMs += kk, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, kk);
        const Ck = this.pingTags();
        return (null === ek || void 0 === ek ? void 0 : ek.ping_avg_bucket) !== (null === Ck || void 0 === Ck ? void 0 : Ck.ping_avg_bucket) || (null === ek || void 0 === ek ? void 0 : ek.ping_max_bucket) !== (null === Ck || void 0 === Ck ? void 0 : Ck.ping_max_bucket)
      }
      addUnboundKeyPresses(kk) {
        for (const [Ck, Xk] of kk) {
          var ek;
          this.unboundKeyPresses.set(Ck, (null !== (ek = this.unboundKeyPresses.get(Ck)) && void 0 !== ek ? ek : 0) + Xk)
        }
      }
      setPointerDevice(kk) {
        const ek = kk !== this.pointerDevice;
        return this.pointerDevice = kk, ek
      }
      toProperties() {
        var kk;
        let ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (kk = this.gamesJoined[0]) && void 0 !== kk ? kk : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(ek),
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
          ek = "",
          Ck = 0;
        for (const [Xk, Sk] of this.unboundKeyPresses) kk += Sk, (Sk > Ck || Sk === Ck && Xk < ek) && (ek = Xk, Ck = Sk);
        return {
          unbound_key_presses: kk,
          top_unbound_key: ek
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: le(this.pingSumMs / this.pingSamples),
          ping_max_bucket: le(this.maxPingMs)
        }
      }
      isQuickQuit(kk) {
        var ek;
        if (null === this.firstGame) return !1;
        const Ck = null !== (ek = this.firstGame.leftAtMs) && void 0 !== ek ? ek : kk;
        return null !== Ck && Ck - this.firstGame.joinedAtMs < Xk.x
      }
    }
    var ne = Ck(745),
      fe = Ck(460),
      Ze = Ck(156),
      ae = Ck(1340),
      qe = Ck(149),
      be = Ck(21),
      re = Ck(2756),
      Me = Ck(1817),
      je = Ck(26),
      Le = Ck(1808),
      ze = Ck(1635),
      he = Ck(2064),
      De = Ck(3217),
      Ee = Ck(2251),
      se = Ck(43545),
      Ie = Ck(43539),
      te = Ck(1714);
    class We {
      constructor(kk, ek, Ck) {
        this.replay = kk, this.quitContext = ek, this.flows = Ck, this.errorThrottle = new ye({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ye({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (kk => {
            const ek = kk.error;
            this.captureError("error", kk.message, kk.filename ? `${kk.filename}:${kk.lineno}:${kk.colno}` : null, ek instanceof Error ? ek.name : null, (0, Ie.d)(kk))
          })), window.addEventListener("unhandledrejection", (kk => {
            const ek = kk.reason;
            this.captureError("unhandled_rejection", ek instanceof Error ? ek.message : String(ek), null, ek instanceof Error ? ek.name : null, (0, Ie.d)(kk))
          })), je.k.subscribe("unrecoverableError", (kk => {
            this.captureError("unrecoverable", kk, null, null, !0)
          })),
          function(kk) {
            var ek, Ck;
            if ("undefined" === typeof PerformanceObserver || null === (ek = null === (Ck = PerformanceObserver.supportedEntryTypes) || void 0 === Ck ? void 0 : Ck.includes("long-animation-frame")) || void 0 === ek || !ek) return;
            let Xk = null;
            new PerformanceObserver((ek => {
              for (const Tk of ek.getEntries()) {
                var Ck, Sk;
                const ek = Tk,
                  wk = !(null !== Xk && ek.startTime - Xk.endMs < 50) || ek.duration >= 3 * (null !== (Ck = null === (Sk = Xk) || void 0 === Sk ? void 0 : Sk.durationMs) && void 0 !== Ck ? Ck : 0);
                Xk = {
                  endMs: ek.startTime + ek.duration,
                  durationMs: ek.duration
                }, !document.hidden && ek.duration >= 100 && wk && kk({
                  frameMs: ek.duration,
                  mainThreadMs: (0, te.j)(ek)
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
        const ek = (0, ze.sb)().gameRender();
        if (null === ek) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", ek.renderer]
          ]),
          ...Ve()
        });
        const Ck = null !== (kk = ek.contextEvents) && void 0 !== kk ? kk : ek.canvas;
        Ck.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Ck.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(kk, ek, Ck, Sk, Tk) {
        const wk = Ak(ek).slice(0, 300);
        Tk && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const ik = this.errorThrottle.allow(`${kk}:${wk}`, Date.now());
        null !== ik && (this.replay.captureClientError(kk, wk, {
          source: Ck,
          error_name: Sk,
          suppressed_since_last: ik
        }), this.replay.addReplayMarker(Xk.u.error, {
          kind: kk,
          message: wk
        }))
      }
      onFrameHitch(kk) {
        let {
          frameMs: ek,
          mainThreadMs: Ck
        } = kk;
        const Xk = this.flows.stay;
        if (null === Xk || null === Xk.playableAtMs || performance.now() - Xk.playableAtMs < 2e3) return;
        (0, Ee.t)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ek));
        const Sk = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Sk && this.replay.capture("frame_hitch", {
          GV: Math.round(ek),
          main_thread_ms: Math.round(Ck),
          game_name_with_variation: Xk.name,
          suppressed_since_last: Sk
        })
      }
    }
    var He = Ck(10433),
      ve = Ck(447),
      me = Ck(1386);
    class Oe {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = kk, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === ek ? 1 / 0 : kk.indexOf(ek)
      }
      reach(kk) {
        const ek = this.steps.indexOf(kk);
        if (ek > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, ek), null;
        const Ck = ek === this.gateIndex ? Math.max(ek, this.heldIndex) : ek;
        return Ck <= this.furthestIndex ? null : (this.furthestIndex = Ck, Ck)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const ge = {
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
    class Ne {
      constructor(kk) {
        this.threshold = kk, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(kk) {
        const {
          count: ek,
          windowMs: Ck
        } = this.threshold;
        if (!this.armed && kk - this.lastAtMs >= Ck && (this.armed = !0), this.lastAtMs = kk, !this.armed) return !1;
        for (this.times.push(kk); this.times.length > 0 && kk - this.times[0] >= Ck;) this.times.shift();
        return !(this.times.length < ek) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Be {
      constructor(kk) {
        this.onSignal = kk, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [ek, Ck] of Object.entries(ge)) this.bursts.set(ek, new Ne(Ck))
      }
      note(kk, ek) {
        if (this.bursts.get(kk).note(ek)) {
          const {
            count: ek,
            windowMs: Ck
          } = ge[kk];
          this.signal(kk, ek, Ck)
        }
      }
      checkIdle(kk) {
        let {
          nowMs: ek,
          lastInputAtMs: Ck,
          pointerLocked: Xk,
          playable: Sk,
          visible: Tk
        } = kk;
        ek - (null !== Ck && void 0 !== Ck ? Ck : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Xk && Sk && Tk && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ek = kk && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (kk ? 1 : 0),
          frustration_signals: ek.join(",")
        }
      }
      signal(kk, ek, Ck) {
        this.signalCount++, this.seen.includes(kk) || this.seen.push(kk), this.onSignal(kk, ek, Ck)
      }
    }
    const Fe = He.e.indexOf("first_input"),
      kC = He.e.indexOf("first_move"),
      eC = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class CC {
      constructor(kk, ek, Ck) {
        this.replay = kk, this.quitContext = ek, this.deps = Ck, this.ladder = new Oe(He.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ye({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new wk(kk), this.frustration = new Be(((kk, ek, Ck) => {
          this.onFrustration(kk, ek, Ck)
        })), ek.setFlowProperties((kk => this.quitProperties(kk)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var kk;
        this.reachStep("page_loaded"), je.k.subscribe("sessionReplayStayOpened", (kk => {
          this.resendStay(kk)
        })), je.k.subscribe("pointerLockUpdate", (kk => {
          this.pointerLockChanged(kk)
        })), je.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), je.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), je.k.subscribe("controlsTutorialShown", (kk => {
          this.controlsTutorialShown(kk)
        })), je.k.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), je.k.subscribe("appManagerUpdated|menuStack", (kk => {
          this.menuStackChanged(kk)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (kk = (0, se.c)()) || void 0 === kk || kk.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(kk, ek, Ck) {
        const Xk = Ck && ek === this.lastGameName;
        this.lastGameName = ek, this.stopWatchingMoves();
        const Sk = {
          name: ek,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Oe(He.e, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Sk, this.reachStayStep("joined"), kk >= 2 && !Xk && this.reachStep("second_game"), Sk
      }
      gamePlayable() {
        const kk = this.currentStay;
        null !== kk && (kk.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const kk = this.currentStay;
        null === kk || null === kk.playableAtMs || kk.ladder.furthestStepIndex >= Fe || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      pd() {
        var kk, ek, Ck;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (kk = this.quitContext.getLastInputAtMs()) && void 0 !== kk ? kk : 0, null !== (ek = null === (Ck = this.currentStay) || void 0 === Ck ? void 0 : Ck.playableAtMs) && void 0 !== ek ? ek : 0),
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
          input: eC[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(kk) {
        const ek = this.menuStack;
        this.menuStack = kk;
        const Ck = (0, me.M)(kk);
        if (null === Ck || ek.includes(Ck)) return;
        if ("dialog" === Ck.kind) return void this.menuOpened(Ck.menu, "inventory" === Ck.menu ? "first_inventory_open" : null);
        const Xk = "pause" === Ck.kind || Ck.page === ve.q.SETTINGS;
        this.menuOpened("pause" === Ck.kind ? "pause" : Ck.page, Xk ? "first_settings_open" : null), Xk && !(0, me.e)(ek) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(kk) {
        kk ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(kk) {
        const ek = `controls_tutorial_${kk}`;
        this.activations.has(ek) || (this.activations.add(ek), this.replay.capture("controls_tutorial_shown", {
          tutorial: kk,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const kk = this.currentStay;
        null !== kk && kk.unboundKeyPresses < He.i && (kk.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(kk) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Xk.u.step, {
          step: He.b.indexOf(kk)
        }))
      }
      resendStay(kk) {
        const ek = this.currentStay;
        var Ck;
        null !== ek && ek.name === kk && this.deps.publishStayProgress({
          furthestStep: null !== (Ck = ek.ladder.furthest) && void 0 !== Ck ? Ck : void 0,
          unboundKeyPresses: ek.unboundKeyPresses
        })
      }
      reachStayStep(kk) {
        var ek;
        const Ck = null === (ek = this.currentStay) || void 0 === ek ? void 0 : ek.ladder;
        void 0 !== Ck && null !== Ck.reach(kk) && this.deps.publishStayProgress({
          furthestStep: Ck.furthest
        })
      }
      menuOpened(kk, ek) {
        this.replay.capture("menu_opened", {
          menu: kk
        }), null !== ek && this.activate(ek)
      }
      activate(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(kk) || (this.activations.add(kk), this.replay.capture(kk, {
          ...ek,
          ...this.timing()
        }))
      }
      timing() {
        var kk, ek;
        const Ck = this.deps.now(),
          Xk = null !== (kk = null === (ek = this.currentStay) || void 0 === ek ? void 0 : ek.playableAtMs) && void 0 !== kk ? kk : null;
        return {
          ms_since_page_load: Math.round(Ck),
          ms_since_playable: null === Xk ? null : Math.round(Ck - Xk)
        }
      }
      onFrustration(kk, ek, Ck) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Xk.u.frustration, {
          signal: He.d.indexOf(kk)
        });
        const Sk = this.frustrationThrottle.allow(kk, Date.now());
        null !== Sk && this.replay.capture("frustration_signal", {
          signal: kk,
          count: ek,
          window_ms: Ck,
          suppressed_since_last: Sk
        })
      }
      watchMoves() {
        var kk, ek;
        if (0 === this.moveSubscriptions.length && (null !== (kk = null === (ek = this.currentStay) || void 0 === ek ? void 0 : ek.ladder.furthestStepIndex) && void 0 !== kk ? kk : 1 / 0) < kC) {
          const kk = () => {
            this.moved()
          };
          this.moveSubscriptions = [je.k.subscribe("usedKeyboard", kk), je.k.subscribe("stickMoved", kk)]
        }
      }
      stopWatchingMoves() {
        for (const kk of this.moveSubscriptions) je.k.unsubscribe(kk);
        this.moveSubscriptions = []
      }
    }
    const XC = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      SC = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function oC(kk) {
      var ek;
      return null !== (ek = SC.find((ek => kk.includes(ek)))) && void 0 !== ek ? ek : "none"
    }

    function TC(kk, ek, Ck) {
      return null !== kk && ek - kk < Ck
    }
    class wC {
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
        const ek = function(kk, ek) {
            var Ck, Xk;
            const Sk = [];
            return TC(ek.lastHitchAtMs, kk.nowMs, 15e3) && Sk.push("quit_after_hitch"), TC(ek.lastDeathAtMs, kk.nowMs, 15e3) && Sk.push("quit_after_death"), kk.loading ? Sk.push("quit_during_load") : "page" !== kk.quitFrom || kk.inGame && !kk.menuOpen || Sk.push("quit_in_menu"), TC(null !== (Ck = ek.lastInputAtMs) && void 0 !== Ck ? Ck : 0, kk.nowMs, 6e4) || Sk.push("quit_idle"), (!0 === ek.adPlaying || TC(null !== (Xk = ek.lastAdFinishedAtMs) && void 0 !== Xk ? Xk : null, kk.nowMs, 3e4)) && Sk.push("quit_after_ad"), Sk
          }(kk, this.history),
          Ck = function(kk, ek) {
            var Ck;
            return TC(ek.lastDeathAtMs, kk, 1e4) || TC(null !== (Ck = ek.lastErrorAtMs) && void 0 !== Ck ? Ck : null, kk, 1e4)
          }(kk.nowMs, this.history),
          Xk = {
            quit_from: kk.quitFrom,
            in_game: kk.inGame,
            quit_reasons: ek.join(","),
            quit_reason: oC(ek),
            rage_quit: Ck,
            ...this.flowProperties(Ck)
          };
        var Sk;
        ek.includes("quit_during_load") && (Xk.last_load_step = null !== (Sk = this.lastLoadStep) && void 0 !== Sk ? Sk : "none");
        null !== kk.gameName && (Xk.game_name_with_variation = kk.gameName, Xk.game_name = (0, Ze.Kb)(kk.gameName));
        for (const Tk of XC) Xk[Tk] = ek.includes(Tk);
        return {
          reasons: ek,
          properties: Xk
        }
      }
    }
    class iC {
      constructor(kk) {
        this.deps = kk, this.quitContext = new wC, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const ek = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Ck = this.switching,
          Xk = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === kk) return;
        if (Ck || (this.loading = !1), ek) return void this.quitContext.forgetGame();
        const Sk = this.quitContext.quit({
          quitFrom: "game",
          gameName: kk,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Xk,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Ck ? this.captureSwitch(Sk) : this.startPendingQuit(Sk)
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
        const ek = this.pendingQuit;
        null !== ek && (clearTimeout(ek.timer), this.pendingQuit = null, this.deps.onGameQuit(ek.quit), this.deps.captureOnExit("quit_context", ek.quit.properties, ek.atEpochMs));
        const Ck = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Xk = this.quitContext.quit(Ck);
        this.inGame && this.deps.onGameQuit(Xk), this.deps.captureOnExit("quit_context", {
          ...kk,
          ...Xk.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(kk) {
        this.resolvePendingQuitAsSwitch();
        const ek = {
          quit: kk,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === ek && (this.pendingQuit = null, this.deps.onGameQuit(kk), this.deps.capture("quit_context", kk.properties, ek.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = ek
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
    var GC = Ck(10447);
    class VC {
      constructor(kk) {
        this.replay = kk, this.pointerLockThrottle = new ye({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(kk) {
        kk.onUnboundKey((kk => {
          this.onUnboundKey(kk)
        })), kk.onPointerLock((kk => {
          const ek = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== ek && this.replay.capture("pointer_lock_changed", {
            locked: kk,
            in_game: "inGame" === be.b.get("gameState"),
            menu_open: (0, Ee.t)(),
            suppressed_since_last: ek
          })
        })), je.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(kk) {
        var ek, Ck;
        const Xk = (0, Le.c)().gameNameWithVariation;
        Xk !== this.game && (this.flush(!1), this.game = Xk);
        const Sk = null !== (ek = (0, GC.j)(kk)) && void 0 !== ek ? ek : kk;
        this.counts.set(Sk, (null !== (Ck = this.counts.get(Sk)) && void 0 !== Ck ? Ck : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(kk) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const ek = (Ck = this.counts, [...Ck].sort(((kk, ek) => ek[1] - kk[1] || (kk[0] < ek[0] ? -1 : 1))));
        var Ck;
        let Xk = 0;
        for (const [, Tk] of ek) Xk += Tk;
        const Sk = {
          key_counts: Object.fromEntries(ek),
          keys: ek.map((kk => {
            let [ek] = kk;
            return ek
          })).join(","),
          top_key: ek[0][0],
          presses: Xk,
          game_name: null === this.game ? null : (0, Ze.Kb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), kk ? this.replay.captureOnExit("unbound_keys", Sk) : this.replay.capture("unbound_keys", Sk)
      }
    }
    var YC = Ck(417);

    function dC(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = YC.k[kk]) || void 0 === Ck ? void 0 : Ck.toLowerCase()) && void 0 !== ek ? ek : String(kk)
    }
    class uC {
      constructor(kk, ek) {
        this.replay = kk, this.quitContext = ek, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(kk) {
        if (this.steps.has(kk)) return;
        const ek = performance.now();
        this.steps.set(kk, ek);
        const Ck = dC(kk);
        this.quitContext.noteLoadStep(Ck), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Ck,
          step_number: kk,
          ms_since_page_load: Math.round(ek),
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
          ek = null;
        for (const [Xk, Sk] of [...this.steps].sort(((kk, ek) => kk[1] - ek[1]))) null !== ek && (null === kk || Sk - ek > kk.ms) && (kk = {
          step: Xk,
          ms: Sk - ek
        }), ek = Sk;
        const Ck = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Ck,
          slowest_load_step: null === kk ? null : dC(kk.step),
          slowest_load_step_ms: null === kk ? null : Math.round(kk.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var KC = Ck(769);
    class QC {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(kk) {
        if (this.events++, 0 !== kk.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: ek,
            deltaY: Ck
          } = kk;
          0 === ek || 0 === Ck || kk.shiftKey || this.diagonals++, 0 !== Ck && this.addPixelStep(Math.abs(Ck))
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
        const ek = kk > this.notch ? kk / this.notch : this.notch / kk;
        return Math.abs(ek - Math.round(ek)) < .02
      }
      decide() {
        const kk = this.pixelEvents >= 20,
          ek = this.sawPinchGesture || this.diagonals > 0,
          Ck = this.sawPinchGesture || this.diagonals >= 3 || kk && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Xk = this.lineEvents >= 3 || kk && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Ck && this.lineEvents > 0 || Xk && ek ? "unknown" : Ck ? "touchpad" : Xk ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class JC {
      constructor(kk) {
        this.replay = kk, this.classifier = new QC, this.listening = new AbortController
      }
      start() {
        const kk = (0, KC.c)();
        if ("touchOnly" === kk) return;
        const ek = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (kk => {
          this.settle(this.classifier.addWheel(kk))
        }), ek), "mouseOnly" === kk && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), ek)
      }
      settle(kk) {
        null !== kk && (this.listening.abort(), this.replay.setPointerDevice(kk))
      }
    }
    const PC = ["keydown", "pointerdown", "touchstart"];

    function xC() {
      return performance.getEntriesByType("navigation")[0]
    }
    class cC {
      constructor(kk) {
        this.replay = kk, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(kk) {
            var ek;
            let Ck = !1;
            const Xk = (ek, Xk, Sk) => {
              Ck || (Ck = !0, kk(ek, Xk, Sk))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (ek = PerformanceObserver.supportedEntryTypes) && void 0 !== ek && ek.includes("first-input")) {
              const kk = new PerformanceObserver((ek => {
                const [Ck] = ek.getEntries();
                kk.disconnect(), Xk(Ck.name, Ck.startTime, !0)
              }));
              return void kk.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Sk = new AbortController,
              Tk = kk => {
                Sk.abort(), Xk(kk.type, kk.timeStamp, !1)
              };
            for (const wk of PC) window.addEventListener(wk, Tk, {
              capture: !0,
              passive: !0,
              signal: Sk.signal
            })
          }(((kk, ek, Ck) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", kk],
              ["ms_since_page_load", Math.round(ek)],
              ["buffered", Ck]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(kk, ek) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", kk],
          ["ms_since_playable", Math.round(performance.now() - ek)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const kk = xC(),
          ek = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: kk ? Math.round(kk.responseStart) : null,
          first_contentful_paint_ms: ek ? Math.round(ek.startTime) : null,
          dom_content_loaded_ms: null !== kk && void 0 !== kk && kk.domContentLoadedEventEnd ? Math.round(kk.domContentLoadedEventEnd) : null,
          transfer_kb: kk ? Math.round(kk.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Ck = () => {
          var kk, ek;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (kk = null === (ek = xC()) || void 0 === ek ? void 0 : ek.loadEventStart) && void 0 !== kk ? kk : performance.now())
          })
        };
        "complete" === document.readyState ? Ck() : window.addEventListener("load", Ck, {
          once: !0
        })
      }
    }
    class AC {
      constructor(kk, ek) {
        this.replay = kk, this.quitContext = ek, this.settings = be.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        je.k.subscribe("purchaseStarted", (kk => {
          let {
            product: ek
          } = kk;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: ek
          })
        })), je.k.subscribe("purchaseEnded", (kk => {
          let {
            outcome: ek
          } = kk;
          this.replay.capture("purchase_ended", {
            outcome: ek
          })
        })), je.k.subscribe("adRequested", (kk => {
          let {
            adKind: ek,
            provider: Ck
          } = kk;
          this.adRequest = {
            adKind: ek,
            provider: Ck,
            atMs: performance.now()
          }
        })), je.k.subscribe("appManagerUpdated|soundOnFromAd", (kk => {
          kk && null !== this.playingAd ? this.onAdFinished() : kk || null !== this.playingAd || this.onAdStarted()
        })), je.k.subscribe("appManagerUpdated|clientEscMenuOptions", (kk => {
          be.b.isApplyingDefaults ? this.settings = kk : this.onSettingsChanged(kk)
        }))
      }
      onAdStarted() {
        var kk, ek;
        const Ck = performance.now(),
          Xk = null !== this.adRequest && Ck - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.adKind) && void 0 !== kk ? kk : "unknown",
          provider: null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.provider) && void 0 !== ek ? ek : null,
          startedAtMs: Ck
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Ck))
      }
      onAdFinished() {
        const kk = performance.now(),
          ek = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(kk), this.replay.capture("ad_finished", {
          ...this.adProperties(ek, kk),
          ad_ms: Math.round(kk - ek.startedAtMs)
        })
      }
      adProperties(kk, ek) {
        return {
          ad_kind: kk.ad_kind,
          provider: kk.provider,
          minutes_since_page_load: Math.floor(ek / 6e4),
          in_game: "inGame" === be.b.get("gameState")
        }
      }
      onSettingsChanged(kk) {
        Object.assign(this.pendingSettings, function(kk, ek) {
          const Ck = {};
          for (const Xk of Object.keys(ek)) kk[Xk] !== ek[Xk] && (Ck[Xk] = ek[Xk]);
          return Ck
        }(this.settings, kk)), this.settings = kk, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function yC(kk) {
      switch ((0, ne.n)(kk)) {
        case fe.b.DISCORD_GUILD:
          return "discord_guild";
        case fe.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, ne.B)(kk) ? "public" : "private"
      }
    }
    class UC {
      constructor(kk) {
        this.replay = kk, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new cC(kk), this.leaves = new iC({
          capture: (ek, Ck, Xk) => {
            void 0 === Xk ? kk.capture(ek, Ck) : kk.captureAt(ek, Ck, Xk)
          },
          captureOnExit: (ek, Ck, Xk) => {
            kk.captureOnExit(ek, Ck, Xk)
          },
          onGameQuit: kk => {
            let {
              reasons: ek,
              properties: Ck
            } = kk;
            const Xk = Ck.game_name_with_variation;
            je.k.Xd("sessionReplayGameQuit", {
              reasons: ek,
              gameName: "string" === typeof Xk ? Xk : null
            })
          },
          isMenuOpen: Ee.t,
          isJoinAbandoned: De.f,
          now: () => performance.now()
        }), this.joinLoad = new uC(kk, this.leaves.quitContext), this.flows = function(kk, ek) {
          return new CC(kk, ek, {
            now: () => performance.now(),
            isTouchScreen: () => be.b.get("isTouchScreen"),
            getInputDevice: () => be.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: kk => {
              je.k.Xd("sessionReplayStayProgress", kk)
            }
          })
        }(kk, this.leaves.quitContext), this.health = new We(kk, this.leaves.quitContext, this.flows)
      }
      start() {
        const kk = (0, se.c)(),
          ek = new VC(this.replay);
        null !== kk && ek.start(kk), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Ck = be.b.get("gameState");
        "inGame" === Ck ? this.joinConnectedGame() : "loadingScreen" !== Ck && "findingLobby" !== Ck || this.leaves.joinStarted(), this.subscribeToGameFlow(), new AC(this.replay, this.leaves.quitContext).start(), new JC(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, ze.kb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.Iy()
        }), 1e3), window.addEventListener("pagehide", (() => {
          ek.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (kk => {
          kk.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const kk = kk => {
          var ek, Ck;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(kk.timeStamp), this.flows.input();
          const Xk = null !== (ek = null === (Ck = this.flows.stay) || void 0 === Ck ? void 0 : Ck.playableAtMs) && void 0 !== ek ? ek : null;
          this.pageEvents.firstInGameInputSent || null === Xk || this.pageEvents.onFirstInGameInput(kk.type, Xk)
        };
        for (const ek of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(ek, kk, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        je.k.subscribe("joinedGame", (kk => {
          let {
            gameNameWithVariation: ek,
            lobbyName: Ck
          } = kk;
          (0, De.f)() || this.onJoinedGame(ek, Ck)
        })), je.k.subscribe("leaveGame", (() => {
          var kk, ek;
          const Ck = null !== (kk = null === (ek = this.flows.stay) || void 0 === ek ? void 0 : ek.name) && void 0 !== kk ? kk : null;
          this.onLeftGame(), this.leaves.gameLeft(Ck)
        })), je.k.subscribe("replayViewer|replayLoaded", (() => {
          const kk = this.flows.stay;
          null !== kk && (this.onLeftGame(), this.leaves.gameReplayOpened(kk.name))
        })), je.k.subscribe("matchmakeAndPlayStepCompleted", (kk => {
          let {
            step: ek
          } = kk;
          this.joinLoad.stepCompleted(ek)
        })), je.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), je.k.subscribe("joinFailed", (kk => {
          let {
            step: ek,
            severity: Ck
          } = kk;
          this.leaves.joinFailed({
            step: ek,
            severity: Ck,
            game_name_with_variation: (0, Le.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), je.k.subscribe("kickedForAfk", (() => {
          var kk, ek;
          this.leaves.kickedForAfk(null !== (kk = null === (ek = this.flows.stay) || void 0 === ek ? void 0 : ek.name) && void 0 !== kk ? kk : null)
        })), je.k.subscribe("unwantedLeftGame", (kk => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: kk.reason,
            can_reconnect: kk.canReconnect,
            automatically_reconnect: kk.automaticallyReconnect,
            requires_refresh: kk.requiresRefresh
          })
        })), je.k.subscribe("appManagerUpdated|gameState", (kk => {
          "loadingScreen" === kk ? this.leaves.joinStarted() : "findingLobby" === kk ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: be.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === kk ? this.onPlayable() : "landingPage" === kk && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), je.k.subscribe("appManagerUpdated|gameEntrySource", (kk => {
          "autoReconnect" !== kk && "manualReconnect" !== kk || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === kk
          })
        })), je.k.subscribe("sessionReplayPlayerKill", (kk => {
          let {
            killstreak: ek
          } = kk;
          this.replay.capture("player_kill", {
            killstreak: ek
          })
        }))
      }
      onPlayable() {
        (0, De.f)() || (0, Le.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Le.d)()) return;
        const {
          gameNameWithVariation: kk,
          lobbyName: ek
        } = (0, Le.c)();
        null !== kk && null !== ek ? this.onJoinedGame(kk, ek) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(kk, ek) {
        this.replay.takeFullSnapshot();
        const Ck = (0, ne.B)(ek),
          Xk = be.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, kk, "autoReconnect" === Xk || "manualReconnect" === Xk), "inGame" === be.b.get("gameState") && this.flows.gamePlayable();
        const Sk = he.clientSidePartyStateManager.getPartyInformation(),
          Tk = {
            game_name: (0, Ze.Kb)(kk),
            game_name_with_variation: kk,
            game_number: this.gamesJoined,
            game_analytics_id: (0, ae.c)(kk, Ck),
            is_custom_game: (0, qe.k)(kk),
            lobby_type: yC(ek),
            in_party: null !== Sk,
            party_size: null === Sk ? 0 : Sk.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(kk, Tk), this.replay.capture("game_joined", {
          ...Tk,
          entry_source: Xk
        }), this.replay.capture("$screen", {
          $screen_name: Tk.is_custom_game ? `custom: ${Tk.game_analytics_id}` : Tk.game_name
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
        let ek = !0;
        this.unsubscribeDeaths = re.gameBridge.subscribe("localPlayerAliveSet", (Ck => {
          const Sk = ek && !Ck;
          if (ek = Ck, Sk) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [ek, Ck, Sk] = re.gameBridge.lookup("localPos", null), Tk = {
              x: Math.round(ek),
              y: Math.round(Ck),
              z: Math.round(Sk)
            }, wk = this.flows.stay, ik = null === wk ? {} : {
              death_number: ++wk.deaths,
              seconds_since_join: Math.round((Date.now() - wk.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Tk,
              game_name_with_variation: kk,
              ...ik
            }), this.replay.addReplayMarker(Xk.u.death, Tk)
          }
        }))
      }
      Iy() {
        this.health.attachToRender();
        const kk = performance.now(),
          ek = kk - this.lastTickMs,
          Ck = ek <= 5e3,
          Sk = this.flows.stay;
        if (null !== Sk && null !== Sk.playableAtMs && !document.hidden && Ck && Sk.visiblePlayedMs < 6e4 && (Sk.visiblePlayedMs += ek, Sk.visiblePlayedMs >= 6e4)) {
          const ek = Math.round(kk);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Sk.name,
            ms_since_page_load: ek,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: ek
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.pd();
        const Tk = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Tk && Ck && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ek : null);
        const wk = Tk ? (0, Me.g)() : null;
        var ik;
        (null !== wk && this.replay.addPingSample(wk), this.framesThisTick = 0, this.lastTickMs = kk, this.ticks++, this.ticks % 2 === 0) && (Tk && (this.inputSinceActiveMarker || !0 === (null === (ik = (0, se.c)()) || void 0 === ik ? void 0 : ik.isHeld())) && this.replay.addReplayMarker(Xk.u.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var RC = Ck(43501),
      lC = Ck(1541),
      pC = Ck(1522),
      nC = Ck(43507),
      fC = Ck(43596);

    function ZC(kk) {
      return kk.map((kk => {
        let {
          event: ek
        } = kk;
        return ek.uuid
      }))
    }

    function aC(kk) {
      return kk.length + 64
    }
    async function qC() {
      return new Response("{}")
    }

    function bC(kk, ek, Ck, Xk) {
      return nC.e.fetch(kk, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: ek,
        signal: (0, lC.z)(3e4)
      }, Ck, void 0, Xk)
    }
    class rC {
      constructor(kk) {
        var ek, Ck, Xk, Sk;
        let Tk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = kk, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ek = Tk.url) && void 0 !== ek ? ek : `${pC.clientSideServerUrls.indexUrl}${RC.n}`, this.post = null !== (Ck = Tk.post) && void 0 !== Ck ? Ck : bC, this.isHidden = null !== (Xk = Tk.isHidden) && void 0 !== Xk ? Xk : () => "hidden" === document.visibilityState, this.journal = null !== (Sk = Tk.journal) && void 0 !== Sk ? Sk : null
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
        var ek;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Ck = function(kk) {
            const ek = {
              ...kk.properties
            };
            return void 0 !== kk.$set && (ek.$set = {
              ...kk.properties.$set,
              ...kk.$set
            }), void 0 !== kk.$set_once && (ek.$set_once = {
              ...kk.$set_once,
              ...kk.properties.$set_once
            }), void 0 !== kk.$unset && (ek.$unset = kk.$unset), {
              uuid: kk.uuid,
              event: kk.event,
              timestampMs: kk.timestamp.getTime(),
              properties: JSON.stringify(ek)
            }
          }(kk),
          Xk = (0, nC.i)(JSON.stringify(Ck));
        Ck.properties.length > RC.k || Ck.event.length > RC.j || aC(this.uploadToken) + Xk > RC.e ? console.warn(`Session replay timeline event ${Ck.event.slice(0,RC.j)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Ck,
          bytes: Xk,
          attempts: 0
        }), null === (ek = this.journal) || void 0 === ek || ek.timelineQueued(Ck), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((kk, ek) => kk.event.timestampMs - ek.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const kk = this.takeBatch();
          this.refusedTokens.has(kk.uploadToken) ? this.settle(kk, kk.events) : this.send(kk, this.unloading || this.isHidden())
        }
      }
      settle(kk, ek) {
        var Ck;
        kk.journalled && ek.length > 0 && (null === (Ck = this.journal) || void 0 === Ck || Ck.timelineSettled(ZC(ek)))
      }
      rejournal(kk, ek) {
        if (!kk.journalled) {
          kk.journalled = !0;
          for (const {
              event: kk
            }
            of ek) {
            var Ck;
            null === (Ck = this.journal) || void 0 === Ck || Ck.timelineQueued(kk)
          }
        }
      }
      trimToCap() {
        var kk;
        let ek = this.retries.length + this.queue.length - 1e3;
        if (ek <= 0) return void(this.overflowWarned = !1);
        const Ck = Math.min(ek, this.retries.length),
          Xk = this.retries.splice(0, Ck);
        ek -= Ck, Xk.push(...this.queue.splice(0, ek)), null === (kk = this.journal) || void 0 === kk || kk.timelineSettled(ZC(Xk)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const kk = this.queue.shift(),
          ek = [kk];
        let Ck = aC(kk.uploadToken) + kk.bytes;
        for (; this.queue.length > 0 && ek.length < RC.i && this.queue[0].uploadToken === kk.uploadToken && Ck + this.queue[0].bytes <= 32768;) {
          const kk = this.queue.shift();
          ek.push(kk), Ck += kk.bytes
        }
        return {
          uploadToken: kk.uploadToken,
          events: ek,
          journalled: !0
        }
      }
      async send(kk, ek) {
        const Ck = await this.sendOnce(kk, ek ? ek => {
          ek ? (this.settle(kk, kk.events), kk.journalled = !1) : this.rejournal(kk, kk.events)
        } : void 0);
        if ("refused" === Ck && this.refusedTokens.add(kk.uploadToken), "retryLater" !== Ck) return void this.settle(kk, kk.events);
        const Xk = [],
          Sk = [];
        for (const Tk of kk.events)(++Tk.attempts < 3 ? Xk : Sk).push(Tk);
        Sk.length > 0 && (this.settle(kk, Sk), console.error(`Session replay timeline: dropped ${Sk.length} events after 3 attempts.`)), this.rejournal(kk, Xk), this.retries.push(...Xk), this.trimToCap()
      }
      async sendOnce(kk, ek) {
        const Ck = {
            uploadToken: kk.uploadToken,
            sentAtMs: Date.now(),
            events: kk.events.map((kk => kk.event))
          },
          Xk = JSON.stringify(Ck);
        let Sk, Tk;
        try {
          Sk = await this.post(this.url, Xk, (0, nC.i)(Xk), ek), Tk = await (0, fC.g)(Sk)
        } catch (wk) {
          return console.warn("Session replay timeline upload failed.", wk), "retryLater"
        }
        return "dropped" === Tk.outcome ? console.error(`Session replay timeline upload failed with ${Sk.status}; dropped ${kk.events.length} events.`) : "refused" === Tk.outcome && console.warn(`Session replay timeline refused: ${Tk.reason}; dropping this recording's events.`), Tk.outcome
      }
    }
    var MC = Ck(43482),
      jC = Ck(7987),
      LC = Ck(1644);
    class zC {
      constructor(kk) {
        var ek;
        this.tags = new pe, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new wk(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Ck
        } = kk;
        this.onDomBatch = kk.onDomBatch;
        const ik = null !== kk.onDomBatch;
        ik && this.patchRecorder(), this.timeline = new rC(Ck.uploadToken, kk.dryRun ? {
            post: qC
          } : {
            journal: kk.timelineJournal
          }), this.timeline.start(),
          function(kk) {
            const ek = {
                supportedCompression: [Sk.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Ck = window;
            Ck._POSTHOG_REMOTE_CONFIG = {
              ...Ck._POSTHOG_REMOTE_CONFIG,
              [kk]: {
                config: ek
              }
            }
          }(kk.posthog.projectApiKey), Sk.h.init(kk.posthog.projectApiKey, tk({
            apiHost: kk.posthog.apiHost,
            recordingId: Ck.recordingId,
            recordDom: ik,
            ownOrigins: [window.location.origin, new URL(pC.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Ck.anonymised,
            showsChat: (0, Xk.K)(Ck),
            showsInputs: (0, Xk.M)(Ck),
            allowAutomatedBrowsers: (0, jC.e)((0, jC.i)(), !1),
            onTimelineEvent: kk => {
              this.timeline.add(kk), "$pageview" === kk.event && kk.properties.$current_url && this.addReplayMarker("$pageview", {
                href: kk.properties.$current_url
              })
            },
            onDomBatch: kk => {
              this.takeDomBatch(kk)
            }
          })), ik && Sk.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Ck.recordingId, Sk.h.onSessionId((kk => {
            kk !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${kk} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(kk, ek) {
            const {
              recording: Ck
            } = kk, Xk = {
              ...Ck.tags,
              site_used: Ke.siteUsed,
              subsite_used: null !== Ke.subsiteUsed && void 0 !== Ke.subsiteUsed ? Ke.subsiteUsed : "",
              is_iframed: Ke.isIframed,
              entry_path: location.pathname,
              ...Qe(),
              ...Pe(Ck, ek),
              client_build: ue.b
            };
            Sk.h.register(Xk), null !== kk.videoStatus && Sk.h.register({
              replay_video_status: kk.videoStatus
            }), Sk.h.setPersonProperties(Xk, {
              ...xe("initial_", Xk),
              ...Je(Ck)
            })
          }(kk, ik), new de(this).start(),
          function(kk) {
            if (kk) return;
            const ek = kk => {
                Sk.h.register({
                  replay_visit_key: (0, Ae.g)(kk)
                })
              },
              Ck = (0, ce.u)();
            null !== Ck && ek(Ck), (0, ce.q)(ek)
          }(Ck.anonymised), this.fpsMonitor = new Tk.c({
            onEpisodeStarted: kk => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(kk)
              }), je.k.Xd("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: kk => {
              this.capture("low_fps_episode", {
                duration_ms: kk.durationMs,
                min_fps: kk.minFps,
                avg_fps: kk.avgFps
              }), je.k.Xd("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Re({
            dashboardHost: null !== (ek = kk.posthog.dashboardHost) && void 0 !== ek ? ek : kk.posthog.apiHost,
            recordingId: Ck.recordingId,
            getSessionId: () => Sk.h.get_session_id(),
            domRecorded: ik,
            captureError: (kk, ek) => {
              this.captureClientError("logged", kk, ek)
            }
          }), (0, LC.annotateLoggedErrors)(((kk, ek) => this.errorLogLink.annotate(kk, ek))), new UC(this).start()
      }
      capture(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Sk.h.capture(kk, ek)
      }
      captureAt(kk, ek, Ck) {
        Sk.h.capture(kk, ek, {
          timestamp: new Date(Ck)
        })
      }
      captureOnExit(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Sk.h.capture(kk, ek, {
          timestamp: new Date(Ck)
        })
      }
      captureClientError(kk, ek, Ck) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: kk,
          message: Ak(ek).slice(0, 300),
          source: null,
          error_name: null,
          ...Ck
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const kk = performance.now() + 1500,
          ek = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= kk) && clearInterval(ek)
          }), 100)
      }
      setVideoStatus(kk, ek) {
        Sk.h.register({
          replay_video_status: kk
        });
        const Ck = "stopped_cellular" === kk ? "cellular" : "stopped_error" === kk ? "error" : null;
        null !== Ck ? (this.capture("replay_video_stopped", {
          reason: Ck,
          detail: null === ek ? null : Ak(ek).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Ck
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(kk, ek) {
        this.heldMarkers.add(Xk.u.videoPaused, {
          paused: kk,
          grabMs: Math.round(10 * ek) / 10
        })
      }
      stopDomRecording() {
        Sk.h.stopSessionRecording(), Sk.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Sk.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(kk) {
        null !== this.onDomBatch ? this.onDomBatch(kk) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var kk;
        return !(null === (kk = Sk.h.sessionRecording) || void 0 === kk || !kk.started) && (Wk().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const kk = Wk().rrwebPlugins,
            ek = kk.getRecordConsolePlugin;
          kk.getRecordConsolePlugin = () => ek({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const kk = Wk().rrweb.record,
          ek = kk.takeFullSnapshot;
        kk.takeFullSnapshot = kk => {
          ek(kk), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Xk.u.clock, {
          epochMs: (0, MC.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(kk, ek) {
        this.clockMarked && kk % ek !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(kk) {
        var ek, Ck;
        let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Sk.h.sessionRecordingStarted()) && null !== (ek = null === (Ck = Sk.h.sessionRecording) || void 0 === Ck ? void 0 : Ck.tryAddCustomEvent(kk, Xk)) && void 0 !== ek && ek
      }
      gameJoined(kk, ek) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(ek), Sk.h.register(ek), this.firstGameJoined || (this.firstGameJoined = !0, Sk.h.setPersonProperties(void 0, {
          first_game_ever: ek.game_name,
          first_game_ever_with_variation: ek.game_name_with_variation,
          first_game_ever_analytics_id: ek.game_analytics_id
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
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Sk.h.register(kk), ek && Sk.h.setPersonProperties(kk)
      }
      addPingSample(kk) {
        this.tags.addPingSample(kk) && this.updateTags()
      }
      addFpsSample(kk) {
        this.fpsMonitor.addSample(kk, Date.now());
        const ek = this.fpsMonitor.getTags();
        null !== ek && (this.tags.setFpsTags(ek), this.updateTags())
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
          ek = JSON.stringify(kk);
        ek !== this.lastTagsJson && (this.lastTagsJson = ek, Sk.h.register(kk), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Sk.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const kk of this.gameContextKeys) Sk.h.unregister(kk);
        this.gameContextKeys = []
      }
    }
  },
  43482: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk
    });
    const Xk = 20;
    let Sk = Date.now() - performance.now();

    function Tk() {
      const kk = performance.now(),
        ek = Date.now();
      return Math.abs(ek - (kk + Sk)) > Xk && (Sk = ek - kk), kk + Sk
    }
  },
  43507: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => wk,
      i: () => Tk
    });
    var Xk = Ck(2344);
    const Sk = 32768;

    function Tk(kk) {
      return (new TextEncoder).encode(kk).byteLength
    }
    const wk = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(kk, ek, Ck, Sk, Tk) {
        if (this.inFlightBytes + Ck > 49152) return await fetch(kk, ek);
        this.inFlightBytes += Ck, this.countLabel(Sk, 1), null === Tk || void 0 === Tk || Tk(!0);
        const wk = () => {
          this.inFlightBytes -= Ck, this.countLabel(Sk, -1)
        };
        let ik;
        try {
          ik = await fetch(kk, {
            ...ek,
            keepalive: !0
          })
        } catch (Vk) {
          var Gk;
          if (wk(), null !== (Gk = ek.signal) && void 0 !== Gk && Gk.aborted || (0, Xk.e)()) throw Vk;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Vk), null === Tk || void 0 === Tk || Tk(!1), await fetch(kk, ek)
        }
        return wk(), ik
      }
      isInFlight(kk) {
        var ek;
        return (null !== (ek = this.inFlightLabels.get(kk)) && void 0 !== ek ? ek : 0) > 0
      }
      sendBeacon(kk, ek) {
        const Ck = Tk(ek);
        return !(this.inFlightBytes + Ck > 57344) && this.beaconSent(navigator.sendBeacon(kk, new Blob([ek], {
          type: "text/plain"
        })), Ck)
      }
      sendUploadBeacon(kk, ek, Ck) {
        return !(this.inFlightBytes + Ck > 40960) && this.beaconSent(navigator.sendBeacon(kk, ek), Ck)
      }
      countLabel(kk, ek) {
        var Ck;
        void 0 !== kk && this.inFlightLabels.set(kk, (null !== (Ck = this.inFlightLabels.get(kk)) && void 0 !== Ck ? Ck : 0) + ek)
      }
      beaconSent(kk, ek) {
        return kk && (this.inFlightBytes += ek, setTimeout((() => {
          this.inFlightBytes -= ek
        }), 1e4)), kk
      }
    }
  },
  43596: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      g: () => ik,
      k: () => wk
    });
    var Xk = Ck(43507),
      Sk = Ck(1541);
    const Tk = 3e4;

    function wk(kk, ek, Ck, Sk) {
      const Tk = (0, Xk.i)(JSON.stringify({
          uploadToken: kk,
          sentAtMs: Sk,
          events: []
        })),
        wk = [];
      let ik = [],
        Gk = Tk;
      for (const Vk of ek) {
        const ek = (0, Xk.i)(JSON.stringify(Vk)) + 1;
        ik.length > 0 && (ik.length >= Ck.maxEvents || Gk + ek > Ck.maxBodyBytes) && (wk.push({
          uploadToken: kk,
          sentAtMs: Sk,
          events: ik
        }), ik = [], Gk = Tk), ik.push(Vk), Gk += ek
      }
      return ik.length > 0 && wk.push({
        uploadToken: kk,
        sentAtMs: Sk,
        events: ik
      }), wk
    }
    async function ik(kk) {
      if (!kk.ok) return {
        outcome: 408 === kk.status || 429 === kk.status || kk.status >= 500 ? "retryLater" : "dropped"
      };
      const ek = await kk.json();
      return "rejected" in ek ? {
        outcome: ek.retryable ? "retryLater" : "refused",
        reason: ek.reason
      } : {
        outcome: "sent"
      }
    }
    async function Gk(kk, ek, Ck) {
      const Xk = (0, Sk.z)(Tk);
      try {
        const Tk = await fetch(kk, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ek),
            signal: void 0 === Ck ? Xk : (0, Sk.t)([Xk, Ck])
          }),
          {
            outcome: wk,
            reason: Gk
          } = await ik(Tk);
        return "refused" === wk || "dropped" === wk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gk&&void 0!==Gk?Gk:Tk.status}`), wk) : "sent" === wk ? "uploaded" : "retryLater"
      } catch (wk) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", wk), "retryLater"
      }
    }
  },
  14320: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    let Xk = null;

    function Sk() {
      return Xk ??= (async () => {
        try {
          const kk = navigator.userAgentData;
          return void 0 === kk ? "none (the browser has none)" : await kk.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (kk) {
          return `failed (${String(kk)})`
        }
      })(), Xk
    }
  },
  43501: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      j: () => wk,
      k: () => ik,
      n: () => Xk
    });
    const Xk = "/index/replay/timeline",
      Sk = 102400,
      Tk = 100,
      wk = 64,
      ik = 32768
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);