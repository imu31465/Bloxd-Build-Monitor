export const id = 69;
export const ids = [69];
export const modules = {
  9394: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      f: () => lp,
      g: () => Dp,
      j: () => Op,
      m: () => ap
    });
    var Zp = gp(1119);
    const Tp = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      zp = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Op(pp) {
      if ("ios" === pp.os) return function(pp) {
        if (null !== pp.appIosVersion) return {
          version: pp.appIosVersion,
          source: "ios_app"
        };
        const op = (0, Zp.h)(pp.userAgent);
        if (null !== op) return {
          version: op,
          source: "in_app_browser"
        };
        const {
          browser: gp,
          os: Tp
        } = pp.agent;
        if ("Safari" === gp.name && gp.version) return {
          version: gp.version,
          source: "safari"
        };
        const zp = Tp.version;
        if ("iOS" !== Tp.name || !zp) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Op, Dp = 0] = zp.split(".").map(Number);
        return Op < 18 || 18 === Op && Dp < 6 ? {
          version: zp,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${zp}, frozen from iOS 26`
        }
      }(pp);
      const op = pp.hintsPlatformVersion;
      if (op) return {
        version: op,
        source: "client_hints"
      };
      const gp = pp.agent.os.version;
      return gp ? {
        version: gp,
        source: Tp.has(gp) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Dp(pp) {
      const op = Op(pp);
      if ("none" === op.source) return op.why ? `? (${op.why})` : "?";
      const gp = "client_hints" === op.source && "windows" === pp.os ? `${ap(op.version)}, ` : "";
      return `${op.version} (${gp}${zp[op.source]})`
    }

    function ap(pp) {
      const op = parseInt(pp, 10);
      return op >= 13 ? "Windows 11" : op >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Bp(pp) {
      var op;
      return (null !== (op = pp.fullVersionList) && void 0 !== op ? op : []).filter((pp => {
        let {
          brand: op
        } = pp;
        return !/not.a.brand/i.test(op)
      }))
    }

    function Ip(pp) {
      var op;
      const gp = Bp(pp),
        Zp = null !== (op = gp.find((pp => {
          let {
            brand: op
          } = pp;
          return "Chromium" !== op
        }))) && void 0 !== op ? op : gp[0];
      return null !== Zp && void 0 !== Zp ? Zp : null
    }

    function lp(pp) {
      const op = Bp(pp).map((pp => {
        let {
          brand: op,
          version: gp
        } = pp;
        return `${op} ${gp}`
      }));
      return `${pp.platform} ${pp.platformVersion||"?"}, ${op.join(", ")||"?"}, ${pp.architecture||"?"} ${pp.bitness||"?"}-bit, model ${pp.model||"?"}, mobile ${pp.mobile}`
    }
  },
  41906: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      ReplayPostHog: () => mg
    });
    var Zp = gp(5524),
      Tp = gp(41910),
      zp = gp(41898);
    class Op {
      constructor(pp) {
        this.replay = pp, this.unsent = []
      }
      add(pp, op) {
        this.unsent.push({
          tag: pp,
          payload: op
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Dp = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      ap = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Bp = "redacted",
      Ip = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      lp = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      bp = /\/play\//i,
      jp = /lobby|party/i;

    function qp(pp) {
      try {
        return decodeURIComponent(pp)
      } catch {
        return null
      }
    }

    function Cp(pp) {
      const op = pp.includes("%") ? qp(pp) : null;
      if (null === op || op === pp) return pp;
      let gp = ip(`?${op}`).slice(1);
      return gp === op && (gp = Cp(op)), gp === op ? pp : encodeURIComponent(gp)
    }

    function ip(pp) {
      return pp.includes("=") || bp.test(pp) ? pp.replace(Ip, ((pp, op, gp, Zp) => {
        var Tp;
        const zp = (null !== (Tp = qp(gp)) && void 0 !== Tp ? Tp : gp).toLowerCase();
        if (Dp.has(zp)) return `${op}${gp}=${Bp}`;
        if (ap.has(zp) && "" !== Zp) return `${op}${gp}=<masked>`;
        const Op = Cp(Zp);
        return Op === Zp ? pp : `${op}${gp}=${Op}`
      })).replace(lp, `$1${Bp}`) : pp
    }
    const Up = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function rp(pp, op) {
      return Up.has(pp.toLowerCase()) ? ip(op) : op
    }

    function dp(pp) {
      return jp.test(pp) ? Bp : ip(pp)
    }

    function Vp(pp) {
      if (pp)
        for (const [op, gp] of Object.entries(pp)) "string" === typeof gp && (pp[op] = ip(gp))
    }

    function vp(pp) {
      var op;
      Array.isArray(pp.payload) && (pp.payload = (op = pp.payload).some((pp => "string" === typeof pp && jp.test(pp))) ? [JSON.stringify(Bp)] : op.map((pp => "string" === typeof pp ? ip(pp) : pp))), Array.isArray(pp.trace) && (pp.trace = pp.trace.map((pp => "string" === typeof pp ? ip(pp) : pp)))
    }

    function Sp(pp) {
      if (null === pp) return null;
      const op = pp.properties.$snapshot_data;
      return Vp(pp.properties), Vp(pp.properties.$set), Vp(pp.properties.$set_once), Vp(pp.$set), Vp(pp.$set_once),
        function(pp) {
          if (Array.isArray(pp))
            for (const op of pp) {
              const pp = null === op || void 0 === op ? void 0 : op.data;
              if (!pp || "object" !== typeof pp) continue;
              "string" === typeof pp.href && (pp.href = ip(pp.href));
              const gp = pp.payload;
              gp && "object" === typeof gp && (op.type === Zp.b.Plugin && "string" === typeof pp.plugin && pp.plugin.includes("console") ? vp(gp) : Vp(gp))
            }
        }(op), pp
    }
    const Rp = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Fp = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Ap = new Set(["data-pad-key", "data-pad-repeat"]),
      yp = new Set(["href", "src", "srcset", "xlink:href"]),
      sp = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Jp = "img, picture, video";

    function Lp(pp, op, gp) {
      const Zp = pp.toLowerCase();
      return "style" === Zp ? op.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : yp.has(Zp) && "A" !== gp.tagName ? rp(pp, op) : Rp.has(Zp) || Fp.has(Zp) || Zp.startsWith("data-pad-") && !Ap.has(Zp) ? op : op.replace(/\S/g, "*")
    }

    function kp(pp) {
      if (!/^(https?:\/\/|\/)/i.test(pp)) return pp;
      let op;
      try {
        op = new URL(pp, "https://bloxd.invalid")
      } catch {
        return pp
      }
      const [gp = "", ...Zp] = op.pathname.split("/").slice(1), Tp = `/${gp}${Zp.some((pp=>""!==pp))?"/*":""}`;
      return pp.startsWith("/") ? Tp : `${op.origin}${Tp}`
    }

    function Mp(pp) {
      if (pp)
        for (const [op, gp] of Object.entries(pp)) sp.has(op) ? delete pp[op] : "string" === typeof gp && (pp[op] = kp(gp))
    }

    function np(pp) {
      ! function(pp) {
        if (Array.isArray(pp))
          for (const op of pp) {
            const pp = null === op || void 0 === op ? void 0 : op.data;
            pp && "object" === typeof pp && ("string" === typeof pp.href && (pp.href = kp(pp.href)), pp.payload && "object" === typeof pp.payload && Mp(pp.payload))
          }
      }(pp.properties.$snapshot_data), Mp(pp.properties), "$screen" === pp.event && String(pp.properties.$screen_name).startsWith("custom: ") && (pp.properties.$screen_name = `custom: ${String(pp.properties.game_analytics_id)}`), Mp(pp.properties.$set), Mp(pp.properties.$set_once), Mp(pp.$set), Mp(pp.$set_once)
    }
    const Xp = Zp.g.map((pp => `.${pp}`)).join(", "),
      mp = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"],
      Wp = [".AccountRecoveryBody", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow"].join(", ");

    function cp(pp, op) {
      return null !== op && void 0 !== op && op.closest(Xp) ? pp : pp.replace(/\S/g, "*")
    }

    function Gp(pp) {
      const op = function(pp) {
        return pp.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...mp, Jp].join(", "),
            maskTextSelector: "*",
            maskTextFn: pp.showsChat ? cp : null,
            maskAttributeFn: Lp
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...mp, (op = pp.ownOrigins, `img[src^="http"]${op.map((pp=>`:not([src^="${pp}/"])`)).join("")}`)].join(", "),
            maskTextSelector: pp.showsChat ? Wp : `${Wp}, ${Xp}`,
            maskAttributeFn: rp
          }
        };
        var op
      }(pp);
      return {
        api_host: pp.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: pp.recordingId,
          isIdentifiedID: !1,
          sessionID: pp.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...ap],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: pp.allowAutomatedBrowsers,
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
        enable_recording_console_log: op.enable_recording_console_log,
        before_send: op => {
          const gp = Sp(op);
          return null === gp || (pp.anonymised && np(gp), "$snapshot" === gp.event ? function(pp, op) {
            const {
              $snapshot_data: gp,
              $window_id: Zp
            } = pp.properties;
            try {
              op({
                windowId: Zp,
                events: gp
              })
            } catch (Tp) {
              console.error("Session replay couldn't take a page recording batch.", Tp)
            }
          }(gp, pp.onDomBatch) : pp.onTimelineEvent(gp)), null
        },
        disable_session_recording: !pp.recordDom,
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
          ...op.session_recording
        }
      }
    }

    function wp() {
      return window.__PosthogExtensions__
    }
    var Pp = gp(5749),
      Hp = gp(6528),
      Yp = gp(5704),
      xp = gp(973),
      Qp = gp(976),
      Ep = gp(5732),
      hp = gp(2287),
      tp = gp(9394),
      ep = gp(9388),
      fp = gp(106),
      Kp = gp(1008),
      Np = gp(1129),
      po = gp(1017),
      oo = gp(6558);
    const go = /^\d{1,10}$/,
      Zo = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function To(pp) {
      return Object.fromEntries(pp.filter((pp => null !== pp[1] && "" !== pp[1])))
    }

    function zo() {
      var pp;
      const op = (0, Kp.b)();
      return To([
        ["device_pixel_ratio", Math.round(100 * (0, po.h)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (pp = ["rec2020", "p3"].find((pp => matchMedia(`(color-gamut: ${pp})`).matches))) && void 0 !== pp ? pp : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, fp.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === op ? null : op]
      ])
    }

    function Oo() {
      const pp = (0, fp.getGpuVendor)();
      return To([
        ["gpu_vendor", pp],
        ["gpu_family", (0, Qp.w)()],
        ["gpu_class", (0, xp.v)(pp)],
        ["gpu_model", (0, Qp.y)()]
      ])
    }

    function Do(pp) {
      return void 0 !== pp && Zo.test(pp) ? pp : null
    }
    class ao {
      constructor(pp) {
        this.replay = pp, this.refreshHz = null
      }
      start() {
        Promise.all([(0, ep.e)(), (0, oo.v)()]).then((pp => {
          let [op] = pp;
          this.tag(function(pp) {
            var op, gp;
            const Zp = (0, fp.getOperatingSystem)(),
              Tp = Do(null === pp || void 0 === pp ? void 0 : pp.platformVersion),
              zp = null === pp ? null : (0, tp.d)(pp),
              Op = Do(null === zp || void 0 === zp ? void 0 : zp.version),
              Dp = (0, tp.j)({
                os: Zp,
                userAgent: navigator.userAgent,
                agent: (0, fp.getUserAgentDetails)(),
                appIosVersion: Np.m,
                hintsPlatformVersion: null !== Tp && void 0 !== Tp ? Tp : void 0
              }),
              ap = "none" === Dp.source || "frozen_user_agent" === Dp.source ? null : Dp;
            return To([
              ["android_model", (0, oo.c)()],
              ["cpu_architecture", (0, oo.i)()],
              ["os_bitness", "32" === (null === pp || void 0 === pp ? void 0 : pp.bitness) || "64" === (null === pp || void 0 === pp ? void 0 : pp.bitness) ? pp.bitness : null],
              ["browser_full_version", null !== zp && null !== Op ? `${zp.brand.slice(0,40)} ${Op}` : null],
              ["real_os_version", null !== (op = null === ap || void 0 === ap ? void 0 : ap.version) && void 0 !== op ? op : null],
              ["real_os_version_source", null !== (gp = null === ap || void 0 === ap ? void 0 : ap.source) && void 0 !== gp ? gp : null],
              ["windows_release", "windows" === Zp && null !== Tp ? (0, tp.m)(Tp) : null]
            ])
          }("string" === typeof op ? null : op))
        })), hp.appBridge.ready.then((() => {
          this.tag(function() {
            var pp, op;
            const gp = null !== (pp = null === (op = hp.appBridge.appHello) || void 0 === op ? void 0 : op.build) && void 0 !== pp ? pp : "";
            return To([
              ["app_version", (0, Hp.e)()],
              ["app_build", go.test(gp) ? gp : null]
            ])
          }())
        })), (0, Ep.o)((pp => {
          this.onAnalyticsUpdate(pp)
        }))
      }
      onAnalyticsUpdate(pp) {
        const op = (0, Pp.g)(pp, "dB");
        if (void 0 === op) return;
        const gp = Math.round(op);
        gp !== this.refreshHz && (this.refreshHz = gp, this.tag(To([
          ["refresh_hz", gp],
          ["refresh_hz_band", (0, Yp.p)(gp)]
        ])))
      }
      tag(pp) {
        Object.keys(pp).length > 0 && this.replay.setSessionProperties(pp)
      }
    }
    var Bo = gp(784),
      Io = gp(848);

    function bo() {
      var pp;
      const op = navigator,
        gp = new Date;
      return {
        local_hour: gp.getHours(),
        local_weekday: gp.getDay(),
        ...op.hardwareConcurrency ? {
          cpu_cores: op.hardwareConcurrency
        } : {},
        ...op.deviceMemory ? {
          device_memory_gb: op.deviceMemory
        } : {},
        ...null !== (pp = op.connection) && void 0 !== pp && pp.effectiveType ? {
          network_type: op.connection.effectiveType
        } : {},
        ...zo()
      }
    }

    function jo(pp) {
      var op;
      const gp = pp.tags;
      return {
        panel_entry_reason: null !== (op = gp.recording_reason) && void 0 !== op ? op : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === gp.sample_rate ? {} : {
          panel_entry_sample_rate: gp.sample_rate
        }
      }
    }

    function qo(pp, op) {
      return {
        recording_id: pp.recordingId,
        recording_scopes: pp.scopes.join(","),
        dom_recorded: op
      }
    }

    function Co(pp, op) {
      const gp = {};
      for (const [Zp, Tp] of Object.entries(op)) gp[`${pp}${Zp}`] = Tp;
      return gp
    }
    var io = gp(1265),
      Uo = gp(6948);
    class ro {
      constructor(pp) {
        this.options = pp, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(pp, op) {
        this.evictExpired(pp, op);
        let gp = this.buckets.get(pp);
        var Zp, Tp;
        (void 0 === gp || op - gp.startMs >= this.options.windowMs) && (gp = {
          startMs: op,
          count: 0,
          suppressed: null !== (Zp = null === (Tp = gp) || void 0 === Tp ? void 0 : Tp.suppressed) && void 0 !== Zp ? Zp : 0
        }, this.buckets.set(pp, gp));
        if (gp.count >= this.options.maxPerWindow) return gp.suppressed++, null;
        gp.count++;
        const zp = gp.suppressed;
        return gp.suppressed = 0, zp
      }
      evictExpired(pp, op) {
        if (!(op - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = op;
          for (const [gp, Zp] of this.buckets) {
            const Tp = (op - Zp.startMs) / this.options.windowMs;
            gp !== pp && Tp >= (0 === Zp.suppressed ? 1 : 10) && this.buckets.delete(gp)
          }
        }
      }
    }

    function Vo(pp, op, gp) {
      const Zp = new URL(pp);
      return Zp.pathname = `${Zp.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(op)}`, Zp.searchParams.set("timestamp", String(Math.round(gp - 5e3))), Zp.toString()
    }
    class vo {
      constructor(pp) {
        this.options = pp, this.throttle = new ro({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(pp, op) {
        const gp = Date.now(),
          Zp = this.throttle.allow("logged", gp);
        var Tp;
        null !== Zp && this.options.captureError(pp.message || pp.name, {
          error_name: pp.name || null,
          error_fingerprint: null !== (Tp = op.fingerprint) && void 0 !== Tp ? Tp : null,
          suppressed_since_last: Zp
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Vo(this.options.dashboardHost, this.options.getSessionId(), gp)
          } : {}
        }
      }
    }

    function So(pp) {
      return pp < 50 ? "<50" : pp < 100 ? "50-100" : pp < 200 ? "100-200" : pp < 400 ? "200-400" : "400+"
    }
    class Ro {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(pp, op) {
        this.gamesJoined.includes(pp) || this.gamesJoined.push(pp), null === this.firstGame && (this.firstGame = {
          joinedAtMs: op,
          leftAtMs: null
        })
      }
      gameLeft(pp) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = pp)
      }
      setFlag(pp) {
        return !this.flags.has(pp) && (this.flags.add(pp), !0)
      }
      setFpsTags(pp) {
        this.fpsTags = pp
      }
      addHitch(pp) {
        return !(pp <= this.maxHitchMs) && (this.maxHitchMs = pp, !0)
      }
      addPingSample(pp) {
        const op = this.pingTags();
        this.pingSumMs += pp, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, pp);
        const gp = this.pingTags();
        return (null === op || void 0 === op ? void 0 : op.ping_avg_bucket) !== (null === gp || void 0 === gp ? void 0 : gp.ping_avg_bucket) || (null === op || void 0 === op ? void 0 : op.ping_max_bucket) !== (null === gp || void 0 === gp ? void 0 : gp.ping_max_bucket)
      }
      addUnboundKeyPresses(pp) {
        for (const [gp, Zp] of pp) {
          var op;
          this.unboundKeyPresses.set(gp, (null !== (op = this.unboundKeyPresses.get(gp)) && void 0 !== op ? op : 0) + Zp)
        }
      }
      setPointerDevice(pp) {
        const op = pp !== this.pointerDevice;
        return this.pointerDevice = pp, op
      }
      toProperties() {
        var pp;
        let op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (pp = this.gamesJoined[0]) && void 0 !== pp ? pp : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(op),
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
        let pp = 0,
          op = "",
          gp = 0;
        for (const [Zp, Tp] of this.unboundKeyPresses) pp += Tp, (Tp > gp || Tp === gp && Zp < op) && (op = Zp, gp = Tp);
        return {
          unbound_key_presses: pp,
          top_unbound_key: op
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: So(this.pingSumMs / this.pingSamples),
          ping_max_bucket: So(this.maxPingMs)
        }
      }
      isQuickQuit(pp) {
        var op;
        if (null === this.firstGame) return !1;
        const gp = null !== (op = this.firstGame.leftAtMs) && void 0 !== op ? op : pp;
        return null !== gp && gp - this.firstGame.joinedAtMs < Zp.n
      }
    }
    var Fo = gp(421),
      Ao = gp(798),
      yo = gp(441),
      so = gp(1362),
      Jo = gp(792),
      Lo = gp(18),
      ko = gp(2611),
      Mo = gp(1826),
      no = gp(20),
      Xo = gp(1817),
      mo = gp(1678),
      Wo = gp(2015),
      co = gp(2998),
      Go = gp(2147),
      wo = gp(41871),
      Po = gp(41869),
      Ho = gp(1746);
    class uo {
      constructor(pp, op, gp) {
        this.replay = pp, this.quitContext = op, this.flows = gp, this.errorThrottle = new ro({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ro({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (pp => {
            const op = pp.error;
            this.captureError("error", pp.message, pp.filename ? `${pp.filename}:${pp.lineno}:${pp.colno}` : null, op instanceof Error ? op.name : null, (0, Po.e)(pp))
          })), window.addEventListener("unhandledrejection", (pp => {
            const op = pp.reason;
            this.captureError("unhandled_rejection", op instanceof Error ? op.message : String(op), null, op instanceof Error ? op.name : null, (0, Po.e)(pp))
          })), no.e.subscribe("unrecoverableError", (pp => {
            this.captureError("unrecoverable", pp, null, null, !0)
          })),
          function(pp) {
            var op, gp;
            if ("undefined" === typeof PerformanceObserver || null === (op = null === (gp = PerformanceObserver.supportedEntryTypes) || void 0 === gp ? void 0 : gp.includes("long-animation-frame")) || void 0 === op || !op) return;
            let Zp = null;
            new PerformanceObserver((op => {
              for (const zp of op.getEntries()) {
                var gp, Tp;
                const op = zp,
                  Op = !(null !== Zp && op.startTime - Zp.endMs < 50) || op.duration >= 3 * (null !== (gp = null === (Tp = Zp) || void 0 === Tp ? void 0 : Tp.durationMs) && void 0 !== gp ? gp : 0);
                Zp = {
                  endMs: op.startTime + op.duration,
                  durationMs: op.duration
                }, !document.hidden && op.duration >= 100 && Op && pp({
                  frameMs: op.duration,
                  mainThreadMs: (0, Ho.l)(op)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((pp => {
            this.onFrameHitch(pp)
          }))
      }
      attachToRender() {
        var pp;
        if (this.attachedToRender) return;
        const op = (0, mo.N)().gameRender();
        if (null === op) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", op.renderer]
          ]),
          ...Oo()
        });
        const gp = null !== (pp = op.contextEvents) && void 0 !== pp ? pp : op.canvas;
        gp.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), gp.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(pp, op, gp, Tp, zp) {
        const Op = dp(op).slice(0, 300);
        zp && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Dp = this.errorThrottle.allow(`${pp}:${Op}`, Date.now());
        null !== Dp && (this.replay.captureClientError(pp, Op, {
          source: gp,
          error_name: Tp,
          suppressed_since_last: Dp
        }), this.replay.addReplayMarker(Zp.m.error, {
          kind: pp,
          message: Op
        }))
      }
      onFrameHitch(pp) {
        let {
          frameMs: op,
          mainThreadMs: gp
        } = pp;
        const Zp = this.flows.stay;
        if (null === Zp || null === Zp.playableAtMs || performance.now() - Zp.playableAtMs < 2e3) return;
        (0, Go.r)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(op));
        const Tp = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Tp && this.replay.capture("frame_hitch", {
          SB: Math.round(op),
          main_thread_ms: Math.round(gp),
          game_name_with_variation: Zp.name,
          suppressed_since_last: Tp
        })
      }
    }
    var Yo = gp(9129),
      xo = gp(432),
      Qo = gp(1415);
    class Eo {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = pp, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === op ? 1 / 0 : pp.indexOf(op)
      }
      reach(pp) {
        const op = this.steps.indexOf(pp);
        if (op > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, op), null;
        const gp = op === this.gateIndex ? Math.max(op, this.heldIndex) : op;
        return gp <= this.furthestIndex ? null : (this.furthestIndex = gp, gp)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const ho = {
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
    class to {
      constructor(pp) {
        this.threshold = pp, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(pp) {
        const {
          count: op,
          windowMs: gp
        } = this.threshold;
        if (!this.armed && pp - this.lastAtMs >= gp && (this.armed = !0), this.lastAtMs = pp, !this.armed) return !1;
        for (this.times.push(pp); this.times.length > 0 && pp - this.times[0] >= gp;) this.times.shift();
        return !(this.times.length < op) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class eo {
      constructor(pp) {
        this.onSignal = pp, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [op, gp] of Object.entries(ho)) this.bursts.set(op, new to(gp))
      }
      note(pp, op) {
        if (this.bursts.get(pp).note(op)) {
          const {
            count: op,
            windowMs: gp
          } = ho[pp];
          this.signal(pp, op, gp)
        }
      }
      checkIdle(pp) {
        let {
          nowMs: op,
          lastInputAtMs: gp,
          pointerLocked: Zp,
          playable: Tp,
          visible: zp
        } = pp;
        op - (null !== gp && void 0 !== gp ? gp : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Zp && Tp && zp && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = pp && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (pp ? 1 : 0),
          frustration_signals: op.join(",")
        }
      }
      signal(pp, op, gp) {
        this.signalCount++, this.seen.includes(pp) || this.seen.push(pp), this.onSignal(pp, op, gp)
      }
    }
    const fo = Yo.i.indexOf("first_input"),
      Ko = Yo.i.indexOf("first_move"),
      No = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class pg {
      constructor(pp, op, gp) {
        this.replay = pp, this.quitContext = op, this.deps = gp, this.ladder = new Eo(Yo.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ro({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Op(pp), this.frustration = new eo(((pp, op, gp) => {
          this.onFrustration(pp, op, gp)
        })), op.setFlowProperties((pp => this.quitProperties(pp)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var pp;
        this.reachStep("page_loaded"), no.e.subscribe("sessionReplayStayOpened", (pp => {
          this.resendStay(pp)
        })), no.e.subscribe("pointerLockUpdate", (pp => {
          this.pointerLockChanged(pp)
        })), no.e.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), no.e.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), no.e.subscribe("controlsTutorialShown", (pp => {
          this.controlsTutorialShown(pp)
        })), no.e.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), no.e.subscribe("appManagerUpdated|menuStack", (pp => {
          this.menuStackChanged(pp)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (pp = (0, wo.e)()) || void 0 === pp || pp.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(pp, op, gp) {
        const Zp = gp && op === this.lastGameName;
        this.lastGameName = op, this.stopWatchingMoves();
        const Tp = {
          name: op,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Eo(Yo.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Tp, this.reachStayStep("joined"), pp >= 2 && !Zp && this.reachStep("second_game"), Tp
      }
      gamePlayable() {
        const pp = this.currentStay;
        null !== pp && (pp.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const pp = this.currentStay;
        null === pp || null === pp.playableAtMs || pp.ladder.furthestStepIndex >= fo || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Ll() {
        var pp, op, gp;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (pp = this.quitContext.getLastInputAtMs()) && void 0 !== pp ? pp : 0, null !== (op = null === (gp = this.currentStay) || void 0 === gp ? void 0 : gp.playableAtMs) && void 0 !== op ? op : 0),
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
          input: No[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(pp) {
        const op = this.menuStack;
        this.menuStack = pp;
        const gp = (0, Qo.A)(pp);
        if (null === gp || op.includes(gp)) return;
        if ("dialog" === gp.kind) return void this.menuOpened(gp.menu, "inventory" === gp.menu ? "first_inventory_open" : null);
        const Zp = "pause" === gp.kind || gp.page === xo.t.SETTINGS;
        this.menuOpened("pause" === gp.kind ? "pause" : gp.page, Zp ? "first_settings_open" : null), Zp && !(0, Qo.j)(op) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(pp) {
        pp ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(pp) {
        const op = `controls_tutorial_${pp}`;
        this.activations.has(op) || (this.activations.add(op), this.replay.capture("controls_tutorial_shown", {
          tutorial: pp,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const pp = this.currentStay;
        null !== pp && pp.unboundKeyPresses < Yo.l && (pp.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: pp.unboundKeyPresses
        }))
      }
      noteFrustration(pp) {
        this.frustration.note(pp, this.deps.now())
      }
      quitProperties(pp) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(pp),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var pp;
        return {
          furthest_step: null !== (pp = this.ladder.furthest) && void 0 !== pp ? pp : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(pp) {
        null !== this.ladder.reach(pp) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Zp.m.step, {
          step: Yo.b.indexOf(pp)
        }))
      }
      resendStay(pp) {
        const op = this.currentStay;
        var gp;
        null !== op && op.name === pp && this.deps.publishStayProgress({
          furthestStep: null !== (gp = op.ladder.furthest) && void 0 !== gp ? gp : void 0,
          unboundKeyPresses: op.unboundKeyPresses
        })
      }
      reachStayStep(pp) {
        var op;
        const gp = null === (op = this.currentStay) || void 0 === op ? void 0 : op.ladder;
        void 0 !== gp && null !== gp.reach(pp) && this.deps.publishStayProgress({
          furthestStep: gp.furthest
        })
      }
      menuOpened(pp, op) {
        this.replay.capture("menu_opened", {
          menu: pp
        }), null !== op && this.activate(op)
      }
      activate(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(pp) || (this.activations.add(pp), this.replay.capture(pp, {
          ...op,
          ...this.timing()
        }))
      }
      timing() {
        var pp, op;
        const gp = this.deps.now(),
          Zp = null !== (pp = null === (op = this.currentStay) || void 0 === op ? void 0 : op.playableAtMs) && void 0 !== pp ? pp : null;
        return {
          ms_since_page_load: Math.round(gp),
          ms_since_playable: null === Zp ? null : Math.round(gp - Zp)
        }
      }
      onFrustration(pp, op, gp) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Zp.m.frustration, {
          signal: Yo.f.indexOf(pp)
        });
        const Tp = this.frustrationThrottle.allow(pp, Date.now());
        null !== Tp && this.replay.capture("frustration_signal", {
          signal: pp,
          count: op,
          window_ms: gp,
          suppressed_since_last: Tp
        })
      }
      watchMoves() {
        var pp, op;
        if (0 === this.moveSubscriptions.length && (null !== (pp = null === (op = this.currentStay) || void 0 === op ? void 0 : op.ladder.furthestStepIndex) && void 0 !== pp ? pp : 1 / 0) < Ko) {
          const pp = () => {
            this.moved()
          };
          this.moveSubscriptions = [no.e.subscribe("usedKeyboard", pp), no.e.subscribe("stickMoved", pp)]
        }
      }
      stopWatchingMoves() {
        for (const pp of this.moveSubscriptions) no.e.unsubscribe(pp);
        this.moveSubscriptions = []
      }
    }
    const og = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      gg = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Zg(pp) {
      var op;
      return null !== (op = gg.find((op => pp.includes(op)))) && void 0 !== op ? op : "none"
    }

    function Tg(pp, op, gp) {
      return null !== pp && op - pp < gp
    }
    class zg {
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
      setFlowProperties(pp) {
        this.flowProperties = pp
      }
      noteInput(pp) {
        this.history.lastInputAtMs = pp
      }
      noteHitch(pp) {
        this.history.lastHitchAtMs = pp
      }
      noteDeath(pp) {
        this.history.lastDeathAtMs = pp
      }
      noteError(pp) {
        this.history.lastErrorAtMs = pp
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
      noteAdFinished(pp) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = pp
      }
      noteLoadStep(pp) {
        this.lastLoadStep = pp
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(pp) {
        const op = function(pp, op) {
            var gp, Zp;
            const Tp = [];
            return Tg(op.lastHitchAtMs, pp.nowMs, 15e3) && Tp.push("quit_after_hitch"), Tg(op.lastDeathAtMs, pp.nowMs, 15e3) && Tp.push("quit_after_death"), pp.loading ? Tp.push("quit_during_load") : "page" !== pp.quitFrom || pp.inGame && !pp.menuOpen || Tp.push("quit_in_menu"), Tg(null !== (gp = op.lastInputAtMs) && void 0 !== gp ? gp : 0, pp.nowMs, 6e4) || Tp.push("quit_idle"), (!0 === op.adPlaying || Tg(null !== (Zp = op.lastAdFinishedAtMs) && void 0 !== Zp ? Zp : null, pp.nowMs, 3e4)) && Tp.push("quit_after_ad"), Tp
          }(pp, this.history),
          gp = function(pp, op) {
            var gp;
            return Tg(op.lastDeathAtMs, pp, 1e4) || Tg(null !== (gp = op.lastErrorAtMs) && void 0 !== gp ? gp : null, pp, 1e4)
          }(pp.nowMs, this.history),
          Zp = {
            quit_from: pp.quitFrom,
            in_game: pp.inGame,
            quit_reasons: op.join(","),
            quit_reason: Zg(op),
            rage_quit: gp,
            ...this.flowProperties(gp)
          };
        var Tp;
        op.includes("quit_during_load") && (Zp.last_load_step = null !== (Tp = this.lastLoadStep) && void 0 !== Tp ? Tp : "none");
        null !== pp.gameName && (Zp.game_name_with_variation = pp.gameName, Zp.game_name = (0, yo.Ob)(pp.gameName));
        for (const zp of og) Zp[zp] = op.includes(zp);
        return {
          reasons: op,
          properties: Zp
        }
      }
    }
    class Og {
      constructor(pp) {
        this.deps = pp, this.quitContext = new zg, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(pp) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", pp)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(pp) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: pp
        })
      }
      gameLeft(pp) {
        const op = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          gp = this.switching,
          Zp = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === pp) return;
        if (gp || (this.loading = !1), op) return void this.quitContext.forgetGame();
        const Tp = this.quitContext.quit({
          quitFrom: "game",
          gameName: pp,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Zp,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), gp ? this.captureSwitch(Tp) : this.startPendingQuit(Tp)
      }
      gameReplayOpened(pp) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(pp), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: pp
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
      pageHidden(pp) {
        if (this.exited) return;
        this.exited = !0;
        const op = this.pendingQuit;
        null !== op && (clearTimeout(op.timer), this.pendingQuit = null, this.deps.onGameQuit(op.quit), this.deps.captureOnExit("quit_context", op.quit.properties, op.atEpochMs));
        const gp = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Zp = this.quitContext.quit(gp);
        this.inGame && this.deps.onGameQuit(Zp), this.deps.captureOnExit("quit_context", {
          ...pp,
          ...Zp.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(pp) {
        this.resolvePendingQuitAsSwitch();
        const op = {
          quit: pp,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === op && (this.pendingQuit = null, this.deps.onGameQuit(pp), this.deps.capture("quit_context", pp.properties, op.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = op
      }
      resolvePendingQuitAsSwitch() {
        const pp = this.pendingQuit;
        null !== pp && (clearTimeout(pp.timer), this.pendingQuit = null, "string" === typeof pp.quit.properties.game_name_with_variation && this.captureSwitch(pp.quit))
      }
      captureSwitch(pp) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: pp.properties.game_name_with_variation,
          from_game_name: pp.properties.game_name,
          after_death: pp.reasons.includes("quit_after_death"),
          after_hitch: pp.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Dg = gp(9145);
    class ag {
      constructor(pp) {
        this.replay = pp, this.pointerLockThrottle = new ro({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(pp) {
        pp.onUnboundKey((pp => {
          this.onUnboundKey(pp)
        })), pp.onPointerLock((pp => {
          const op = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== op && this.replay.capture("pointer_lock_changed", {
            locked: pp,
            in_game: "inGame" === Lo.b.get("gameState"),
            menu_open: (0, Go.r)(),
            suppressed_since_last: op
          })
        })), no.e.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(pp) {
        var op, gp;
        const Zp = (0, Xo.b)().gameNameWithVariation;
        Zp !== this.game && (this.flush(!1), this.game = Zp);
        const Tp = null !== (op = (0, Dg.h)(pp)) && void 0 !== op ? op : pp;
        this.counts.set(Tp, (null !== (gp = this.counts.get(Tp)) && void 0 !== gp ? gp : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(pp) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const op = (gp = this.counts, [...gp].sort(((pp, op) => op[1] - pp[1] || (pp[0] < op[0] ? -1 : 1))));
        var gp;
        let Zp = 0;
        for (const [, zp] of op) Zp += zp;
        const Tp = {
          key_counts: Object.fromEntries(op),
          keys: op.map((pp => {
            let [op] = pp;
            return op
          })).join(","),
          top_key: op[0][0],
          presses: Zp,
          game_name: null === this.game ? null : (0, yo.Ob)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), pp ? this.replay.captureOnExit("unbound_keys", Tp) : this.replay.capture("unbound_keys", Tp)
      }
    }
    var Bg = gp(762);

    function Ig(pp) {
      var op, gp;
      return null !== (op = null === (gp = Bg.o[pp]) || void 0 === gp ? void 0 : gp.toLowerCase()) && void 0 !== op ? op : String(pp)
    }
    class lg {
      constructor(pp, op) {
        this.replay = pp, this.quitContext = op, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(pp) {
        if (this.steps.has(pp)) return;
        const op = performance.now();
        this.steps.set(pp, op);
        const gp = Ig(pp);
        this.quitContext.noteLoadStep(gp), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: gp,
          step_number: pp,
          ms_since_page_load: Math.round(op),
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
        let pp = null,
          op = null;
        for (const [Zp, Tp] of [...this.steps].sort(((pp, op) => pp[1] - op[1]))) null !== op && (null === pp || Tp - op > pp.ms) && (pp = {
          step: Zp,
          ms: Tp - op
        }), op = Tp;
        const gp = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: gp,
          slowest_load_step: null === pp ? null : Ig(pp.step),
          slowest_load_step_ms: null === pp ? null : Math.round(pp.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var bg = gp(828);
    class jg {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(pp) {
        if (this.events++, 0 !== pp.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: op,
            deltaY: gp
          } = pp;
          0 === op || 0 === gp || pp.shiftKey || this.diagonals++, 0 !== gp && this.addPixelStep(Math.abs(gp))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(pp) {
        this.pixelEvents++, 0 === this.notch && pp >= 10 && (this.notch = pp), (pp >= 2 && pp === this.previousDelta || this.isWholeNotches(pp)) && this.mouseLikeEvents++, this.previousDelta = pp
      }
      isWholeNotches(pp) {
        if (0 === this.notch || pp < 10) return !1;
        const op = pp > this.notch ? pp / this.notch : this.notch / pp;
        return Math.abs(op - Math.round(op)) < .02
      }
      decide() {
        const pp = this.pixelEvents >= 20,
          op = this.sawPinchGesture || this.diagonals > 0,
          gp = this.sawPinchGesture || this.diagonals >= 3 || pp && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Zp = this.lineEvents >= 3 || pp && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return gp && this.lineEvents > 0 || Zp && op ? "unknown" : gp ? "touchpad" : Zp ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class qg {
      constructor(pp) {
        this.replay = pp, this.classifier = new jg, this.listening = new AbortController
      }
      start() {
        const pp = (0, bg.e)();
        if ("touchOnly" === pp) return;
        const op = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (pp => {
          this.settle(this.classifier.addWheel(pp))
        }), op), "mouseOnly" === pp && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), op)
      }
      settle(pp) {
        null !== pp && (this.listening.abort(), this.replay.setPointerDevice(pp))
      }
    }
    const Cg = ["keydown", "pointerdown", "touchstart"];

    function ig() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Ug {
      constructor(pp) {
        this.replay = pp, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(pp) {
            var op;
            let gp = !1;
            const Zp = (op, Zp, Tp) => {
              gp || (gp = !0, pp(op, Zp, Tp))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (op = PerformanceObserver.supportedEntryTypes) && void 0 !== op && op.includes("first-input")) {
              const pp = new PerformanceObserver((op => {
                const [gp] = op.getEntries();
                pp.disconnect(), Zp(gp.name, gp.startTime, !0)
              }));
              return void pp.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Tp = new AbortController,
              zp = pp => {
                Tp.abort(), Zp(pp.type, pp.timeStamp, !1)
              };
            for (const Op of Cg) window.addEventListener(Op, zp, {
              capture: !0,
              passive: !0,
              signal: Tp.signal
            })
          }(((pp, op, gp) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", pp],
              ["ms_since_page_load", Math.round(op)],
              ["buffered", gp]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(pp, op) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", pp],
          ["ms_since_playable", Math.round(performance.now() - op)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const pp = ig(),
          op = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: pp ? Math.round(pp.responseStart) : null,
          first_contentful_paint_ms: op ? Math.round(op.startTime) : null,
          dom_content_loaded_ms: null !== pp && void 0 !== pp && pp.domContentLoadedEventEnd ? Math.round(pp.domContentLoadedEventEnd) : null,
          transfer_kb: pp ? Math.round(pp.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const gp = () => {
          var pp, op;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (pp = null === (op = ig()) || void 0 === op ? void 0 : op.loadEventStart) && void 0 !== pp ? pp : performance.now())
          })
        };
        "complete" === document.readyState ? gp() : window.addEventListener("load", gp, {
          once: !0
        })
      }
    }
    class rg {
      constructor(pp, op) {
        this.replay = pp, this.quitContext = op, this.settings = Lo.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        no.e.subscribe("purchaseStarted", (pp => {
          let {
            product: op
          } = pp;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: op
          })
        })), no.e.subscribe("purchaseEnded", (pp => {
          let {
            outcome: op
          } = pp;
          this.replay.capture("purchase_ended", {
            outcome: op
          })
        })), no.e.subscribe("adRequested", (pp => {
          let {
            adKind: op,
            provider: gp
          } = pp;
          this.adRequest = {
            adKind: op,
            provider: gp,
            atMs: performance.now()
          }
        })), no.e.subscribe("appManagerUpdated|soundOnFromAd", (pp => {
          pp && null !== this.playingAd ? this.onAdFinished() : pp || null !== this.playingAd || this.onAdStarted()
        })), no.e.subscribe("appManagerUpdated|clientEscMenuOptions", (pp => {
          Lo.b.isApplyingDefaults ? this.settings = pp : this.onSettingsChanged(pp)
        }))
      }
      onAdStarted() {
        var pp, op;
        const gp = performance.now(),
          Zp = null !== this.adRequest && gp - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.adKind) && void 0 !== pp ? pp : "unknown",
          provider: null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.provider) && void 0 !== op ? op : null,
          startedAtMs: gp
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, gp))
      }
      onAdFinished() {
        const pp = performance.now(),
          op = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(pp), this.replay.capture("ad_finished", {
          ...this.adProperties(op, pp),
          ad_ms: Math.round(pp - op.startedAtMs)
        })
      }
      adProperties(pp, op) {
        return {
          ad_kind: pp.ad_kind,
          provider: pp.provider,
          minutes_since_page_load: Math.floor(op / 6e4),
          in_game: "inGame" === Lo.b.get("gameState")
        }
      }
      onSettingsChanged(pp) {
        Object.assign(this.pendingSettings, function(pp, op) {
          const gp = {};
          for (const Zp of Object.keys(op)) pp[Zp] !== op[Zp] && (gp[Zp] = op[Zp]);
          return gp
        }(this.settings, pp)), this.settings = pp, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function dg(pp) {
      switch ((0, Fo.k)(pp)) {
        case Ao.b.DISCORD_GUILD:
          return "discord_guild";
        case Ao.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Fo.y)(pp) ? "public" : "private"
      }
    }
    class Vg {
      constructor(pp) {
        this.replay = pp, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Ug(pp), this.leaves = new Og({
          capture: (op, gp, Zp) => {
            void 0 === Zp ? pp.capture(op, gp) : pp.captureAt(op, gp, Zp)
          },
          captureOnExit: (op, gp, Zp) => {
            pp.captureOnExit(op, gp, Zp)
          },
          onGameQuit: pp => {
            let {
              reasons: op,
              properties: gp
            } = pp;
            const Zp = gp.game_name_with_variation;
            no.e.Zl("sessionReplayGameQuit", {
              reasons: op,
              gameName: "string" === typeof Zp ? Zp : null
            })
          },
          isMenuOpen: Go.r,
          isJoinAbandoned: co.f,
          now: () => performance.now()
        }), this.joinLoad = new lg(pp, this.leaves.quitContext), this.flows = function(pp, op) {
          return new pg(pp, op, {
            now: () => performance.now(),
            isTouchScreen: () => Lo.b.get("isTouchScreen"),
            getInputDevice: () => Lo.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: pp => {
              no.e.Zl("sessionReplayStayProgress", pp)
            }
          })
        }(pp, this.leaves.quitContext), this.health = new uo(pp, this.leaves.quitContext, this.flows)
      }
      start() {
        const pp = (0, wo.e)(),
          op = new ag(this.replay);
        null !== pp && op.start(pp), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const gp = Lo.b.get("gameState");
        "inGame" === gp ? this.joinConnectedGame() : "loadingScreen" !== gp && "findingLobby" !== gp || this.leaves.joinStarted(), this.subscribeToGameFlow(), new rg(this.replay, this.leaves.quitContext).start(), new qg(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, mo.E)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.Qv()
        }), 1e3), window.addEventListener("pagehide", (() => {
          op.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (pp => {
          pp.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const pp = pp => {
          var op, gp;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(pp.timeStamp), this.flows.input();
          const Zp = null !== (op = null === (gp = this.flows.stay) || void 0 === gp ? void 0 : gp.playableAtMs) && void 0 !== op ? op : null;
          this.pageEvents.firstInGameInputSent || null === Zp || this.pageEvents.onFirstInGameInput(pp.type, Zp)
        };
        for (const op of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(op, pp, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        no.e.subscribe("joinedGame", (pp => {
          let {
            gameNameWithVariation: op,
            lobbyName: gp
          } = pp;
          (0, co.f)() || this.onJoinedGame(op, gp)
        })), no.e.subscribe("leaveGame", (() => {
          var pp, op;
          const gp = null !== (pp = null === (op = this.flows.stay) || void 0 === op ? void 0 : op.name) && void 0 !== pp ? pp : null;
          this.onLeftGame(), this.leaves.gameLeft(gp)
        })), no.e.subscribe("replayViewer|replayLoaded", (() => {
          const pp = this.flows.stay;
          null !== pp && (this.onLeftGame(), this.leaves.gameReplayOpened(pp.name))
        })), no.e.subscribe("matchmakeAndPlayStepCompleted", (pp => {
          let {
            step: op
          } = pp;
          this.joinLoad.stepCompleted(op)
        })), no.e.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), no.e.subscribe("joinFailed", (pp => {
          let {
            step: op,
            severity: gp
          } = pp;
          this.leaves.joinFailed({
            step: op,
            severity: gp,
            game_name_with_variation: (0, Xo.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), no.e.subscribe("kickedForAfk", (() => {
          var pp, op;
          this.leaves.kickedForAfk(null !== (pp = null === (op = this.flows.stay) || void 0 === op ? void 0 : op.name) && void 0 !== pp ? pp : null)
        })), no.e.subscribe("unwantedLeftGame", (pp => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: pp.reason,
            can_reconnect: pp.canReconnect,
            automatically_reconnect: pp.automaticallyReconnect,
            requires_refresh: pp.requiresRefresh
          })
        })), no.e.subscribe("appManagerUpdated|gameState", (pp => {
          "loadingScreen" === pp ? this.leaves.joinStarted() : "findingLobby" === pp ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Lo.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === pp ? this.onPlayable() : "landingPage" === pp && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), no.e.subscribe("appManagerUpdated|gameEntrySource", (pp => {
          "autoReconnect" !== pp && "manualReconnect" !== pp || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === pp
          })
        })), no.e.subscribe("sessionReplayPlayerKill", (pp => {
          let {
            killstreak: op
          } = pp;
          this.replay.capture("player_kill", {
            killstreak: op
          })
        }))
      }
      onPlayable() {
        (0, co.f)() || (0, Xo.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Xo.f)()) return;
        const {
          gameNameWithVariation: pp,
          lobbyName: op
        } = (0, Xo.b)();
        null !== pp && null !== op ? this.onJoinedGame(pp, op) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(pp, op) {
        this.replay.takeFullSnapshot();
        const gp = (0, Fo.y)(op),
          Zp = Lo.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, pp, "autoReconnect" === Zp || "manualReconnect" === Zp), "inGame" === Lo.b.get("gameState") && this.flows.gamePlayable();
        const Tp = Wo.clientSidePartyStateManager.getPartyInformation(),
          zp = {
            game_name: (0, yo.Ob)(pp),
            game_name_with_variation: pp,
            game_number: this.gamesJoined,
            game_analytics_id: (0, so.e)(pp, gp),
            is_custom_game: (0, Jo.l)(pp),
            lobby_type: dg(op),
            in_party: null !== Tp,
            party_size: null === Tp ? 0 : Tp.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(pp, zp), this.replay.capture("game_joined", {
          ...zp,
          entry_source: Zp
        }), this.replay.capture("$screen", {
          $screen_name: zp.is_custom_game ? `custom: ${zp.game_analytics_id}` : zp.game_name
        }), this.subscribeToDeaths(pp)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const pp = this.flows.stay;
        null !== pp && (this.replay.capture("game_left", {
          game_name_with_variation: pp.name,
          duration_ms: Date.now() - pp.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(pp) {
        this.unsubscribeDeaths();
        let op = !0;
        this.unsubscribeDeaths = ko.gameBridge.subscribe("localPlayerAliveSet", (gp => {
          const Tp = op && !gp;
          if (op = gp, Tp) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [op, gp, Tp] = ko.gameBridge.lookup("localPos", null), zp = {
              x: Math.round(op),
              y: Math.round(gp),
              z: Math.round(Tp)
            }, Op = this.flows.stay, Dp = null === Op ? {} : {
              death_number: ++Op.deaths,
              seconds_since_join: Math.round((Date.now() - Op.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...zp,
              game_name_with_variation: pp,
              ...Dp
            }), this.replay.addReplayMarker(Zp.m.death, zp)
          }
        }))
      }
      Qv() {
        this.health.attachToRender();
        const pp = performance.now(),
          op = pp - this.lastTickMs,
          gp = op <= 5e3,
          Tp = this.flows.stay;
        if (null !== Tp && null !== Tp.playableAtMs && !document.hidden && gp && Tp.visiblePlayedMs < 6e4 && (Tp.visiblePlayedMs += op, Tp.visiblePlayedMs >= 6e4)) {
          const op = Math.round(pp);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Tp.name,
            ms_since_page_load: op,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: op
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Ll();
        const zp = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(zp && gp && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / op : null);
        const Op = zp ? (0, Mo.e)() : null;
        var Dp;
        (null !== Op && this.replay.addPingSample(Op), this.framesThisTick = 0, this.lastTickMs = pp, this.ticks++, this.ticks % 2 === 0) && (zp && (this.inputSinceActiveMarker || !0 === (null === (Dp = (0, wo.e)()) || void 0 === Dp ? void 0 : Dp.isHeld())) && this.replay.addReplayMarker(Zp.m.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var vg = gp(41845),
      Sg = gp(1549),
      Rg = gp(1531),
      Fg = gp(41849),
      Ag = gp(41917);

    function yg(pp) {
      return pp.map((pp => {
        let {
          event: op
        } = pp;
        return op.uuid
      }))
    }

    function sg(pp) {
      return pp.length + 64
    }
    async function Jg() {
      return new Response("{}")
    }

    function Lg(pp, op, gp, Zp) {
      return Fg.f.fetch(pp, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: op,
        signal: (0, Sg.u)(3e4)
      }, gp, void 0, Zp)
    }
    class kg {
      constructor(pp) {
        var op, gp, Zp, Tp;
        let zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = pp, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (op = zp.url) && void 0 !== op ? op : `${Rg.clientSideServerUrls.indexUrl}${vg.q}`, this.post = null !== (gp = zp.post) && void 0 !== gp ? gp : Lg, this.isHidden = null !== (Zp = zp.isHidden) && void 0 !== Zp ? Zp : () => "hidden" === document.visibilityState, this.journal = null !== (Tp = zp.journal) && void 0 !== Tp ? Tp : null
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
      add(pp) {
        var op;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const gp = function(pp) {
            const op = {
              ...pp.properties
            };
            return void 0 !== pp.$set && (op.$set = {
              ...pp.properties.$set,
              ...pp.$set
            }), void 0 !== pp.$set_once && (op.$set_once = {
              ...pp.$set_once,
              ...pp.properties.$set_once
            }), void 0 !== pp.$unset && (op.$unset = pp.$unset), {
              uuid: pp.uuid,
              event: pp.event,
              timestampMs: pp.timestamp.getTime(),
              properties: JSON.stringify(op)
            }
          }(pp),
          Zp = (0, Fg.g)(JSON.stringify(gp));
        gp.properties.length > vg.m || gp.event.length > vg.k || sg(this.uploadToken) + Zp > vg.c ? console.warn(`Session replay timeline event ${gp.event.slice(0,vg.k)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: gp,
          bytes: Zp,
          attempts: 0
        }), null === (op = this.journal) || void 0 === op || op.timelineQueued(gp), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((pp, op) => pp.event.timestampMs - op.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const pp = this.takeBatch();
          this.refusedTokens.has(pp.uploadToken) ? this.settle(pp, pp.events) : this.send(pp, this.unloading || this.isHidden())
        }
      }
      settle(pp, op) {
        var gp;
        pp.journalled && op.length > 0 && (null === (gp = this.journal) || void 0 === gp || gp.timelineSettled(yg(op)))
      }
      rejournal(pp, op) {
        if (!pp.journalled) {
          pp.journalled = !0;
          for (const {
              event: pp
            }
            of op) {
            var gp;
            null === (gp = this.journal) || void 0 === gp || gp.timelineQueued(pp)
          }
        }
      }
      trimToCap() {
        var pp;
        let op = this.retries.length + this.queue.length - 1e3;
        if (op <= 0) return void(this.overflowWarned = !1);
        const gp = Math.min(op, this.retries.length),
          Zp = this.retries.splice(0, gp);
        op -= gp, Zp.push(...this.queue.splice(0, op)), null === (pp = this.journal) || void 0 === pp || pp.timelineSettled(yg(Zp)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const pp = this.queue.shift(),
          op = [pp];
        let gp = sg(pp.uploadToken) + pp.bytes;
        for (; this.queue.length > 0 && op.length < vg.g && this.queue[0].uploadToken === pp.uploadToken && gp + this.queue[0].bytes <= 32768;) {
          const pp = this.queue.shift();
          op.push(pp), gp += pp.bytes
        }
        return {
          uploadToken: pp.uploadToken,
          events: op,
          journalled: !0
        }
      }
      async send(pp, op) {
        const gp = await this.sendOnce(pp, op ? op => {
          op ? (this.settle(pp, pp.events), pp.journalled = !1) : this.rejournal(pp, pp.events)
        } : void 0);
        if ("refused" === gp && this.refusedTokens.add(pp.uploadToken), "retryLater" !== gp) return void this.settle(pp, pp.events);
        const Zp = [],
          Tp = [];
        for (const zp of pp.events)(++zp.attempts < 3 ? Zp : Tp).push(zp);
        Tp.length > 0 && (this.settle(pp, Tp), console.error(`Session replay timeline: dropped ${Tp.length} events after 3 attempts.`)), this.rejournal(pp, Zp), this.retries.push(...Zp), this.trimToCap()
      }
      async sendOnce(pp, op) {
        const gp = {
            uploadToken: pp.uploadToken,
            sentAtMs: Date.now(),
            events: pp.events.map((pp => pp.event))
          },
          Zp = JSON.stringify(gp);
        let Tp, zp;
        try {
          Tp = await this.post(this.url, Zp, (0, Fg.g)(Zp), op), zp = await (0, Ag.f)(Tp)
        } catch (Op) {
          return console.warn("Session replay timeline upload failed.", Op), "retryLater"
        }
        return "dropped" === zp.outcome ? console.error(`Session replay timeline upload failed with ${Tp.status}; dropped ${pp.events.length} events.`) : "refused" === zp.outcome && console.warn(`Session replay timeline refused: ${zp.reason}; dropping this recording's events.`), zp.outcome
      }
    }
    var Mg = gp(41825),
      ng = gp(6928),
      Xg = gp(1682);
    class mg {
      constructor(pp) {
        var op;
        this.tags = new Ro, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Op(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: gp
        } = pp;
        this.onDomBatch = pp.onDomBatch;
        const Dp = null !== pp.onDomBatch;
        Dp && this.patchRecorder(), this.timeline = new kg(gp.uploadToken, pp.dryRun ? {
            post: Jg
          } : {
            journal: pp.timelineJournal
          }), this.timeline.start(),
          function(pp) {
            const op = {
                supportedCompression: [Tp.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              gp = window;
            gp._POSTHOG_REMOTE_CONFIG = {
              ...gp._POSTHOG_REMOTE_CONFIG,
              [pp]: {
                config: op
              }
            }
          }(pp.posthog.projectApiKey), Tp.e.init(pp.posthog.projectApiKey, Gp({
            apiHost: pp.posthog.apiHost,
            recordingId: gp.recordingId,
            recordDom: Dp,
            ownOrigins: [window.location.origin, new URL(Rg.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: gp.anonymised,
            showsChat: (0, Zp.x)(gp),
            allowAutomatedBrowsers: (0, ng.b)((0, ng.g)(), !1),
            onTimelineEvent: pp => {
              this.timeline.add(pp), "$pageview" === pp.event && pp.properties.$current_url && this.addReplayMarker("$pageview", {
                href: pp.properties.$current_url
              })
            },
            onDomBatch: pp => {
              this.takeDomBatch(pp)
            }
          })), Dp && Tp.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = gp.recordingId, Tp.e.onSessionId((pp => {
            pp !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${pp} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(pp, op) {
            const {
              recording: gp
            } = pp, Zp = {
              ...gp.tags,
              site_used: Io.siteUsed,
              subsite_used: null !== Io.subsiteUsed && void 0 !== Io.subsiteUsed ? Io.subsiteUsed : "",
              is_iframed: Io.isIframed,
              entry_path: location.pathname,
              ...bo(),
              ...qo(gp, op),
              client_build: Bo.e
            };
            Tp.e.register(Zp), null !== pp.videoStatus && Tp.e.register({
              replay_video_status: pp.videoStatus
            }), Tp.e.setPersonProperties(Zp, {
              ...Co("initial_", Zp),
              ...jo(gp)
            })
          }(pp, Dp), new ao(this).start(),
          function(pp) {
            if (pp) return;
            const op = pp => {
                Tp.e.register({
                  replay_visit_key: (0, Uo.g)(pp)
                })
              },
              gp = (0, io.peekVisitSessionId)();
            null !== gp && op(gp), (0, io.onVisitStarted)(op)
          }(gp.anonymised), this.fpsMonitor = new zp.c({
            onEpisodeStarted: pp => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(pp)
              }), no.e.Zl("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: pp => {
              this.capture("low_fps_episode", {
                duration_ms: pp.durationMs,
                min_fps: pp.minFps,
                avg_fps: pp.avgFps
              }), no.e.Zl("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new vo({
            dashboardHost: null !== (op = pp.posthog.dashboardHost) && void 0 !== op ? op : pp.posthog.apiHost,
            recordingId: gp.recordingId,
            getSessionId: () => Tp.e.get_session_id(),
            domRecorded: Dp,
            captureError: (pp, op) => {
              this.captureClientError("logged", pp, op)
            }
          }), (0, Xg.annotateLoggedErrors)(((pp, op) => this.errorLogLink.annotate(pp, op))), new Vg(this).start()
      }
      capture(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Tp.e.capture(pp, op)
      }
      captureAt(pp, op, gp) {
        Tp.e.capture(pp, op, {
          timestamp: new Date(gp)
        })
      }
      captureOnExit(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Tp.e.capture(pp, op, {
          timestamp: new Date(gp)
        })
      }
      captureClientError(pp, op, gp) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: pp,
          message: dp(op).slice(0, 300),
          source: null,
          error_name: null,
          ...gp
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const pp = performance.now() + 1500,
          op = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= pp) && clearInterval(op)
          }), 100)
      }
      setVideoStatus(pp, op) {
        Tp.e.register({
          replay_video_status: pp
        });
        const gp = "stopped_cellular" === pp ? "cellular" : "stopped_error" === pp ? "error" : null;
        null !== gp ? (this.capture("replay_video_stopped", {
          reason: gp,
          detail: null === op ? null : dp(op).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: gp
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(pp, op) {
        this.heldMarkers.add(Zp.m.videoPaused, {
          paused: pp,
          grabMs: Math.round(10 * op) / 10
        })
      }
      stopDomRecording() {
        Tp.e.stopSessionRecording(), Tp.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Tp.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(pp) {
        null !== this.onDomBatch ? this.onDomBatch(pp) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var pp;
        return !(null === (pp = Tp.e.sessionRecording) || void 0 === pp || !pp.started) && (wp().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const pp = wp().rrwebPlugins,
            op = pp.getRecordConsolePlugin;
          pp.getRecordConsolePlugin = () => op({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const pp = wp().rrweb.record,
          op = pp.takeFullSnapshot;
        pp.takeFullSnapshot = pp => {
          op(pp), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Zp.m.clock, {
          epochMs: (0, Mg.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(pp, op) {
        this.clockMarked && pp % op !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(pp) {
        var op, gp;
        let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Tp.e.sessionRecordingStarted()) && null !== (op = null === (gp = Tp.e.sessionRecording) || void 0 === gp ? void 0 : gp.tryAddCustomEvent(pp, Zp)) && void 0 !== op && op
      }
      gameJoined(pp, op) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(op), Tp.e.register(op), this.firstGameJoined || (this.firstGameJoined = !0, Tp.e.setPersonProperties(void 0, {
          first_game_ever: op.game_name,
          first_game_ever_with_variation: op.game_name_with_variation,
          first_game_ever_analytics_id: op.game_analytics_id
        })), this.tags.gameJoined(pp, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(pp) {
        this.tags.setFlag(pp) && this.updateTags()
      }
      addHitch(pp) {
        this.tags.addHitch(pp) && this.updateTags()
      }
      setSessionProperties(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Tp.e.register(pp), op && Tp.e.setPersonProperties(pp)
      }
      addPingSample(pp) {
        this.tags.addPingSample(pp) && this.updateTags()
      }
      addFpsSample(pp) {
        this.fpsMonitor.addSample(pp, Date.now());
        const op = this.fpsMonitor.getTags();
        null !== op && (this.tags.setFpsTags(op), this.updateTags())
      }
      addUnboundKeyPresses(pp) {
        this.tags.addUnboundKeyPresses(pp), this.updateTags()
      }
      setPointerDevice(pp) {
        this.tags.setPointerDevice(pp) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const pp = this.tags.toProperties(),
          op = JSON.stringify(pp);
        op !== this.lastTagsJson && (this.lastTagsJson = op, Tp.e.register(pp), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Tp.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const pp of this.gameContextKeys) Tp.e.unregister(pp);
        this.gameContextKeys = []
      }
    }
  },
  41825: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp
    });
    const Zp = 20;
    let Tp = Date.now() - performance.now();

    function zp() {
      const pp = performance.now(),
        op = Date.now();
      return Math.abs(op - (pp + Tp)) > Zp && (Tp = op - pp), pp + Tp
    }
  },
  41849: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      f: () => Op,
      g: () => zp
    });
    var Zp = gp(2225);
    const Tp = 32768;

    function zp(pp) {
      return (new TextEncoder).encode(pp).byteLength
    }
    const Op = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(pp, op, gp, Tp, zp) {
        if (this.inFlightBytes + gp > 49152) return await fetch(pp, op);
        this.inFlightBytes += gp, this.countLabel(Tp, 1), null === zp || void 0 === zp || zp(!0);
        const Op = () => {
          this.inFlightBytes -= gp, this.countLabel(Tp, -1)
        };
        let Dp;
        try {
          Dp = await fetch(pp, {
            ...op,
            keepalive: !0
          })
        } catch (Bp) {
          var ap;
          if (Op(), null !== (ap = op.signal) && void 0 !== ap && ap.aborted || (0, Zp.b)()) throw Bp;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Bp), null === zp || void 0 === zp || zp(!1), await fetch(pp, op)
        }
        return Op(), Dp
      }
      isInFlight(pp) {
        var op;
        return (null !== (op = this.inFlightLabels.get(pp)) && void 0 !== op ? op : 0) > 0
      }
      sendBeacon(pp, op) {
        const gp = zp(op);
        return !(this.inFlightBytes + gp > 57344) && this.beaconSent(navigator.sendBeacon(pp, new Blob([op], {
          type: "text/plain"
        })), gp)
      }
      sendUploadBeacon(pp, op, gp) {
        return !(this.inFlightBytes + gp > 40960) && this.beaconSent(navigator.sendBeacon(pp, op), gp)
      }
      countLabel(pp, op) {
        var gp;
        void 0 !== pp && this.inFlightLabels.set(pp, (null !== (gp = this.inFlightLabels.get(pp)) && void 0 !== gp ? gp : 0) + op)
      }
      beaconSent(pp, op) {
        return pp && (this.inFlightBytes += op, setTimeout((() => {
          this.inFlightBytes -= op
        }), 1e4)), pp
      }
    }
  },
  41917: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      f: () => Dp,
      j: () => Op
    });
    var Zp = gp(41849),
      Tp = gp(1549);
    const zp = 3e4;

    function Op(pp, op, gp, Tp) {
      const zp = (0, Zp.g)(JSON.stringify({
          uploadToken: pp,
          sentAtMs: Tp,
          events: []
        })),
        Op = [];
      let Dp = [],
        ap = zp;
      for (const Bp of op) {
        const op = (0, Zp.g)(JSON.stringify(Bp)) + 1;
        Dp.length > 0 && (Dp.length >= gp.maxEvents || ap + op > gp.maxBodyBytes) && (Op.push({
          uploadToken: pp,
          sentAtMs: Tp,
          events: Dp
        }), Dp = [], ap = zp), Dp.push(Bp), ap += op
      }
      return Dp.length > 0 && Op.push({
        uploadToken: pp,
        sentAtMs: Tp,
        events: Dp
      }), Op
    }
    async function Dp(pp) {
      if (!pp.ok) return {
        outcome: 408 === pp.status || 429 === pp.status || pp.status >= 500 ? "retryLater" : "dropped"
      };
      const op = await pp.json();
      return "rejected" in op ? {
        outcome: op.retryable ? "retryLater" : "refused",
        reason: op.reason
      } : {
        outcome: "sent"
      }
    }
    async function ap(pp, op, gp) {
      const Zp = (0, Tp.u)(zp);
      try {
        const zp = await fetch(pp, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(op),
            signal: void 0 === gp ? Zp : (0, Tp.o)([Zp, gp])
          }),
          {
            outcome: Op,
            reason: ap
          } = await Dp(zp);
        return "refused" === Op || "dropped" === Op ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ap&&void 0!==ap?ap:zp.status}`), Op) : "sent" === Op ? "uploaded" : "retryLater"
      } catch (Op) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Op), "retryLater"
      }
    }
  },
  9388: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    let Zp = null;

    function Tp() {
      return Zp ??= (async () => {
        try {
          const pp = navigator.userAgentData;
          return void 0 === pp ? "none (the browser has none)" : await pp.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (pp) {
          return `failed (${String(pp)})`
        }
      })(), Zp
    }
  },
  41845: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => zp,
      k: () => Op,
      m: () => Dp,
      q: () => Zp
    });
    const Zp = "/index/replay/timeline",
      Tp = 102400,
      zp = 100,
      Op = 64,
      Dp = 32768
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);