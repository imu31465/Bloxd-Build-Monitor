export const id = 317;
export const ids = [317];
export const modules = {
  43693: (xx, px, gx) => {
    gx.d(px, {
      d: () => vz,
      g: () => mw
    });
    const Zx = "0.9.4",
      Px = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Zx
      };
    var Ux = Px;
    const bx = "$early_access_features",
      Fx = "$active_feature_flags",
      fx = "$feature_flag_details",
      zx = "$feature_flag_errors",
      kx = "$feature_flag_evaluated_at",
      sx = "$feature_flag_request_id",
      ax = "$minimal_flag_called_events",
      wx = "$enabled_feature_flags",
      Nx = "$stored_group_properties",
      lx = "$stored_person_properties",
      Ix = "$flag_call_reported",
      cx = "$flag_call_reported_session_id",
      vx = "$feature_flag_payloads",
      dx = "$override_feature_flags",
      Yx = "$override_feature_flag_payloads",
      qx = "visibilitychange",
      hx = "$people_distinct_id",
      nx = "distinct_id",
      ox = "$device_id",
      Lx = "$device_model",
      Tx = "__alias",
      Cx = "__cmpns",
      Hx = "$fbc",
      Bx = "$fbc_persistence",
      ex = "$fbp",
      Xx = "$fbp_persistence",
      yx = "__timers",
      Dx = "$autocapture_disabled_server_side",
      Jx = "$heatmaps_enabled_server_side",
      Qx = "$exception_capture_enabled_server_side",
      Kx = "$error_tracking_suppression_rules",
      Wx = "$error_tracking_capture_extension_exceptions",
      tx = "$web_vitals_enabled_server_side",
      Ox = "$dead_clicks_enabled_server_side",
      Vx = "$product_tours_enabled_server_side",
      Mx = "$logs_capture_enabled_server_side",
      Gx = "$web_vitals_allowed_metrics",
      Sx = "$session_recording_remote_config",
      ux = "$session_recording_enabled_server_side",
      ix = "$replay_sample_rate",
      rx = "$replay_override_sampling",
      mx = "$replay_override_linked_flag",
      Ex = "$replay_override_url_trigger",
      jx = "$replay_override_event_trigger",
      Rx = "$sesid",
      Ax = "$session_is_sampled",
      xp = "$session_past_minimum_duration",
      pp = "$session_recording_url_trigger_activated_session",
      gp = "$session_recording_event_trigger_activated_session",
      Zp = "$debug_first_full_snapshot_timestamp",
      Pp = "$sess_rec_flush_size",
      Up = "$groups",
      bp = "$surveys",
      Fp = "$surveys_loaded_at",
      fp = "$surveys_activated",
      zp = "$surveys_activated_session",
      kp = "$surveys_activated_timestamps",
      sp = "ph_product_tours",
      ap = "$product_tours_activated",
      wp = "$product_tours_activated_session",
      Np = "$conversations_widget_session_id",
      lp = "$conversations_ticket_id",
      Ip = "$conversations_widget_state",
      cp = "$conversations_user_traits",
      vp = "$user_state",
      dp = "$client_session_props",
      Yp = "$capture_rate_limit",
      qp = "$initial_campaign_params",
      hp = "$initial_referrer_info",
      np = "$initial_person_info",
      op = "$epp",
      Lp = "$posthog_cookieless",
      Tp = "$cookieless_mode",
      Cp = "$sdk_debug_extensions_init_method",
      Hp = "$sdk_debug_extensions_init_time_ms",
      Bp = "$sdk_debug_recording_script_not_loaded",
      ep = "$sdk_debug_replay_stale_config",
      Xp = "$sdk_debug_replay_event_trigger_status",
      yp = "$sdk_debug_replay_linked_flag_trigger_status",
      Dp = "$sdk_debug_replay_matched_recording_trigger_groups",
      Jp = "$sdk_debug_replay_pending_trigger_conditions",
      Qp = "$sdk_debug_replay_remote_trigger_matching_config",
      Kp = "$sdk_debug_replay_trigger_groups_count",
      Wp = "$sdk_debug_replay_url_trigger_status",
      tp = "$session_recording_start_reason",
      Op = "PostHog loadExternalDependency extension not found.",
      Vp = "anonymous",
      Mp = "identified",
      Gp = "identified_only",
      Sp = "beforeunload",
      ip = "$pageview",
      rp = "$pageleave",
      mp = "$identify",
      Ep = "$groupidentify",
      jp = "u" > typeof window ? window : void 0,
      Rp = "u" > typeof globalThis ? globalThis : jp,
      Ap = null == Rp ? void 0 : Rp.navigator,
      xg = null == Rp ? void 0 : Rp.document,
      pg = null == Rp ? void 0 : Rp.location,
      gg = null == Rp ? void 0 : Rp.fetch,
      Zg = (null == Rp ? void 0 : Rp.XMLHttpRequest) && "withCredentials" in new Rp.XMLHttpRequest ? Rp.XMLHttpRequest : void 0,
      Pg = null == Rp ? void 0 : Rp.AbortController,
      Ug = null == Rp ? void 0 : Rp.CompressionStream,
      bg = null == Ap ? void 0 : Ap.userAgent,
      Fg = "undefined" != typeof globalThis ? globalThis : jp;
    Fg && "undefined" == typeof self && (Fg.self = Fg), Fg && "undefined" == typeof File && (Fg.File = function() {});
    const fg = null != jp ? jp : {};
    var zg = function(xx) {
        return xx.AnonymousId = "anonymous_id", xx.DistinctId = "distinct_id", xx.Props = "props", xx.EnablePersonProcessing = "enable_person_processing", xx.PersonMode = "person_mode", xx.FeatureFlagDetails = "feature_flag_details", xx.FeatureFlags = "feature_flags", xx.FeatureFlagPayloads = "feature_flag_payloads", xx.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", xx.BootstrapFeatureFlags = "bootstrap_feature_flags", xx.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", xx.OverrideFeatureFlags = "override_feature_flags", xx.Queue = "queue", xx.AiQueue = "ai_queue", xx.AiCaptureQueue = "ai_capture_queue", xx.LogsQueue = "logs_queue", xx.OptedOut = "opted_out", xx.SessionId = "session_id", xx.SessionStartTimestamp = "session_start_timestamp", xx.SessionLastTimestamp = "session_timestamp", xx.PersonProperties = "person_properties", xx.GroupProperties = "group_properties", xx.InstalledAppBuild = "installed_app_build", xx.InstalledAppVersion = "installed_app_version", xx.SessionReplay = "session_replay", xx.PushRegistered = "push_registered", xx.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", xx.SurveyLastSeenDate = "survey_last_seen_date", xx.SurveysInProgress = "surveys_in_progress", xx.SurveysSeen = "surveys_seen", xx.Surveys = "surveys", xx.RemoteConfig = "remote_config", xx.FlagsEndpointWasHit = "flags_endpoint_was_hit", xx.DeviceId = "device_id", xx
      }({}),
      kg = function(xx) {
        return xx.GZipJS = "gzip-js", xx.Base64 = "base64", xx
      }({});
    const sg = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      ag = ["token"];

    function wg(xx, px) {
      return -1 !== xx.indexOf(px)
    }
    const Ng = function(xx) {
        return xx.trim()
      },
      lg = function(xx) {
        return xx.replace(/^\$/, "")
      };

    function Ig(xx) {
      var px;
      const gx = [];
      return null !== (px = JSON.stringify(xx, (function(xx, px) {
        if ("bigint" == typeof px) return px.toString();
        if ("function" != typeof px && "symbol" != typeof px) {
          if (px instanceof Error) return {
            name: px.name,
            message: px.message,
            stack: px.stack
          };
          if (px && "object" == typeof px) {
            for (; gx.length > 0 && gx[gx.length - 1] !== this;) gx.pop();
            if (gx.includes(px)) return "[Circular]";
            gx.push(px)
          }
          return px
        }
      }))) && void 0 !== px ? px : "null"
    }
    const cg = Object.prototype,
      vg = cg.hasOwnProperty,
      dg = cg.toString,
      Yg = Array.isArray || function(xx) {
        return "[object Array]" === dg.call(xx)
      },
      qg = xx => "function" == typeof xx,
      hg = xx => xx === Object(xx) && !Yg(xx),
      ng = xx => {
        if (hg(xx)) {
          for (const px in xx)
            if (vg.call(xx, px)) return !1;
          return !0
        }
        return !1
      },
      og = xx => void 0 === xx,
      Lg = xx => "[object String]" == dg.call(xx),
      Tg = xx => Lg(xx) && 0 === xx.trim().length,
      Cg = xx => null === xx,
      Hg = xx => og(xx) || Cg(xx),
      Bg = xx => "[object Number]" == dg.call(xx) && xx == xx,
      eg = xx => Bg(xx) && xx > 0,
      Xg = xx => "[object Boolean]" === dg.call(xx),
      yg = xx => wg(sg, xx),
      Dg = xx => wg(ag, xx);

    function Jg(xx) {
      return null === xx || "object" != typeof xx
    }

    function Qg(xx, px) {
      return {}.toString.call(xx) === `[object ${px}]`
    }

    function Kg(xx) {
      switch ({}.toString.call(xx)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return tg(xx, Error)
      }
    }

    function Wg(xx) {
      return "u" > typeof Event && tg(xx, Event)
    }

    function tg(xx, px) {
      try {
        return xx instanceof px
      } catch (xx) {
        return !1
      }
    }
    const Og = [!0, "true", 1, "1", "yes"],
      Vg = xx => wg(Og, xx),
      Mg = [!1, "false", 0, "0", "no"];

    function Gg(xx, px, gx, Zx, Px, Ux, bx) {
      try {
        var Fx = xx[Ux](bx),
          fx = Fx.value
      } catch (xx) {
        return void gx(xx)
      }
      Fx.done ? px(fx) : Promise.resolve(fx).then(Zx, Px)
    }

    function Sg(xx) {
      return function() {
        var px = this,
          gx = arguments;
        return new Promise((function(Zx, Px) {
          var Ux = xx.apply(px, gx);

          function bx(xx) {
            Gg(Ux, Zx, Px, bx, Fx, "next", xx)
          }

          function Fx(xx) {
            Gg(Ux, Zx, Px, bx, Fx, "throw", xx)
          }
          bx(void 0)
        }))
      }
    }
    const ug = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ig = new Map,
      rg = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!xx) return !1;
        const gx = function(xx, px) {
            let gx = "";
            for (let Zx = 0; px.length > Zx; Zx++) {
              const xx = px[Zx];
              gx += xx.length + ":" + xx
            }
            return xx.length + ":" + xx + "|" + px.length + ":" + gx
          }(xx, px),
          Zx = ig.get(gx);
        if (void 0 !== Zx) return Zx;
        const Px = xx.toLowerCase(),
          Ux = ug.concat(px).some((xx => -1 !== Px.indexOf(xx.toLowerCase())));
        return 256 > ig.size || ig.clear(), ig.set(gx, Ux), Ux
      };

    function mg(xx, px, gx, Zx, Px) {
      return px > gx && (Zx.warn("min cannot be greater than max."), px = gx), Bg(xx) ? xx > gx ? (Zx.warn(" cannot be  greater than max: " + gx + ". Using max value instead."), gx) : px > xx ? (Zx.warn(" cannot be less than min: " + px + ". Using min value instead."), px) : xx : (Zx.warn(" must be a number. using max or fallback. max: " + gx + ", fallback: " + Px), mg(null != Px ? Px : gx, px, gx, Zx))
    }
    var Eg = class {
      constructor(xx) {
        this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = mg(xx.bucketSize, 0, 100, xx._logger), this._refillRate = mg(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = mg(xx.refillInterval, 0, 864e5, xx._logger)
      }
      _applyRefill(xx, px) {
        const gx = Math.floor((px - xx.lastAccess) / this._refillInterval);
        gx > 0 && (xx.tokens = Math.min(xx.tokens + gx * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + gx * this._refillInterval)
      }
      consumeRateLimit(xx) {
        var px;
        const gx = Date.now(),
          Zx = String(xx);
        let Px = this._buckets[Zx];
        return Px ? this._applyRefill(Px, gx) : (Px = {
          tokens: this._bucketSize,
          lastAccess: gx
        }, this._buckets[Zx] = Px), 0 === Px.tokens || (Px.tokens--, 0 === Px.tokens && (null === (px = this._onBucketRateLimited) || void 0 === px || px.call(this, xx)), 0 === Px.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const jg = "Mobile",
      Rg = "Android",
      Ag = "Tablet",
      xZ = "Android Tablet",
      pZ = "iPad",
      gZ = "Apple Watch",
      ZZ = "Safari",
      PZ = "BlackBerry",
      UZ = "Samsung Internet",
      bZ = "Chrome",
      FZ = "Chrome iOS",
      fZ = "Internet Explorer",
      zZ = "Internet Explorer Mobile",
      kZ = "Opera",
      sZ = "Microsoft Edge",
      aZ = "Firefox",
      wZ = "Firefox iOS",
      NZ = "Nintendo",
      lZ = "PlayStation",
      IZ = "Xbox",
      cZ = "Android Mobile",
      vZ = "Mobile Safari",
      dZ = "Windows",
      YZ = "Windows Phone",
      qZ = "Nokia",
      hZ = "Ouya",
      nZ = "Generic " + jg.toLowerCase(),
      oZ = "Generic " + Ag.toLowerCase(),
      LZ = "Konqueror",
      TZ = "Oculus Browser",
      CZ = "Vivaldi",
      HZ = "Yandex",
      BZ = "Whale",
      eZ = "DuckDuckGo",
      XZ = "Pale Moon",
      yZ = "Waterfox",
      DZ = "Brave",
      JZ = "Claude",
      QZ = "Codex",
      KZ = "ChatGPT",
      WZ = "Google Search App",
      tZ = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      OZ = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      VZ = new RegExp(IZ, "i"),
      MZ = new RegExp("PlayStation \\w+", "i"),
      GZ = new RegExp("Nintendo \\w+", "i"),
      SZ = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      uZ = {
        "NT3.51": "NT 3.11",
        "NT4.0": "NT 4.0",
        "5.0": "2000",
        5.1: "XP",
        5.2: "XP",
        "6.0": "Vista",
        6.1: "7",
        6.2: "8",
        6.3: "8.1",
        6.4: "10",
        "10.0": "10"
      },
      iZ = function(xx, px, gx, Zx) {
        px = px || "";
        const Px = function(xx) {
          return (null == xx ? void 0 : xx.brave) ? DZ : null
        }(gx);
        return Px || ((null == Zx ? void 0 : Zx.detectGoogleSearchApp) && wg(xx, "GSA/") ? WZ : wg(xx, " OPR/") && wg(xx, "Mini") ? "Opera Mini" : wg(xx, " OPR/") ? kZ : SZ.test(xx) ? PZ : wg(xx, "IEMobile") || wg(xx, "WPDesktop") ? zZ : wg(xx, "OculusBrowser") ? TZ : wg(xx, "SamsungBrowser") ? UZ : wg(xx, "Edge") || wg(xx, "Edg/") ? sZ : wg(xx, "Vivaldi/") ? CZ : wg(xx, "YaBrowser/") ? HZ : wg(xx, "Whale/") ? BZ : wg(xx, "DuckDuckGo/") || wg(xx, "Ddg/") ? eZ : wg(xx, "Claude/") ? JZ : wg(xx, "Codex/") ? QZ : wg(xx, "ChatGPT/") ? KZ : wg(xx, "FBIOS") ? "Facebook Mobile" : wg(xx, "UCWEB") || wg(xx, "UCBrowser") ? "UC Browser" : wg(xx, "CriOS") ? FZ : wg(xx, "CrMo") || wg(xx, bZ) ? bZ : wg(xx, Rg) && wg(xx, ZZ) ? cZ : wg(xx, "FxiOS") ? wZ : wg(xx.toLowerCase(), LZ.toLowerCase()) ? LZ : wg(xx, "Brave/") ? DZ : ((xx, px) => px && wg(px, "Apple") || function(xx) {
          return wg(xx, ZZ) && !wg(xx, bZ) && !wg(xx, Rg)
        }(xx))(xx, px) ? wg(xx, jg) ? vZ : ZZ : wg(xx, "PaleMoon/") ? XZ : wg(xx, "Waterfox/") ? yZ : wg(xx, aZ) ? aZ : wg(xx, "MSIE") || wg(xx, "Trident/") ? fZ : wg(xx, "Gecko") ? aZ : "")
      },
      rZ = {
        [zZ]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [sZ]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [bZ]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [FZ]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [ZZ]: [tZ],
        [vZ]: [tZ],
        [kZ]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [aZ]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [wZ]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [LZ]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [PZ]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), tZ],
        [cZ]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [UZ]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [TZ]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [CZ]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [HZ]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [BZ]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [DZ]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [JZ]: [OZ],
        [QZ]: [OZ],
        [KZ]: [OZ],
        [eZ]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [XZ]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [yZ]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [WZ]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [fZ]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      mZ = function(xx, px, gx, Zx) {
        const Px = iZ(xx, px, gx, Zx),
          Ux = rZ[Px];
        if (og(Ux)) return null;
        for (let bx = 0; Ux.length > bx; bx++) {
          const px = xx.match(Ux[bx]);
          if (px) return parseFloat(px[px.length - 2])
        }
        return null
      },
      EZ = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), xx => [IZ, xx && xx[1] || ""]],
        [new RegExp(NZ, "i"), [NZ, ""]],
        [new RegExp(lZ, "i"), [lZ, ""]],
        [SZ, [PZ, ""]],
        [new RegExp(dZ, "i"), (xx, px) => {
          if (/Phone/.test(px) || /WPDesktop/.test(px)) return [YZ, ""];
          if (new RegExp(jg).test(px) && !/IEMobile\b/.test(px)) return ["Windows Mobile", ""];
          const gx = /Windows NT ([0-9.]+)/i.exec(px);
          if (gx && gx[1]) {
            let xx = uZ[gx[1]] || "";
            return /arm/i.test(px) && (xx = "RT"), [dZ, xx]
          }
          return [dZ, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, xx => xx && xx[3] ? ["iOS", [xx[3], xx[4], xx[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, xx => {
          let px = "";
          return xx && xx.length >= 3 && (px = og(xx[2]) ? xx[3] : xx[2]), ["watchOS", px]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), xx => xx && xx[2] ? [Rg, [xx[2], xx[3], xx[4] || "0"].join(".")] : [Rg, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, xx => {
          const px = ["Mac OS X", ""];
          return xx && xx[1] && (px[1] = [xx[1], xx[2], xx[3] || "0"].join(".")), px
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      jZ = function(xx) {
        for (let px = 0; EZ.length > px; px++) {
          const [gx, Zx] = EZ[px], Px = gx.exec(xx), Ux = Px && (qg(Zx) ? Zx(Px, xx) : Zx);
          if (Ux) return Ux
        }
        return ["", ""]
      },
      RZ = function(xx) {
        return GZ.test(xx) ? NZ : MZ.test(xx) ? lZ : VZ.test(xx) ? IZ : new RegExp(hZ, "i").test(xx) ? hZ : new RegExp("(Windows Phone|WPDesktop)", "i").test(xx) ? YZ : /iPad/.test(xx) ? pZ : /iPod/.test(xx) ? "iPod Touch" : /iPhone/.test(xx) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(xx) ? gZ : SZ.test(xx) ? PZ : /(kobo)\s(ereader|touch)/i.test(xx) ? "Kobo" : new RegExp(qZ, "i").test(xx) ? qZ : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(xx) || /(kf[a-z]+)( bui|\)).+silk\//i.test(xx) ? "Kindle Fire" : /(Android|ZTE)/i.test(xx) ? new RegExp(jg).test(xx) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(xx) || /pixel[\daxl ]{1,6}/i.test(xx) && !/pixel c/i.test(xx) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(xx) || /lmy47v/i.test(xx) && !/QTAQZ3/i.test(xx) ? Rg : xZ : new RegExp("(pda|Mobile)", "i").test(xx) ? nZ : new RegExp(Ag, "i").test(xx) && !new RegExp("Tablet pc", "i").test(xx) ? oZ : ""
      },
      AZ = function(xx, px) {
        var gx;
        const Zx = RZ(xx);
        return Zx === pZ || Zx === xZ || "Kobo" === Zx || "Kindle Fire" === Zx || Zx === oZ ? Ag : Zx === NZ || Zx === IZ || Zx === lZ || Zx === hZ ? "Console" : Zx === gZ ? "Wearable" : Zx ? jg : "Android" === (null == px ? void 0 : px.userAgentDataPlatform) && (null !== (gx = null == px ? void 0 : px.maxTouchPoints) && void 0 !== gx ? gx : 0) > 0 ? 600 > Math.min(null !== (Px = null == px ? void 0 : px.screenWidth) && void 0 !== Px ? Px : 0, null !== (Ux = null == px ? void 0 : px.screenHeight) && void 0 !== Ux ? Ux : 0) / (null !== (bx = null == px ? void 0 : px.devicePixelRatio) && void 0 !== bx ? bx : 1) ? jg : Ag : "Desktop";
        var Px, Ux, bx
      },
      xP = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      pP = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", xP],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", xP],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", xP],
        [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
        [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
        [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
        [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
        [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
        [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
        [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
        [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
        [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
        [/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"],
        [/\bNAVER\(inapp; search;/i, "Naver", /\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i],
        [/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]
      ],
      gP = "[Truncated]",
      ZP = "[Unserializable]";

    function PP(xx) {
      let px = "";
      for (let gx = 0; xx.length > gx; gx++) {
        const Zx = xx.charCodeAt(gx);
        if (55296 > Zx || Zx > 56319) px += 56320 > Zx || Zx > 57343 ? xx[gx] : "\ufffd";
        else {
          const Zx = xx.charCodeAt(gx + 1);
          56320 > Zx || Zx > 57343 ? px += "\ufffd" : (px += xx[gx] + xx[gx + 1], gx++)
        }
      }
      return px
    }

    function UP(xx, px) {
      if (!px) return xx;
      let gx = [];
      try {
        gx = Object.keys(px)
      } catch (xx) {
        gx = []
      }
      for (const Zx of gx) {
        let gx;
        try {
          gx = px[Zx]
        } catch (xx) {
          gx = ZP
        }
        Object.defineProperty(xx, Zx, {
          value: gx,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return xx
    }
    Date, Date;
    const bP = 3e5;
    var FP = class {
      record(xx) {
        if ("too-large" === xx.kind) return;
        if ("retry-later" !== xx.kind) return void this.reset();
        if (!xx.retryAfterMs) return;
        const px = this.isOpen(),
          gx = Date.now(),
          Zx = Math.min(xx.retryAfterMs, bP);
        if (!px) return this._installedAt = gx, void(this._until = gx + Zx);
        this._until = Math.max(this._until, Math.min(gx + Zx, this._installedAt + bP))
      }
      remainingMs() {
        const xx = Date.now();
        if (this._installedAt - 5e3 > xx) return this.reset(), 0;
        const px = Math.min(bP, Math.max(0, this._until - xx));
        return 0 === px && this.reset(), px
      }
      isOpen() {
        return this.remainingMs() > 0
      }
      reset() {
        this._until = 0, this._installedAt = 0
      }
      constructor() {
        this._until = 0, this._installedAt = 0
      }
    };
    const fP = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function zP(xx, px) {
      return "string" == typeof(gx = xx) && fP.test(gx) ? xx : px();
      var gx
    }

    function kP(xx, px) {
      const gx = new Error(px);
      try {
        Object.defineProperty(gx, "name", {
          value: xx,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (xx) {}
      return gx
    }

    function sP(xx) {
      return xx ? xx.split("#")[0] : xx
    }

    function aP(xx) {
      try {
        return xx()
      } catch (xx) {
        return
      }
    }

    function wP(xx, px) {
      const gx = setTimeout(xx, px);
      return null != gx && gx.unref && (null == gx || gx.unref()), gx
    }

    function NP(xx, px, gx) {
      return lP.apply(this, arguments)
    }

    function lP() {
      return (lP = Sg((function*(xx, px, gx) {
        let Zx;
        try {
          return yield Promise.race([xx, new Promise(((xx, Px) => {
            Zx = wP((() => {
              try {
                null == gx || gx(), xx()
              } catch (xx) {
                Px(xx)
              }
            }), px)
          }))])
        } finally {
          clearTimeout(Zx)
        }
      }))).apply(this, arguments)
    }

    function IP(xx) {
      return IP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, IP(xx)
    }

    function cP(xx, px, gx) {
      return (px = function(xx) {
        var px = function(xx) {
          if ("object" != IP(xx) || !xx) return xx;
          var px = xx[Symbol.toPrimitive];
          if (void 0 !== px) {
            var gx = px.call(xx, "string");
            if ("object" != IP(gx)) return gx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(xx)
        }(xx);
        return "symbol" == IP(px) ? px : px + ""
      }(px)) in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function vP(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function dP(xx) {
      for (var px = 1; arguments.length > px; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? vP(Object(gx), !0).forEach((function(px) {
          cP(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : vP(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }
    let YP, qP, hP, nP;

    function oP(xx) {
      var px;
      const gx = globalThis._posthogChunkIds,
        Zx = globalThis._debugIds;
      if (!gx && !Zx) return;
      const Px = gx ? Object.keys(gx) : [],
        Ux = Zx ? Object.keys(Zx) : [];
      if (nP && LP(gx, Px, qP) && LP(Zx, Ux, hP)) return nP;
      qP = gx ? dP({}, gx) : void 0, hP = Zx ? dP({}, Zx) : void 0, nP = {}, null !== (px = YP) && void 0 !== px || (YP = {});
      const bx = (px, gx) => {
        for (const Px of px) {
          const px = gx[Px];
          if (!px) continue;
          const Ux = null == YP ? void 0 : YP[Px];
          if (Ux) {
            nP[Ux] = px;
            continue
          }
          const bx = xx(Px);
          for (let xx = bx.length - 1; xx >= 0; xx--) {
            var Zx;
            const gx = null === (Zx = bx[xx]) || void 0 === Zx ? void 0 : Zx.filename;
            if (gx) {
              nP[gx] = px, YP[Px] = gx;
              break
            }
          }
        }
      };
      return Zx && bx(Ux, Zx), gx && bx(Px, gx), nP
    }

    function LP(xx, px, gx) {
      return xx && gx ? px.length === Object.keys(gx).length && px.every((px => xx[px] === gx[px])) : xx === gx
    }
    var TP = class {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = xx, this.stackParser = px, this.modifiers = gx
      }
      buildFromUnknown(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = px && px.mechanism || {
            handled: !0,
            type: "generic"
          },
          Zx = this.buildCoercingContext(gx, px, 0).apply(xx),
          Px = this.buildParsingContext(px),
          Ux = this.parseStacktrace(Zx, Px);
        return {
          $exception_list: this.convertToExceptionList(Ux, gx),
          $exception_level: "error"
        }
      }
      modifyFrames(xx) {
        var px = this;
        return Sg((function*() {
          for (const gx of xx) gx.stacktrace && gx.stacktrace.frames && Yg(gx.stacktrace.frames) && (gx.stacktrace.frames = yield px.applyModifiers(gx.stacktrace.frames));
          return xx
        }))()
      }
      coerceFallback(xx) {
        var px;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (px = xx.syntheticException) || void 0 === px ? void 0 : px.stack,
          synthetic: !0
        }
      }
      parseStacktrace(xx, px) {
        var gx;
        let Zx, Px;
        if (null != xx.cause && (Zx = this.parseStacktrace(xx.cause, px)), "" != xx.stack && null != xx.stack) try {
          Px = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? px.skipFirstLines : 0), px.chunkIdMap)
        } catch (xx) {}
        return dP(dP({}, xx), {}, {
          cause: Zx,
          stack: Px,
          errors: null === (gx = xx.errors) || void 0 === gx ? void 0 : gx.map((xx => this.parseStacktrace(xx, px)))
        })
      }
      applyChunkIds(xx, px) {
        return xx.map((xx => (xx.filename && px && (xx.chunk_id = px[xx.filename]), xx)))
      }
      applyCoercers(xx, px) {
        for (const gx of this.coercers)
          if (gx.match(xx)) return gx.coerce(xx, px);
        return this.coerceFallback(px)
      }
      applyModifiers(xx) {
        var px = this;
        return Sg((function*() {
          let gx = xx;
          for (const xx of px.modifiers) gx = yield xx(gx);
          return gx
        }))()
      }
      convertToExceptionList(xx, px) {
        const gx = [],
          Zx = (xx, Px, Ux) => {
            var bx;
            const Fx = gx.length,
              fx = void 0 === Px ? dP(dP({
                type: "string" == typeof px.type && px.type.length > 0 ? px.type : "generic"
              }, "boolean" == typeof px.handled ? {
                handled: px.handled
              } : void 0 === px.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof px.synthetic ? px.synthetic : xx.synthetic,
                exception_id: Fx
              }) : {
                type: "chained",
                source: Ux,
                synthetic: xx.synthetic,
                exception_id: Fx,
                parent_id: Px
              },
              zx = {
                type: xx.type,
                value: xx.value,
                mechanism: fx
              };
            xx.stack && (zx.stacktrace = {
              type: "raw",
              frames: xx.stack
            }), gx.push(zx), xx.cause && Zx(xx.cause, Fx, "cause");
            for (const px of null !== (bx = xx.errors) && void 0 !== bx ? bx : []) Zx(px, Fx, "member")
          };
        return Zx(xx), gx
      }
      buildParsingContext(xx) {
        var px;
        return {
          chunkIdMap: oP(this.stackParser),
          skipFirstLines: null !== (px = xx.skipFirstLines) && void 0 !== px ? px : 1
        }
      }
      getAggregateErrors(xx) {
        try {
          if (Kg(xx)) {
            let gx = Object.getPrototypeOf(xx);
            for (let Zx = 0; gx && 100 > Zx; Zx++) {
              var px;
              const Zx = null === (px = Object.getOwnPropertyDescriptor(gx, "constructor")) || void 0 === px ? void 0 : px.value;
              if ("function" == typeof Zx && "AggregateError" === Zx.name) {
                const px = xx.errors;
                return Yg(px) ? px : void 0
              }
              gx = Object.getPrototypeOf(gx)
            }
          }
        } catch (xx) {}
      }
      buildCoercingContext(xx, px) {
        var gx = this;
        let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Px = 0,
          Ux = 0,
          bx = !1;
        const Fx = new Set,
          fx = [],
          zx = {},
          kx = function(xx, px) {
            let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const kx = sx(px, Zx),
              ax = kx.apply;
            if (kx.apply = px => {
                fx.push(xx);
                try {
                  return ax(px)
                } finally {
                  fx.pop()
                }
              }, Zx > 4 || Zx > 0 && -1 !== fx.indexOf(xx)) return gx.coerceFallback(kx);
            const wx = "object" == typeof xx && null !== xx || "function" == typeof xx;
            if (0 === Zx && Px >= 50 || wx && Fx.has(xx)) return;
            wx && Fx.add(xx), 0 === Zx && Px++;
            const Nx = gx.getAggregateErrors(xx);
            let lx, Ix;
            bx || (bx = !!Nx);
            try {
              if (lx = gx.applyCoercers(xx, kx), !lx) throw zx
            } catch (xx) {
              if (xx === zx) return void(0 === Zx && Px--);
              if (!bx) throw xx;
              lx = gx.coerceFallback(kx)
            }
            if (!Nx || Px >= 50) return lx;
            try {
              Ix = Nx.length
            } catch (xx) {
              return lx
            }
            if (!Number.isInteger(Ix) || 0 > Ix || Ix > 4294967295) return lx;
            const cx = [];
            for (let bx = 0; 50 > Px && 1e3 > Ux && Ix > bx; bx++) {
              let Zx;
              Ux++;
              try {
                Zx = kx.next(Nx[bx])
              } catch (xx) {
                Px++, Zx = gx.coerceFallback(sx(px + 1))
              }
              Zx && cx.push(Zx)
            }
            return dP(dP({}, lx), {}, {
              errors: cx
            })
          },
          sx = function(gx) {
            let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return dP(dP({}, px), {}, {
              syntheticException: 0 == gx ? px.syntheticException : void 0,
              mechanism: 0 == gx ? xx : {},
              apply(xx) {
                const px = kx(xx, gx, Zx + 1);
                if (!px) throw zx;
                return px
              },
              next: xx => kx(xx, gx + 1)
            })
          },
          ax = sx(Zx);
        return dP(dP({}, ax), {}, {
          apply: xx => {
            var px;
            return null !== (px = kx(xx, Zx)) && void 0 !== px ? px : this.coerceFallback(ax)
          }
        })
      }
    };
    const CP = /^([a-z][a-z0-9.+-]+):/i,
      HP = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function BP(xx) {
      if (!xx || "<anonymous>" === xx) return !1;
      const px = CP.exec(xx);
      return !px || HP.includes(px[1].toLowerCase())
    }

    function eP(xx, px, gx, Zx, Px) {
      const Ux = {
        platform: xx,
        filename: px,
        function: "<anonymous>" === gx ? "?" : gx,
        in_app: BP(px)
      };
      return og(Zx) || (Ux.lineno = Zx), og(Px) || (Ux.colno = Px), Ux
    }
    const XP = (xx, px) => {
        const gx = -1 !== xx.indexOf("safari-extension"),
          Zx = -1 !== xx.indexOf("safari-web-extension");
        return gx || Zx ? [-1 !== xx.indexOf("@") ? xx.split("@")[0] : "?", gx ? `safari-extension:${px}` : `safari-web-extension:${px}`] : [xx, px]
      },
      yP = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      DP = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      JP = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      QP = (xx, px) => {
        const gx = yP.exec(xx);
        if (gx) {
          const [, xx, Zx, Px] = gx;
          return eP(px, xx, "?", +Zx, +Px)
        }
        const Zx = DP.exec(xx);
        if (Zx) {
          if (Zx[2] && 0 === Zx[2].indexOf("eval")) {
            const xx = JP.exec(Zx[2]);
            xx && (Zx[2] = xx[1], Zx[3] = xx[2], Zx[4] = xx[3])
          }
          const [xx, gx] = XP(Zx[1] || "?", Zx[2]);
          return eP(px, gx, xx, Zx[3] ? +Zx[3] : void 0, Zx[4] ? +Zx[4] : void 0)
        }
      },
      KP = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      WP = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      tP = (xx, px) => {
        const gx = KP.exec(xx);
        if (gx) {
          if (gx[3] && gx[3].indexOf(" > eval") > -1) {
            const xx = WP.exec(gx[3]);
            xx && (gx[1] = gx[1] || "eval", gx[3] = xx[1], gx[4] = xx[2], gx[5] = "")
          }
          let xx = gx[3],
            Zx = gx[1] || "?";
          return [Zx, xx] = XP(Zx, xx), eP(px, xx, Zx, gx[4] ? +gx[4] : void 0, gx[5] ? +gx[5] : void 0)
        }
      },
      OP = /\(error: (.*)\)/;

    function VP(xx, px) {
      return xx.filename === px.filename && xx.function === px.function && xx.module === px.module && xx.lineno === px.lineno && xx.colno === px.colno
    }

    function MP(xx) {
      for (let px = 1; 10 >= px; px++) {
        const gx = xx.length - 2 * px;
        if (0 > gx) break;
        let Zx = !0;
        for (let Px = 0; px > Px; Px++)
          if (!VP(xx[gx + Px], xx[gx + px + Px])) {
            Zx = !1;
            break
          } if (Zx) {
          for (let Zx = 0; px > Zx; Zx++) xx[gx + Zx] = xx[gx + px + Zx];
          return xx.length = gx + px, {
            start: gx,
            length: px
          }
        }
      }
    }

    function GP(xx, px) {
      const gx = px.start + px.length,
        Zx = uP(xx, px);
      Zx && xx.splice(gx + Zx === xx.length ? gx : px.start, Zx)
    }

    function SP(xx, px) {
      let gx = px.start;
      for (; gx > 0 && VP(xx[gx - 1], xx[gx - 1 + px.length]);) gx--;
      return px.start - gx
    }

    function uP(xx, px) {
      const gx = px.start + px.length;
      let Zx = gx;
      for (; xx.length > Zx && VP(xx[Zx], xx[Zx - px.length]);) Zx++;
      return Zx - gx
    }

    function iP(xx, px) {
      const gx = px[0];
      let Zx = xx.length - (gx ? SP(xx, gx) : 0);
      for (const Px of px) Zx -= uP(xx, Px);
      return Zx
    }

    function rP(xx, px, gx) {
      for (let Zx = 0; xx.length > Zx; Zx++) {
        const Px = xx[(px + Zx) % xx.length],
          Ux = xx[(gx + Zx) % xx.length];
        if (Px !== Ux) return Ux > Px
      }
      return !1
    }
    var mP = class {
        match(xx) {
          return this.isDOMException(xx) || this.isDOMError(xx)
        }
        coerce(xx, px) {
          const gx = Lg(xx.stack);
          return {
            type: this.getType(xx),
            value: this.getValue(xx),
            stack: gx ? xx.stack : void 0,
            cause: xx.cause ? px.next(xx.cause) : void 0,
            synthetic: !1
          }
        }
        getType(xx) {
          return this.isDOMError(xx) ? "DOMError" : "DOMException"
        }
        getValue(xx) {
          const px = xx.name || (this.isDOMError(xx) ? "DOMError" : "DOMException");
          return xx.message ? `${px}: ${xx.message}` : px
        }
        isDOMException(xx) {
          return Qg(xx, "DOMException")
        }
        isDOMError(xx) {
          return Qg(xx, "DOMError")
        }
      },
      EP = class {
        match(xx) {
          return Kg(xx)
        }
        coerce(xx, px) {
          var gx;
          const Zx = this.getStack(xx),
            Px = void 0 === Zx ? null === (gx = px.syntheticException) || void 0 === gx ? void 0 : gx.stack : void 0,
            Ux = !!Px;
          return {
            type: this.getType(xx),
            value: this.getMessage(xx, px),
            stack: null != Zx ? Zx : Px,
            cause: xx.cause ? px.next(xx.cause) : void 0,
            synthetic: Ux
          }
        }
        getType(xx) {
          return xx.name || xx.constructor.name
        }
        getMessage(xx, px) {
          const gx = xx.message;
          return String(gx.error && "string" == typeof gx.error.message ? gx.error.message : gx)
        }
        getStack(xx) {
          try {
            const px = xx.stacktrace;
            if ("string" == typeof px && px.length > 0) return px;
            const gx = xx.stack;
            return "string" == typeof gx && gx.length > 0 ? gx : void 0
          } catch (xx) {
            return
          }
        }
      },
      jP = class {
        match(xx) {
          return !!Qg(xx, "ErrorEvent") && (null != xx.error || this._hasUsableMessage(xx))
        }
        coerce(xx, px) {
          var gx;
          if (null != xx.error) return px.apply(xx.error);
          const Zx = px.apply(xx.message);
          return dP(dP({}, Zx), {}, {
            stack: null !== (gx = this._buildLocationStack(xx)) && void 0 !== gx ? gx : Zx.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(xx) {
          return Lg(xx.message) && xx.message.length > 0
        }
        _buildLocationStack(xx) {
          var px, gx;
          const Zx = xx,
            Px = null !== (px = Zx.lineno) && void 0 !== px ? px : 0,
            Ux = null !== (gx = Zx.colno) && void 0 !== gx ? gx : 0;
          if (Lg(Zx.filename) && 0 !== Zx.filename.length && 0 !== Px) return `Error\n    at ${Zx.filename}:${Px}:${Ux}`
        }
      };
    const RP = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var AP = class {
      match(xx) {
        return "string" == typeof xx
      }
      coerce(xx, px) {
        var gx;
        const [Zx, Px] = this.getInfos(xx);
        return {
          type: null != Zx ? Zx : "Error",
          value: null != Px ? Px : xx,
          stack: null === (gx = px.syntheticException) || void 0 === gx ? void 0 : gx.stack,
          synthetic: !0
        }
      }
      getInfos(xx) {
        let px = "Error",
          gx = xx;
        const Zx = xx.match(RP);
        return Zx && (px = Zx[1], gx = Zx[2]), [px, gx]
      }
    };
    const xU = ["fatal", "error", "warning", "log", "info", "debug"];

    function pU(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const gx = Object.keys(xx);
      if (gx.sort(), !gx.length) return "[object has no keys]";
      for (let Zx = gx.length; Zx > 0; Zx--) {
        const xx = gx.slice(0, Zx).join(", ");
        if (px >= xx.length) return Zx === gx.length ? xx : xx.length > px ? `${xx.slice(0,px)}...` : xx
      }
      return ""
    }
    var gU = class {
        match(xx) {
          return "object" == typeof xx && null !== xx
        }
        coerce(xx, px) {
          var gx, Zx;
          const Px = this.getErrorPropertyFromObject(xx);
          return Px ? px.apply(Px) : {
            type: this.getType(xx),
            value: this.getValue(xx),
            stack: null !== (gx = this.getStack(xx)) && void 0 !== gx ? gx : null === (Zx = px.syntheticException) || void 0 === Zx ? void 0 : Zx.stack,
            level: this.isSeverityLevel(xx.level) ? xx.level : "error",
            synthetic: !0
          }
        }
        getType(xx) {
          if (Wg(xx)) return xx.constructor.name;
          const px = "name" in xx ? xx.name : void 0;
          return Lg(px) && !Tg(px) ? px : "Error"
        }
        getValue(xx) {
          if ("name" in xx && "string" == typeof xx.name) {
            let px = `'${xx.name}' captured as exception`;
            return "message" in xx && "string" == typeof xx.message && (px += ` with message: '${xx.message}'`), px
          }
          if ("message" in xx && "string" == typeof xx.message) return xx.message;
          const px = this.getObjectClassName(xx);
          return `${px&&"Object"!==px?`'${px}'`:"Object"} captured as exception with keys: ${pU(xx)}`
        }
        isSeverityLevel(xx) {
          return Lg(xx) && !Tg(xx) && xU.indexOf(xx) >= 0
        }
        getStack(xx) {
          try {
            return Lg(xx.stacktrace) && xx.stacktrace.length > 0 ? xx.stacktrace : Lg(xx.stack) && xx.stack.length > 0 ? xx.stack : void 0
          } catch (xx) {
            return
          }
        }
        getErrorPropertyFromObject(xx) {
          for (const px in xx)
            if ({}.hasOwnProperty.call(xx, px)) {
              const gx = xx[px];
              if (Kg(gx)) return gx
            }
        }
        getObjectClassName(xx) {
          try {
            const px = Object.getPrototypeOf(xx);
            return px ? px.constructor.name : void 0
          } catch (xx) {
            return
          }
        }
      },
      ZU = class {
        match(xx) {
          return Wg(xx)
        }
        coerce(xx, px) {
          var gx;
          const Zx = xx.constructor.name;
          return {
            type: Zx,
            value: `${Zx} captured as exception with keys: ${pU(xx)}`,
            stack: null === (gx = px.syntheticException) || void 0 === gx ? void 0 : gx.stack,
            synthetic: !0
          }
        }
      },
      PU = class {
        match(xx) {
          return Jg(xx)
        }
        coerce(xx, px) {
          var gx;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(xx)}`,
            stack: null === (gx = px.syntheticException) || void 0 === gx ? void 0 : gx.stack,
            synthetic: !0
          }
        }
      },
      UU = class {
        match(xx) {
          return Qg(xx, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(xx)
        }
        isCustomEventWrappingRejection(xx) {
          if (!Wg(xx)) return !1;
          try {
            const px = xx.detail;
            return null != px && "object" == typeof px && "reason" in px
          } catch (xx) {
            return !1
          }
        }
        coerce(xx, px) {
          var gx;
          const Zx = this.getUnhandledRejectionReason(xx);
          return Jg(Zx) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Zx)}`,
            stack: null === (gx = px.syntheticException) || void 0 === gx ? void 0 : gx.stack,
            synthetic: !0
          } : px.apply(Zx)
        }
        getUnhandledRejectionReason(xx) {
          try {
            if ("reason" in xx) return xx.reason;
            if ("detail" in xx && null != xx.detail && "object" == typeof xx.detail && "reason" in xx.detail) return xx.detail.reason
          } catch (xx) {}
          return xx
        }
      };
    const bU = "$message",
      FU = "$timestamp",
      fU = new Set([bU, FU]),
      zU = {
        enabled: !0,
        max_bytes: 32768
      };

    function kU(xx) {
      var px;
      return xx ? {
        enabled: null !== (px = xx.enabled) && void 0 !== px ? px : zU.enabled,
        max_bytes: aU(xx.max_bytes, zU.max_bytes)
      } : dP({}, zU)
    }
    var sU = class {
      constructor(xx) {
        this._entries = [], this._totalBytes = 0, this._config = kU(xx)
      }
      setConfig(xx) {
        this._config = kU(xx), this._trimToMaxBytes()
      }
      add(xx) {
        const px = function(xx) {
          let px;
          try {
            px = Ig(xx)
          } catch (xx) {
            return
          }
          try {
            const xx = JSON.parse(px);
            if (!hg(xx)) return;
            const gx = xx,
              Zx = gx[bU],
              Px = gx[FU];
            if (!Lg(Zx) || 0 === Zx.trim().length) return;
            if (!Lg(Px) && !Bg(Px)) return;
            return {
              step: gx,
              json: px
            }
          } catch (xx) {
            return
          }
        }(xx);
        if (!px) return;
        const gx = function(xx) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(xx).length;
          const px = encodeURIComponent(xx);
          let gx = 0;
          for (let Zx = 0; px.length > Zx; Zx++) "%" === px[Zx] ? (gx += 1, Zx += 2) : gx += 1;
          return gx
        }(px.json);
        gx > this._config.max_bytes || (this._entries.push({
          step: px.step,
          bytes: gx
        }), this._totalBytes += gx, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((xx => xx.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const xx = this._entries.shift();
          xx && (this._totalBytes -= xx.bytes)
        }
      }
    };

    function aU(xx, px) {
      if (!Bg(xx) || 1 / 0 === xx || -1 / 0 === xx) return px;
      const gx = Math.floor(xx);
      return 0 > gx ? px : gx
    }
    const wU = xx => {
      if ("string" != typeof xx) return xx;
      try {
        return JSON.parse(xx)
      } catch (Px) {
        return xx
      }
    };

    function NU(xx) {
      return "string" == typeof xx || xx
    }

    function lU(xx) {
      return "string" == typeof xx ? xx : void 0
    }
    const IU = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      cU = "NativeGzipValidationError",
      vU = xx => xx.length >= 2 && 31 === xx[0] && 139 === xx[1],
      dU = (xx, px) => xx === kg.GZipJS || px === kg.GZipJS || "gzip" === px,
      YU = xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : "");
    let qU;
    const hU = xx => {
        throw kP(cU, `Native gzip produced invalid output: ${xx}`)
      },
      nU = (oU = Sg((function*(xx, px) {
        18 > xx.size && hU("too-short");
        const gx = new Uint8Array(yield xx.slice(0, 10).arrayBuffer());
        vU(gx) && 8 === gx[2] || hU("invalid-header");
        const Zx = new DataView(yield xx.slice(xx.size - 8).arrayBuffer());
        Zx.getUint32(0, !0) !== (xx => {
          const px = (() => {
            if (qU) return qU;
            qU = [];
            for (let xx = 0; 256 > xx; xx++) {
              let px = xx;
              for (let xx = 0; 8 > xx; xx++) px = 1 & px ? 3988292384 ^ px >>> 1 : px >>> 1;
              qU[xx] = px >>> 0
            }
            return qU
          })();
          let gx = 4294967295;
          for (let Zx = 0; xx.length > Zx; Zx++) gx = px[255 & (gx ^ xx[Zx])] ^ gx >>> 8;
          return (4294967295 ^ gx) >>> 0
        })(px) && hU("invalid-crc");
        const Px = px.length >>> 0;
        Zx.getUint32(4, !0) !== Px && hU("invalid-size")
      })), function(xx, px) {
        return oU.apply(this, arguments)
      });
    var oU;

    function LU() {
      return LU = Sg((function*(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const px = (new TextEncoder).encode(xx),
            gx = new globalThis.CompressionStream("gzip"),
            Px = gx.writable.getWriter(),
            Ux = Px.write(px).then((() => Px.close())).catch((Zx = Sg((function*(xx) {
              try {
                yield Px.abort(xx)
              } catch (xx) {}
              throw xx
            })), function(xx) {
              return Zx.apply(this, arguments)
            })),
            bx = new Response(gx.readable).blob(),
            [Fx] = yield Promise.all([bx, Ux]);
          return yield nU(Fx, px), Fx
        } catch (xx) {
          if (null == gx ? void 0 : gx.rethrow) throw xx;
          return px && console.error("Failed to gzip compress data", xx), null
        }
        var Zx
      })), LU.apply(this, arguments)
    }

    function TU(xx, px) {
      if (null == xx) return {};
      var gx, Zx, Px = function(xx, px) {
        if (null == xx) return {};
        var gx = {};
        for (var Zx in xx)
          if ({}.hasOwnProperty.call(xx, Zx)) {
            if (px.includes(Zx)) continue;
            gx[Zx] = xx[Zx]
          } return gx
      }(xx, px);
      if (Object.getOwnPropertySymbols) {
        var Ux = Object.getOwnPropertySymbols(xx);
        for (Zx = 0; Ux.length > Zx; Zx++) px.includes(gx = Ux[Zx]) || {}.propertyIsEnumerable.call(xx, gx) && (Px[gx] = xx[gx])
      }
      return Px
    }
    const CU = "[redacted]",
      HU = /^[A-Za-z0-9+/\n\r]+=*$/,
      BU = /^[A-Za-z0-9_-]+={0,2}$/,
      eU = /[-_]/,
      XU = /^data:[^,\s]*;base64,/i,
      yU = /^[A-Za-z0-9+/_-]+={0,2}$/,
      DU = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      JU = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      QU = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      KU = /[\s<>"]/,
      WU = new RegExp(QU.source, "i"),
      tU = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      OU = new RegExp(`^${tU.source}`, "i"),
      VU = new RegExp(tU.source, "gi"),
      MU = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      GU = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      SU = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      uU = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      iU = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      rU = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      mU = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      EU = /\b\d(?:[ ./-]?\d){12,}\b/g,
      jU = /\d+/g,
      RU = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      AU = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function xb(xx) {
      return function(xx) {
        return JU.test(xx)
      }(xx) || MU.test(xx) || GU.test(xx)
    }

    function pb(xx) {
      return xx.split("&", 129).length > 128
    }

    function gb(xx, px, gx) {
      return xb(xx) || px.includes(";") && function(xx) {
        return xx.split(";").some((xx => xb(xx.split("=", 1)[0])))
      }(px) ? CU : WU.test(px) ? gx ? fb(px, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : CU : px
    }

    function Zb(xx, px) {
      const gx = new URLSearchParams;
      let Zx = !1,
        Px = !1;
      for (const [Ux, bx] of new URLSearchParams(xx)) {
        const xx = zb(Ux),
          Fx = zb(bx);
        Zx || (Zx = xx !== Ux || Fx !== bx);
        const fx = gb(xx, Fx, px);
        Zx || (Zx = fx !== Fx), Px = xb(xx) || fx !== Fx, gx.append(xx, fx)
      }
      return {
        changed: Zx,
        lastFieldSensitive: Px,
        serialized: gx.toString()
      }
    }

    function Pb(xx, px) {
      if (!xx.includes("=")) return {
        value: Ub(xx, px),
        lastFieldSensitive: !1
      };
      const gx = Zb(xx, px);
      return {
        value: gx.changed ? gx.serialized : xx,
        lastFieldSensitive: gx.lastFieldSensitive
      }
    }

    function Ub(xx, px) {
      return px ? fb(xx, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : WU.test(xx) ? CU : xx
    }

    function bb(xx, px, gx) {
      return "#" === xx ? !px.fragment && (px.fragment = !0) : "?" === xx && (px.fragment ? "=" !== gx && !px.fragmentQuery && (px.fragmentQuery = !0) : !px.query && (px.query = !0))
    }

    function Fb(xx, px) {
      var gx;
      if (xx.length > 8192 && OU.test(xx)) return CU;
      const {
        address: Zx,
        suffix: Px
      } = px.stripPunctuation ? function(xx) {
        let px = xx.length;
        for (; px > 0 && ".,;:!?)]}'".includes(xx[px - 1]);) px--;
        return {
          address: xx.slice(0, px),
          suffix: xx.slice(px)
        }
      }(xx) : {
        address: xx,
        suffix: ""
      };
      let Ux;
      try {
        Ux = new URL(Zx)
      } catch (xx) {
        return CU + Px
      }
      const bx = Ux.search.slice(1),
        Fx = "" !== Ux.hash,
        fx = function(xx) {
          const px = xx.slice(1),
            gx = px.indexOf("?");
          return 0 > gx ? {
            head: px,
            tail: null
          } : {
            head: px.slice(0, gx),
            tail: px.slice(gx + 1)
          }
        }(Ux.hash);
      if (pb(bx) || pb(fx.head) || pb(null !== (gx = fx.tail) && void 0 !== gx ? gx : "")) return CU + Px;
      let zx = !1;
      (Ux.username || Ux.password) && (Ux.username = CU, Ux.password = "", zx = !0);
      const kx = Zb(bx, px.allowNestedUrls);
      kx.changed && (Ux.search = kx.serialized, zx = !0);
      const sx = Pb(fx.head, px.allowNestedUrls),
        ax = null === fx.tail ? null : (wx = fx.tail, sx.lastFieldSensitive ? {
          value: "" === wx ? "" : CU,
          lastFieldSensitive: !0
        } : Pb(wx, px.allowNestedUrls));
      var wx;
      const Nx = null === ax ? sx.value : `${sx.value}?${ax.value}`;
      Nx !== Ux.hash.slice(1) && (Ux.hash = Nx, zx = !0);
      const lx = Fx ? null != ax ? ax : sx : kx;
      return (zx ? zb(Ux.toString()) : Zx) + (lx.lastFieldSensitive ? "" : Px)
    }

    function fb(xx, px) {
      return xx.replace(QU, (gx => function(xx, px) {
        const gx = function(xx) {
          if (!xx.includes("://")) return [];
          const px = [...xx.matchAll(VU)].map((xx => xx.index)),
            gx = [],
            Zx = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Px = 0,
            Ux = !1,
            bx = "";
          for (let Fx = 0; xx.length > Fx && px.length > Px; Fx++) {
            px[Px] === Fx && (Fx > 0 && "=" !== bx && gx.push(Fx), Px++);
            const fx = xx[Fx];
            bb(fx, Zx, bx) ? (bx = fx, Ux = !0) : Ux && "=&".includes(fx) && (bx = fx)
          }
          return gx
        }(xx);
        if (0 === gx.length) return Fb(xx, px);
        let Zx = "",
          Px = 0;
        for (const Ux of gx) Zx += Fb(xx.slice(Px, Ux), dP(dP({}, px), {}, {
          stripPunctuation: !1
        })), Px = Ux;
        return Zx + Fb(xx.slice(Px), px)
      }(gx, dP(dP({}, px), {}, {
        stripPunctuation: px.stripPunctuation && gx.length !== xx.length
      }))))
    }

    function zb(xx) {
      return xx.replace(DU, CU)
    }

    function kb(xx) {
      let px = 0,
        gx = !1;
      for (let Zx = xx.length - 1; Zx >= 0; Zx--) {
        let Px = xx.charCodeAt(Zx) - 48;
        if (0 > Px || Px > 9) return !1;
        gx && (Px *= 2, Px > 9 && (Px -= 9)), px += Px, gx = !gx
      }
      return px % 10 == 0
    }

    function sb(xx) {
      const px = [];
      for (let Ux = jU.exec(xx); null !== Ux; Ux = jU.exec(xx)) px.push({
        digits: Ux[0],
        start: Ux.index,
        end: Ux.index + Ux[0].length
      });
      let gx = "",
        Zx = 0,
        Px = 0;
      for (; px.length > Px;) {
        let Ux = "",
          bx = -1;
        for (let xx = Px; px.length > xx && (Ux += px[xx].digits, 19 >= Ux.length); xx++) Ux.length >= 13 && kb(Ux) && (bx = xx);
        0 > bx ? Px++ : (gx += xx.slice(Zx, px[Px].start) + CU, Zx = px[bx].end, Px = bx + 1)
      }
      return gx + xx.slice(Zx)
    }
    const ab = {}.propertyIsEnumerable;

    function wb(xx, px) {
      try {
        return Ib(xx, px, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (xx) {
        return []
      }
    }

    function Nb(xx, px, gx, Zx) {
      if (0 >= gx.remainingNodes) return {
        stringValue: gP
      };
      if (gx.remainingNodes--, Xg(xx)) return {
        boolValue: xx
      };
      if ("bigint" == typeof xx) return function(xx, px) {
        const gx = xx.toString(),
          Zx = BigInt("9223372036854775808");
        return xx >= Zx || -Zx > xx ? (null == px || px.debug(`Attribute ${gx} is outside the int64 range; encoding it as a string`), {
          stringValue: gx
        }) : {
          intValue: gx
        }
      }(xx, px);
      if ("number" == typeof xx) {
        if (!Number.isFinite(xx)) return {
          stringValue: String(xx)
        };
        if (Number.isInteger(xx)) {
          if (Number.isSafeInteger(xx)) return {
            intValue: String(xx)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(xx)
          };
          const gx = BigInt(xx).toString();
          return xx >= 0x8000000000000000 || -0x8000000000000000 > xx ? (null == px || px.debug(`Attribute ${gx} is outside the int64 range; encoding it as a string`), {
            stringValue: gx
          }) : {
            intValue: gx
          }
        }
        return {
          doubleValue: xx
        }
      }
      if ("string" == typeof xx) return {
        stringValue: PP(xx)
      };
      if ("function" == typeof xx) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof xx) return {
        stringValue: String(xx)
      };
      if ("object" == typeof xx && null !== xx) {
        if (gx.ancestors.has(xx)) return {
          stringValue: "[Circular]"
        };
        if (Zx >= 20) return {
          stringValue: gP
        };
        if (xx instanceof Date) {
          const px = xx.getTime(),
            gx = Number.isFinite(px) ? xx.toISOString() : String(xx);
          return {
            stringValue: "string" == typeof gx ? PP(gx) : String(gx)
          }
        }
        gx.ancestors.add(xx);
        try {
          try {
            const Px = xx.toJSON;
            if ("function" == typeof Px) return Nb(Px.call(xx), px, gx, Zx + 1)
          } catch (xx) {}
          return Yg(xx) ? {
            arrayValue: {
              values: lb(xx, px, gx, Zx + 1)
            }
          } : {
            kvlistValue: {
              values: Ib(xx, px, gx, Zx + 1)
            }
          }
        } finally {
          gx.ancestors.delete(xx)
        }
      }
      return {
        stringValue: PP(String(xx))
      }
    }

    function lb(xx, px, gx, Zx) {
      const Px = [],
        Ux = Math.min(xx.length, 1e3);
      let bx = 0;
      for (; Ux > bx && gx.remainingNodes > 0; bx++) try {
        const Ux = bx in xx ? xx[bx] : void 0;
        if (Hg(Ux)) continue;
        Px.push(Nb(Ux, px, gx, Zx))
      } catch (xx) {
        Px.push({
          stringValue: ZP
        })
      }
      return xx.length > bx && Px.push({
        stringValue: gP
      }), Px
    }

    function Ib(xx, px, gx, Zx) {
      const Px = [];
      for (const Ux in xx)
        if (ab.call(xx, Ux)) {
          if (!Ux) {
            null == px || px.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Px.length >= 1e3 || 0 >= gx.remainingNodes) {
            null == px || px.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const bx = xx[Ux];
            if (Cg(bx) || og(bx)) continue;
            Px.push({
              key: PP(Ux),
              value: Nb(bx, px, gx, Zx)
            })
          } catch (xx) {
            Px.push({
              key: PP(Ux),
              value: {
                stringValue: ZP
              }
            })
          }
        } return Px
    }

    function cb(xx, px, gx) {
      return dP(dP(dP(dP({}, UP({}, xx.resourceAttributes)), {}, {
        "service.name": xx.serviceName || "unknown_service"
      }, xx.environment && {
        "deployment.environment": xx.environment
      }), xx.serviceVersion && {
        "service.version": xx.serviceVersion
      }), {}, {
        "telemetry.sdk.name": px,
        "telemetry.sdk.version": gx
      })
    }
    const vb = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function db(xx, px) {
      const gx = UP({}, xx),
        Zx = {};
      for (const Px of vb)({}).hasOwnProperty.call(gx, Px) && (Zx[Px] = gx[Px], delete gx[Px]);
      return [...wb(gx, px), ...wb(Zx, px)]
    }
    const Yb = {
        darwin: "macOS",
        win32: "Windows",
        cygwin: "Windows",
        linux: "Linux",
        android: "Android",
        freebsd: "FreeBSD",
        openbsd: "OpenBSD",
        netbsd: "NetBSD",
        sunos: "SunOS",
        aix: "AIX",
        haiku: "Haiku",
        "Mac OS X": "macOS"
      },
      qb = {
        trace: {
          text: "TRACE",
          number: 1
        },
        debug: {
          text: "DEBUG",
          number: 5
        },
        info: {
          text: "INFO",
          number: 9
        },
        warn: {
          text: "WARN",
          number: 13
        },
        error: {
          text: "ERROR",
          number: 17
        },
        fatal: {
          text: "FATAL",
          number: 21
        }
      },
      hb = qb.info;

    function nb(xx) {
      try {
        return PP(String(xx))
      } catch (xx) {
        return ZP
      }
    }

    function ob(xx, px, gx, Zx) {
      const Px = xx.level || "info",
        {
          text: Ux,
          number: bx
        } = qb[Px] || hb,
        Fx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(xx) + "000000"
        }(Bg(Zx) ? Zx : void 0),
        fx = {};
      px.distinctId && (fx.posthogDistinctId = px.distinctId), px.sessionId && (fx.sessionId = px.sessionId), px.windowId && (fx["window.id"] = px.windowId), Hg(px.sessionStartTimestamp) || (fx.sessionStartTimestamp = String(px.sessionStartTimestamp)), Hg(px.lastActivityTimestamp) || (fx.lastActivityTimestamp = String(px.lastActivityTimestamp)), px.currentUrl && (fx["url.full"] = px.currentUrl), px.screenName && (fx["screen.name"] = px.screenName), px.appState && (fx["app.state"] = px.appState), px.activeFeatureFlags && px.activeFeatureFlags.length > 0 && (fx.feature_flags = px.activeFeatureFlags);
      const zx = dP({}, fx),
        kx = xx.attributes;
      if (kx) {
        let xx = [];
        try {
          xx = Object.keys(kx)
        } catch (px) {
          xx = []
        }
        for (const gx of xx) {
          let xx;
          try {
            xx = kx[gx]
          } catch (px) {
            xx = ZP
          }
          Object.defineProperty(zx, gx, {
            value: xx,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const sx = {
        timeUnixNano: Fx,
        observedTimeUnixNano: Fx,
        severityNumber: bx,
        severityText: Ux,
        body: {
          stringValue: nb(xx.body)
        },
        attributes: wb(zx, gx)
      };
      return xx.trace_id && (sx.traceId = xx.trace_id), xx.span_id && (sx.spanId = xx.span_id), og(xx.trace_flags) || (sx.flags = xx.trace_flags), sx
    }

    function Lb(xx, px, gx) {
      return cb(xx, px, gx)
    }

    function Tb(xx, px, gx, Zx) {
      return {
        resourceLogs: [{
          resource: {
            attributes: db(px)
          },
          scopeLogs: [{
            scope: {
              name: gx,
              version: Zx
            },
            logRecords: xx
          }]
        }]
      }
    }
    var Cb = class {
      constructor(xx) {
        this._onFire = xx, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(xx) {
        this.clear(), this._firesAt = Date.now() + xx, this._timer = wP((() => {
          this._timer = void 0, this._onFire()
        }), xx)
      }
      armNoEarlierThan(xx) {
        this._timer && Date.now() + xx <= this._firesAt || this.arm(xx)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Hb() {
      return .75 + .5 * Math.random()
    }

    function Bb(xx, px, gx, Zx) {
      const Px = Math.min(Math.max(0, px - 1), 6),
        Ux = xx * Math.pow(2, Px);
      return Math.round((void 0 === Zx ? Ux : Math.min(Ux, Math.max(Zx, xx))) * gx)
    }
    var eb = class {
      constructor(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          bx = arguments.length > 6 ? arguments[6] : void 0;
        var Fx;
        this._instance = xx, this._config = px, this._logger = gx, this._getContext = Zx, this._onReady = Px, this._waitForStoragePersist = Ux, this._scopeName = bx, this._flushTimer = new Cb((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new FP, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = px.maxBufferSize, this._maxQueueSize = Math.max(null !== (Fx = px.maxQueueSize) && void 0 !== Fx ? Fx : px.maxBufferSize, px.maxBufferSize), this._flushIntervalMs = px.flushIntervalMs, this._maxBatchRecordsPerPost = px.maxBatchRecordsPerPost, this._rateCapWindowMs = px.rateCapWindowMs, this._maxLogsPerInterval = px.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(zg.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(xx, px) {
        var gx;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == xx ? void 0 : xx.body)) return;
        const Zx = this._runBeforeSend(xx);
        if (null === Zx) return;
        if (!Zx.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Px = {
          record: ob(Zx, null !== (gx = null == px ? void 0 : px.context) && void 0 !== gx ? gx : this._getContext(), this._logger, null == px ? void 0 : px.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Px)))
      }
      _runBeforeSend(xx) {
        const px = this._config.beforeSend;
        if (!px) return xx;
        const gx = Yg(px) ? px : [px];
        let Zx = xx;
        for (const Px of gx) try {
          const xx = Px(Zx);
          if (!xx) return this._logger.info("Log was rejected in beforeSend function"), null;
          Zx = xx
        } catch (xx) {
          return this._logger.error("Error in beforeSend function for log:", xx), null
        }
        return Zx
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const xx = Date.now(),
          px = xx - this._intervalWindowStart;
        return this._rateCapWindowMs > px && px >= 0 || (this._intervalWindowStart = xx, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var xx = this;
        return Sg((function*() {
          if (!xx._instance.isDisabled) return xx._flushPromise || (xx._flushPromise = xx._flushInner().finally((() => {
            xx._flushPromise = null
          }))), xx._flushPromise
        }))()
      }
      _flushInner() {
        var xx = this;
        return Sg((function*() {
          var px;
          xx._flushTimer.clear();
          let gx = null !== (px = xx._instance.getPersistedProperty(zg.LogsQueue)) && void 0 !== px ? px : [];
          if (0 === gx.length) return;
          const Zx = gx.length;
          let Px = 0;
          for (; gx.length > 0 && Zx > Px;) {
            var Ux, bx;
            const px = xx._queueGeneration;
            xx._evictedSinceAdvance = 0;
            const Zx = Math.min(gx.length, xx._maxBatchRecordsPerPost),
              Fx = gx.slice(0, Zx),
              fx = Tb(Fx.map((xx => xx.record)), xx._buildResourceAttributes(), null !== (Ux = xx._scopeName) && void 0 !== Ux ? Ux : xx._instance.getLibraryId(), xx._instance.getLibraryVersion()),
              zx = yield xx._instance._sendLogsBatch(fx);
            if (xx._queueGeneration !== px) return;
            if ("too-large" === zx.kind && Fx.length > 1) xx._maxBatchRecordsPerPost = Math.max(1, Math.floor(Fx.length / 2)), xx._logger.warn(`Logs batch of size ${Fx.length} was too large for the ingestion endpoint, reducing batch size to ${xx._maxBatchRecordsPerPost}`);
            else {
              if (xx._retryAfter.record(zx), xx._flushTimer.pending && xx._flushTimer.arm(Math.max(xx._flushIntervalMs, xx._retryAfter.remainingMs())), "retry-later" === zx.kind) throw zx.error;
              if ("too-large" === zx.kind ? xx._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === zx.kind && xx._config.maxBatchRecordsPerPost > xx._maxBatchRecordsPerPost && (xx._maxBatchRecordsPerPost = Math.min(xx._config.maxBatchRecordsPerPost, xx._maxBatchRecordsPerPost + 1)), yield xx._persistQueueAdvance(Fx.length), gx = null !== (bx = xx._instance.getPersistedProperty(zg.LogsQueue)) && void 0 !== bx ? bx : [], Px += Fx.length, "fatal" === zx.kind) throw zx.error
            }
          }
        }))()
      }
      _persistQueueAdvance(xx) {
        var px = this;
        return Sg((function*() {
          var gx;
          const Zx = Math.max(0, xx - px._evictedSinceAdvance),
            Px = null !== (gx = px._instance.getPersistedProperty(zg.LogsQueue)) && void 0 !== gx ? gx : [];
          px._instance.setPersistedProperty(zg.LogsQueue, Px.slice(Zx)), yield px._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Lb(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(xx) {
        var px;
        if (this._instance.optedOut) return;
        const gx = null !== (px = this._instance.getPersistedProperty(zg.LogsQueue)) && void 0 !== px ? px : [];
        this._maxQueueSize > gx.length || (gx.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), gx.push(xx), this._instance.setPersistedProperty(zg.LogsQueue, gx), this._maxBufferSize > gx.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Bb(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const xx = this._instance.getPersistedProperty(zg.LogsQueue);
        return !!xx && xx.length > 0
      }
      shutdown(xx) {
        var px = this;
        return Sg((function*() {
          px._flushTimer.clear();
          const gx = px.flush().catch((() => {}));
          void 0 !== xx ? yield NP(gx, xx): yield gx
        }))()
      }
      flushWithTimeout(xx) {
        var px = this;
        return Sg((function*() {
          const gx = px.flush();
          yield NP(gx, xx, (() => {
            gx.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (xx => {
          this._consecutiveFlushFailures++, this._flushJitter = Hb(), this._logger.error("PostHog logs flush failed:", xx)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Xb = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function yb(xx) {
      return String(xx) + "000000"
    }

    function Db(xx, px, gx, Zx) {
      let Px = "";
      return Zx && (Px = Object.keys(Zx).sort().map((xx => `${JSON.stringify(xx)}:${JSON.stringify(Zx[xx])}`)).join(",")), `${xx}\0${px}\0${null!=gx?gx:""}\0${Px}`
    }
    var Jb = class {
      constructor(xx, px, gx) {
        this._instance = xx, this._config = px, this._logger = gx, this._series = new Map, this._flushTimer = new Cb((() => this.flush().catch((xx => {
          this._logger.error("Metrics flush failed:", xx)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new FP, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: xx,
          type: "count",
          value: px,
          unit: null == gx ? void 0 : gx.unit,
          attributes: null == gx ? void 0 : gx.attributes
        })
      }
      gauge(xx, px, gx) {
        this._capture({
          name: xx,
          type: "gauge",
          value: px,
          unit: null == gx ? void 0 : gx.unit,
          attributes: null == gx ? void 0 : gx.attributes
        })
      }
      histogram(xx, px, gx) {
        this._capture({
          name: xx,
          type: "histogram",
          value: px,
          unit: null == gx ? void 0 : gx.unit,
          attributes: null == gx ? void 0 : gx.attributes
        })
      }
      flush() {
        var xx = this;
        const px = this._flushPromise,
          gx = function() {
            var gx = Sg((function*() {
              px && (yield px.catch((() => {}))), yield xx._doFlush()
            }));
            return function() {
              return gx.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === gx && (this._flushPromise = null)
          }));
        return this._flushPromise = gx, gx
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const xx = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(xx)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(xx) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const px = this._runBeforeSend(xx);
        if (null === px) return;
        if (!px.name || "string" != typeof px.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof px.value || !Number.isFinite(px.value)) return void this._logger.warn(`Dropping metric '${px.name}': value must be a finite number`);
        if ("count" === px.type && 0 > px.value) return void this._logger.warn(`Dropping count '${px.name}': counters are monotonic, value must be >= 0`);
        let gx, Zx;
        try {
          gx = px.attributes ? dP({}, px.attributes) : void 0, Zx = Db(px.type, px.name, px.unit, gx)
        } catch (xx) {
          return void this._logger.warn(`Dropping metric '${px.name}': attributes could not be serialized`, xx)
        }
        let Px = this._series.get(Zx);
        if (!Px) {
          if (!this._admitNewSeries()) return;
          Px = {
            name: px.name,
            type: px.type,
            unit: px.unit,
            attributes: gx,
            windowStartMs: Date.now()
          }, this._series.set(Zx, Px)
        }
        const Ux = this._typeByName.get(px.name);
        void 0 === Ux ? this._typeByName.set(px.name, px.type) : Ux === px.type || this._typeCollisionWarned.has(px.name) || (this._typeCollisionWarned.add(px.name), this._logger.warn(`Metric name '${px.name}' is already used as a ${Ux}; recording it as a ${px.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Px, px.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(xx, px) {
        switch (xx.type) {
          case "count":
            var gx;
            xx.total = (null !== (gx = xx.total) && void 0 !== gx ? gx : 0) + px;
            break;
          case "gauge":
            xx.last = px;
            break;
          case "histogram": {
            xx.hist || (xx.hist = {
              count: 0,
              sum: 0,
              min: px,
              max: px,
              bucketCounts: new Array(Xb.length + 1).fill(0)
            });
            const gx = xx.hist;
            gx.count += 1, gx.sum += px, gx.min = Math.min(gx.min, px), gx.max = Math.max(gx.max, px), gx.bucketCounts[function(xx, px) {
              for (let gx = 0; px.length > gx; gx++)
                if (px[gx] >= xx) return gx;
              return px.length
            }(px, Xb)] += 1;
            break
          }
        }
      }
      _runBeforeSend(xx) {
        const px = this._config.beforeSend;
        if (!px) return xx;
        const gx = Yg(px) ? px : [px];
        let Zx = xx;
        for (const Px of gx) try {
          const xx = Px(Zx);
          if (!xx) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Zx = xx
        } catch (xx) {
          return this._logger.error("Error in beforeSend function for metric:", xx), null
        }
        return Zx
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Bb(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var xx = this;
        return Sg((function*() {
          if (xx._flushTimer.clear(), 0 === xx._series.size) return;
          const px = xx._series;
          xx._series = new Map, xx._seriesCapWarned = !1, xx._typeByName = new Map, xx._typeCollisionWarned = new Set;
          const gx = xx._generation,
            Zx = yield xx._instance._sendMetricsBatch(xx._buildPayload(px));
          if (gx === xx._generation) switch (xx._retryAfter.record(Zx), "retry-later" === Zx.kind ? (xx._consecutiveFlushFailures++, xx._flushJitter = Hb()) : (xx._consecutiveFlushFailures = 0, xx._flushJitter = 1), xx._flushTimer.pending && xx._flushTimer.arm(xx._nextFlushDelay()), Zx.kind) {
            case "ok":
              return;
            case "retry-later":
              return xx._mergeWindowBack(px), void xx._flushTimer.armNoEarlierThan(xx._nextFlushDelay());
            case "too-large":
              return void xx._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void xx._logger.error("Failed to send metrics batch:", Zx.error)
          }
        }))()
      }
      _buildPayload(xx) {
        return px = this._buildMetrics(xx), gx = function(xx, px, gx) {
          return cb(xx, px, gx)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Zx = this._instance.getLibraryId(), Px = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: db(gx)
            },
            scopeMetrics: [{
              scope: {
                name: Zx,
                version: Px
              },
              metrics: px
            }]
          }]
        };
        var px, gx, Zx, Px
      }
      _buildMetrics(xx) {
        const px = yb(Date.now()),
          gx = new Map;
        for (const bx of xx.values()) {
          var Zx;
          const xx = Db(bx.type, bx.name, bx.unit, void 0);
          let Fx = gx.get(xx);
          Fx || (Fx = dP({
            name: bx.name
          }, bx.unit && {
            unit: bx.unit
          }), "count" === bx.type ? Fx.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === bx.type ? Fx.gauge = {
            dataPoints: []
          } : Fx.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, gx.set(xx, Fx));
          const fx = wb(null !== (Zx = bx.attributes) && void 0 !== Zx ? Zx : {}, this._logger),
            zx = yb(bx.windowStartMs);
          if ("count" === bx.type) {
            var Px;
            const xx = {
              attributes: fx,
              startTimeUnixNano: zx,
              timeUnixNano: px,
              asDouble: null !== (Px = bx.total) && void 0 !== Px ? Px : 0
            };
            Fx.sum.dataPoints.push(xx)
          } else if ("gauge" === bx.type) {
            var Ux;
            const xx = {
              attributes: fx,
              timeUnixNano: px,
              asDouble: null !== (Ux = bx.last) && void 0 !== Ux ? Ux : 0
            };
            Fx.gauge.dataPoints.push(xx)
          } else bx.hist && Fx.histogram.dataPoints.push({
            attributes: fx,
            startTimeUnixNano: zx,
            timeUnixNano: px,
            count: bx.hist.count,
            sum: bx.hist.sum,
            min: bx.hist.min,
            max: bx.hist.max,
            bucketCounts: bx.hist.bucketCounts,
            explicitBounds: Xb
          })
        }
        return Array.from(gx.values())
      }
      _mergeWindowBack(xx) {
        for (const [Zx, Px] of xx) {
          const xx = this._series.get(Zx);
          if (xx) switch (xx.windowStartMs = Math.min(xx.windowStartMs, Px.windowStartMs), xx.type) {
            case "count":
              var px, gx;
              xx.total = (null !== (px = xx.total) && void 0 !== px ? px : 0) + (null !== (gx = Px.total) && void 0 !== gx ? gx : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Px.hist)
                if (xx.hist) {
                  xx.hist.count += Px.hist.count, xx.hist.sum += Px.hist.sum, xx.hist.min = Math.min(xx.hist.min, Px.hist.min), xx.hist.max = Math.max(xx.hist.max, Px.hist.max);
                  for (let px = 0; xx.hist.bucketCounts.length > px; px++) xx.hist.bucketCounts[px] += Px.hist.bucketCounts[px]
                } else xx.hist = Px.hist
          } else this._admitNewSeries() && this._series.set(Zx, Px)
        }
      }
    };
    const Qb = function(xx) {
        let {
          debugEnabled: px
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = {
          _log(gx) {
            let Zx;
            try {
              Zx = typeof window > "u" ? void 0 : window
            } catch (xx) {
              return
            }
            for (var Ux = arguments.length, bx = new Array(Ux > 1 ? Ux - 1 : 0), Fx = 1; Fx < Ux; Fx++) bx[Fx - 1] = arguments[Fx];
            Zx && (Px.DEBUG || Zx.POSTHOG_DEBUG || px) && !og(Zx.console) && Zx.console && ("__rrweb_original__" in Zx.console[gx] ? Zx.console[gx].__rrweb_original__ : Zx.console[gx])(xx, ...bx)
          },
          debug() {
            for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
            gx._log("debug", ...px)
          },
          info() {
            for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
            gx._log("log", ...px)
          },
          warn() {
            for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
            gx._log("warn", ...px)
          },
          error() {
            for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
            gx._log("error", ...px)
          },
          critical() {
            for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
            console.error(xx, ...gx)
          },
          uninitializedWarning(xx) {
            gx.error(`You must initialize PostHog before calling ${xx}`)
          },
          createLogger: (px, gx) => Qb(`${xx} ${px}`, gx)
        };
        return gx
      },
      Kb = Qb("[PostHog.js]"),
      Wb = Kb.createLogger;

    function tb(xx, px) {
      Yg(xx) && xx.forEach(px)
    }

    function Ob(xx, px) {
      if (!Hg(xx))
        if (Yg(xx)) xx.forEach(px);
        else if ((xx => xx instanceof FormData)(xx)) xx.forEach(((xx, gx) => px(xx, gx)));
      else
        for (const gx in xx) vg.call(xx, gx) && px(xx[gx], gx)
    }
    const Vb = function(xx) {
      for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
      for (const Px of gx)
        for (const px in Px) void 0 !== Px[px] && (xx[px] = Px[px]);
      return xx
    };

    function Mb(xx) {
      const px = Object.keys(xx);
      let gx = px.length;
      const Zx = new Array(gx);
      for (; gx--;) Zx[gx] = [px[gx], xx[px[gx]]];
      return Zx
    }
    const Gb = function(xx) {
        return function() {
          try {
            for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
            return xx.apply(this, gx)
          } catch (xx) {
            Kb.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Kb.critical(xx)
          }
        }
      },
      Sb = function(xx) {
        const px = {};
        return Ob(xx, (function(xx, gx) {
          (Lg(xx) && xx.length > 0 || Bg(xx)) && (px[gx] = xx)
        })), px
      };

    function ub(xx) {
      const px = dP({}, xx);
      for (const gx of ["name", "message", "stack", "cause", "errors"]) try {
        gx in xx && (px[gx] = xx[gx])
      } catch (xx) {}
      return px
    }
    const ib = ["herokuapp.com", "vercel.app", "netlify.app"];

    function rb(xx) {
      const px = null == xx ? void 0 : xx.hostname;
      if (!Lg(px)) return !1;
      const gx = px.split(".").slice(-2).join(".");
      for (const Zx of ib)
        if (gx === Zx) return !1;
      return !0
    }

    function mb(xx, px, gx, Zx) {
      const {
        capture: Px = !1,
        passive: Ux = !0
      } = null != Zx ? Zx : {};
      null == xx || xx.addEventListener(px, gx, {
        capture: Px,
        passive: Ux
      })
    }

    function Eb(xx) {
      return "ph_toolbar_internal" === xx.name
    }
    const jb = xx => {
      if (xg) {
        try {
          const px = xx + "=",
            gx = xg.cookie.split(";").filter((xx => xx.length));
          for (let xx = 0; gx.length > xx; xx++) {
            let Zx = gx[xx];
            for (;
              " " == Zx.charAt(0);) Zx = Zx.substring(1, Zx.length);
            if (0 === Zx.indexOf(px)) return decodeURIComponent(Zx.substring(px.length, Zx.length))
          }
        } catch (xx) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(xx) {
      return 0 > xx ? Math.ceil(xx) : Math.floor(xx)
    }), Number.isInteger || (Number.isInteger = function(xx) {
      return Bg(xx) && isFinite(xx) && Math.floor(xx) === xx
    });
    var Rb = class xx {
        constructor(xx) {
          if (this.bytes = xx, 16 !== xx.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(px, gx, Zx, Px) {
          if (!Number.isInteger(px) || !Number.isInteger(gx) || !Number.isInteger(Zx) || !Number.isInteger(Px) || 0 > px || 0 > gx || 0 > Zx || 0 > Px || px > 0xffffffffffff || gx > 4095 || Zx > 1073741823 || Px > 4294967295) throw new RangeError("invalid field value");
          const Ux = new Uint8Array(16);
          return Ux[0] = px / Math.pow(2, 40), Ux[1] = px / Math.pow(2, 32), Ux[2] = px / Math.pow(2, 24), Ux[3] = px / Math.pow(2, 16), Ux[4] = px / 256, Ux[5] = px, Ux[6] = 112 | gx >>> 8, Ux[7] = gx, Ux[8] = 128 | Zx >>> 24, Ux[9] = Zx >>> 16, Ux[10] = Zx >>> 8, Ux[11] = Zx, Ux[12] = Px >>> 24, Ux[13] = Px >>> 16, Ux[14] = Px >>> 8, Ux[15] = Px, new xx(Ux)
        }
        toString() {
          let xx = "";
          for (let px = 0; this.bytes.length > px; px++) xx = xx + (this.bytes[px] >>> 4).toString(16) + (15 & this.bytes[px]).toString(16), 3 !== px && 5 !== px && 7 !== px && 9 !== px || (xx += "-");
          if (36 !== xx.length) throw new Error("Invalid UUIDv7 was generated");
          return xx
        }
        clone() {
          return new xx(this.bytes.slice(0))
        }
        equals(xx) {
          return 0 === this.compareTo(xx)
        }
        compareTo(xx) {
          for (let px = 0; 16 > px; px++) {
            const gx = this.bytes[px] - xx.bytes[px];
            if (0 !== gx) return Math.sign(gx)
          }
          return 0
        }
      },
      Ab = class {
        generate() {
          const xx = this.generateOrAbort();
          if (!og(xx)) return xx;
          {
            this._timestamp = 0;
            const xx = this.generateOrAbort();
            if (og(xx)) throw new Error("Could not generate UUID after timestamp reset");
            return xx
          }
        }
        generateOrAbort() {
          const xx = (() => {
            const xx = Date.now();
            return Bg(xx) && isFinite(xx) ? Math.min(Math.max(Math.floor(xx), 0), 0xffffffffffff) : 0
          })();
          if (xx > this._timestamp) this._timestamp = xx, this._resetCounter();
          else {
            if (this._timestamp >= xx + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Rb.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new pF
        }
      };
    let xF = xx => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let px = 0; xx.length > px; px++) xx[px] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return xx
    };
    jp && !og(jp.crypto) && crypto.getRandomValues && (xF = xx => crypto.getRandomValues(xx));
    var pF = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (xF(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let gF;
    const ZF = () => PF().toString(),
      PF = () => (gF || (gF = new Ab)).generate();
    let UF = "";
    const bF = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let FF = null;
    const fF = {
      _is_supported() {
        if (!Cg(FF)) return FF;
        if (FF = !1, xg) try {
          const xx = `__ph_cookie_support_${ZF()}`;
          fF._set(xx, "xyz"), FF = '"xyz"' === jb(xx), fF._remove(xx)
        } catch (Zx) {
          FF = !1
        }
        return FF
      },
      _error(xx) {
        Kb.error("cookieStore error: " + xx)
      },
      _get: jb,
      _parse(xx) {
        let px;
        try {
          px = JSON.parse(fF._get(xx)) || {}
        } catch (xx) {}
        return px
      },
      _set(xx, px, gx, Zx, Px) {
        if (!xg) return !1;
        try {
          let Ux = "",
            bx = "";
          const Fx = function(xx, px) {
            if (px) {
              let px = function(xx) {
                let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xg;
                if (UF) return UF;
                if (!px) return "";
                if (["localhost", "127.0.0.1"].includes(xx)) return "";
                const gx = xx.split(".");
                let Zx = Math.min(gx.length, 8);
                const Px = "dmn_chk_" + ZF();
                for (; !UF && Zx--;) {
                  const xx = gx.slice(Zx).join("."),
                    Ux = Px + "=1;domain=." + xx + ";path=/";
                  px.cookie = Ux + ";max-age=3", px.cookie.includes(Px) && (px.cookie = Ux + ";max-age=0", UF = xx)
                }
                return UF
              }(xx);
              if (!px) {
                const gx = (xx => {
                  const px = xx.match(bF);
                  return px ? px[0] : ""
                })(xx);
                gx !== px && Kb.info("Warning: cookie subdomain discovery mismatch", gx, px), px = gx
              }
              return px ? "; domain=." + px : ""
            }
            return ""
          }(xg.location.hostname, Zx);
          if (gx) {
            const xx = new Date;
            xx.setTime(xx.getTime() + 864e5 * gx), Ux = "; expires=" + xx.toUTCString()
          }
          Px && (bx = "; secure");
          const fx = xx + "=" + encodeURIComponent(JSON.stringify(px)) + Ux + "; SameSite=Lax; path=/" + Fx + bx;
          return fx.length > 3686.4 && Kb.warn("cookieStore warning: large cookie, len=" + fx.length), xg.cookie = fx, !0
        } catch (xx) {
          return !1
        }
      },
      _remove(xx, px) {
        if ((null == xg ? void 0 : xg.cookie) && (!px || !Cg(jb(xx)))) try {
          fF._set(xx, "", -1, px)
        } catch (xx) {
          return
        }
      }
    };
    let zF = null;
    const kF = {
        _is_supported() {
          if (!Cg(zF)) return zF;
          let xx = !0;
          if (og(jp)) xx = !1;
          else try {
            const px = "__mplssupport__";
            kF._set(px, "xyz"), '"xyz"' !== kF._get(px) && (xx = !1), kF._remove(px)
          } catch (Px) {
            xx = !1
          }
          return xx || Kb.error("localStorage unsupported; falling back to cookie store"), zF = xx, xx
        },
        _error(xx) {
          Kb.error("localStorage error: " + xx)
        },
        _get(xx) {
          try {
            return null == jp ? void 0 : jp.localStorage.getItem(xx)
          } catch (xx) {
            kF._error(xx)
          }
          return null
        },
        _parse(xx) {
          try {
            return JSON.parse(kF._get(xx)) || {}
          } catch (xx) {}
          return null
        },
        _set(xx, px) {
          try {
            return null == jp || jp.localStorage.setItem(xx, JSON.stringify(px)), !0
          } catch (xx) {
            kF._error(xx)
          }
          return !1
        },
        _remove(xx) {
          try {
            null == jp || jp.localStorage.removeItem(xx)
          } catch (xx) {
            kF._error(xx)
          }
        }
      },
      sF = [lx, Fx, wx, fx, vx, sx, kx, zx, Ix],
      aF = [ox, nx, Rx, Ax, op, np, Bx, vp],
      wF = xx => xx + "_cpm",
      NF = ["__proto__", "constructor", "prototype"],
      lF = xx => {
        if (!hg(xx)) return {};
        const px = {};
        return Object.keys(xx).forEach((gx => {
          -1 === NF.indexOf(gx) && (px[gx] = xx[gx])
        })), px
      },
      IF = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const gx = {};
        return [...aF, ...px].forEach((px => {
          const Zx = xx[px];
          og(Zx) || Cg(Zx) || "" === Zx || (gx[px] = Zx)
        })), gx
      },
      cF = xx => {
        let px = 5381,
          gx = 2166136261;
        for (let Zx = 0; xx.length > Zx; Zx++) {
          const Px = xx.charCodeAt(Zx);
          px = 33 * px ^ Px, gx = Math.imul(gx ^ Px, 16777619)
        }
        return xx.length.toString(36) + "." + (px >>> 0).toString(36) + "." + (gx >>> 0).toString(36)
      },
      vF = (xx, px) => ({
        p: px,
        f: cF(JSON.stringify(xx))
      }),
      dF = (xx, px) => {
        if (!px) return {
          properties: [],
          isValid: !1
        };
        try {
          const gx = fF._parse(wF(xx)),
            Zx = (null == gx ? void 0 : gx.f) === cF(px) && Yg(gx.p);
          return {
            properties: Zx ? gx.p : [],
            isValid: Zx
          }
        } catch (xx) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      YF = (xx, px) => px + "|" + (fF._get(wF(xx)) || ""),
      qF = {},
      hF = {
        _is_supported: () => !0,
        _error(xx) {
          Kb.error("memoryStorage error: " + xx)
        },
        _get: xx => xx in qF ? qF[xx] : null,
        _parse: xx => xx in qF ? qF[xx] : null,
        _set: (xx, px) => (qF[xx] = px, !0),
        _remove(xx) {
          delete qF[xx]
        }
      };
    let nF = null;
    const oF = {
      _is_supported() {
        if (!Cg(nF)) return nF;
        if (nF = !0, og(jp)) nF = !1;
        else try {
          const xx = "__support__";
          oF._set(xx, "xyz"), '"xyz"' !== oF._get(xx) && (nF = !1), oF._remove(xx)
        } catch (Zx) {
          nF = !1
        }
        return nF
      },
      _error(xx) {
        Kb.error("sessionStorage error: ", xx)
      },
      _get(xx) {
        try {
          return null == jp ? void 0 : jp.sessionStorage.getItem(xx)
        } catch (xx) {
          oF._error(xx)
        }
        return null
      },
      _parse(xx) {
        try {
          return JSON.parse(oF._get(xx)) || null
        } catch (xx) {}
        return null
      },
      _set(xx, px) {
        try {
          return null == jp || jp.sessionStorage.setItem(xx, JSON.stringify(px)), !0
        } catch (xx) {
          oF._error(xx)
        }
        return !1
      },
      _remove(xx) {
        try {
          null == jp || jp.sessionStorage.removeItem(xx)
        } catch (xx) {
          oF._error(xx)
        }
      }
    };
    var LF = class {
      constructor(xx) {
        this._instance = xx
      }
      get _config() {
        return this._instance.config
      }
      get consent() {
        return this._getDnt() ? 0 : this._storedConsent
      }
      isOptedOut() {
        return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
      }
      isOptedIn() {
        return !this.isOptedOut()
      }
      isExplicitlyOptedOut() {
        return 0 === this.consent
      }
      isRejected() {
        return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
      }
      optInOut(xx) {
        this.Bl._set(this._storageKey, xx ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Bl._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: xx,
          opt_out_capturing_cookie_prefix: px,
          consent_persistence_name: gx
        } = this._instance.config;
        return gx || (px ? px + xx : "__ph_opt_in_out_" + xx)
      }
      get _storedConsent() {
        const xx = this.Bl._get(this._storageKey);
        return Vg(xx) ? 1 : wg(Mg, xx) ? 0 : -1
      }
      get Bl() {
        const xx = this._config.opt_out_capturing_persistence_type,
          px = "localStorage" === xx ? kF : fF,
          gx = px._is_supported() ? px : hF;
        if (!this._persistentStore || this._persistentStore !== gx) {
          this._persistentStore = gx;
          const px = "localStorage" === xx ? fF : kF;
          px._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Vg(px._get(this._storageKey))), px._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Ap ? void 0 : Ap.doNotTrack, null == Ap ? void 0 : Ap.msDoNotTrack, fg.doNotTrack, null == Ap ? void 0 : Ap.globalPrivacyControl].some((xx => Vg(xx)))
      }
    };

    function TF(xx, px) {
      var gx;
      const Zx = null == xx || null === (gx = xx.config) || void 0 === gx ? void 0 : gx.get_current_url;
      if (!qg(Zx)) return px;
      try {
        const xx = Zx(px);
        return Lg(xx) && xx ? xx : px
      } catch (xx) {
        return Kb.error("Error in get_current_url, falling back to window.location.href", xx), px
      }
    }

    function CF(xx) {
      var px;
      return xx instanceof Element && ("__POSTHOG_TOOLBAR__" === xx.id || !!(null === (px = xx.closest) || void 0 === px ? void 0 : px.call(xx, ".toolbar-global-fade-container")))
    }

    function HF(xx) {
      return !!xx && 1 === xx.nodeType
    }

    function BF(xx, px) {
      return !!xx && !!xx.tagName && xx.tagName.toLowerCase() === px.toLowerCase()
    }

    function eF(xx) {
      return !!xx && 3 === xx.nodeType
    }

    function XF(xx) {
      return !!xx && 11 === xx.nodeType && HF(xx.host)
    }

    function yF(xx) {
      return xx ? Ng(xx).split(/\s+/) : []
    }

    function DF(xx, px) {
      const gx = function(xx) {
        var px;
        const gx = null == jp || null === (px = jp.location) || void 0 === px ? void 0 : px.href;
        return og(gx) ? void 0 : TF(xx, gx)
      }(px);
      return !!(gx && xx && xx.some((xx => gx.match(xx))))
    }

    function JF(xx) {
      let px = "";
      switch (typeof xx.className) {
        case "string":
          px = xx.className;
          break;
        case "object":
          px = (xx.className && "baseVal" in xx.className ? xx.className.baseVal : null) || xx.getAttribute("class") || "";
          break;
        default:
          px = ""
      }
      return yF(px)
    }

    function QF(xx) {
      return Hg(xx) ? null : Ng(xx).split(/(\s+)/).filter((xx => wf(xx))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function KF(xx) {
      let px = "";
      return Pf(xx) && !Uf(xx) && xx.childNodes && xx.childNodes.length && Ob(xx.childNodes, (function(xx) {
        var gx;
        eF(xx) && xx.textContent && (px += null !== (gx = QF(xx.textContent)) && void 0 !== gx ? gx : "")
      })), Ng(px)
    }

    function WF(xx) {
      var px;
      return og(xx.target) ? xx.srcElement || null : (null === (px = xx.target) || void 0 === px ? void 0 : px.shadowRoot) ? xx.composedPath()[0] || null : xx.target || null
    }
    const tF = ["a", "button", "form", "input", "select", "textarea", "label"];

    function OF(xx, px) {
      const gx = xx.matches || xx.matchesSelector || xx.msMatchesSelector || xx.mozMatchesSelector || xx.webkitMatchesSelector || xx.oMatchesSelector;
      try {
        return !!gx && gx.call(xx, px)
      } catch (xx) {
        return !1
      }
    }

    function VF(xx, px) {
      if (og(px)) return !0;
      for (const gx of xx)
        if (px.some((xx => OF(gx, xx)))) return !0;
      return !1
    }

    function MF(xx) {
      const px = xx.parentNode;
      return !(!px || !HF(px)) && px
    }
    const GF = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      SF = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      uF = [...SF, "+", "-", "\u2212", "\u2013"],
      iF = uF.length + 10,
      rF = ["button", "a", "input", "select", "textarea", "label"],
      mF = ["button", "link", "tab", "menuitem", "option"],
      EF = (xx, px) => /[a-z0-9]/i.test(px) ? wg(uF, px) ? new RegExp(`\\b${px}\\b`).test(xx) : xx.includes(px) : xx === px,
      jF = xx => wg(rF, xx.tagName.toLowerCase()) || wg(mF, (xx.getAttribute("role") || "").toLowerCase());

    function RF(xx) {
      let px = "",
        gx = "";
      const Zx = xx => {
        HF(xx) && Pf(xx) && !Uf(xx) && (px += ` ${KF(xx)}`, gx = gx || xx.getAttribute("aria-label") || "", Ob(xx.childNodes, Zx))
      };
      Zx(xx), px = Ng(px.replace(/\s+/g, " "));
      const Px = (wf(px) ? px : "").toLowerCase(),
        Ux = xx.getAttribute("aria-label") || (Px ? "" : gx);
      return {
        safeText: Px,
        ariaLabel: Ng(Ux).toLowerCase()
      }
    }
    const AF = [".ph-no-rageclick", ".ph-no-capture"],
      xf = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function pf(xx, px) {
      if (!jp || gf(xx)) return !1;
      let gx, Zx, Px;
      var Ux, bx;
      if (Xg(px) ? (gx = !!px && AF, Zx = void 0, Px = !1) : (gx = null !== (Ux = null == px ? void 0 : px.css_selector_ignorelist) && void 0 !== Ux ? Ux : AF, Zx = null == px ? void 0 : px.content_ignorelist, Px = null !== (bx = null == px ? void 0 : px.ignore_text_selection) && void 0 !== bx && bx), !1 === gx) return !1;
      if (Px && function(xx) {
          return !(!xx || !HF(xx)) && (!!BF(xx, "textarea") || (BF(xx, "input") ? wg(xf, (xx.getAttribute("type") || "").toLowerCase()) : function(xx) {
            var px;
            if (xx.isContentEditable) return !0;
            const gx = null === (px = xx.getAttribute) || void 0 === px ? void 0 : px.call(xx, "contenteditable");
            return "true" === gx || "" === gx
          }(xx)))
        }(xx)) return !1;
      const {
        targetElementList: Fx
      } = Zf(xx, !1);
      return !(Zx && function(xx, px) {
        let gx, {
          safeText: Zx,
          ariaLabel: Px
        } = px;
        if (!0 === xx) gx = SF;
        else {
          if (!Yg(xx)) return !1;
          if (xx.length > iF) return Kb.error(`[PostHog] content_ignorelist array cannot exceed ${iF} items. Use css_selector_ignorelist for more complex matching.`), !1;
          gx = xx.map((xx => xx.toLowerCase()))
        }
        return gx.some((xx => EF(Zx, xx) || EF(Px, xx)))
      }(Zx, function(xx, px) {
        for (const gx of px)
          if (jF(gx)) return RF(gx);
        for (const gx of px) {
          try {
            if ("pointer" !== (null == jp ? void 0 : jp.getComputedStyle(gx).getPropertyValue("cursor"))) break
          } catch (xx) {
            break
          }
          const px = RF(gx);
          if (px.safeText || px.ariaLabel) return px
        }
        return RF(xx)
      }(xx, Fx)) || VF(Fx, gx))
    }
    const gf = xx => !xx || BF(xx, "html") || !HF(xx),
      Zf = (xx, px) => {
        if (!jp || gf(xx)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let gx = !1;
        const Zx = [xx];
        let Px = xx;
        for (; Px.parentNode && !BF(Px, "body");) {
          if (XF(Px.parentNode)) {
            Zx.push(Px.parentNode.host), Px = Px.parentNode.host;
            continue
          }
          const Ux = MF(Px);
          if (!Ux) break;
          if (px || tF.indexOf(Ux.tagName.toLowerCase()) > -1) gx = !0;
          else try {
            const xx = jp.getComputedStyle(Ux);
            xx && "pointer" === xx.getPropertyValue("cursor") && (gx = !0)
          } catch (xx) {}
          Zx.push(Ux), Px = Ux
        }
        return {
          parentIsUsefulElement: gx,
          targetElementList: Zx
        }
      };

    function Pf(xx) {
      const px = new Set;
      let gx = 0;
      for (let Ux = xx; Ux.parentNode && !BF(Ux, "body"); Ux = Ux.parentNode) {
        if (gx++ >= 1e3 || px.has(Ux)) return !1;
        px.add(Ux);
        const xx = JF(Ux);
        if (wg(xx, "ph-sensitive") || wg(xx, "ph-no-capture")) return !1
      }
      if (wg(JF(xx), "ph-include")) return !0;
      const Zx = xx.type || "";
      if (Lg(Zx)) switch (Zx.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Px = xx.name || xx.id || "";
      return !Lg(Px) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Px.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Uf(xx) {
      return !!(BF(xx, "input") && !["button", "checkbox", "submit", "reset"].includes(xx.type) || BF(xx, "select") || BF(xx, "textarea") || "true" === xx.getAttribute("contenteditable"))
    }
    const bf = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Ff = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      ff = [16, 15, 14, 13],
      zf = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      kf = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      sf = /[0-9A-Za-z_]/;

    function af(xx) {
      let px = 0,
        gx = !1;
      for (let Zx = xx.length - 1; Zx >= 0; Zx--) {
        let Px = xx.charCodeAt(Zx) - 48;
        gx && (Px *= 2, Px > 9 && (Px -= 9)), px += Px, gx = !gx
      }
      return px % 10 == 0
    }

    function wf(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Hg(xx)) return !1;
      if (Lg(xx)) {
        if (xx = Ng(xx), px ? bf.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
            let px;
            for (Ff.lastIndex = 0; px = Ff.exec(xx);) {
              const xx = px[2];
              if (!xx) continue;
              const gx = xx.replace(/[- ]/g, "");
              for (let px = 0; gx.length > px; px++)
                for (const xx of ff) {
                  const Zx = px + xx;
                  if (gx.length >= Zx) {
                    const xx = gx.slice(px, Zx);
                    if (bf.test(xx) && af(xx)) return !0
                  }
                }
            }
            return !1
          }(xx)) return !1;
        if (px ? zf.test(xx) : function(xx) {
            let px;
            for (kf.lastIndex = 0; px = kf.exec(xx);) {
              const xx = px[1],
                gx = px[3];
              if (!(xx && gx && sf.test(xx) && sf.test(gx))) return !0
            }
            return !1
          }(xx)) return !1
      }
      return !0
    }

    function Nf(xx) {
      let px = KF(xx);
      return px = `${px} ${lf(xx)}`.trim(), wf(px) ? px : ""
    }

    function lf(xx) {
      let px = "";
      return xx && xx.childNodes && xx.childNodes.length && Ob(xx.childNodes, (function(xx) {
        var gx;
        if (xx && "span" === (null === (gx = xx.tagName) || void 0 === gx ? void 0 : gx.toLowerCase())) try {
          const gx = KF(xx);
          px = `${px} ${gx}`.trim(), xx.childNodes && xx.childNodes.length && (px = `${px} ${lf(xx)}`.trim())
        } catch (xx) {
          Kb.error("[AutoCapture]", xx)
        }
      })), px
    }

    function If(xx) {
      return xx.replace(/"|\\"/g, '\\"')
    }

    function vf(xx) {
      const px = xx.attr__class;
      if (px) return Yg(px) ? px : yF(px)
    }
    const df = Wb("[Dead Clicks]"),
      Yf = () => !0,
      qf = xx => {
        var px;
        const gx = !!(null === (px = xx.instance.persistence) || void 0 === px ? void 0 : px.get_property(Ox)),
          Zx = xx.instance.config.capture_dead_clicks;
        return Xg(Zx) ? Zx : !!hg(Zx) || gx
      };
    var hf = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(xx, px, gx) {
        this.instance = xx, this.isEnabled = px, this.onCapture = gx, this.startIfEnabledOrStop()
      }
      onRemoteConfig(xx) {
        if (!xx.ok) return;
        const px = xx.config;
        "captureDeadClicks" in px && (this.instance.persistence && this.instance.persistence.register({
          [Ox]: px.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(xx) {
        var px, gx, Zx;
        (null === (px = fg.__PosthogExtensions__) || void 0 === px ? void 0 : px.initDeadClicksAutocapture) ? xx(): null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (Zx = gx.loadExternalDependency) || void 0 === Zx || Zx.call(gx, this.instance, "dead-clicks-autocapture", (px => {
          px ? df.error("failed to load script", px) : xx()
        }))
      }
      _start() {
        var xx;
        if (xg) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (xx = fg.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.initDeadClicksAutocapture)) {
            const xx = hg(this.instance.config.capture_dead_clicks) ? dP({}, this.instance.config.capture_dead_clicks) : {};
            xx.__onCapture = this.onCapture, this.onCapture && (xx.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = fg.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, xx), this._lazyLoadedDeadClicksAutocapture.start(xg), df.info("starting...")
          }
        } else df.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, df.info("stopping..."))
      }
    };
    const nf = Wb("[SegmentIntegration]");

    function of(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Zx = xx.config.segment;
      if (!Zx) return px();
      const {
        analytics: Px,
        filterProperties: Ux
      } = (xx => qg(xx.register))(bx = Zx) ? {
        analytics: bx
      } : bx;
      var bx;
      ! function(xx, px, gx, Zx) {
        const Px = px => {
            const Px = () => px.anonymousId() || ZF();
            xx.config.get_device_id = Px, Zx && px.id() && (xx.register({
              distinct_id: px.id(),
              $device_id: Px()
            }), xx.persistence.set_property(vp, Mp)), gx(Zx ? void 0 : px.anonymousId() || void 0)
          },
          Ux = px.user();
        "then" in Ux && qg(Ux.then) ? Ux.then(Px) : Px(Ux)
      }(xx, Px, (gx => {
        Px.register(function(xx, px) {
          let {
            filterProperties: gx
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || nf.warn("This browser does not have Promise support, and can not use the segment integration");
          const Zx = (Zx, Px) => {
            if (!Px) return Zx;
            const Ux = !!px && Zx.event.anonymousId === px && !Zx.event.userId;
            Ux || Zx.event.userId || Zx.event.anonymousId === xx.get_distinct_id() || (nf.info("No userId set, resetting PostHog"), xx.reset()), Ux || (px = void 0), Zx.event.userId && Zx.event.userId !== xx.get_distinct_id() && (nf.info("UserId set, identifying with PostHog"), xx.identify(Zx.event.userId));
            let bx = xx.calculateEventProperties(Px, Zx.event.properties);
            if (!Hg(gx)) {
              const xx = Zx.event.properties || {},
                px = {};
              for (const gx of Object.keys(bx)) vg.call(xx, gx) || (px[gx] = bx[gx]);
              const Px = ((xx, px) => {
                const gx = Yg(xx) ? xx : [xx];
                let Zx = dP({}, px);
                for (const Px of gx) try {
                  if (Zx = Px(Zx), Hg(Zx)) return null
                } catch (xx) {
                  return nf.error("Error in Segment filterProperties:", xx), null
                }
                return Zx
              })(gx, px);
              if (Hg(Px)) return Zx;
              bx = Px
            }
            return Zx.event.properties = Object.assign({}, bx, Zx.event.properties), Zx
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: xx => Zx(xx, xx.event.event),
            page: xx => Zx(xx, ip),
            identify: xx => Zx(xx, mp),
            screen: xx => Zx(xx, "$screen")
          }
        }(xx, gx, {
          filterProperties: Ux
        })).then((() => {
          px()
        }), (xx => {
          nf.error("Failed to register the Segment integration", xx), px()
        }))
      }), gx)
    }
    const Lf = "posthog-js";

    function Tf(xx) {
      let {
        organization: px,
        projectId: gx,
        prefix: Zx,
        severityAllowList: Px = ["error"],
        sendExceptionsToPostHog: Ux = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return bx => {
        var Fx, fx, zx, kx, sx;
        if ("*" !== Px && !Px.includes(bx.level) || !xx.__loaded) return bx;
        bx.tags || (bx.tags = {});
        const ax = xx.requestRouter.endpointFor("ui", `/project/${xx.config.token}/person/${xx.get_distinct_id()}`);
        bx.tags["PostHog Person URL"] = ax, xx.sessionRecordingStarted() && (bx.tags["PostHog Recording URL"] = xx.get_session_replay_url({
          withTimestamp: !0
        }));
        const wx = (null === (Fx = bx.exception) || void 0 === Fx ? void 0 : Fx.values) || [],
          Nx = wx.map((xx => dP(dP({}, xx), {}, {
            stacktrace: xx.stacktrace ? dP(dP({}, xx.stacktrace), {}, {
              type: "raw",
              frames: (xx.stacktrace.frames || []).map((xx => dP(dP({}, xx), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          lx = {
            $exception_message: (null === (fx = wx[0]) || void 0 === fx ? void 0 : fx.value) || bx.message,
            $exception_type: null === (zx = wx[0]) || void 0 === zx ? void 0 : zx.type,
            $exception_level: bx.level,
            $exception_list: Nx,
            $sentry_event_id: bx.event_id,
            $sentry_exception: bx.exception,
            $sentry_exception_message: (null === (kx = wx[0]) || void 0 === kx ? void 0 : kx.value) || bx.message,
            $sentry_exception_type: null === (sx = wx[0]) || void 0 === sx ? void 0 : sx.type,
            $sentry_tags: bx.tags
          };
        var Ix;
        return px && gx && (lx.$sentry_url = (Zx || "https://sentry.io/organizations/") + px + "/issues/?project=" + gx + "&query=" + bx.event_id), Ux && (null === (Ix = xx.exceptions) || void 0 === Ix || Ix.sendExceptionEvent(lx)), bx
      }
    }
    var Cf = class {
        constructor(xx, px, gx, Zx, Px, Ux) {
          this.name = Lf, this.setupOnce = function(bx) {
            bx(Tf(xx, {
              organization: px,
              projectId: gx,
              prefix: Zx,
              severityAllowList: Px,
              sendExceptionsToPostHog: null == Ux || Ux
            }))
          }
        }
      },
      Hf = class {
        constructor(xx) {
          this._onSessionIdChange = (xx, px, gx) => {
            gx && (gx.noSessionId || gx.activityTimeout || gx.sessionPastMaximumLength || gx.crossTabAdoption) && (Kb.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: xx,
              changeReason: gx
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = xx, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var xx;
          this._unsubscribeSessionId = null === (xx = this._instance.sessionManager) || void 0 === xx ? void 0 : xx.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var xx;
          null === (xx = this._unsubscribeSessionId) || void 0 === xx || xx.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(xx, px) {
          var gx;
          const Zx = this._previousPageViewProperties(xx, px);
          return this._currentPageview = {
            pathname: null !== (gx = null == jp ? void 0 : jp.location.pathname) && void 0 !== gx ? gx : "",
            pageViewId: px,
            timestamp: xx
          }, this._instance.scrollManager.resetContext(), Zx
        }
        doPageLeave(xx) {
          var px;
          return this._previousPageViewProperties(xx, null === (px = this._currentPageview) || void 0 === px ? void 0 : px.pageViewId)
        }
        doEvent() {
          var xx;
          return {
            $pageview_id: null === (xx = this._currentPageview) || void 0 === xx ? void 0 : xx.pageViewId
          }
        }
        _previousPageViewProperties(xx, px) {
          const gx = this._currentPageview;
          if (!gx) return {
            $pageview_id: px
          };
          let Zx = {
            $pageview_id: px,
            $prev_pageview_id: gx.pageViewId
          };
          const Px = this._instance.scrollManager.getContext();
          if (Px && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: xx,
              lastScrollY: px,
              maxScrollY: gx,
              maxContentHeight: Ux,
              lastContentY: bx,
              maxContentY: Fx
            } = Px;
            if (!(og(xx) || og(px) || og(gx) || og(Ux) || og(bx) || og(Fx))) {
              xx = Math.ceil(xx), px = Math.ceil(px), gx = Math.ceil(gx), Ux = Math.ceil(Ux), bx = Math.ceil(bx), Fx = Math.ceil(Fx);
              const Px = xx > 1 ? mg(px / xx, 0, 1, Kb) : 1,
                fx = xx > 1 ? mg(gx / xx, 0, 1, Kb) : 1,
                zx = Ux > 1 ? mg(bx / Ux, 0, 1, Kb) : 1,
                kx = Ux > 1 ? mg(Fx / Ux, 0, 1, Kb) : 1;
              Zx = Vb(Zx, {
                $prev_pageview_last_scroll: px,
                $prev_pageview_last_scroll_percentage: Px,
                $prev_pageview_max_scroll: gx,
                $prev_pageview_max_scroll_percentage: fx,
                $prev_pageview_last_content: bx,
                $prev_pageview_last_content_percentage: zx,
                $prev_pageview_max_content: Fx,
                $prev_pageview_max_content_percentage: kx
              })
            }
          }
          return gx.pathname && (Zx.$prev_pageview_pathname = gx.pathname), gx.timestamp && (Zx.$prev_pageview_duration = (xx.getTime() - gx.timestamp.getTime()) / 1e3), Zx
        }
      };
    const Bf = ["flags", "surveys"],
      ef = {
        [hx]: {
          exposure: "hidden"
        },
        [Tx]: {
          exposure: "hidden"
        },
        [Cx]: {
          exposure: "hidden"
        },
        [yx]: {
          exposure: "hidden"
        },
        [Bx]: {
          exposure: "hidden"
        },
        [Xx]: {
          exposure: "hidden"
        },
        [Dx]: {
          exposure: "event"
        },
        [Jx]: {
          exposure: "hidden"
        },
        [Mx]: {
          exposure: "hidden"
        },
        [Qx]: {
          exposure: "event"
        },
        [Kx]: {
          exposure: "hidden"
        },
        [Wx]: {
          exposure: "event"
        },
        [tx]: {
          exposure: "event"
        },
        [Ox]: {
          exposure: "event"
        },
        [Vx]: {
          exposure: "hidden"
        },
        [Gx]: {
          exposure: "event"
        },
        [Sx]: {
          exposure: "hidden"
        },
        [ux]: {
          exposure: "hidden"
        },
        [Rx]: {
          exposure: "hidden"
        },
        [Ax]: {
          exposure: "event"
        },
        [ix]: {
          exposure: "event",
          shouldSkipFromEventProperties: xx => Cg(xx)
        },
        [xp]: {
          exposure: "event"
        },
        [pp]: {
          exposure: "event"
        },
        [gp]: {
          exposure: "event"
        },
        [Zp]: {
          exposure: "event"
        },
        [Pp]: {
          exposure: "hidden"
        },
        [wx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Fx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [bx]: {
          exposure: "hidden"
        },
        [fx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [sx]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ax]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dx]: {
          exposure: "hidden"
        },
        [Yx]: {
          exposure: "hidden"
        },
        [lx]: {
          exposure: "hidden"
        },
        [Nx]: {
          exposure: "hidden"
        },
        [bp]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Fp]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [fp]: {
          exposure: "event"
        },
        [zp]: {
          exposure: "hidden"
        },
        [kp]: {
          exposure: "hidden"
        },
        [sp]: {
          exposure: "hidden"
        },
        [ap]: {
          exposure: "hidden"
        },
        [wp]: {
          exposure: "hidden"
        },
        [Np]: {
          exposure: "event"
        },
        [lp]: {
          exposure: "event"
        },
        [Ip]: {
          exposure: "event"
        },
        [cp]: {
          exposure: "event"
        },
        [Ix]: {
          exposure: "hidden"
        },
        [cx]: {
          exposure: "hidden"
        },
        [Up]: {
          exposure: "event"
        },
        [zx]: {
          exposure: "hidden"
        },
        [kx]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [vp]: {
          exposure: "hidden"
        },
        [dp]: {
          exposure: "hidden"
        },
        [Yp]: {
          exposure: "hidden"
        },
        [qp]: {
          exposure: "hidden"
        },
        [hp]: {
          exposure: "hidden"
        },
        [np]: {
          exposure: "hidden"
        },
        [op]: {
          exposure: "hidden"
        },
        [rx]: {
          exposure: "event"
        },
        [mx]: {
          exposure: "event"
        },
        [Ex]: {
          exposure: "event"
        },
        [jx]: {
          exposure: "event"
        },
        [Cp]: {
          exposure: "event"
        },
        [Hp]: {
          exposure: "event"
        },
        [Bp]: {
          exposure: "hidden"
        },
        [ep]: {
          exposure: "hidden"
        },
        [Xp]: {
          exposure: "hidden"
        },
        [yp]: {
          exposure: "hidden"
        },
        [Dp]: {
          exposure: "hidden"
        },
        [Jp]: {
          exposure: "hidden"
        },
        [Qp]: {
          exposure: "hidden"
        },
        [Kp]: {
          exposure: "hidden"
        },
        [Wp]: {
          exposure: "hidden"
        },
        [tp]: {
          exposure: "event"
        }
      },
      Xf = [
        ["$posthog_sr_group_event_trigger_", {
          exposure: "hidden"
        }],
        ["$posthog_sr_group_url_trigger_", {
          exposure: "hidden"
        }],
        ["$posthog_sr_group_sampling_", {
          exposure: "hidden"
        }]
      ],
      yf = xx => {
        const px = ef[xx];
        if (px) return px;
        for (const [gx, Zx] of Xf)
          if (0 === xx.indexOf(gx)) return Zx
      };

    function Df() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Zx) {
        return
      }
    }
    const Jf = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Zx) {
          return !1
        }
      },
      Qf = (xx, px) => xx >= px && Jf(),
      Kf = (xx, px, gx, Zx) => {
        if (0 === xx) {
          if (Jf()) {
            const xx = px + 1;
            return xx === gx && Zx(), xx
          }
          return px
        }
        return 0
      },
      Wf = (xx, px) => {
        try {
          let gx;
          return JSON.stringify(xx, ((xx, px) => {
            var Zx;
            return Kg(px) ? (null !== (Zx = gx) && void 0 !== Zx || (gx = new WeakMap), gx.has(px) || gx.set(px, ub(px)), gx.get(px)) : "bigint" == typeof px ? px.toString() : px
          }), px)
        } catch (px) {
          return Ig(xx)
        }
      },
      tf = xx => {
        const px = null == xg ? void 0 : xg.createElement("a");
        return og(px) ? null : (px.href = xx, px)
      },
      Of = function(xx, px) {
        const gx = ((xx.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Zx;
        for (let Px = 0; gx.length > Px; Px++) {
          const xx = gx[Px].split("=");
          if (xx[0] === px) {
            Zx = xx;
            break
          }
        }
        if (!Yg(Zx) || 2 > Zx.length) return "";
        {
          let xx = Zx[1];
          try {
            xx = decodeURIComponent(xx)
          } catch (px) {
            Kb.error("Skipping decoding for malformed query param: " + xx)
          }
          return xx.replace(/\+/g, " ")
        }
      },
      Vf = function(xx, px, gx) {
        if (!xx || !px || !px.length) return xx;
        const Zx = xx.split("#"),
          Px = Zx[1],
          Ux = (Zx[0] || "").split("?"),
          bx = Ux[1],
          Fx = Ux[0],
          fx = (bx || "").split("&"),
          zx = [];
        for (let sx = 0; fx.length > sx; sx++) {
          const xx = fx[sx].split("=");
          Yg(xx) && (px.includes(xx[0]) ? zx.push(xx[0] + "=" + gx) : zx.push(fx[sx]))
        }
        let kx = Fx;
        return null != bx && (kx += "?" + zx.join("&")), null != Px && (kx += "#" + Px), kx
      },
      Mf = function(xx, px) {
        const gx = xx.match(new RegExp(px + "=([^&]*)"));
        return gx ? gx[1] : null
      },
      Gf = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Sf = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Gf],
      uf = "<masked>",
      rf = ["li_fat_id"];

    function mf(xx, px, gx) {
      if (!xg) return {};
      const Zx = px ? [...Gf, ...gx || []] : [],
        Px = Ef(Vf(xg.URL, Zx, uf), xx),
        Ux = function() {
          const xx = {};
          return Ob(rf, (function(px) {
            const gx = jb(px);
            xx[px] = gx || null
          })), xx
        }();
      return Vb(Ux, Px)
    }

    function Ef(xx, px) {
      const gx = Sf.concat(px || []),
        Zx = {};
      return Ob(gx, (function(px) {
        const gx = Of(xx, px);
        Zx[px] = gx || null
      })), Zx
    }

    function jf(xx) {
      const px = function(xx) {
          return xx ? 0 === xx.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === xx.search("https?://(.*)bing.com") ? "bing" : 0 === xx.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === xx.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(xx),
        gx = "yahoo" != px ? "q" : "p",
        Zx = {};
      if (!Cg(px)) {
        Zx.$search_engine = px;
        const xx = xg ? Of(xg.referrer, gx) : "";
        xx.length && (Zx.ph_keyword = xx)
      }
      return Zx
    }

    function Rf() {
      return navigator.language || navigator.userLanguage
    }

    function Af() {
      const xx = Rf();
      return "string" == typeof xx ? xx.split("-")[0] : void 0
    }
    const xz = "$direct";

    function pz() {
      return (null == xg ? void 0 : xg.referrer) || xz
    }

    function gz(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Zx = xx ? [...Gf, ...px || []] : [],
        Px = gx ? sP(null == pg ? void 0 : pg.href) : null == pg ? void 0 : pg.href,
        Ux = null == Px ? void 0 : Px.substring(0, 1e3);
      return {
        r: pz().substring(0, 1e3),
        u: Ux ? Vf(Ux, Zx, uf) : void 0
      }
    }

    function Zz(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var gx;
      const {
        r: Zx,
        u: Px
      } = xx, Ux = px ? sP(Px) : Px, bx = {
        $referrer: Zx,
        $referring_domain: null == Zx ? void 0 : Zx == xz ? xz : null === (gx = tf(Zx)) || void 0 === gx ? void 0 : gx.host
      };
      if (Ux) {
        bx.$current_url = Ux;
        const xx = tf(Ux);
        bx.$host = null == xx ? void 0 : xx.host, bx.$pathname = null == xx ? void 0 : xx.pathname;
        const px = Ef(Ux);
        Vb(bx, px)
      }
      if (Zx) {
        const xx = jf(Zx);
        Vb(bx, xx)
      }
      return bx
    }

    function Pz() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Zx) {
        return
      }
    }
    const Uz = {
        flags: kx,
        surveys: Fp
      },
      bz = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Fz = xx => `${xx}_cookie_identity_change_pending`,
      fz = xx => {
        let px = "",
          gx = 0;
        for (const Zx of xx) {
          const xx = encodeURIComponent(JSON.stringify(Zx).slice(1, -1)).length;
          if (gx + xx > 1e3) break;
          px += Zx, gx += xx
        }
        return px
      },
      zz = "main",
      kz = [wx, Fx, fx, vx, sx, kx, ax, lx],
      sz = xx => -1 !== kz.indexOf(xx),
      az = [Bx, Xx],
      wz = xx => -1 !== az.indexOf(xx),
      Nz = (xx, px) => {
        try {
          return JSON.stringify(xx) === JSON.stringify(px)
        } catch (Ux) {
          return xx === px
        }
      },
      lz = xx => {
        if (!xx) return {};
        const px = JSON.parse(xx);
        return hg(px) ? px : {}
      },
      Iz = (xx, px) => {
        Ob(xx, ((gx, Zx) => {
          const Px = yf(Zx);
          Px && "event" !== Px.exposure || {}.hasOwnProperty.call(px, Zx) || delete xx[Zx]
        }))
      };
    var cz = class {
      constructor(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !xx.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = xx, this._ownsSplitStorage = gx, this.props = {}, this._campaign_params_url = void 0, this._name = (xx => {
            let px = "";
            return xx.token && (px = xx.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), xx.persistence_name ? "ph_" + xx.persistence_name : "ph_" + px + "_posthog"
          })(xx), this._disabled = xx.disable_persistence || !!px, this.Bl = this._buildStorage(xx), this._splitStorage = this._resolveSplitStorage(xx), this.load(Zx), this._markLoadedCrossTabFeatureFlagChangesPending(), xx.debug && Kb.info("Persistence loaded", xx.persistence, dP({}, this.props)), this.update_config(xx, xx, px), this.save(), jp) {
          const xx = () => this.flush();
          mb(jp, "beforeunload", xx, {
            capture: !1
          }), mb(jp, "pagehide", xx, {
            capture: !1
          }), this._onStorage = xx => {
            if (this._splitStorageEligible && (!xx.storageArea || xx.storageArea === (null == jp ? void 0 : jp.localStorage)) && xx.key)
              if (xx.key !== this._name) {
                if (this._splitStorage) {
                  const px = Bf.find((px => xx.key === this._groupEntryName(px)));
                  px && this._syncCrossTabFeatureFlagProperties(xx.key, px)
                }
              } else this._syncCrossTabFeatureFlagProperties(xx.key, zz)
          }, mb(jp, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(xx) {
        Object.entries(xx).forEach((xx => {
          let [px, gx] = xx;
          const Zx = this._pendingCrossTabFeatureFlagChanges.get(px);
          if (!sz(px) || !0 === Zx) return;
          if (!0 === gx) return void this._setCrossTabFeatureFlagChangesPending(px, !0);
          const Px = new Set(Zx || []);
          gx.forEach((xx => Px.add(xx))), Px.size && this._setCrossTabFeatureFlagChangesPending(px, Px)
        }))
      }
      onCrossTabFeatureFlagChange(xx) {
        return this._crossTabFeatureFlagHandlers.add(xx), () => this._crossTabFeatureFlagHandlers.delete(xx)
      }
      destroy() {
        this._onStorage && jp && (jp.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(xx, px) {
        let gx, Zx, Px = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Zx = kF._get(xx), Cg(Zx)) {
            const xx = this._slotWriteState(px);
            return xx.storageValue = null, px !== zz && (xx.persisted = !1), !1
          }
          gx = lz(Zx)
        } catch (xx) {
          return !1
        }
        const Ux = px === zz ? gx : kF._parse(this._name);
        if (Ux && this._hasCrossTabFeatureFlagIdentityMismatch(Ux)) return !1;
        const bx = this._mergeCrossTabFeatureFlagProperties(gx, px, Px);
        return px === zz && this._splitStorage && !Nz(this._partitionProps().main, gx) || this._rememberCrossTabStorageFingerprint(gx, px, !0, Zx), bx
      }
      _hasCrossTabFeatureFlagIdentityMismatch(xx) {
        const px = this.props[nx],
          gx = xx[nx];
        return !og(px) && !og(gx) && px !== gx
      }
      _rememberCrossTabStorageFingerprint(xx, px, gx, Zx) {
        const Px = this._slotWriteState(px);
        Px.storageValue = Zx, px !== zz && (Px.persisted = gx);
        try {
          Px.fingerprint = this._entryFingerprint(xx, px)
        } catch (xx) {
          Px.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(xx, px, gx) {
        let Zx = !1;
        return kz.forEach((gx => {
          var Px;
          const Ux = null === (Px = yf(gx)) || void 0 === Px ? void 0 : Px.storageGroup;
          if (px === zz && this._splitStorage && Ux || px !== zz && Ux !== px) return;
          const bx = gx in xx,
            Fx = this._mergePendingCrossTabFeatureFlagChanges(gx, bx ? xx[gx] : void 0),
            fx = this._pendingCrossTabFeatureFlagChanges.has(gx) ? gx in this.props : bx;
          fx === gx in this.props && Nz(Fx, this.props[gx]) || (fx ? this._setProp(gx, Fx, !1) : this._deleteProp(gx, !1), Zx = !0)
        })), Zx && gx && this._crossTabFeatureFlagHandlers.forEach((xx => xx())), Zx
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const xx = kF._get(this._name),
            px = this._slotWriteState(zz);
          let gx, Zx = !1,
            Px = !1;
          if (xx !== px.storageValue)
            if (Cg(xx)) px.storageValue = null;
            else {
              if (gx = lz(xx), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(gx), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Px = this._mergeCrossTabFeatureFlagProperties(gx, zz, !1), !this._splitStorage || Nz(this._partitionProps().main, gx) ? this._rememberCrossTabStorageFingerprint(gx, zz, !0, xx) : px.storageValue = xx, Zx = !0
            } return this._splitStorage && Bf.forEach((xx => {
            const px = kF._get(this._groupEntryName(xx)),
              Ux = this._slotWriteState(xx),
              bx = gx || {},
              Fx = Zx && kz.some((px => {
                var gx;
                return (null === (gx = yf(px)) || void 0 === gx ? void 0 : gx.storageGroup) === xx && px in bx
              }));
            if (px === Ux.storageValue && !Fx) return;
            if (Cg(px)) return Ux.storageValue = null, Ux.persisted = !1, void(Fx && (Px = this._mergeCrossTabFeatureFlagProperties(bx, xx, !1) || Px));
            const fx = lz(px);
            Px = this._mergeCrossTabFeatureFlagProperties(fx, xx, !1) || Px, this._rememberCrossTabStorageFingerprint(fx, xx, !0, px)
          })), Px
        } catch (Zx) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(xx, px) {
        this._pendingCrossTabFeatureFlagChanges.set(xx, px);
        const gx = yf(xx);
        (null == gx ? void 0 : gx.volatile) || (this._slotWriteState((this._splitStorage ? null == gx ? void 0 : gx.storageGroup : void 0) || zz).fingerprint = void 0, this._markGroupDirty(xx))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        kz.forEach((xx => this._pendingCrossTabFeatureFlagChanges.set(xx, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const xx = kF._get(this._name),
            px = lz(xx);
          this._slotWriteState(zz).storageValue = xx, kz.forEach((xx => {
            var gx;
            const Zx = this._splitStorage ? null === (gx = yf(xx)) || void 0 === gx ? void 0 : gx.storageGroup : void 0,
              Px = Zx ? kF._get(this._groupEntryName(Zx)) : null;
            if (Zx) {
              const xx = this._slotWriteState(Zx);
              xx.storageValue = Px, xx.persisted = !Cg(Px)
            }
            const Ux = Zx && !Cg(Px) ? lz(Px) : px;
            xx in this.props ? this._markPendingCrossTabFeatureFlagChanges(xx, Ux[xx], this.props[xx]) : xx in Ux && this._setCrossTabFeatureFlagChangesPending(xx, !0)
          }))
        } catch (Zx) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(xx, px) {
        const gx = this._pendingCrossTabFeatureFlagChanges.get(xx);
        if (!gx) return px;
        if (!0 === gx) return this.props[xx];
        if ("$active_feature_flags" === xx) {
          const Zx = new Set(Yg(px) ? px : []),
            Px = new Set(Yg(this.props[xx]) ? this.props[xx] : []);
          return gx.forEach((xx => Px.has(xx) ? Zx.add(xx) : Zx.delete(xx))), Array.from(Zx)
        }
        const Zx = hg(px) ? dP({}, px) : {},
          Px = hg(this.props[xx]) ? this.props[xx] : {};
        return gx.forEach((xx => {
          xx in Px ? Zx[xx] = Px[xx] : delete Zx[xx]
        })), Zx
      }
      _markPendingCrossTabFeatureFlagChanges(xx, px, gx) {
        if (!sz(xx)) return;
        const Zx = this._pendingCrossTabFeatureFlagChanges.get(xx);
        if (!0 === Zx) return;
        let Px = px;
        if (this._splitStorageEligible) try {
          var Ux;
          const px = this._splitStorage ? null === (Ux = yf(xx)) || void 0 === Ux ? void 0 : Ux.storageGroup : void 0,
            gx = px ? this._groupEntryName(px) : this._name;
          Px = lz(kF._get(gx))[xx]
        } catch (xx) {}
        const bx = new Set(Zx || []);
        if ("$active_feature_flags" === xx) {
          if (!og(px) && !Yg(px) || !og(Px) && !Yg(Px) || !Yg(gx)) return void this._setCrossTabFeatureFlagChangesPending(xx, !0);
          const Zx = new Set(px || []),
            Ux = new Set(Px || []),
            Fx = new Set(gx);
          new Set([...Zx, ...Fx]).forEach((xx => {
            Zx.has(xx) !== Fx.has(xx) && bx.add(xx)
          })), bx.forEach((xx => {
            Ux.has(xx) === Fx.has(xx) && bx.delete(xx)
          }))
        } else {
          if (!hg(gx)) return void(Nz(Px, gx) ? this._pendingCrossTabFeatureFlagChanges.delete(xx) : this._setCrossTabFeatureFlagChangesPending(xx, !0));
          {
            if (!og(px) && !hg(px) || og(px) && ng(gx) && og(Px)) return void this._setCrossTabFeatureFlagChangesPending(xx, !0);
            const Zx = hg(px) ? px : {},
              Ux = hg(Px) ? Px : {};
            new Set([...Object.keys(Zx), ...Object.keys(gx)]).forEach((xx => {
              xx in Zx == xx in gx && Nz(Zx[xx], gx[xx]) || bx.add(xx)
            })), bx.forEach((xx => {
              xx in Ux == xx in gx && Nz(Ux[xx], gx[xx]) && bx.delete(xx)
            }))
          }
        }
        bx.size ? this._setCrossTabFeatureFlagChangesPending(xx, bx) : this._pendingCrossTabFeatureFlagChanges.delete(xx)
      }
      _saveDebounceMs() {
        var xx;
        const px = null === (xx = this._config) || void 0 === xx ? void 0 : xx.persistence_save_debounce_ms;
        return Bg(px) && px > 0 ? px : 0
      }
      _rememberCurrentCookieProperties(xx) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (xx) try {
            const px = IF(xx, this._config.cookie_persisted_properties || []),
              gx = vF(px, this._config.cookie_persisted_properties || []),
              Zx = JSON.stringify(px) + "|" + JSON.stringify(gx),
              Px = fF._get(this._name) || void 0;
            Px && YF(this._name, Px) === Zx && (this._lastSeenCookiePropertiesFingerprint = Zx, this._lastSeenMainCookieValue = Px)
          } catch (xx) {} else try {
            const xx = fF._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = xx ? YF(this._name, xx) : void 0, this._lastSeenMainCookieValue = xx
          } catch (xx) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(xx) {
        let px, gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !gx || this._cookieSyncSuppressed || !xx.cookieWinsOnConflict || "localstorage+cookie" !== xx.persistence.toLowerCase()) return !1;
        try {
          px = fF._get(this._name) || void 0
        } catch (xx) {}
        if (!px || px === this._lastSeenMainCookieValue) return !1;
        const Zx = YF(this._name, px);
        let Px;
        try {
          Px = lF(JSON.parse(px))
        } catch (xx) {
          return !1
        }
        if ((fF._get(this._name) || void 0) !== px) return !1;
        this._lastSeenCookiePropertiesFingerprint = Zx, this._lastSeenMainCookieValue = px;
        const Ux = dF(this._name, px),
          bx = [...aF, ...Ux.properties],
          ax = {};
        if (Object.keys(Px).forEach((xx => {
            const px = Px[xx];
            (og(px) || Cg(px) || "" === px || "$user_state" === xx && "anonymous" !== px && "identified" !== px) && (ax[xx] = !0, delete Px[xx])
          })), ng(Px)) return !1;
        const cx = "distinct_id" in Px || "anonymous" === Px.$user_state || "identified" === Px.$user_state,
          dx = this.props,
          Yx = dx[nx],
          qx = dx[vp],
          hx = Vb({}, dx);
        [...aF, ...xx.cookie_persisted_properties || []].forEach((xx => {
          if (-1 !== bx.indexOf(xx) && !(xx in Px) && !ax[xx] && (cx || "distinct_id" !== xx && "$user_state" !== xx)) {
            const px = hx[xx];
            (Ux.isValid || -1 === aF.indexOf(xx) || !1 !== px && 0 !== px) && delete hx[xx]
          }
        })), this.props = Vb(hx, Px), kz.forEach((xx => {
          const px = xx in this.props;
          xx in dx === px && Nz(dx[xx], this.props[xx]) || (px ? this._markPendingCrossTabFeatureFlagChanges(xx, dx[xx], this.props[xx]) : this._setCrossTabFeatureFlagChangesPending(xx, !0))
        })), !cx || "$user_state" in Px || "$user_state" in this.props || this._setProp(vp, Vp);
        const ox = this.props[nx],
          Lx = this.props[vp];
        return !cx || ox === Yx && Lx === qx || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, oF._set(Fz(this._name), !0), this._deleteProp(lx), this._deleteProp(Fx), this._deleteProp(wx), this._deleteProp(fx), this._deleteProp(vx), this._deleteProp(sx), this._deleteProp(kx), this._deleteProp(zx), this._deleteProp(Ix), "anonymous" !== Lx || "identified" !== qx && "anonymous" !== Px.$user_state && (og(Yx) || ox === Yx) || (Iz(this.props, Px), this._deleteProp(Nx)), "identified" === Lx ? this.props.$user_id = ox : delete this.props.$user_id, this._deleteProp(Tx)), !0
      }
      consumeCookieIdentityChange() {
        const xx = Fz(this._name),
          px = this._cookieIdentityChangePending || !!oF._get(xx);
        return this._cookieIdentityChangePending = !1, px && oF._remove(xx), px
      }
      _beginCookieSyncSuppression() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !xx || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (og(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[zz], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          xx ? this._publishSuppressedCookieSnapshot() : og(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(xx) {
        -1 === bz.indexOf(xx.persistence.toLowerCase()) && (Kb.critical("Unknown persistence type " + xx.persistence + "; falling back to localStorage+cookie"), xx.persistence = "localStorage+cookie");
        const px = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Zx = [...aF, ...xx];
          return dP(dP({}, kF), {}, {
            _parse(xx) {
              try {
                let Ux, bx = {};
                try {
                  Ux = fF._get(xx) || void 0, bx = Ux ? lF(JSON.parse(Ux)) : {}
                } catch (xx) {}
                const Fx = JSON.parse(kF._get(xx) || "{}");
                let fx;
                if (px) {
                  const px = dF(xx, Ux),
                    gx = [...aF, ...px.properties],
                    zx = {};
                  Object.keys(bx).forEach((xx => {
                    const px = bx[xx];
                    Cg(px) || "" === px || "$user_state" === xx && "anonymous" !== px && "identified" !== px || (zx[xx] = px)
                  }));
                  const kx = "distinct_id" in zx || "anonymous" === zx.$user_state || "identified" === zx.$user_state;
                  if (Object.keys(zx).length > 0) {
                    var Px;
                    const xx = Fx[nx],
                      Ux = null !== (Px = Fx.$user_state) && void 0 !== Px ? Px : Vp;
                    Zx.forEach((xx => {
                      if (-1 !== gx.indexOf(xx) && !(xx in bx) && (kx || "distinct_id" !== xx && "$user_state" !== xx)) {
                        const gx = Fx[xx];
                        (px.isValid || -1 === aF.indexOf(xx) || !1 !== gx && 0 !== gx) && delete Fx[xx]
                      }
                    })), !kx || "$user_state" in bx || "$user_state" in Fx || (Fx[vp] = Vp), !kx || ("distinct_id" in zx ? zx[nx] : Fx[nx]) === xx && ("$user_state" in zx ? zx[vp] : Fx[vp]) === Ux || (sF.forEach((xx => delete Fx[xx])), "identified" === zx.$user_state && "distinct_id" in zx ? Fx.$user_id = zx[nx] : delete Fx.$user_id, "identified" !== zx.$user_state && (delete Fx[Up], delete Fx[Nx]), delete Fx.__alias)
                  }
                  fx = Vb(Fx, zx)
                } else fx = Vb(bx, Fx);
                return gx() || kF._set(xx, fx), fx
              } catch (xx) {}
              return null
            },
            _set(gx, Zx, Px, Ux, bx, Fx) {
              const fx = kF._set(gx, Zx, void 0, void 0, Fx);
              try {
                const zx = IF(Zx, xx);
                if (Object.keys(zx).length) {
                  if (px) {
                    const px = wF(gx),
                      kx = vF(zx, xx);
                    if (fF._set(px, kx, Px, Ux, bx, Fx), fF._get(px) !== JSON.stringify(kx)) {
                      fF._remove(px, Ux);
                      const xx = IF(Zx);
                      return fF._set(gx, xx, Px, Ux, bx, Fx), fx
                    }
                  }
                  fF._set(gx, zx, Px, Ux, bx, Fx)
                }
              } catch (xx) {
                kF._error(xx)
              }
              return fx
            },
            _remove(xx, px) {
              try {
                null == jp || jp.localStorage.removeItem(xx), fF._remove(xx, px), fF._remove(wF(xx), px)
              } catch (xx) {
                kF._error(xx)
              }
            }
          })
        }(xx.cookie_persisted_properties || [], xx.cookieWinsOnConflict, (() => !!this._disabled));
        let gx, Zx = !1,
          Px = !1;
        const Ux = xx.persistence.toLowerCase();
        return "localstorage" === Ux && kF._is_supported() ? (gx = kF, Px = !0) : "localstorage+cookie" === Ux && px._is_supported() ? (gx = px, Px = !0, Zx = !0) : "sessionstorage" === Ux && oF._is_supported() ? gx = oF : "memory" === Ux ? gx = hF : "cookie" === Ux && fF._is_supported() ? (gx = fF, Zx = !0) : px._is_supported() ? (gx = px, Px = !0, Zx = !0) : fF._is_supported() ? (gx = fF, Zx = !0) : gx = hF, this._splitStorageEligible = Px, this._storesIdentityInCookie = Zx, gx
      }
      _groupEntryName(xx) {
        return `${this._name}__${xx}`
      }
      _resolveSplitStorage(xx) {
        return this._splitStorageEligible && !!xx.split_storage
      }
      properties() {
        const xx = {};
        return Ob(this.props, ((px, gx) => {
          const Zx = yf(gx);
          if (!Zx || "event" === Zx.exposure) {
            var Px;
            if (null == Zx || null === (Px = Zx.shouldSkipFromEventProperties) || void 0 === Px ? void 0 : Px.call(Zx, px)) return;
            xx[gx] = px
          }
        })), xx
      }
      load() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !xx) return;
        const px = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          gx = px ? kF._parse(this._name) : null;
        let Zx = {};
        if (px) try {
          Zx = lF(fF._parse(this._name)), Ob(Zx, ((xx, px) => {
            (og(xx) || Cg(xx) || "" === xx) && delete Zx[px]
          }))
        } catch (xx) {}
        const Px = this.Bl._parse(this._name);
        if (Px && (this.props = Vb({}, Px)), this._splitStorage && this._loadGroupEntries(), px && Px) {
          var Ux, bx;
          const xx = null == gx ? void 0 : gx[nx],
            px = null !== (Ux = null == gx ? void 0 : gx.$user_state) && void 0 !== Ux ? Ux : Vp,
            Fx = Px[nx],
            fx = null !== (bx = Px.$user_state) && void 0 !== bx ? bx : Vp;
          if (Fx !== xx || fx !== px) {
            this._cookieIdentityChangePending = !0, this._disabled || oF._set(Fz(this._name), !0);
            const gx = Vb({}, this.props);
            sF.forEach((xx => delete gx[xx])), "anonymous" !== fx || "identified" !== px && "anonymous" !== Zx.$user_state && (og(xx) || Fx === xx) || (Iz(gx, Zx), delete gx[Nx]), this.props = gx;
            const Px = new Set;
            sF.forEach((xx => {
              var px;
              const gx = null === (px = yf(xx)) || void 0 === px ? void 0 : px.storageGroup;
              gx && Px.add(gx)
            })), Px.forEach((xx => {
              if (this._disabled) return;
              const px = {};
              Ob(this.props, ((gx, Zx) => {
                var Px;
                (null === (Px = yf(Zx)) || void 0 === Px ? void 0 : Px.storageGroup) === xx && (px[Zx] = gx)
              })), ng(px) ? (kF._remove(this._groupEntryName(xx)), this._slotState[xx] = {}) : kF._set(this._groupEntryName(xx), px) && (this._slotState[xx] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(px, xx)
              })
            }))
          }
        }
        oF._get(Fz(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const xx of Bf) {
          const px = kF._parse(this._groupEntryName(xx));
          if (px && !ng(px)) {
            const gx = this._slotWriteState(xx);
            gx.persisted = !0, this._mainCarriesGroupKey(xx) || (gx.fingerprint = this._entryFingerprint(px, xx)), this._groupEntryIsStale(xx, px) || Vb(this.props, px)
          }
        }
      }
      _mainCarriesGroupKey(xx) {
        return Object.keys(this.props).some((px => {
          var gx;
          return (null === (gx = yf(px)) || void 0 === gx ? void 0 : gx.storageGroup) === xx
        }))
      }
      _groupEntryIsStale(xx, px) {
        const gx = Uz[xx];
        if (!gx) return !1;
        const Zx = px[gx],
          Px = this.props[gx];
        return Bg(Zx) && Bg(Px) && Px > Zx
      }
      refreshKey(xx) {
        var px;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(xx)) return;
        const gx = this._splitStorage ? null === (px = yf(xx)) || void 0 === px ? void 0 : px.storageGroup : void 0,
          Zx = gx ? kF._parse(this._groupEntryName(gx)) : this.Bl._parse(this._name);
        if (Zx && xx in Zx) this._setProp(xx, Zx[xx], !1);
        else {
          if (gx) {
            const px = this.Bl._parse(this._name);
            if (px && xx in px) return void this._setProp(xx, px[xx], !1)
          }
          this._deleteProp(xx, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const xx = this._saveDebounceMs();
        xx > 0 ? og(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), xx)) : this._writeNow()
      }
      flush() {
        og(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !xx) return;
        xx || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || az.forEach((xx => this.refreshKey(xx))));
        const px = !xx && !this._storageMigrationInProgress;
        px || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const gx = !!px && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Kb.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(gx && this._crossTabFeatureFlagHandlers.forEach((xx => xx())));
        const Zx = this._writeEntry(this.Bl, this._name, this.props, zz);
        "written" === Zx && this._rememberCurrentCookieProperties(this.props), "failed" !== Zx && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), gx && this._crossTabFeatureFlagHandlers.forEach((xx => xx()))
      }
      _writeNowSplit() {
        const {
          main: xx,
          groups: px
        } = this._partitionProps(), gx = this._writeEntry(this.Bl, this._name, xx, zz);
        "written" === gx && this._rememberCurrentCookieProperties(xx), "failed" !== gx && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), kz.forEach((xx => {
          var px;
          (null === (px = yf(xx)) || void 0 === px ? void 0 : px.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(xx)
        })));
        for (const Px of Bf) {
          var Zx;
          const xx = px[Px];
          if (ng(xx) && !(null === (Zx = this._slotState[Px]) || void 0 === Zx ? void 0 : Zx.persisted)) {
            kz.forEach((xx => {
              var px;
              (null === (px = yf(xx)) || void 0 === px ? void 0 : px.storageGroup) === Px && this._pendingCrossTabFeatureFlagChanges.delete(xx)
            }));
            continue
          }
          const gx = this._writeEntry(kF, this._groupEntryName(Px), xx, Px);
          "failed" !== gx && kz.forEach((xx => {
            const px = yf(xx);
            (null == px ? void 0 : px.storageGroup) !== Px || "written" !== gx && px.volatile || this._pendingCrossTabFeatureFlagChanges.delete(xx)
          }))
        }
      }
      _partitionProps() {
        const xx = {},
          px = {
            flags: {},
            surveys: {}
          };
        return Ob(this.props, ((gx, Zx) => {
          var Px;
          const Ux = null === (Px = yf(Zx)) || void 0 === Px ? void 0 : Px.storageGroup;
          Ux ? px[Ux][Zx] = gx : xx[Zx] = gx
        })), {
          main: xx,
          groups: px
        }
      }
      _entryFingerprint(xx, px) {
        if (px === zz) return JSON.stringify(xx) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const gx = {};
        return Ob(xx, ((xx, px) => {
          var Zx;
          gx[px] = (null === (Zx = yf(px)) || void 0 === Zx ? void 0 : Zx.volatile) ? "__volatile__" : xx
        })), JSON.stringify(gx)
      }
      _writeEntry(xx, px, gx, Zx) {
        const Px = this._slotWriteState(Zx);
        if (Zx !== zz && !Px.AN && !og(Px.fingerprint)) return "skipped";
        let Ux;
        try {
          if (Ux = this._entryFingerprint(gx, Zx), Ux === Px.fingerprint) return Px.AN = !1, "skipped"
        } catch (xx) {
          Ux = void 0
        }
        return xx._set(px, gx, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Px.AN = !1, Zx !== zz && (Px.persisted = !0), og(Ux) || (Px.fingerprint = Ux), this._splitStorageEligible && (Px.storageValue = kF._get(px)), "written") : (this._config.debug && Kb.warn(`failed to persist storage entry "${px}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: xx = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), og(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Bl._remove(this._name, !1), this.Bl._remove(this._name, !0), !xx && this._ownsSplitStorage)
          for (const px of Bf) kF._remove(this._groupEntryName(px));
        xx ? delete this._slotState[zz] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(xx, px, gx) {
        if (hg(xx)) {
          this.syncCookieProperties(), og(px) && (px = "None"), this._expire_days = og(gx) ? this._default_expiry : gx;
          let Zx = !1;
          if (Ob(xx, ((xx, gx) => {
              this.props.hasOwnProperty(gx) && this.props[gx] !== px || (this._setProp(gx, xx), Zx = !0)
            })), Zx) return this.save(), !0
        }
        return !1
      }
      register(xx, px) {
        if (hg(xx)) {
          this.syncCookieProperties(), this._expire_days = og(px) ? this._default_expiry : px;
          let gx = !1;
          if (Ob(xx, ((px, Zx) => {
              xx.hasOwnProperty(Zx) && (this.props[Zx] !== px || hg(px) || Yg(px)) && (this._setProp(Zx, px), gx = !0)
            })), gx) return this.save(), !0
        }
        return !1
      }
      unregister(xx) {
        this.syncCookieProperties();
        const px = "string" == typeof xx ? [xx] : xx;
        let gx = !1;
        for (const Zx of px) Zx in this.props && (this._deleteProp(Zx), gx = !0);
        gx && this.save()
      }
      update_campaign_params() {
        const xx = null == xg ? void 0 : xg.URL;
        if (xx === this._campaign_params_url) return;
        const px = mf(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          gx = !ng(Sb(px));
        return gx && this.register(px), this._campaign_params_url = xx, gx ? px : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const xx = null == xg ? void 0 : xg.referrer;
          return xx ? jf(xx) : {}
        }())
      }
      update_referrer_info() {
        var xx;
        this.register_once({
          $referrer: pz(),
          $referring_domain: (null == xg ? void 0 : xg.referrer) && (null === (xx = tf(xg.referrer)) || void 0 === xx ? void 0 : xx.host) || xz
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const xx = gz(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [np]: this._storesIdentityInCookie ? {
            r: fz(xx.r),
            u: xx.u ? fz(xx.u) : void 0
          } : xx
        }, void 0)
      }
      get_initial_props() {
        const xx = {};
        Ob([hp, qp], (px => {
          const gx = this.props[px];
          gx && Ob(gx, (function(px, gx) {
            xx["$initial_" + lg(gx)] = px
          }))
        }));
        const px = this.props[np];
        if (px) {
          const gx = function(xx) {
            const px = Zz(xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              gx = {};
            return Ob(px, (function(xx, px) {
              gx[`$initial_${lg(px)}`] = xx
            })), gx
          }(px, this._config.disable_capture_url_hashes);
          Vb(xx, gx)
        }
        return xx
      }
      safe_merge(xx) {
        return Ob(this.props, (function(px, gx) {
          gx in xx || (xx[gx] = px)
        })), xx
      }
      update_config(xx, px, gx) {
        const Zx = xx.persistence !== px.persistence,
          Px = !((xx, px) => {
            if (xx.length !== px.length) return !1;
            const gx = [...xx].sort(),
              Zx = [...px].sort();
            return gx.every(((xx, px) => xx === Zx[px]))
          })(xx.cookie_persisted_properties || [], px.cookie_persisted_properties || []),
          Ux = Zx || Px,
          bx = xx.cookieWinsOnConflict !== px.cookieWinsOnConflict,
          Fx = xx.disable_persistence || !!gx,
          fx = !!this._disabled && !Fx;
        Fx || this._syncCookieProperties(px, fx), this._config = xx, !Fx && (Zx || Px || bx) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(dP(dP({}, xx), {}, {
          cookie_persisted_properties: px.cookie_persisted_properties
        }), fx));
        const zx = Ux || bx ? this._buildStorage(xx) : this.Bl;
        this._truncateExistingPersonInfoForCookie();
        const kx = this._resolveSplitStorage(xx),
          sx = Ux || kx !== this._splitStorage,
          ax = !Fx && (sx || xx.cross_subdomain_cookie !== this._cross_subdomain || xx.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(fx);
        this._storageMigrationInProgress = sx;
        try {
          if (this._default_expiry = this._expire_days = xx.cookie_expiration, this.set_disabled(Fx), this.set_cross_subdomain(xx.cross_subdomain_cookie), this.set_secure(xx.secure_cookie), sx) {
            const xx = this.props;
            this.clear(), this.Bl = zx, this._splitStorage = kx, this.props = xx, this.save()
          } else bx && (this.Bl = zx, Fx || (delete this._slotState[zz], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, ax && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const xx = this.props[np];
        if (!this._storesIdentityInCookie || !hg(xx) || "string" != typeof xx.r) return;
        const px = fz(xx.r),
          gx = "string" == typeof xx.u ? fz(xx.u) : xx.u;
        px === xx.r && gx === xx.u || this._setProp(np, dP(dP({}, xx), {}, {
          r: px,
          u: gx
        }))
      }
      set_disabled(xx) {
        this._disabled = xx, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(xx) {
        xx !== this._cross_subdomain && (this._cross_subdomain = xx, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(xx) {
        xx !== this._secure && (this._secure = xx, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(xx, px) {
        const gx = this.props.__timers || {};
        gx[xx] = px, this._setProp(yx, gx), this.save()
      }
      remove_event_timer(xx) {
        const px = this.props.__timers || {},
          gx = px[xx];
        return og(gx) || (delete px[xx], this._setProp(yx, px), this.save()), gx
      }
      get_property(xx) {
        return this.props[xx]
      }
      set_property(xx, px) {
        this._setProp(xx, px), this.save()
      }
      _setProp(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Zx;
        const Px = this.props[xx];
        this.props[xx] = px, gx && ("distinct_id" !== xx && "$user_state" !== xx || Px === px || (this._localIdentityChangePending = !0), wz(xx) && !Nz(Px, px) && this._metaIdentifierChangePending.add(xx), this._markPendingCrossTabFeatureFlagChanges(xx, Px, px), (null === (Zx = yf(xx)) || void 0 === Zx ? void 0 : Zx.volatile) || this._markGroupDirty(xx))
      }
      _deleteProp(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[xx], px && (sz(xx) && this._setCrossTabFeatureFlagChangesPending(xx, !0), wz(xx) && this._metaIdentifierChangePending.add(xx), this._markGroupDirty(xx))
      }
      _markGroupDirty(xx) {
        var px;
        const gx = null === (px = yf(xx)) || void 0 === px ? void 0 : px.storageGroup;
        gx && (this._slotWriteState(gx).AN = !0)
      }
      _slotWriteState(xx) {
        return this._slotState[xx] || (this._slotState[xx] = {})
      }
    };
    const vz = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      dz = "events",
      Yz = "cancelEvents",
      qz = "popover",
      hz = "api",
      nz = "widget",
      oz = "survey shown",
      Lz = "survey dismissed",
      Tz = "survey sent",
      Cz = "$survey_id",
      Hz = "$survey_iteration",
      Bz = "$survey_last_seen_date",
      ez = "popover",
      Xz = "inline";

    function yz(xx) {
      let px = !0;
      return {
        dispose() {
          if (px) {
            px = !1;
            const gx = xx();
            gx && qg(gx.then) && gx.then(void 0, (() => {}))
          }
        }
      }
    }
    const Dz = "product tour shown",
      Jz = "$product_tour_last_seen_date",
      Qz = "$product_tour_type",
      Kz = Wb("[RateLimiter]");
    var Wz = class {
      constructor(xx) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = xx => {
          const px = xx.text;
          if (px && px.length) try {
            (JSON.parse(px).quota_limited || []).forEach((xx => {
              Kz.info(`${xx||"events"} is quota limited.`), this.serverLimits[xx] = (new Date).getTime() + 6e4
            }))
          } catch (xx) {
            return void Kz.warn(`could not rate limit - continuing. Error: "${null==xx?void 0:xx.message}"`, {
              text: px
            })
          }
        }, this.instance = xx, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var xx;
        return (null === (xx = this.instance.config.rate_limiting) || void 0 === xx ? void 0 : xx.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var xx;
        return Math.max((null === (xx = this.instance.config.rate_limiting) || void 0 === xx ? void 0 : xx.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var px, gx, Zx;
        const {
          captureEventsBurstLimit: Px,
          captureEventsPerSecond: Ux
        } = this, bx = (new Date).getTime(), Fx = null !== (px = null === (gx = this.instance.persistence) || void 0 === gx ? void 0 : gx.get_property("$capture_rate_limit")) && void 0 !== px ? px : {
          tokens: Px,
          last: bx
        };
        Fx.tokens += (bx - Fx.last) / 1e3 * Ux, Fx.last = bx, Fx.tokens > Px && (Fx.tokens = Px);
        const fx = 1 > Fx.tokens;
        if (fx || xx || (Fx.tokens = Math.max(0, Fx.tokens - 1)), fx && !xx) {
          const xx = (Bg(Fx.dropped) ? Fx.dropped : 0) + 1;
          Fx.dropped = xx, !this.lastEventRateLimited && this._captureWarning(xx) && (Fx.dropped = 0)
        }
        return this.lastEventRateLimited = fx, null === (Zx = this.instance.persistence) || void 0 === Zx || Zx.set_property("$capture_rate_limit", Fx), {
          isRateLimited: fx,
          remainingTokens: Fx.tokens
        }
      }
      _isPropertyAllowed(xx) {
        const px = this.instance.config.property_denylist;
        return !Yg(px) || !px.includes(xx)
      }
      _triggeringPage() {
        var xx;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == pg ? void 0 : pg.pathname)) return `${null!==(xx=pg.origin)&&void 0!==xx?xx:""}${pg.pathname}`
      }
      _captureWarning(xx) {
        var px, gx;
        const {
          captureEventsBurstLimit: Zx,
          captureEventsPerSecond: Px
        } = this, Ux = this._triggeringPage(), bx = this._isPropertyAllowed("$session_id") ? null === (px = (gx = this.instance).get_session_id) || void 0 === px ? void 0 : px.call(gx) : void 0, Fx = [`${xx} event(s) dropped since the last warning`, Ux ? `triggered on ${Ux}` : void 0, bx ? `session ${bx}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Fx}. Config is set to ${Px} events per second and ${Zx} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(xx) {
        const px = this.serverLimits[xx || "events"] || !1;
        return !1 !== px && (new Date).getTime() < px
      }
    };
    const tz = Wb("[RemoteConfig]");
    var Oz = class {
      constructor(xx) {
        this._instance = xx
      }
      get remoteConfig() {
        var xx;
        return null === (xx = fg._POSTHOG_REMOTE_CONFIG) || void 0 === xx || null === (xx = xx[this._instance.config.token]) || void 0 === xx ? void 0 : xx.config
      }
      _loadRemoteConfigJs(xx) {
        var px, gx, Zx;
        (null === (px = fg.__PosthogExtensions__) || void 0 === px ? void 0 : px.loadExternalDependency) ? null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (Zx = gx.loadExternalDependency) || void 0 === Zx || Zx.call(gx, this._instance, "remote-config", (() => xx(this.remoteConfig))): xx()
      }
      _loadRemoteConfigJSON(xx) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: xx
        })
      }
      load() {
        try {
          if (this.remoteConfig) return tz.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void tz.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((xx => {
            if (!xx) return tz.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((xx => {
              this._onRemoteConfig(xx.json, xx)
            }));
            this._onRemoteConfig(xx)
          }))
        } catch (Zx) {
          tz.error("Error loading remote config", Zx), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(xx, px) {
        !xx && px && (0 === px.statusCode ? px.error || tz.warn("Failed to fetch remote config from PostHog.") : tz.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(xx ? {
            ok: !0,
            config: xx
          } : {
            ok: !1
          })
        } catch (xx) {
          tz.error("Error applying remote config", xx)
        }
        if (!1 !== (null == xx ? void 0 : xx.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var gx;
          null === (gx = this._instance.featureFlags) || void 0 === gx || gx.ensureFlagsLoaded()
        } catch (xx) {
          tz.error("Error loading feature flags", xx)
        }
      }
    };
    var Vz = Uint8Array,
      Mz = Uint16Array,
      Gz = Uint32Array,
      Sz = new Vz([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      uz = new Vz([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      iz = new Vz([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      rz = function(xx, px) {
        for (var gx = new Mz(31), Zx = 0; 31 > Zx; ++Zx) gx[Zx] = px += 1 << xx[Zx - 1];
        var Px = new Gz(gx[30]);
        for (Zx = 1; 30 > Zx; ++Zx)
          for (var Ux = gx[Zx]; gx[Zx + 1] > Ux; ++Ux) Px[Ux] = Ux - gx[Zx] << 5 | Zx;
        return [gx, Px]
      },
      mz = rz(Sz, 2),
      Ez = mz[1];
    mz[0][28] = 258, Ez[258] = 28;
    for (var jz = rz(uz, 0)[1], Rz = new Mz(32768), Az = 0; 32768 > Az; ++Az) {
      var xk = (43690 & Az) >>> 1 | (21845 & Az) << 1;
      Rz[Az] = ((65280 & (xk = (61680 & (xk = (52428 & xk) >>> 2 | (13107 & xk) << 2)) >>> 4 | (3855 & xk) << 4)) >>> 8 | (255 & xk) << 8) >>> 1
    }
    var pk = function(xx, px, gx) {
        for (var Zx = xx.length, Px = 0, Ux = new Mz(px); Zx > Px; ++Px) ++Ux[xx[Px] - 1];
        var bx, Fx = new Mz(px);
        for (Px = 0; px > Px; ++Px) Fx[Px] = Fx[Px - 1] + Ux[Px - 1] << 1;
        if (gx) {
          bx = new Mz(1 << px);
          var fx = 15 - px;
          for (Px = 0; Zx > Px; ++Px)
            if (xx[Px])
              for (var zx = Px << 4 | xx[Px], kx = px - xx[Px], sx = Fx[xx[Px] - 1]++ << kx, ax = sx | (1 << kx) - 1; ax >= sx; ++sx) bx[Rz[sx] >>> fx] = zx
        } else
          for (bx = new Mz(Zx), Px = 0; Zx > Px; ++Px) bx[Px] = Rz[Fx[xx[Px] - 1]++] >>> 15 - xx[Px];
        return bx
      },
      gk = new Vz(288);
    for (Az = 0; 144 > Az; ++Az) gk[Az] = 8;
    for (Az = 144; 256 > Az; ++Az) gk[Az] = 9;
    for (Az = 256; 280 > Az; ++Az) gk[Az] = 7;
    for (Az = 280; 288 > Az; ++Az) gk[Az] = 8;
    var Zk = new Vz(32);
    for (Az = 0; 32 > Az; ++Az) Zk[Az] = 5;
    var Pk = pk(gk, 9, 0),
      Uk = pk(Zk, 5, 0),
      bk = function(xx) {
        return (xx / 8 | 0) + (7 & xx && 1)
      },
      Fk = function(xx, px, gx) {
        (null == px || 0 > px) && (px = 0), (null == gx || gx > xx.length) && (gx = xx.length);
        var Zx = new(xx instanceof Mz ? Mz : xx instanceof Gz ? Gz : Vz)(gx - px);
        return Zx.set(xx.subarray(px, gx)), Zx
      },
      fk = function(xx, px, gx) {
        var Zx = px / 8 | 0;
        xx[Zx] |= gx <<= 7 & px, xx[Zx + 1] |= gx >>> 8
      },
      zk = function(xx, px, gx) {
        var Zx = px / 8 | 0;
        xx[Zx] |= gx <<= 7 & px, xx[Zx + 1] |= gx >>> 8, xx[Zx + 2] |= gx >>> 16
      },
      kk = function(xx, px) {
        for (var gx = [], Zx = 0; xx.length > Zx; ++Zx) xx[Zx] && gx.push({
          s: Zx,
          f: xx[Zx]
        });
        var Px = gx.length,
          Ux = gx.slice();
        if (!Px) return [new Vz(0), 0];
        if (1 == Px) {
          var bx = new Vz(gx[0].s + 1);
          return bx[gx[0].s] = 1, [bx, 1]
        }
        gx.sort((function(xx, px) {
          return xx.f - px.f
        })), gx.push({
          s: -1,
          f: 25001
        });
        var Fx = gx[0],
          fx = gx[1],
          zx = 0,
          kx = 1,
          sx = 2;
        for (gx[0] = {
            s: -1,
            f: Fx.f + fx.f,
            l: Fx,
            r: fx
          }; kx != Px - 1;) Fx = gx[gx[sx].f > gx[zx].f ? zx++ : sx++], fx = gx[zx != kx && gx[sx].f > gx[zx].f ? zx++ : sx++], gx[kx++] = {
          s: -1,
          f: Fx.f + fx.f,
          l: Fx,
          r: fx
        };
        var ax = Ux[0].s;
        for (Zx = 1; Px > Zx; ++Zx) Ux[Zx].s > ax && (ax = Ux[Zx].s);
        var wx = new Mz(ax + 1),
          Nx = sk(gx[kx - 1], wx, 0);
        if (Nx > px) {
          Zx = 0;
          var lx = 0,
            Ix = Nx - px,
            cx = 1 << Ix;
          for (Ux.sort((function(xx, px) {
              return wx[px.s] - wx[xx.s] || xx.f - px.f
            })); Px > Zx; ++Zx) {
            var vx = Ux[Zx].s;
            if (px >= wx[vx]) break;
            lx += cx - (1 << Nx - wx[vx]), wx[vx] = px
          }
          for (lx >>>= Ix; lx > 0;) {
            var dx = Ux[Zx].s;
            px > wx[dx] ? lx -= 1 << px - wx[dx]++ - 1 : ++Zx
          }
          for (; Zx >= 0 && lx; --Zx) {
            var Yx = Ux[Zx].s;
            wx[Yx] == px && (--wx[Yx], ++lx)
          }
          Nx = px
        }
        return [new Vz(wx), Nx]
      },
      sk = function(xx, px, gx) {
        return -1 == xx.s ? Math.max(sk(xx.l, px, gx + 1), sk(xx.r, px, gx + 1)) : px[xx.s] = gx
      },
      ak = function(xx) {
        for (var px = xx.length; px && !xx[--px];);
        for (var gx = new Mz(++px), Zx = 0, Px = xx[0], Ux = 1, bx = function(xx) {
            gx[Zx++] = xx
          }, Fx = 1; px >= Fx; ++Fx)
          if (xx[Fx] == Px && Fx != px) ++Ux;
          else {
            if (!Px && Ux > 2) {
              for (; Ux > 138; Ux -= 138) bx(32754);
              Ux > 2 && (bx(Ux > 10 ? Ux - 11 << 5 | 28690 : Ux - 3 << 5 | 12305), Ux = 0)
            } else if (Ux > 3) {
              for (bx(Px), --Ux; Ux > 6; Ux -= 6) bx(8304);
              Ux > 2 && (bx(Ux - 3 << 5 | 8208), Ux = 0)
            }
            for (; Ux--;) bx(Px);
            Ux = 1, Px = xx[Fx]
          } return [gx.subarray(0, Zx), px]
      },
      wk = function(xx, px) {
        for (var gx = 0, Zx = 0; px.length > Zx; ++Zx) gx += xx[Zx] * px[Zx];
        return gx
      },
      Nk = function(xx, px, gx) {
        var Zx = gx.length,
          Px = bk(px + 2);
        xx[Px] = 255 & Zx, xx[Px + 1] = Zx >>> 8, xx[Px + 2] = 255 ^ xx[Px], xx[Px + 3] = 255 ^ xx[Px + 1];
        for (var Ux = 0; Zx > Ux; ++Ux) xx[Px + Ux + 4] = gx[Ux];
        return 8 * (Px + 4 + Zx)
      },
      lk = function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        fk(px, kx++, gx), ++Px[256];
        for (var sx = kk(Px, 15), ax = sx[0], wx = sx[1], Nx = kk(Ux, 15), lx = Nx[0], Ix = Nx[1], cx = ak(ax), vx = cx[0], dx = cx[1], Yx = ak(lx), qx = Yx[0], hx = Yx[1], nx = new Mz(19), ox = 0; vx.length > ox; ++ox) nx[31 & vx[ox]]++;
        for (ox = 0; qx.length > ox; ++ox) nx[31 & qx[ox]]++;
        for (var Lx = kk(nx, 7), Tx = Lx[0], Cx = Lx[1], Hx = 19; Hx > 4 && !Tx[iz[Hx - 1]]; --Hx);
        var Bx, ex, Xx, yx, Dx = zx + 5 << 3,
          Jx = wk(Px, gk) + wk(Ux, Zk) + bx,
          Qx = wk(Px, ax) + wk(Ux, lx) + bx + 14 + 3 * Hx + wk(nx, Tx) + (2 * nx[16] + 3 * nx[17] + 7 * nx[18]);
        if (Jx >= Dx && Qx >= Dx) return Nk(px, kx, xx.subarray(fx, fx + zx));
        if (fk(px, kx, 1 + (Jx > Qx)), kx += 2, Jx > Qx) {
          Bx = pk(ax, wx, 0), ex = ax, Xx = pk(lx, Ix, 0), yx = lx;
          var Kx = pk(Tx, Cx, 0);
          for (fk(px, kx, dx - 257), fk(px, kx + 5, hx - 1), fk(px, kx + 10, Hx - 4), kx += 14, ox = 0; Hx > ox; ++ox) fk(px, kx + 3 * ox, Tx[iz[ox]]);
          kx += 3 * Hx;
          for (var Wx = [vx, qx], tx = 0; 2 > tx; ++tx) {
            var Ox = Wx[tx];
            for (ox = 0; Ox.length > ox; ++ox) fk(px, kx, Kx[Vx = 31 & Ox[ox]]), kx += Tx[Vx], Vx > 15 && (fk(px, kx, Ox[ox] >>> 5 & 127), kx += Ox[ox] >>> 12)
          }
        } else Bx = Pk, ex = gk, Xx = Uk, yx = Zk;
        for (ox = 0; Fx > ox; ++ox)
          if (Zx[ox] > 255) {
            var Vx;
            zk(px, kx, Bx[257 + (Vx = Zx[ox] >>> 18 & 31)]), kx += ex[Vx + 257], Vx > 7 && (fk(px, kx, Zx[ox] >>> 23 & 31), kx += Sz[Vx]);
            var Mx = 31 & Zx[ox];
            zk(px, kx, Xx[Mx]), kx += yx[Mx], Mx > 3 && (zk(px, kx, Zx[ox] >>> 5 & 8191), kx += uz[Mx])
          } else zk(px, kx, Bx[Zx[ox]]), kx += ex[Zx[ox]];
        return zk(px, kx, Bx[256]), kx + ex[256]
      },
      Ik = new Gz([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      ck = (new Vz(0), function() {
        for (var xx = new Gz(256), px = 0; 256 > px; ++px) {
          for (var gx = px, Zx = 9; --Zx;) gx = (1 & gx && 3988292384) ^ gx >>> 1;
          xx[px] = gx
        }
        return xx
      }()),
      vk = function(xx, px, gx) {
        for (; gx; ++px) xx[px] = gx, gx >>>= 8
      };
    const dk = !!Zg || !!gg,
      Yk = new WeakMap,
      qk = "text/plain";
    let hk = 0,
      nk = !1;
    const Lk = (xx, px) => {
        const [gx, Zx] = xx.split("#"), [Px, Ux] = gx.split("?");
        if (!Ux) return xx;
        const bx = Ux.split("&").filter((xx => xx.split("=")[0] !== px)).join("&");
        return `${Px}${bx?`?${bx}`:""}${Zx?`#${Zx}`:""}`
      },
      Tk = function(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Zx;
        const [Px, Ux] = xx.split("?"), bx = dP({}, px), Fx = null !== (Zx = null == Ux ? void 0 : Ux.split("&").map((xx => {
          var px;
          const [Zx, Px] = xx.split("="), Ux = gx && null !== (px = bx[Zx]) && void 0 !== px ? px : Px;
          return delete bx[Zx], `${Zx}=${Ux}`
        }))) && void 0 !== Zx ? Zx : [], fx = function(xx) {
          let px, gx, Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Px = [];
          return Ob(xx, (function(xx, Zx) {
            og(xx) || og(Zx) || "undefined" === Zx || (px = encodeURIComponent((xx => xx instanceof File)(xx) ? xx.name : xx.toString()), gx = encodeURIComponent(Zx), Px[Px.length] = gx + "=" + px)
          })), Px.join(Zx)
        }(bx);
        return fx && Fx.push(fx), Fx.length > 0 ? `${Px}?${Fx.join("&")}` : Px
      },
      Ck = xx => {
        if (xx._encodedBody) return xx._encodedBody;
        const {
          data: px,
          compression: gx
        } = xx;
        if (!px) return;
        if (gx === vz.GZipJS) {
          const xx = function(xx, px) {
            void 0 === px && (px = {});
            var gx = function() {
                var xx = 4294967295;
                return {
                  p(px) {
                    for (var gx = xx, Zx = 0; px.length > Zx; ++Zx) gx = ck[255 & gx ^ px[Zx]] ^ gx >>> 8;
                    xx = gx
                  },
                  d: () => 4294967295 ^ xx
                }
              }(),
              Zx = xx.length;
            gx.p(xx);
            var Px, Ux, bx, Fx, fx = (Fx = 10 + ((Px = px).filename && Px.filename.length + 1 || 0), function(xx, px, gx, Zx, Px, Ux) {
                var bx = xx.length,
                  Fx = new Vz(Zx + bx + 5 * (1 + Math.floor(bx / 7e3)) + 8),
                  fx = Fx.subarray(Zx, Fx.length - 8),
                  zx = 0;
                if (!px || 8 > bx)
                  for (var kx = 0; bx >= kx; kx += 65535) {
                    var sx = kx + 65535;
                    bx > sx ? zx = Nk(fx, zx, xx.subarray(kx, sx)) : (fx[kx] = Ux, zx = Nk(fx, zx, xx.subarray(kx, bx)))
                  } else {
                    for (var ax = Ik[px - 1], wx = ax >>> 13, Nx = 8191 & ax, lx = (1 << gx) - 1, Ix = new Mz(32768), cx = new Mz(lx + 1), vx = Math.ceil(gx / 3), dx = 2 * vx, Yx = function(px) {
                        return (xx[px] ^ xx[px + 1] << vx ^ xx[px + 2] << dx) & lx
                      }, qx = new Gz(25e3), hx = new Mz(288), nx = new Mz(32), ox = 0, Lx = 0, Tx = (kx = 0, 0), Cx = 0, Hx = 0; bx > kx; ++kx) {
                      var Bx = Yx(kx),
                        ex = 32767 & kx,
                        Xx = cx[Bx];
                      if (Ix[ex] = Xx, cx[Bx] = ex, kx >= Cx) {
                        var yx = bx - kx;
                        if ((ox > 7e3 || Tx > 24576) && yx > 423) {
                          zx = lk(xx, fx, 0, qx, hx, nx, Lx, Tx, Hx, kx - Hx, zx), Tx = ox = Lx = 0, Hx = kx;
                          for (var Dx = 0; 286 > Dx; ++Dx) hx[Dx] = 0;
                          for (Dx = 0; 30 > Dx; ++Dx) nx[Dx] = 0
                        }
                        var Jx = 2,
                          Qx = 0,
                          Kx = Nx,
                          Wx = ex - Xx & 32767;
                        if (yx > 2 && Bx == Yx(kx - Wx))
                          for (var tx = Math.min(wx, yx) - 1, Ox = Math.min(32767, kx), Vx = Math.min(258, yx); Ox >= Wx && --Kx && ex != Xx;) {
                            if (xx[kx + Jx] == xx[kx + Jx - Wx]) {
                              for (var Mx = 0; Vx > Mx && xx[kx + Mx] == xx[kx + Mx - Wx]; ++Mx);
                              if (Mx > Jx) {
                                if (Jx = Mx, Qx = Wx, Mx > tx) break;
                                var Gx = Math.min(Wx, Mx - 2),
                                  Sx = 0;
                                for (Dx = 0; Gx > Dx; ++Dx) {
                                  var ux = kx - Wx + Dx + 32768 & 32767,
                                    ix = ux - Ix[ux] + 32768 & 32767;
                                  ix > Sx && (Sx = ix, Xx = ux)
                                }
                              }
                            }
                            Wx += (ex = Xx) - (Xx = Ix[ex]) + 32768 & 32767
                          }
                        if (Qx) {
                          qx[Tx++] = 268435456 | Ez[Jx] << 18 | jz[Qx];
                          var rx = 31 & Ez[Jx],
                            mx = 31 & jz[Qx];
                          Lx += Sz[rx] + uz[mx], ++hx[257 + rx], ++nx[mx], Cx = kx + Jx, ++ox
                        } else qx[Tx++] = xx[kx], ++hx[xx[kx]]
                      }
                    }
                    zx = lk(xx, fx, Ux, qx, hx, nx, Lx, Tx, Hx, kx - Hx, zx)
                  }
                return Fk(Fx, 0, Zx + bk(zx) + 8)
              }(Ux = xx, null == (bx = px).level ? 6 : bx.level, null == bx.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ux.length)))) : 12 + bx.mem, Fx, 0, !0)),
              zx = fx.length;
            return function(xx, px) {
              var gx = px.filename;
              if (xx[0] = 31, xx[1] = 139, xx[2] = 8, xx[8] = 2 > px.level ? 4 : 9 == px.level ? 2 : 0, xx[9] = 3, 0 != px.mtime && vk(xx, 4, Math.floor(new Date(px.mtime || Date.now()) / 1e3)), gx) {
                xx[3] = 8;
                for (var Zx = 0; gx.length >= Zx; ++Zx) xx[Zx + 10] = gx.charCodeAt(Zx)
              }
            }(fx, px), vk(fx, zx - 8, gx.d()), vk(fx, zx - 4, Zx), fx
          }(function(xx) {
            var px = xx.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(xx);
            for (var gx = new Vz(xx.length + (xx.length >>> 1)), Zx = 0, Px = function(xx) {
                gx[Zx++] = xx
              }, Ux = 0; px > Ux; ++Ux) {
              if (Zx + 5 > gx.length) {
                var bx = new Vz(Zx + 8 + (px - Ux << 1));
                bx.set(gx), gx = bx
              }
              var Fx = xx.charCodeAt(Ux);
              128 > Fx ? Px(Fx) : 2048 > Fx ? (Px(192 | Fx >>> 6), Px(128 | 63 & Fx)) : Fx > 55295 && 57344 > Fx ? (Px(240 | (Fx = 65536 + (1047552 & Fx) | 1023 & xx.charCodeAt(++Ux)) >>> 18), Px(128 | Fx >>> 12 & 63), Px(128 | Fx >>> 6 & 63), Px(128 | 63 & Fx)) : (Px(224 | Fx >>> 12), Px(128 | Fx >>> 6 & 63), Px(128 | 63 & Fx))
            }
            return Fk(gx, 0, Zx)
          }(Wf(px)), {
            mtime: 0
          });
          return {
            contentType: qk,
            body: xx.buffer.slice(xx.byteOffset, xx.byteOffset + xx.byteLength),
            estimatedSize: xx.byteLength
          }
        }
        if (gx === vz.Base64) {
          const xx = function(xx) {
              return xx ? btoa(encodeURIComponent(xx).replace(/%([0-9A-F]{2})/g, ((xx, px) => String.fromCharCode(parseInt(px, 16))))) : xx
            }(Wf(px)),
            gx = (xx => "data=" + encodeURIComponent("string" == typeof xx ? xx : Wf(xx)))(xx);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: gx,
            estimatedSize: new Blob([gx]).size
          }
        }
        const Zx = Wf(px);
        return {
          contentType: "application/json",
          body: Zx,
          estimatedSize: new Blob([Zx]).size
        }
      },
      Hk = xx => {
        const px = () => "sendBeacon" === xx.transport ? {
          url: Tk(xx.url, {
            compression: vz.Base64
          }),
          encodedBody: Ck(dP(dP({}, xx), {}, {
            compression: vz.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Lk(xx.url, "compression"),
          encodedBody: Ck(dP(dP({}, xx), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let gx;
        try {
          gx = Ck(xx)
        } catch (gx) {
          if (dU(xx.compression, Of(xx.url, "compression"))) return Kb.error("Failed to gzip request body, sending uncompressed payload", gx), px();
          throw gx
        }
        return gx && dU(xx.compression, Of(xx.url, "compression")) && !((Zx = gx.body) instanceof ArrayBuffer ? vU(new Uint8Array(Zx)) : ArrayBuffer.isView(Zx) && vU(new Uint8Array(Zx.buffer, Zx.byteOffset, Zx.byteLength))) ? (nk = !0, px()) : {
          url: xx.url,
          encodedBody: gx
        };
        var Zx
      },
      Bk = xx => {
        try {
          return Hk(xx)
        } catch (Ux) {
          var px;
          return Kb.error(Ux), void(null === (px = xx.callback) || void 0 === px || px.call(xx, {
            statusCode: 0,
            error: Ux
          }))
        }
      },
      ek = function() {
        var xx = Sg((function*(xx) {
          const px = yield function(xx) {
            return LU.apply(this, arguments)
          }(Wf(xx.data), Ux.DEBUG, {
            rethrow: !0
          });
          if (!px) return xx;
          const gx = yield px.arrayBuffer();
          return dP(dP({}, xx), {}, {
            _encodedBody: {
              contentType: qk,
              body: gx,
              estimatedSize: gx.byteLength
            }
          })
        }));
        return function(px) {
          return xx.apply(this, arguments)
        }
      }(),
      Xk = /Failed to fetch|NetworkError|Load failed/i,
      yk = xx => "TypeError" === (null == xx ? void 0 : xx.name) && Xk.test((null == xx ? void 0 : xx.message) || ""),
      Dk = xx => {
        try {
          const px = function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof xx || !xx) return;
            const gx = xx.trim(),
              Zx = /^\d+\s*,/.test(gx) ? gx.slice(0, gx.indexOf(",")).trim() : gx;
            if (/^\d+$/.test(Zx)) {
              const xx = 1e3 * Math.min(Number(Zx), 300);
              return xx > 0 ? xx : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Zx)) return;
            const Px = /^\w{3} \w{3} /.test(Zx) ? Zx + " GMT" : Zx,
              Ux = Date.parse(Px) - px;
            return Number.isFinite(Ux) && Ux > 0 ? Math.min(Ux, bP) : void 0
          }(xx());
          return og(px) ? void 0 : Math.min(px, 3e4)
        } catch (xx) {
          return
        }
      },
      Jk = xx => {
        const px = Bk(xx);
        if (!px) return;
        const gx = new Zg;
        Yk.set(gx, !0);
        const {
          url: Zx,
          encodedBody: Px
        } = px;
        gx.open(xx.method || "GET", Zx, !0);
        const {
          contentType: Ux,
          body: bx
        } = null != Px ? Px : {};
        Ob(xx.headers, (function(xx, px) {
          gx.setRequestHeader(px, xx)
        })), Ux && gx.setRequestHeader("Content-Type", Ux), xx.timeout && (gx.timeout = xx.timeout), gx.onreadystatechange = () => {
          if (4 === gx.readyState) {
            var px;
            const Zx = {
              statusCode: gx.status,
              text: gx.responseText
            };
            if (200 === gx.status) try {
              Zx.json = JSON.parse(gx.responseText)
            } catch (xx) {}
            null === (px = xx.callback) || void 0 === px || px.call(xx, Zx, Dk((() => gx.getResponseHeader("Retry-After"))))
          }
        }, gx.send(bx)
      },
      Qk = xx => {
        const px = Bk(xx);
        if (!px) return;
        const {
          url: gx,
          encodedBody: Zx
        } = px, {
          contentType: Px,
          body: Ux,
          estimatedSize: bx
        } = null != Zx ? Zx : {}, Fx = new Headers;
        Ob(xx.headers, (function(xx, px) {
          Fx.append(px, xx)
        })), Px && Fx.append("Content-Type", Px);
        let fx = null,
          zx = !1;
        if (Pg) {
          const px = new Pg;
          fx = {
            signal: px.signal,
            timeout: setTimeout((() => {
              zx = !0;
              try {
                px.abort(kP("AbortError", "PostHog request timed out" + ((gx = xx.timeout) ? ` after ${gx}ms` : "")))
              } catch (xx) {
                sx(xx)
              }
              var gx
            }), xx.timeout)
          }
        }
        let kx = !1;
        const sx = px => {
          var gx;
          kx || (kx = !0, zx && "AbortError" === (null == px ? void 0 : px.name) || yk(px) ? Kb.warn(px) : Kb.error(px), null === (gx = xx.callback) || void 0 === gx || gx.call(xx, {
            statusCode: 0,
            error: px
          }))
        };
        let ax = 0;
        const wx = () => {
          hk -= ax, ax = 0, fx && clearTimeout(fx.timeout)
        };
        try {
          const px = dP({
              method: (null == xx ? void 0 : xx.method) || "GET",
              headers: Fx,
              referrerPolicy: "strict-origin",
              body: Ux,
              signal: null == fx ? void 0 : fx.signal
            }, xx.fetchOptions),
            Zx = null != bx ? bx : og(Ux) ? 0 : void 0;
          px.keepalive = "POST" === px.method && !xx._keepaliveDisabled && !1 !== px.keepalive && px.body === Ux && !og(Zx) && Zx >= 0 && 52428.8 > hk + Zx, px.keepalive && (ax = Zx, hk += ax), gg(gx, px).then((px => px.text().then((gx => {
            var Zx;
            if (kx) return;
            const Px = {
              statusCode: px.status,
              text: gx
            };
            if (200 === px.status) try {
              Px.json = JSON.parse(gx)
            } catch (xx) {
              Kb.error(xx)
            }
            kx = !0, wx(), null === (Zx = xx.callback) || void 0 === Zx || Zx.call(xx, Px, Dk((() => px.headers.get("Retry-After"))))
          })))).catch((xx => {
            wx(), sx(xx)
          })).finally(wx)
        } catch (xx) {
          wx(), sx(xx)
        }
      },
      Kk = xx => {
        try {
          var px;
          const {
            url: gx,
            encodedBody: Zx
          } = Hk(xx), {
            contentType: Px,
            body: Ux,
            estimatedSize: bx
          } = null != Zx ? Zx : {};
          if (!Ux) return;
          const Fx = Ux instanceof Blob ? Ux : new Blob([Ux], {
            type: Px
          });
          if (Ap.sendBeacon(gx, Fx)) return;
          const fx = Yg(xx.data) ? xx.data : null === (px = xx.data) || void 0 === px ? void 0 : px.batch;
          if (Yg(fx) && fx.length > 1 && (null != bx ? bx : 0) > 16384) {
            const px = Math.ceil(fx.length / 2),
              gx = px => Yg(xx.data) ? px : dP(dP({}, xx.data), {}, {
                batch: px
              });
            return Kk(dP(dP({}, xx), {}, {
              data: gx(fx.slice(0, px))
            })), void Kk(dP(dP({}, xx), {}, {
              data: gx(fx.slice(px))
            }))
          }
          Kb.warn(`Beacon of ~${null!=bx?bx:0} bytes was rejected by the browser, falling back to ${gg?"fetch":"XHR"}`), gg ? Qk(dP(dP({}, xx), {}, {
            _keepaliveDisabled: !0
          })) : Jk(xx)
        } catch (xx) {
          Kb.warn("Beacon send failed", xx)
        }
      },
      Wk = (xx, px, gx, Zx) => {
        const Px = "query" === Zx ? "POST" === px ? "sent_at" : "_" : void 0;
        return Tk(gx === vz.GZipJS ? Lk(xx, "compression") : xx, dP(dP({}, Px ? {
          [Px]: Date.now().toString()
        } : {}), gx === vz.GZipJS ? {} : {
          compression: gx
        }))
      },
      tk = (() => {
        const xx = [];
        return gg && xx.push({
          transport: "fetch",
          method: Qk
        }), Zg && xx.push({
          transport: "XHR",
          method: Jk
        }), (null == Ap ? void 0 : Ap.sendBeacon) && xx.push({
          transport: "sendBeacon",
          method: Kk
        }), xx
      })();
    let Ok = !dk && -1 === (null == bg ? void 0 : bg.indexOf("MSIE")) && -1 === (null == bg ? void 0 : bg.indexOf("Mozilla"));

    function Vk(xx, px, gx) {
      var Zx, Px, Ux;
      gx && (px = dP(dP({}, px), {}, {
        callback: xx => gx(xx)
      })), xx.__loaded ? Ok ? xx.__request_queue.push(px) : xx.rateLimiter.isServerRateLimited(px.batchKey) ? px.fireCallbackOnDrop && (null === (Px = px.callback) || void 0 === Px || Px.call(px, {
        statusCode: 429
      })) : (px.transport = px.transport || xx.config.api_transport, px.headers = dP(dP({}, xx.config.request_headers), px.headers), px.compression = "best-available" === px.compression ? null !== (Zx = xx.compression) && void 0 !== Zx ? Zx : px.compressionFallback : px.compression, (og(xx.config.disable_beacon) ? xx.config.__preview_disable_beacon : xx.config.disable_beacon) && (px.disableTransport = ["sendBeacon"]), px.fetchOptions = px.fetchOptions || xx.config.fetch_options, ((xx, px) => {
        var gx, Zx, Px;
        const Ux = dP(dP({}, xx), {}, {
          callback: null != px ? px : px => {
            var gx;
            return null === (gx = xx.callback) || void 0 === gx ? void 0 : gx.call(xx, px)
          }
        });
        Ux.timeout = Ux.timeout || 6e4;
        const bx = null !== (gx = Ux.transport) && void 0 !== gx ? gx : "fetch";
        "sendBeacon" === bx && og(Ux.compression) && Ux.data && (Ux.compression = vz.Base64), "POST" === Ux.method && Ux.data && ("capture-body" === Ux.timestampMode ? Ux.data = (xx => {
          var px, gx;
          const Zx = (Yg(xx) ? xx : [xx]).map((xx => dP(dP({}, xx), xx.timestamp instanceof Date && !isNaN(xx.timestamp.getTime()) ? {
              timestamp: xx.timestamp.toISOString()
            } : {}))),
            Px = Zx[0];
          return {
            api_key: null !== (px = null == Px || null === (gx = Px.properties) || void 0 === gx ? void 0 : gx.token) && void 0 !== px ? px : null == Px ? void 0 : Px.token,
            batch: Zx,
            sent_at: (new Date).toISOString()
          }
        })(Ux.data) : "body" === Ux.timestampMode && (Ux.data = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Yg(xx) ? xx.map((xx => dP(dP({}, xx), {}, {
            sent_at: px
          }))) : dP(dP({}, xx), {}, {
            sent_at: px
          })
        }(Ux.data))), Ux.url = Wk(Ux.url, Ux.method, Ux.compression, Ux.timestampMode);
        const Fx = tk.filter((xx => !Ux.disableTransport || !xx.transport || !Ux.disableTransport.includes(xx.transport))),
          fx = null !== (Zx = null === (Px = function(xx, px) {
            for (let gx = 0; xx.length > gx; gx++)
              if (px(xx[gx])) return xx[gx]
          }(Fx, (xx => xx.transport === bx))) || void 0 === Px ? void 0 : Px.method) && void 0 !== Zx ? Zx : Fx[0].method;
        if (!fx) throw new Error("No available transport method");
        const zx = xx => {
          try {
            fx(xx)
          } catch (xx) {
            var px;
            yk(xx) ? Kb.warn(xx) : Kb.error(xx), null === (px = Ux.callback) || void 0 === px || px.call(Ux, {
              statusCode: 0,
              error: xx
            })
          }
        };
        "sendBeacon" !== bx && !Ux.preferSyncCompression && Ux.data && Ux.compression === vz.GZipJS && Ug && "undefined" != typeof Promise && !nk ? ek(Ux).then((xx => {
          zx(xx)
        })).catch((px => {
          if (YU(px)) return nk = !0, void zx(dP(dP({}, Ux), {}, {
            compression: void 0,
            url: Wk(xx.url, xx.method, void 0, xx.timestampMode)
          }));
          (xx => {
            if (!xx || "object" != typeof xx) return !1;
            const px = "name" in xx ? String(xx.name) : "";
            return YU(xx) || px === cU
          })(px) && (nk = !0), zx(Ux)
        })) : zx(Ux)
      })(px, ((Zx, Px) => {
        var Ux, bx, Fx;
        xx.rateLimiter.checkForLimiting(Zx), 400 > Zx.statusCode || null === (Ux = (bx = xx.config).on_request_error) || void 0 === Ux || Ux.call(bx, Zx), gx ? gx(Zx, Px) : null === (Fx = px.callback) || void 0 === Fx || Fx.call(px, Zx)
      }))) : px.fireCallbackOnDrop && (null === (Ux = px.callback) || void 0 === Ux || Ux.call(px, {
        statusCode: 0
      }))
    }
    var Mk = class {
      constructor(xx, px) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = mg((null == px ? void 0 : px.flush_interval_ms) || 3e3, 250, 5e3, Kb.createLogger("flush interval"), 3e3), this._sendRequest = xx
      }
      enqueue(xx) {
        this._queue.push(xx), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const xx = this._queue.length > 0 ? this._formatQueue() : {},
          px = Object.values(xx);
        [...px.filter((xx => 0 === xx.url.indexOf("/e"))), ...px.filter((xx => 0 !== xx.url.indexOf("/e")))].map((xx => {
          this._sendRequestSafely(dP(dP({}, xx), {}, {
            callback: void 0
          }), "sendBeacon")
        }))
      }
      enable() {
        this._isPaused = !1, this._setFlushTimeout()
      }
      _setFlushTimeout() {
        this._isPaused || (this._flushTimeout = setTimeout((() => {
          this._clearFlushTimeout(), this._flush()
        }), this._flushTimeoutMs))
      }
      _flush() {
        if (this._queue.length > 0) {
          const xx = this._formatQueue();
          for (const px in xx) this._sendRequestSafely(xx[px])
        }
      }
      _sendRequestSafely(xx, px) {
        try {
          this._sendRequest(xx, px)
        } catch (xx) {
          Kb.error(xx)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const xx = {},
          px = {};
        Ob(this._queue, (gx => {
          var Zx;
          const Px = gx,
            Ux = ((Px ? Px.batchKey : null) || Px.url) + (Px.batchGroup ? `:${Px.batchGroup}` : "");
          og(xx[Ux]) && (xx[Ux] = dP(dP({}, Px), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), px[Ux] = []), null === (Zx = xx[Ux].data) || void 0 === Zx || Zx.push(Px.data), Px.callback && px[Ux].push(Px.callback)
        }));
        for (const gx in px) {
          const Zx = px[gx];
          Zx.length && (xx[gx].callback = xx => {
            for (const px of Zx) px(xx)
          })
        }
        return this._queue = [], xx
      }
    };
    const Gk = ["retriesPerformedSoFar"];
    var Sk = class {
        constructor(xx) {
          this._instance = xx, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!og(jp) && "onLine" in jp.navigator) {
            if (this._areWeOnline = jp.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, mb(jp, "online", this._onlineListener), mb(jp, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(xx, px) {
          let {
            retriesPerformedSoFar: gx
          } = xx, Zx = TU(xx, Gk);
          eg(gx) && (Zx.url = Tk(Zx.url, {
            retry_count: gx
          })), Vk(this._instance, px ? dP(dP({}, Zx), {}, {
            transport: px
          }) : Zx, ((xx, px) => {
            var Px;
            if (200 !== xx.statusCode && (400 > xx.statusCode || xx.statusCode >= 500)) {
              if ((0 === xx.statusCode ? 3 : 10) > (null != gx ? gx : 0)) return void this._enqueue(dP({
                retriesPerformedSoFar: gx
              }, Zx), px);
              0 === xx.statusCode && Kb.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=gx?gx:0} retries.`)
            }
            null === (Px = Zx.callback) || void 0 === Px || Px.call(Zx, xx)
          }))
        }
        _enqueue(xx, px) {
          const gx = xx.retriesPerformedSoFar || 0;
          xx.retriesPerformedSoFar = gx + 1;
          const Zx = Math.max(function(xx) {
              const px = 3e3 * Math.pow(2, xx),
                gx = px / 2,
                Zx = Math.min(18e5, px),
                Px = (Math.random() - .5) * (Zx - gx);
              return Math.ceil(Zx + Px)
            }(gx), null != px ? px : 0),
            Px = Date.now() + Zx;
          this._queue.push({
            retryAt: Px,
            requestOptions: xx
          });
          let Ux = `Enqueued failed request for retry in ${Zx}`;
          navigator.onLine || (Ux += " (Browser is offline)"), Kb.warn(Ux), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const xx = Date.now(),
            px = [],
            gx = this._queue.filter((gx => xx > gx.retryAt || (px.push(gx), !1)));
          if (this._queue = px, gx.length > 0)
            for (const {
                requestOptions: Zx
              }
              of gx) this.retriableRequest(Zx)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, og(jp) || (this._onlineListener && (jp.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (jp.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: xx
            }
            of this._queue) try {
            this._instance._send_request(dP(dP({}, xx), {}, {
              callback: Yg(xx.data) ? void 0 : xx.callback,
              transport: "sendBeacon"
            }))
          } catch (Zx) {
            Kb.error(Zx)
          }
          this._queue = []
        }
      },
      uk = class {
        constructor(xx) {
          this._instance = xx, this._updateScrollData = () => {
            var xx, px, gx, Zx;
            this._context || (this._context = {});
            const Px = this.scrollElement(),
              Ux = this.scrollY(),
              bx = Px ? Math.max(0, Px.scrollHeight - Px.clientHeight) : 0,
              Fx = Ux + ((null == Px ? void 0 : Px.clientHeight) || 0),
              fx = (null == Px ? void 0 : Px.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Ux), this._context.maxScrollY = Math.max(Ux, null !== (xx = this._context.maxScrollY) && void 0 !== xx ? xx : 0), this._context.maxScrollHeight = Math.max(bx, null !== (px = this._context.maxScrollHeight) && void 0 !== px ? px : 0), this._context.lastContentY = Fx, this._context.maxContentY = Math.max(Fx, null !== (gx = this._context.maxContentY) && void 0 !== gx ? gx : 0), this._context.maxContentHeight = Math.max(fx, null !== (Zx = this._context.maxContentHeight) && void 0 !== Zx ? Zx : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const xx = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), xx
        }
        startMeasuringScrollPosition() {
          mb(jp, "scroll", this._updateScrollData, {
            capture: !0
          }), mb(jp, "scrollend", this._updateScrollData, {
            capture: !0
          }), mb(jp, "resize", this._updateScrollData)
        }
        scrollElement() {
          var xx;
          if (!this._scrollRoot) return null == jp || null === (xx = jp.document) || void 0 === xx ? void 0 : xx.documentElement;
          {
            const xx = Yg(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const gx of xx) {
              var px;
              const xx = null == jp || null === (px = jp.document) || void 0 === px ? void 0 : px.querySelector(gx);
              if (xx) return xx
            }
          }
        }
        _scrollPosition(xx) {
          var px, gx;
          const Zx = "y" === xx ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const xx = this.scrollElement();
            return xx && xx[Zx] || 0
          }
          return jp ? "y" === xx ? jp.scrollY || jp.pageYOffset || (null === (px = jp.document) || void 0 === px || null === (px = px.documentElement) || void 0 === px ? void 0 : px.scrollTop) || 0 : jp.scrollX || jp.pageXOffset || (null === (gx = jp.document) || void 0 === gx || null === (gx = gx.documentElement) || void 0 === gx ? void 0 : gx.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const ik = xx => gz(null == xx ? void 0 : xx.config.mask_personal_data_properties, null == xx ? void 0 : xx.config.custom_personal_data_properties, null == xx ? void 0 : xx.config.disable_capture_url_hashes);
    var rk = class {
        constructor(xx, px, gx, Zx) {
          this._onSessionIdCallback = xx => {
            const px = this._getStored();
            if (px && px.sessionId === xx) return;
            const gx = {
              sessionId: xx,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [dp]: gx
            })
          }, this._instance = xx, this._sessionIdManager = px, this._persistence = gx, this._sessionSourceParamGenerator = Zx || ik, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[dp]
        }
        getSetOnceProps() {
          var xx;
          const px = null === (xx = this._getStored()) || void 0 === xx ? void 0 : xx.props;
          return px ? "r" in px ? Zz(px, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: px.referringDomain,
            $pathname: px.initialPathName,
            utm_source: px.utm_source,
            utm_campaign: px.utm_campaign,
            utm_medium: px.utm_medium,
            utm_content: px.utm_content,
            utm_term: px.utm_term
          } : {}
        }
        getSessionProps() {
          const xx = {};
          return Ob(Sb(this.getSetOnceProps()), ((px, gx) => {
            "$current_url" === gx && (gx = "url"), xx[`$session_entry_${lg(gx)}`] = px
          })), xx
        }
      },
      mk = class {
        on(xx, px) {
          return this._events[xx] || (this._events[xx] = []), this._events[xx].push(px), () => {
            this._events[xx] = this._events[xx].filter((xx => xx !== px))
          }
        }
        emit(xx, px) {
          for (const gx of this._events[xx] || []) gx(px);
          for (const gx of this._events["*"] || []) gx(xx, px)
        }
        constructor() {
          this._events = {}
        }
      };
    const Ek = Wb("[SessionId]"),
      jk = 864e5;
    var Rk = class {
      on(xx, px) {
        return this._eventEmitter.on(xx, px)
      }
      constructor(xx, px, gx) {
        var Zx;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new mk, this._sessionHasBeenIdleTooLong = (xx, px) => !(!eg(xx) || !eg(px)) && Math.abs(xx - px) > this.sessionTimeoutMs, !xx.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === xx.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = xx.config, this._persistence = xx.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = px || ZF, this._windowIdGenerator = gx || ZF;
        const Px = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * mg(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Ek.createLogger("session_idle_timeout_seconds"), 1800), xx.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Px + "_window_id", this._primary_window_exists_storage_key = "ph_" + Px + "_primary_window_exists", this._canUseSessionStorage()) {
          const xx = oF._parse(this._window_id_storage_key),
            px = oF._parse(this._primary_window_exists_storage_key);
          xx && !px ? this._windowId = xx : oF._remove(this._window_id_storage_key), oF._set(this._primary_window_exists_storage_key, !0)
        }(null === (Zx = this._config.bootstrap) || void 0 === Zx ? void 0 : Zx.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(xx) {
        return og(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(xx), this._sessionId && xx(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((px => px !== xx))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && oF._is_supported()
      }
      _setWindowId(xx) {
        xx !== this._windowId && (this._windowId = xx, this._canUseSessionStorage() && oF._set(this._window_id_storage_key, xx))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? oF._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(xx) {
        const px = this._lastPersistedActivityTimestamp;
        return !Cg(px) && !Cg(xx) && 5e3 > Math.abs(xx - px)
      }
      _setSessionId(xx, px, gx) {
        const Zx = px !== this._sessionActivityTimestamp,
          Px = !(xx !== this._sessionId || gx !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = gx, this._sessionActivityTimestamp = px, this._sessionId = xx, Px && !Zx || Px && this._isActivityChangeBelowGranularity(px) || (this._lastPersistedActivityTimestamp = px, this._persistence.register({
          [Rx]: [px, xx, gx]
        }))
      }
      _useCrossTabRefreshHardening() {
        var xx;
        const px = null === (xx = this._config) || void 0 === xx ? void 0 : xx.persistence_save_debounce_ms;
        return eg(px) && px > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Rx) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var xx;
        if (Cg(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, px, gx] = this._getSessionId();
        px === this._sessionId && gx === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Rx]: [this._sessionActivityTimestamp, null !== (xx = this._sessionId) && void 0 !== xx ? xx : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [xx] = this._getSessionId(), px = eg(xx) ? xx : 0, gx = eg(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(px, gx)
      }
      _isSessionIdleAfterCrossTabRefresh(xx) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(xx, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const xx = this._persistence.props[Rx];
        return Yg(xx) && 2 === xx.length && xx.push(xx[0]), xx || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const gx = (xx => {
              const px = xx.replace(/-/g, "");
              if (32 !== px.length) throw new Error("Not a valid UUID");
              if ("7" !== px[12]) throw new Error("Not a UUIDv7");
              return parseInt(px.substring(0, 12), 16)
            })(xx);
            return gx > px + 6e4 ? void Ek.error("Bootstrap sessionID cannot be in the future") : gx
          } catch (xx) {
            return void Ek.error("Invalid sessionID in bootstrap", xx)
          }
        }(xx);
        return !og(gx) && (px ? this._pendingBootstrapSession = {
          sessionId: xx,
          sessionStartTimestamp: gx
        } : this._setSessionId(xx, (new Date).getTime(), gx), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && jp && (jp.removeEventListener(Sp, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && oF._remove(this._primary_window_exists_storage_key)
        }, mb(jp, Sp, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Zx = px || (new Date).getTime(),
          Px = this._sessionId;
        if (gx) this._lastCookieSyncTimestamp = Zx;
        else if (Cg(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Zx || Zx - this._lastCookieSyncTimestamp >= 1e3) {
          var Ux, bx;
          null === (Ux = (bx = this._persistence).syncCookieProperties) || void 0 === Ux || Ux.call(bx), this._lastCookieSyncTimestamp = Zx
        }
        let [, Fx, fx] = this._getSessionId();
        const zx = !og(Px) && Fx !== Px,
          kx = this._freshestActivityTimestamp();
        let sx = this._getWindowId();
        const ax = this._pendingBootstrapSession,
          wx = !!ax && (ax.sessionStartTimestamp > Zx + 6e4 || Zx - ax.sessionStartTimestamp > jk),
          Nx = ax ? wx : eg(fx) && Math.abs(Zx - fx) > jk;
        let lx = !1,
          Ix = zx,
          cx = !Fx || !!ax;
        const vx = Fx;
        let dx = !cx && !xx && this._sessionHasBeenIdleTooLong(Zx, kx);
        if (dx && (dx = this._isSessionIdleAfterCrossTabRefresh(Zx), dx || Ek.info("cross-tab refresh kept the session alive", {
            sessionId: Fx
          }), [, Fx, fx] = this._getSessionId(), dx || (cx = !Fx || !!ax)), cx || dx || Nx) {
          Ix = !1;
          const xx = ax && !wx;
          Fx = xx ? ax.sessionId : this._sessionIdGenerator(), sx = this._windowIdGenerator(), Ek.info("new session ID assigned", {
            sessionId: Fx,
            windowId: sx,
            bootstrapped: !!xx,
            changeReason: {
              noSessionId: cx,
              activityTimeout: dx,
              sessionPastMaximumLength: Nx
            }
          }), fx = xx ? ax.sessionStartTimestamp : Zx, this._pendingBootstrapSession = void 0, lx = !0
        } else sx || (sx = this._windowIdGenerator(), lx = !0), Ix = Ix || Fx !== vx, Ix && (Ek.info("adopted cross-tab session id", {
          sessionId: Fx,
          windowId: sx
        }), lx = !0);
        const Yx = eg(kx) && xx && !Nx ? kx : Zx,
          qx = eg(fx) ? fx : (new Date).getTime();
        this._setWindowId(sx), this._setSessionId(Fx, Yx, qx), xx || this._resetIdleTimer();
        const hx = {
          noSessionId: cx,
          activityTimeout: dx,
          sessionPastMaximumLength: Nx,
          crossTabAdoption: Ix
        };
        return lx && this._sessionIdChangedHandlers.forEach((xx => xx(Fx, sx, hx))), {
          sessionId: Fx,
          windowId: sx,
          sessionStartTimestamp: qx,
          changeReason: lx ? hx : void 0,
          lastActivityTimestamp: kx
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const xx = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: xx
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Ak = function(xx, px) {
      if (!xx) return !1;
      const gx = xx.userAgent;
      if (gx && rg(gx, px)) return !0;
      try {
        const gx = null == xx ? void 0 : xx.userAgentData;
        if ((null == gx ? void 0 : gx.brands) && gx.brands.some((xx => rg(null == xx ? void 0 : xx.brand, px)))) return !0
      } catch (xx) {}
      return !!xx.webdriver
    };

    function xs() {
      return (xs = Sg((function*() {
        const xx = null == Ap ? void 0 : Ap.userAgentData;
        if (null == xx ? void 0 : xx.getHighEntropyValues) try {
          const px = yield xx.getHighEntropyValues(["model"]), gx = null == px ? void 0 : px.model;
          return Lg(gx) && gx.length > 0 ? gx : void 0
        } catch (xx) {
          return void Kb.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", xx)
        }
      }))).apply(this, arguments)
    }

    function ps(xx, px) {
      let gx = `$survey_${px}/${xx.id}`;
      return xx.current_iteration && xx.current_iteration > 0 && (gx = `$survey_${px}/${xx.id}/${xx.current_iteration}`), gx
    }

    function gs(xx) {
      var px;
      return !!(null === (px = xx.conditions) || void 0 === px || null === (px = px.events) || void 0 === px || null === (px = px.values) || void 0 === px ? void 0 : px.length)
    }
    const Zs = (xx, px) => {
        if (!(xx => {
            try {
              new RegExp(xx)
            } catch (xx) {
              return !1
            }
            return !0
          })(px)) return !1;
        try {
          return new RegExp(px).test(xx)
        } catch (xx) {
          return !1
        }
      },
      Ps = xx => xx.toLowerCase(),
      Us = {
        exact: (xx, px) => px.some((px => xx.some((xx => px === xx)))),
        is_not: (xx, px) => px.every((px => xx.every((xx => px !== xx)))),
        regex: (xx, px) => px.some((px => xx.some((xx => Zs(px, xx))))),
        not_regex: (xx, px) => px.every((px => xx.every((xx => !Zs(px, xx))))),
        icontains: (xx, px) => px.map(Ps).some((px => xx.map(Ps).some((xx => px.includes(xx))))),
        not_icontains: (xx, px) => px.map(Ps).every((px => xx.map(Ps).every((xx => !px.includes(xx))))),
        gt: (xx, px) => px.some((px => {
          const gx = parseFloat(px);
          return !isNaN(gx) && xx.some((xx => gx > parseFloat(xx)))
        })),
        lt: (xx, px) => px.some((px => {
          const gx = parseFloat(px);
          return !isNaN(gx) && xx.some((xx => gx < parseFloat(xx)))
        }))
      };

    function bs(xx, px) {
      return !xx || Object.entries(xx).every((xx => {
        let [gx, Zx] = xx;
        const Px = null == px ? void 0 : px[gx];
        if (null == Px) return !1;
        const Ux = Us[Zx.operator];
        return !!Ux && Ux(Zx.values.map(String), [String(Px)])
      }))
    }

    function Fs(xx, px, gx) {
      return Wf({
        distinct_id: xx,
        userPropertiesToSet: px,
        userPropertiesToSetOnce: gx
      })
    }
    const fs = "custom",
      zs = "i.posthog.com",
      ks = /^\/static\//,
      ss = ["/s/", "/e/", "/i/"];
    var as = class {
      constructor(xx) {
        this._regionCache = {}, this.instance = xx
      }
      get apiHost() {
        const xx = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === xx ? "https://us.i.posthog.com" : xx
      }
      get flagsApiHost() {
        const xx = this.instance.config.flags_api_host;
        return xx ? xx.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var xx;
        let px = null === (xx = this.instance.config.ui_host) || void 0 === xx ? void 0 : xx.replace(/\/$/, "");
        return px || (px = this.apiHost.replace(`.${zs}`, ".posthog.com")), "https://app.posthog.com" === px ? "https://us.posthog.com" : px
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : fs), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(xx) {
        if (!ks.test(xx)) return;
        const px = this.instance.config.asset_host;
        return "string" == typeof px && px.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(xx) {
        const px = tf(xx);
        return px ? px.protocol + "//" + px.host + px.pathname : void 0
      }
      _prepareEndpoint(xx, px, gx) {
        if ("ui" === xx) return gx;
        let Zx = gx;
        const Px = this.instance.config.rewriteRequestPath;
        if (Px) {
          var Ux;
          const xx = (null === (Ux = tf(gx)) || void 0 === Ux ? void 0 : Ux.href) || gx;
          Zx = Px(new URL(xx)).toString()
        }
        if (Px && "api" === xx && ss.some((xx => 0 === px.indexOf(xx)))) {
          const xx = this._urlKey(Zx);
          if (xx) {
            const px = this.apiHost;
            let gx = this._ingestionEndpoints;
            (null == gx ? void 0 : gx.apiHost) === px && gx.rewriteRequestPath === Px || (gx = {
              apiHost: px,
              rewriteRequestPath: Px,
              urls: new Set
            }, this._ingestionEndpoints = gx), gx.urls.add(xx)
          }
        }
        return Zx
      }
      isIngestionEndpoint(xx) {
        const px = this._ingestionEndpoints,
          gx = this._urlKey(xx);
        return (null == px ? void 0 : px.apiHost) === this.apiHost && px.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!gx && px.urls.has(gx)
      }
      endpointFor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (px && (px = "/" === px[0] ? px : `/${px}`), "ui" === xx) return this._prepareEndpoint(xx, px, this.uiHost + px);
        if ("flags" === xx) return this._prepareEndpoint(xx, px, this.flagsApiHost + px);
        if ("assets" === xx) {
          const gx = this._staticAssetHostOverride(px);
          if (gx) return this._prepareEndpoint(xx, px, `${gx}${px}`)
        }
        if (this.region === fs) return this._prepareEndpoint(xx, px, this.apiHost + px);
        const gx = zs + px;
        switch (xx) {
          case "assets":
            return this._prepareEndpoint(xx, px, `https://${this.region}-assets.${gx}`);
          case "api":
            return this._prepareEndpoint(xx, px, `https://${this.region}.${gx}`)
        }
      }
    };
    const ws = Wb("[Surveys]"),
      Ns = xx => {
        try {
          const px = (xx => ((xx, px) => `seenSurvey_${function(xx){return xx.current_iteration&&xx.current_iteration>0?`${xx.id}_${xx.current_iteration}`:xx.id}(px)}`)(0, xx))(xx);
          if (localStorage.getItem(px)) return;
          localStorage.setItem(px, "true")
        } catch (xx) {
          ws.error("Failed to persist survey seen state", xx)
        }
      },
      ls = [qz, nz, hz],
      Is = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: ez
      },
      cs = Wb("[PostHog ExternalIntegrations]"),
      vs = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var ds = class {
      constructor(xx) {
        this._instance = xx
      }
      _loadScript(xx, px) {
        var gx, Zx;
        null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (Zx = gx.loadExternalDependency) || void 0 === Zx || Zx.call(gx, this._instance, xx, (xx => {
          if (xx) return cs.error("failed to load script", xx);
          px()
        }))
      }
      startIfEnabledOrStop() {
        var xx;
        for (const [Px, Ux] of Object.entries(null !== (xx = this._instance.config.integrations) && void 0 !== xx ? xx : {})) {
          var px, gx, Zx;
          Ux && !(null === (px = fg.__PosthogExtensions__) || void 0 === px || null === (px = px.integrations) || void 0 === px ? void 0 : px[Px]) && this._loadScript(vs[Px], (() => {
            var xx;
            null === (xx = fg.__PosthogExtensions__) || void 0 === xx || null === (xx = xx.integrations) || void 0 === xx || null === (xx = xx[Px]) || void 0 === xx || xx.start(this._instance)
          })), !Ux && (null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (gx = gx.integrations) || void 0 === gx ? void 0 : gx[Px]) && (null === (Zx = fg.__PosthogExtensions__) || void 0 === Zx || null === (Zx = Zx.integrations) || void 0 === Zx || null === (Zx = Zx[Px]) || void 0 === Zx || Zx.stop())
        }
      }
    };
    const Ys = "autocapture",
      qs = "featureFlags",
      hs = "logs",
      ns = "surveys";
    var os = class {
        constructor(xx) {
          this._instance = xx
        }
        initialize() {}
        get(xx) {
          const px = this._instance.persistence;
          if ("string" == typeof xx) return null == px ? void 0 : px.get_property(xx);
          const gx = {};
          for (const Zx of xx) {
            const xx = null == px ? void 0 : px.get_property(Zx);
            og(xx) || (gx[Zx] = xx)
          }
          return gx
        }
        set(xx, px) {
          var gx;
          null === (gx = this._instance.persistence) || void 0 === gx || gx.register("string" == typeof xx ? {
            [xx]: px
          } : xx)
        }
        remove(xx) {
          var px;
          null === (px = this._instance.persistence) || void 0 === px || px.unregister(xx)
        }
      },
      Ls = class {
        constructor(xx) {
          this.instance = xx, this._logger = Kb, this.kv = new os(xx), this.onEvent = xx => yz(this.instance._addCaptureHook(((px, gx) => {
            if (gx) try {
              xx({
                event: px,
                properties: gx.properties
              })
            } catch (xx) {
              this._logger.error("Browser extension event listener failed", xx)
            }
          }))), this.onRemoteConfig = xx => {
            const px = px => {
                try {
                  xx(px)
                } catch (xx) {
                  this._logger.error("Browser extension remote config listener failed", xx)
                }
              },
              gx = this.instance._internalEventEmitter.on("extensionsRemoteConfig", px);
            return this.instance._lastRemoteConfig && px(this.instance._lastRemoteConfig), yz(gx)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var xx;
          return null !== (xx = this.instance.get_property("$device_id")) && void 0 !== xx ? xx : this.distinctId
        }
        get deviceId() {
          const xx = this.instance.get_property(ox);
          return "string" == typeof xx ? xx : void 0
        }
        get library() {
          return {
            name: Ux.LIB_NAME,
            version: Ux.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var xx, px;
          return null !== (xx = null === (px = this.instance.persistence) || void 0 === px ? void 0 : px.get_initial_props()) && void 0 !== xx ? xx : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var xx, px, gx, Zx, Px;
            const Ux = null === (xx = this.instance.sessionManager) || void 0 === xx ? void 0 : xx.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (px = null == Ux ? void 0 : Ux.sessionId) && void 0 !== px ? px : "",
              windowId: null !== (gx = null == Ux ? void 0 : Ux.windowId) && void 0 !== gx ? gx : "",
              sessionStartTimestamp: null !== (Zx = null == Ux ? void 0 : Ux.sessionStartTimestamp) && void 0 !== Zx ? Zx : 0,
              lastActivityTimestamp: null !== (Px = null == Ux ? void 0 : Ux.lastActivityTimestamp) && void 0 !== Px ? Px : 0
            }
          } catch (xx) {
            return {
              sessionId: "",
              windowId: "",
              sessionStartTimestamp: 0,
              lastActivityTimestamp: 0
            }
          }
        }
        get isOptedOut() {
          return this.instance.has_opted_out_capturing()
        }
        get canCapture() {
          return qg(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(xx) {
          let px;
          switch (xx) {
            case qs:
            case "featureFlagsCommon":
              px = this.instance.featureFlags;
              break;
            case hs:
              px = this.instance.logs;
              break;
            case ns:
              px = this.instance.surveys;
              break;
            case Ys:
              px = this.instance.autocapture
          }
          return px
        }
        capture(xx, px, gx) {
          gx ? this.instance.capture(xx, px, {
            timestamp: gx.timestamp,
            uuid: gx.uuid,
            $set: gx.set,
            $set_once: gx.setOnce
          }) : this.instance.capture(xx, px)
        }
        registerDynamicEventProperties(xx) {
          return yz(this.instance._registerExtensionEventProperties(xx))
        }
        sendRequest(xx) {
          var px = this;
          return Sg((function*(xx) {
            let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Zx;
            const Px = null !== (Zx = gx.target) && void 0 !== Zx ? Zx : "api",
              Ux = px.instance.requestRouter.endpointFor(Px, xx),
              bx = "api" === Px && "/i/v1/logs" === xx,
              Fx = {
                method: gx.method,
                url: gx.query ? Tk(Ux, gx.query) : Ux,
                data: gx.body,
                headers: gx.headers,
                timeout: gx.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: gx.transport,
                compression: gx.compression,
                compressionFallback: "flags" === gx.target && "best-available" === gx.compression ? kg.Base64 : void 0,
                timestampMode: gx.sentAt
              };
            return bx && (Fx.batchKey = "logs"), "sendBeacon" === gx.transport ? (px.instance._send_request(Fx), {
              statusCode: 202
            }) : new Promise((xx => {
              Fx.callback = xx, px.instance._send_request(Fx)
            }))
          })).apply(this, arguments)
        }
      };
    const Ts = {};
    let Cs = 0;
    const Hs = () => {},
      Bs = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      es = "Surveys module not available",
      Xs = "sanitize_properties is deprecated. Use before_send instead",
      ys = "Invalid value for property_denylist config: ",
      Ds = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Qs = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Ks = xx => "$" === xx.charAt(0) && !wg(Qs, xx),
      Ws = /^[A-Za-z0-9_-]{1,400}$/,
      ts = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Os = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Vs = ["token", "distinct_id", Tp],
      Ms = "posthog",
      Gs = xx => {
        const px = {};
        return xx && "unset" !== xx ? ("2025-11-30" > xx || (px.strictMinimumDuration = !0), "2026-05-30" > xx || (px.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > xx || (px.streamNetworkBody = !0), "2026-08-30" > xx || (px.captureJsonLd = !0), px) : px
      },
      Ss = xx => {
        var px;
        return dP({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: rb(null == xg ? void 0 : xg.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Hs,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != xx ? xx : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: pg && Lg(null == pg ? void 0 : pg.search) && -1 !== pg.search.indexOf("__posthog_debug=true") || !1,
          cookie_expiration: 365,
          upgrade: !1,
          disable_session_recording: !1,
          disable_persistence: !1,
          disable_web_experiments: !0,
          disable_surveys: !1,
          disable_surveys_automatic_display: !1,
          disable_conversations: !1,
          disable_product_tours: !1,
          disableDeviceModel: !1,
          reuseAnonymousId: !1,
          disable_external_dependency_loading: !1,
          strict_script_versioning: "fallback",
          enable_recording_console_log: void 0,
          secure_cookie: "https:" === (null == jp || null === (px = jp.location) || void 0 === px ? void 0 : px.protocol),
          ip: !1,
          opt_out_capturing_by_default: !1,
          opt_out_persistence_by_default: !1,
          opt_out_useragent_filter: !1,
          opt_out_capturing_persistence_type: "localStorage",
          consent_persistence_name: null,
          opt_out_capturing_cookie_prefix: null,
          opt_in_site_apps: !1,
          property_denylist: [],
          respect_dnt: !1,
          sanitize_properties: null,
          request_headers: {},
          request_batching: !0,
          properties_string_max_length: 65535,
          mask_all_element_attributes: !1,
          mask_all_text: !1,
          mask_personal_data_properties: !1,
          custom_personal_data_properties: [],
          advanced_disable_flags: !1,
          advanced_disable_decide: !1,
          advanced_disable_feature_flags: !1,
          advanced_disable_feature_flags_on_first_load: !1,
          advanced_only_evaluate_survey_feature_flags: !1,
          advanced_feature_flags_dedup_per_session: !1,
          advanced_enable_surveys: !1,
          advanced_disable_toolbar_metrics: !1,
          feature_flag_request_timeout_ms: 3e3,
          feature_flag_request_max_retries: 1,
          surveys_request_timeout_ms: 1e4,
          on_request_error(xx) {
            Kb.error("Bad HTTP status: " + xx.statusCode + " " + xx.text)
          },
          get_device_id: xx => xx,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Gp,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Hs
        }, (xx => ({
          rageclick: xx && xx >= "2026-05-30" ? {
            content_ignorelist: uF,
            ignore_text_selection: !0
          } : !xx || "2025-11-30" > xx || {
            content_ignorelist: !0
          },
          capture_pageview: !xx || "2025-05-24" > xx || "history_change",
          session_recording: Gs(xx),
          external_scripts_inject_target: xx && xx >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: xx && xx >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: xx && xx >= "2026-05-30" ? 250 : 0,
          split_storage: !(!xx || "2026-05-30" > xx),
          detect_google_search_app: !(!xx || "2026-05-30" > xx),
          disable_capture_url_hashes: !(!xx || "2026-06-25" > xx),
          cookieWinsOnConflict: !(!xx || "unset" === xx || "2026-08-29" > xx)
        }))(xx))
      },
      us = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      is = xx => {
        const px = {};
        for (const [Px, Ux] of us) og(xx[Px]) || (px[Ux] = xx[Px]);
        const gx = Vb({}, px, xx),
          Zx = xx.__preview_external_dependency_versioned_paths;
        return og(Zx) || (og(xx.strict_script_versioning) && (gx.strict_script_versioning = !!Zx), Lg(Zx) && og(xx.asset_host) && (gx.asset_host = Zx)), Yg(xx.property_blacklist) && (og(xx.property_denylist) ? gx.property_denylist = xx.property_blacklist : Yg(xx.property_denylist) ? gx.property_denylist = [...xx.property_blacklist, ...xx.property_denylist] : Kb.error(ys + xx.property_denylist)), gx
      };
    var rs = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(xx) {
          Kb.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = xx
        }
      },
      ms = class xx {
        _removeExtension(xx) {
          if (!xx) return;
          const px = this._extensions.indexOf(xx); - 1 !== px && this._extensions.splice(px, 1)
        }
        _replaceExtension(xx, px) {
          var gx;
          return this._removeExtension(xx), this._extensions.push(px), null === (gx = px.initialize) || void 0 === gx || gx.call(px), px
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const xx = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!xx && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let px, gx, Zx;
          xx ? (px = `persistence is set to '${this.config.persistence}'`, gx = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Zx = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (px = "persistence is disabled (disable_persistence is true)", gx = "on every page load", Zx = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${px} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${gx}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Zx}`)
        }
        _syncCookielessIdentity() {
          const xx = this.persistence;
          if (!xx || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || xx.load(!0);
          const px = this.get_distinct_id();
          if (!px || "$posthog_cookieless" === px) {
            const px = this.config.get_device_id(ZF());
            this.register({
              distinct_id: px,
              $device_id: px
            }), xx.set_property(vp, Vp)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var xx, px;
          return null !== (xx = null === (px = this.featureFlags) || void 0 === px ? void 0 : px.hasLoadedFlags) && void 0 !== xx && xx
        }
        get flagsEndpointWasHit() {
          var xx, px;
          return null !== (xx = null === (px = this.featureFlags) || void 0 === px ? void 0 : px.hasLoadedFlags) && void 0 !== xx && xx
        }
        constructor() {
          var px;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new rs, this._personProcessingSetOncePropertiesSent = !1, this.version = Ux.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new mk, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ss(), this.SentryIntegration = Cf, this.sentryIntegration = xx => function(xx, px) {
            const gx = Tf(xx, px);
            return {
              name: Lf,
              processEvent: xx => gx(xx)
            }
          }(this, xx), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new uk(this), this.pageViewManager = new Hf(this), this.rateLimiter = new Wz(this), this.requestRouter = new as(this), this.consent = new LF(this), this.externalIntegrations = new ds(this);
          const gx = null !== (px = xx.__defaultExtensionClasses) && void 0 !== px ? px : {};
          this.featureFlags = gx.featureFlags && new gx.featureFlags(this), this.toolbar = gx.toolbar && new gx.toolbar(this), this.surveys = gx.surveys && new gx.surveys(this), this.conversations = gx.conversations && new gx.conversations(this), this.logs = gx.logs && new gx.logs(this), this.metrics = gx.metrics && new gx.metrics(this), this.experiments = gx.experiments && new gx.experiments(this), this.exceptions = gx.exceptions && new gx.exceptions(this), this.people = {
            set: (xx, px, gx) => {
              const Zx = Lg(xx) ? {
                [xx]: px
              } : xx;
              this.setPersonProperties(Zx), null == gx || gx({})
            },
            set_once: (xx, px, gx) => {
              const Zx = Lg(xx) ? {
                [xx]: px
              } : xx;
              this.setPersonProperties(void 0, Zx), null == gx || gx({})
            }
          }, this.on("eventCaptured", (xx => Kb.info(`send "${null==xx?void 0:xx.event}"`, xx)))
        }
        init(px, gx, Zx) {
          if (Zx && Zx !== Ms) {
            var Px;
            const Ux = null !== (Px = Ts[Zx]) && void 0 !== Px ? Px : new xx;
            return Ux._init(px, gx, Zx), Ts[Zx] = Ux, Ts[Ms][Zx] = Ux, Ux
          }
          return this._init(px, gx, Zx)
        }
        _init(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gx = arguments.length > 2 ? arguments[2] : void 0;
          var Zx, Px, bx;
          const Fx = Lg(xx) ? xx.trim() : "";
          if (!Fx) return Kb.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var fx;
          if (this.__loaded) return Fx !== (null === (fx = this.config) || void 0 === fx ? void 0 : fx.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Fx}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Ss(px.defaults), px.debug = this._checkLocalStorageForDebug(px.debug), this._originalUserConfig = px, this._triggered_notifs = [], px.person_profiles ? this._initialPersonProfilesConfig = px.person_profiles : px.process_person && (this._initialPersonProfilesConfig = px.process_person);
          const zx = Ss(px.defaults),
            kx = is(px),
            sx = Vb({}, zx, kx, {
              name: gx,
              token: Fx
            });
          hg(zx.rageclick) && hg(kx.rageclick) && (sx.rageclick = Vb({}, zx.rageclick, kx.rageclick)), hg(zx.session_recording) && hg(kx.session_recording) && (sx.session_recording = Vb({}, zx.session_recording, kx.session_recording)), this.set_config(sx), this.config.on_xhr_error && Kb.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = px.disable_compression ? void 0 : vz.GZipJS;
          const ax = this._is_persistence_disabled(),
            wx = !this._inCookielessMode();
          if (this.persistence = new cz(this.config, ax, !0, wx), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new cz(dP(dP({}, this.config), {}, {
              persistence: "sessionStorage"
            }), ax, !1, wx), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !ax && oF._is_supported()) {
            const xx = oF._parse(this._sessionRegisteredPropertiesStorageKey);
            Yg(xx) && xx.forEach((xx => {
              Lg(xx) && this._sessionRegisteredPropKeys.add(xx)
            }))
          } else oF._remove(this._sessionRegisteredPropertiesStorageKey);
          const Nx = dP({}, this.persistence.props),
            lx = dP({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Mk(((xx, px) => this._send_retriable_request(xx, px)), this.config.request_queue_config), this._retryQueue = new Sk(this), this.__request_queue = [];
          const Ix = this._inCookielessMode();
          Ix || (this.sessionManager = new Rk(this), this.sessionPropsManager = new rk(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((xx, px, gx) => {
            ((null == gx ? void 0 : gx.activityTimeout) || (null == gx ? void 0 : gx.sessionPastMaximumLength) || (null == gx ? void 0 : gx.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Kb.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Ix)
          }), 0)) : (Kb.info("Initializing extensions synchronously"), this._initExtensions(Ix)), Ux.DEBUG = Ux.DEBUG || this.config.debug, Ux.DEBUG && Kb.info("Starting in debug mode", {
            this: this,
            config: px,
            thisC: dP({}, this.config),
            p: Nx,
            s: lx
          }), this.config.identity_distinct_id && !(null === (Zx = px.bootstrap) || void 0 === Zx ? void 0 : Zx.distinctID) && (px.bootstrap = dP(dP({}, px.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const cx = null === (Px = px.bootstrap) || void 0 === Px ? void 0 : Px.distinctID;
          if (this._hasStableInitialDistinctId = !!cx && !Tg(cx), null === (bx = px.bootstrap) || void 0 === bx ? void 0 : bx.distinctID) {
            const xx = px.bootstrap.distinctID,
              gx = this.get_distinct_id(),
              Zx = this.persistence.get_property(vp);
            if (px.bootstrap.isIdentifiedID && null != gx && gx !== xx && "anonymous" === Zx) this.identify(xx);
            else if (px.bootstrap.isIdentifiedID && null != gx && gx !== xx && "identified" === Zx) Kb.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const gx = this.config.get_device_id(ZF()),
                Zx = px.bootstrap.isIdentifiedID ? gx : xx;
              this.persistence.set_property(vp, px.bootstrap.isIdentifiedID ? Mp : Vp), this.register({
                distinct_id: xx,
                $device_id: Zx
              })
            }
          }
          if (Ix) this.register_once({
            distinct_id: Lp,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const xx = this.config.get_device_id(ZF());
            this.register_once({
              distinct_id: xx,
              $device_id: xx
            }, ""), this.persistence.set_property(vp, Vp)
          }
          return mb(jp, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), mb(jp, "pageshow", (() => {
            var xx;
            this._isPageUnloading = !1, this._isShutdown || null === (xx = this._retryQueue) || void 0 === xx || xx.resume()
          })), px.segment ? of(this, (() => this._loaded())) : this._loaded(), qg(this.config._onCapture) && this.config._onCapture !== Hs && (Kb.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (xx => this.config._onCapture(xx.event, xx)))), this.config.ip && Kb.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return xs.apply(this, arguments)
          }().then((xx => {
            xx && this.register({
              [Lx]: xx
            })
          })).catch(Hs), this
        }
        _isSharedExtension(xx) {
          const px = xx;
          return Lg(px.name) && qg(px.setup)
        }
        _enrollExtension(xx, px) {
          var gx = this;
          this._isSharedExtension(xx) ? px.push(Sg((function*() {
            try {
              yield xx.setup(gx._getBrowserClientAdapter())
            } catch (gx) {
              Kb.error(`Failed to set up extension "${xx.name}"`, gx);
              try {
                var px;
                yield null === (px = xx.dispose) || void 0 === px ? void 0 : px.call(xx)
              } catch (px) {
                Kb.error(`Failed to dispose extension "${xx.name}"`, px)
              }
            }
          }))) : this._extensions.push(xx)
        }
        _enrollFeatureFlags() {
          var px, gx, Zx, Px = this;
          const Ux = null !== (px = null === (gx = this.config.__extensionClasses) || void 0 === gx ? void 0 : gx.featureFlags) && void 0 !== px ? px : null === (Zx = xx.__defaultExtensionClasses) || void 0 === Zx ? void 0 : Zx.featureFlags;
          var bx, Fx, fx;
          if (Ux)
            if (this.featureFlags && this.featureFlags instanceof Ux || (null === (bx = this._featureFlagsReloadingUnsubscribe) || void 0 === bx || bx.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Ux(this)), qg(this.featureFlags.onReloading) && qg(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const xx = this.featureFlags;
                Sg((function*() {
                  try {
                    yield xx.setup(Px._getBrowserClientAdapter())
                  } catch (px) {
                    Kb.error("Failed to set up feature flags", px);
                    const Zx = Px._featureFlagsReloadingUnsubscribe;
                    Px._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Zx || Zx()
                    } catch (xx) {
                      Kb.error("Failed to unsubscribe feature flag reloading", xx)
                    }
                    try {
                      yield xx.dispose()
                    } catch (xx) {
                      Kb.error("Failed to dispose feature flags", xx)
                    }
                  }
                }))()
              }
            } else null === (Fx = (fx = this.featureFlags).initialize) || void 0 === Fx || Fx.call(fx)
        }
        _initExtensions(px) {
          const gx = performance.now(),
            Zx = dP(dP({}, xx.__defaultExtensionClasses), this.config.__extensionClasses),
            Px = [];
          var Ux, bx, Fx, fx, zx, kx, sx, ax;
          Zx.exceptions && this._extensions.push(this.exceptions = null !== (Ux = this.exceptions) && void 0 !== Ux ? Ux : new Zx.exceptions(this)), Zx.historyAutocapture && this._extensions.push(this.historyAutocapture = new Zx.historyAutocapture(this)), Zx.tracingHeaders && this._extensions.push(this.tracingHeaders = new Zx.tracingHeaders(this)), Zx.siteApps && this._extensions.push(this.siteApps = new Zx.siteApps(this)), Zx.sessionRecording && !px && this._extensions.push(this.sessionRecording = new Zx.sessionRecording(this)), this.config.disable_scroll_properties || Px.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Zx.autocapture && this._enrollExtension(this.autocapture = new Zx.autocapture(this), Px), Zx.surveys && this._enrollExtension(this.surveys = null !== (bx = this.surveys) && void 0 !== bx ? bx : new Zx.surveys(this), Px), Zx.logs && this._enrollExtension(this.logs = null !== (Fx = this.logs) && void 0 !== Fx ? Fx : new Zx.logs(this), Px), Zx.metrics && this._extensions.push(this.metrics = null !== (fx = this.metrics) && void 0 !== fx ? fx : new Zx.metrics(this)), Zx.conversations && this._extensions.push(this.conversations = null !== (zx = this.conversations) && void 0 !== zx ? zx : new Zx.conversations(this)), Zx.productTours && this._extensions.push(this.productTours = new Zx.productTours(this)), Zx.heatmaps && this._extensions.push(this.heatmaps = new Zx.heatmaps(this)), Zx.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Zx.webVitalsAutocapture(this)), Zx.exceptionObserver && this._extensions.push(this.exceptionObserver = new Zx.exceptionObserver(this)), Zx.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Zx.deadClicksAutocapture(this, qf)), Zx.toolbar && this._extensions.push(this.toolbar = null !== (kx = this.toolbar) && void 0 !== kx ? kx : new Zx.toolbar(this)), Zx.experiments && this._extensions.push(this.experiments = null !== (sx = this.experiments) && void 0 !== sx ? sx : new Zx.experiments(this)), Zx.webMCP && this._extensions.push(this.webMCP = null !== (ax = this.webMCP) && void 0 !== ax ? ax : new Zx.webMCP(this)), this._extensions.forEach((xx => {
            xx.initialize && Px.push((() => {
              var px;
              null === (px = xx.initialize) || void 0 === px || px.call(xx)
            }))
          })), Px.push((() => {
            if (this._pendingRemoteConfig) {
              const xx = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((px => {
                var gx;
                return null === (gx = px.onRemoteConfig) || void 0 === gx ? void 0 : gx.call(px, xx)
              }))
            }
          })), this._processInitTaskQueue(Px, gx)
        }
        _processInitTaskQueue(xx, px) {
          for (; xx.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - px >= 30 && xx.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(xx, px)
            }), 0));
            const gx = xx.shift();
            if (gx) try {
              gx()
            } catch (xx) {
              Kb.error("Error initializing extension:", xx)
            }
          }
          const gx = Math.round(performance.now() - px);
          this.register_for_session({
            [Cp]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Hp]: gx
          }), this.config.__preview_deferred_init_extensions && Kb.info(`PostHog extensions initialized (${gx}ms)`)
        }
        _onRemoteConfig(xx) {
          if (!xg || !xg.body) return Kb.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(xx)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = xx), this._lastRemoteConfig = xx, this.compression = void 0, xx.ok) {
            var px;
            const gx = xx.config;
            gx.supportedCompression && !this.config.disable_compression && (this.compression = wg(gx.supportedCompression, vz.GZipJS) ? vz.GZipJS : wg(gx.supportedCompression, vz.Base64) ? vz.Base64 : void 0), (null === (px = gx.analytics) || void 0 === px ? void 0 : px.endpoint) && (this.analyticsDefaultEndpoint = gx.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Gp
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", xx), this._extensions.forEach((px => {
            var gx;
            return null === (gx = px.onRemoteConfig) || void 0 === gx ? void 0 : gx.call(px, xx)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (xx) {
            Kb.critical("`loaded` function failed", xx)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == pg ? void 0 : pg.hostname)) {
            const xx = pg.hostname,
              px = this.config.internal_or_test_user_hostname;
            ("string" == typeof px ? xx === px : px.test(xx)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Oz(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var xx;
          this.is_capturing() && this.config.request_batching && (null === (xx = this._requestQueue) || void 0 === xx || xx.enable())
        }
        _dom_loaded() {
          this.is_capturing() && tb(this.__request_queue, (xx => this._send_retriable_request(xx))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var xx, px, gx, Zx, Px, Ux;
          this._isPageUnloading = !0, null === (xx = this.surveys) || void 0 === xx || null === (px = xx.handlePageUnload) || void 0 === px || px.call(xx), null === (gx = this.metrics) || void 0 === gx || gx.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(rp), null === (Zx = this.logs) || void 0 === Zx || Zx.flushLogs("sendBeacon"), null === (Px = this._requestQueue) || void 0 === Px || Px.unload(), null === (Ux = this._retryQueue) || void 0 === Ux || Ux.unload()) : this._shouldCapturePageleave() && this.capture(rp, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(xx) {
          Vk(this, xx)
        }
        _send_retriable_request(xx, px) {
          this._retryQueue ? this._retryQueue.retriableRequest(xx, px) : this._send_request(px ? dP(dP({}, xx), {}, {
            transport: px
          }) : xx)
        }
        _execute_array(xx) {
          Cs++;
          try {
            let px;
            const gx = [],
              Zx = [],
              Px = [];
            tb(xx, (xx => {
              if (xx)
                if (px = xx[0], Yg(px)) Px.push(xx);
                else if (qg(xx)) try {
                xx.call(this)
              } catch (px) {
                Kb.error("Error executing queued PostHog call", xx, px)
              } else Yg(xx) && "alias" === px ? gx.push(xx) : Yg(xx) && -1 !== px.indexOf("capture") && qg(this[px]) ? Px.push(xx) : Zx.push(xx)
            }));
            const Ux = function(xx, px) {
              tb(xx, (function(xx) {
                try {
                  if (Yg(xx[0])) {
                    let gx = px;
                    Ob(xx, (function(xx) {
                      gx = gx[xx[0]].apply(gx, xx.slice(1))
                    }))
                  } else px[xx[0]].apply(px, xx.slice(1))
                } catch (px) {
                  Kb.error("Error executing queued PostHog call", xx, px)
                }
              }))
            };
            Ux(gx, this), Ux(Zx, this), Ux(Px, this)
          } finally {
            Cs--
          }
        }
        push(px) {
          if (Cs > 0 && Yg(px) && Lg(px[0])) {
            const gx = xx.prototype[px[0]];
            qg(gx) && gx.apply(this, px.slice(1))
          } else this._execute_array([px])
        }
        get _facebookClickIdChannel() {
          return {
            property: Hx,
            persistenceKey: Bx,
            cookieName: "_fbc",
            pattern: ts,
            register: (xx, px) => {
              var gx;
              return null === (gx = this.persistence) || void 0 === gx ? void 0 : gx.register({
                [Bx]: {
                  value: xx,
                  delivered: px
                }
              })
            },
            unregister: () => {
              var xx;
              return null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.unregister(Bx)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: ex,
            persistenceKey: Xx,
            cookieName: "_fbp",
            pattern: Os,
            register: (xx, px) => {
              var gx;
              return null === (gx = this.persistence) || void 0 === gx ? void 0 : gx.register({
                [Xx]: {
                  value: xx,
                  delivered: px
                }
              })
            },
            unregister: () => {
              var xx;
              return null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.unregister(Xx)
            }
          }
        }
        _getPersistedMetaIdentifier(xx) {
          var px;
          const gx = null === (px = this.persistence) || void 0 === px ? void 0 : px.get_property(xx.persistenceKey);
          return Lg(gx) && xx.pattern.test(gx) ? {
            value: gx,
            delivered: !1
          } : hg(gx) && Lg(gx.value) && xx.pattern.test(gx.value) ? {
            value: gx.value,
            delivered: !0 === gx.delivered
          } : void 0
        }
        _storeMetaIdentifier(xx, px, gx) {
          return px === (null == gx ? void 0 : gx.value) ? {
            value: px,
            pending: !gx.delivered
          } : (xx.register(px, !1), {
            value: px,
            pending: !0
          })
        }
        _readMetaCookie(xx) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const px = jb(xx.cookieName);
          return Lg(px) && xx.pattern.test(px) ? px : void 0
        }
        _updateFacebookClickId(xx, px, gx, Zx) {
          if (!this.persistence) return;
          const Px = this._facebookClickIdChannel;
          this.persistence.refreshKey(Px.persistenceKey);
          const Ux = this._getPersistedMetaIdentifier(Px);
          if (Zx) return void Px.unregister();
          if (gx) return Lg(px) && ts.test(px) ? this._storeMetaIdentifier(Px, px, Ux) : void Px.unregister();
          const bx = Lg(xx) && Ws.test(xx) ? xx : void 0,
            Fx = this._readMetaCookie(Px);
          return Fx && ((xx, px, gx) => {
            const Zx = xx.split(".");
            if (px) return Zx[3] === px;
            if (!gx) return !0;
            const Px = gx.value.split(".");
            return Zx[3] === Px[3] || Number(Zx[2]) > Number(Px[2])
          })(Fx, bx, Ux) ? this._storeMetaIdentifier(Px, Fx, Ux) : bx ? (null == Ux ? void 0 : Ux.value.split(".")[3]) === bx ? {
            value: Ux.value,
            pending: !Ux.delivered
          } : this._storeMetaIdentifier(Px, `fb.1.${Date.now()}.${bx}`, Ux) : Ux ? {
            value: Ux.value,
            pending: !Ux.delivered
          } : void 0
        }
        _updateFacebookBrowserId(xx, px, gx) {
          if (!this.persistence) return;
          const Zx = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Zx.persistenceKey);
          const Px = this._getPersistedMetaIdentifier(Zx);
          if (gx) return void Zx.unregister();
          if (px) return Lg(xx) && Os.test(xx) ? this._storeMetaIdentifier(Zx, xx, Px) : void Zx.unregister();
          const Ux = this._readMetaCookie(Zx);
          return Ux ? this._storeMetaIdentifier(Zx, Ux, Px) : Px ? {
            value: Px.value,
            pending: !Px.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(xx, px) {
          if (!this.persistence) return;
          this.persistence.refreshKey(xx.persistenceKey);
          const gx = this._getPersistedMetaIdentifier(xx);
          (null == gx ? void 0 : gx.value) !== px || gx.delivered || xx.register(px, !0)
        }
        capture(xx, px, gx) {
          var Zx, Px;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Kb.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (og(xx) || !Lg(xx)) return void Kb.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === xx && this._inCookielessMode()) return;
          const Ux = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Ux && !this.config.__preview_capture_bot_pageviews) return;
          const bx = (null == gx ? void 0 : gx.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == bx ? void 0 : bx.isRateLimited) return void Kb.critical("This capture call is ignored due to client rate limiting.");
          let Fx;
          (null == px ? void 0 : px.$current_url) && !Lg(null == px ? void 0 : px.$current_url) && (Kb.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == px || delete px.$current_url), "$exception" !== xx || (null == gx ? void 0 : gx._originatedFromCaptureException) || Kb.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Fx = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const fx = new Date,
            zx = (null == gx ? void 0 : gx.timestamp) || fx,
            kx = zP(null == gx ? void 0 : gx.uuid, ZF);
          let sx = {
            uuid: kx,
            event: xx,
            properties: this.calculateEventProperties(xx, px || {}, zx, kx)
          };
          "$pageview" === xx && this.config.__preview_capture_bot_pageviews && Ux && (sx.event = "$bot_pageview", sx.properties.$browser_type = "bot"), bx && (sx.properties.$lib_rate_limit_remaining_tokens = bx.remainingTokens);
          const ax = "$feature_flag_called" === xx && !1 === sx.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == gx ? void 0 : gx.$set) && !ax && (sx.$set = null == gx ? void 0 : gx.$set);
          const wx = hg(null == px ? void 0 : px.$set) ? px.$set : void 0,
            Nx = Yg(null == px ? void 0 : px.$unset) ? px.$unset : [],
            lx = (null == gx ? void 0 : gx.$unset) || [],
            Ix = xx => {
              var px;
              const Zx = !!(null == gx ? void 0 : gx.$set) && xx in gx.$set;
              return {
                hasProvided: Zx || !!wx && xx in wx,
                provided: Zx ? null == gx || null === (px = gx.$set) || void 0 === px ? void 0 : px[xx] : null == wx ? void 0 : wx[xx],
                unset: -1 !== Nx.indexOf(xx) || -1 !== lx.indexOf(xx)
              }
            },
            cx = Ix(Hx),
            vx = Ix(ex),
            dx = [{
              channel: this._facebookClickIdChannel,
              hasProvided: cx.hasProvided,
              update: this._updateFacebookClickId(null == Fx ? void 0 : Fx.fbclid, cx.provided, cx.hasProvided, cx.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: vx.hasProvided,
              update: this._updateFacebookBrowserId(vx.provided, vx.hasProvided, vx.unset)
            }];
          for (const {
              channel: Hx,
              hasProvided: ex,
              update: Xx
            }
            of dx) Xx && !0 === sx.properties.$process_person_profile && Xx.pending && !ex && !ax && (sx.$set = dP({
            [Hx.property]: Xx.value
          }, sx.$set));
          const Yx = null == gx ? void 0 : gx.$unset;
          Yx && (sx.$unset = Yx);
          const qx = ax ? void 0 : this._calculate_set_once_properties(null == gx ? void 0 : gx.$set_once, xx !== Ep, xx === mp);
          if (qx && (sx.$set_once = qx), (null == gx ? void 0 : gx._noTruncate) || (hx = this.config.properties_string_max_length, sx = function(xx, px) {
              const gx = new Set;
              return function xx(Zx, Px) {
                if (Zx !== Object(Zx)) return px ? px(Zx) : Zx;
                if (gx.has(Zx)) return;
                let Ux;
                if (gx.add(Zx), Yg(Zx)) Ux = [], tb(Zx, (px => {
                  Ux.push(xx(px))
                }));
                else {
                  const px = {};
                  Ob(Kg(Zx) ? ub(Zx) : Zx, ((Zx, Px) => {
                    gx.has(Zx) || (px[Px] = xx(Zx, Px))
                  })), Ux = px
                }
                return Ux
              }(xx)
            }(sx, (xx => Lg(xx) ? xx.slice(0, hx) : xx))), sx.timestamp = zx, og(null == gx ? void 0 : gx.timestamp) || (sx.properties.$event_time_override_provided = !0, sx.properties.$event_time_override_system_time = fx), ax && (sx.properties = function(xx) {
              let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const gx = {},
                Zx = px => {
                  void 0 !== xx[px] && (gx[px] = xx[px])
                };
              return IU.forEach(Zx), px.forEach(Zx), gx
            }(sx.properties, Vs)), xx === Lz || xx === Tz) {
            const gx = null == px ? void 0 : px[Cz],
              Zx = null == px ? void 0 : px[Hz];
            Ns({
              id: gx,
              current_iteration: Zx
            }), sx.$set = dP(dP({}, sx.$set), {}, {
              [ps({
                id: gx,
                current_iteration: Zx
              }, xx === Tz ? "responded" : "dismissed")]: !0
            })
          } else xx === oz && (sx.$set = dP(dP({}, sx.$set), {}, {
            [Bz]: (new Date).toISOString()
          }));
          var hx;
          if (xx === Dz) {
            const xx = null == px ? void 0 : px[Qz];
            xx && (sx.$set = dP(dP({}, sx.$set), {}, {
              [`${Jz}/${xx}`]: (new Date).toISOString()
            }))
          }
          const nx = dP(dP({}, sx.properties.$set), sx.$set);
          if (ng(nx) || this.setPersonPropertiesForFlags(nx), !Hg(this.config.before_send)) {
            const xx = this._runBeforeSend(sx);
            if (!xx) return;
            sx = xx, sx.uuid = zP(sx.uuid, ZF)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Ks(xx) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const ox = dx.filter((xx => {
            let {
              channel: px,
              update: gx
            } = xx;
            var Zx, Px, Ux;
            const bx = null !== (Zx = null === (Px = sx.$set) || void 0 === Px ? void 0 : Px[px.property]) && void 0 !== Zx ? Zx : hg(null === (Ux = sx.properties) || void 0 === Ux ? void 0 : Ux.$set) ? sx.properties.$set[px.property] : void 0;
            return (null == gx ? void 0 : gx.pending) && bx === gx.value
          }));
          this._internalEventEmitter.emit("eventCaptured", sx);
          const Lx = null !== (Zx = null == gx ? void 0 : gx._url) && void 0 !== Zx ? Zx : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Tx = "recordings" === (null == gx ? void 0 : gx._batchKey) || /\/s\/(?:\?|$)/.test(Lx),
            Cx = dP(dP(dP({
              method: "POST",
              url: Lx,
              data: sx,
              compression: "best-available",
              preferSyncCompression: null == gx ? void 0 : gx.send_instantly,
              timestampMode: Tx ? "body" : "capture-body",
              batchKey: null == gx ? void 0 : gx._batchKey
            }, Tx && (null === (Px = sx.properties) || void 0 === Px ? void 0 : Px.$session_id) ? {
              batchGroup: sx.properties.$session_id + (sx.properties.$window_id ? `-${sx.properties.$window_id}` : "")
            } : {}), (null == gx ? void 0 : gx.transport) ? {
              transport: gx.transport
            } : {}), ox.length ? {
              fireCallbackOnDrop: !0,
              callback: xx => {
                if (xx.statusCode >= 200 && 300 > xx.statusCode)
                  for (const {
                      channel: px,
                      update: gx
                    }
                    of ox) this._markMetaIdentifierDelivered(px, gx.value)
              }
            } : {});
          if (!this.config.request_batching || gx && !(null == gx ? void 0 : gx._batchKey) || (null == gx ? void 0 : gx.send_instantly)) {
            var Bx;
            let xx;
            !Cx.transport && !Cx.callback && ng(null !== (Bx = this.config.request_headers) && void 0 !== Bx ? Bx : {}) && this._isPageUnloading && (xx = "sendBeacon"), this._send_retriable_request(Cx, xx)
          } else this._requestQueue.enqueue(Cx);
          return sx
        }
        _addCaptureHook(xx) {
          return this.on("eventCaptured", (px => xx(px.event, px)))
        }
        getExtension(xx) {
          var px;
          return null === (px = this._browserClientAdapter) || void 0 === px ? void 0 : px.getExtension(xx)
        }
        _getBrowserClientAdapter() {
          var xx;
          return null !== (xx = this._browserClientAdapter) && void 0 !== xx ? xx : this._browserClientAdapter = new Ls(this)
        }
        _registerExtensionEventProperties(xx) {
          this._extensionEventPropertyProducers.push(xx);
          let px = !0;
          return () => {
            if (!px) return;
            px = !1;
            const gx = this._extensionEventPropertyProducers.indexOf(xx); - 1 !== gx && this._extensionEventPropertyProducers.splice(gx, 1)
          }
        }
        _processCookieIdentityChange() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var px, gx, Zx;
          return !!(null === (px = this.persistence) || void 0 === px ? void 0 : px.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Zx = this.sessionPersistence) || void 0 === Zx || Zx.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (gx = this.featureFlags) || void 0 === gx || gx.reset(), xx && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(xx, px, gx, Zx, Ux) {
          if (gx = gx || new Date, !this.persistence || !this.sessionPersistence) return px;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const bx = Ux ? void 0 : this.persistence.remove_event_timer(xx);
          let Fx = dP({}, px);
          if (Fx.token = this.config.token, Fx.$config_defaults = this.config.defaults, this._inCookielessMode() && (Fx[Tp] = !0), "$snapshot" === xx) {
            const xx = dP(dP({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Fx.distinct_id = xx.distinct_id, (!Lg(Fx.distinct_id) && !Bg(Fx.distinct_id) || Tg(Fx.distinct_id)) && Kb.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Fx
          }
          const fx = function(xx, px, gx) {
            let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Ux, bx, Fx, fx;
            if (!bg) return {};
            const zx = xx ? [...Gf, ...px || []] : [],
              [kx, sx] = jZ(bg),
              [ax, wx] = function(xx) {
                for (let px = 0; pP.length > px; px++) {
                  const [gx, Zx, Px] = pP[px], Ux = xx.match(gx);
                  if (Ux) {
                    const px = Px && xx.match(Px) || Ux;
                    return [Zx, (null == px ? void 0 : px[1]) || ""]
                  }
                }
                return ["", ""]
              }(bg),
              Nx = function() {
                const xx = "u" > typeof navigator ? navigator : void 0;
                return (null == xx ? void 0 : xx.brave) ? {
                  brave: !0
                } : {}
              }(),
              lx = {};
            og(gx) || (lx.detectGoogleSearchApp = gx);
            const Ix = {},
              cx = null === (Ux = navigator) || void 0 === Ux || null === (Ux = Ux.userAgentData) || void 0 === Ux ? void 0 : Ux.platform,
              vx = null === (bx = navigator) || void 0 === bx ? void 0 : bx.maxTouchPoints,
              dx = null == jp || null === (Fx = jp.screen) || void 0 === Fx ? void 0 : Fx.width,
              Yx = null == jp || null === (fx = jp.screen) || void 0 === fx ? void 0 : fx.height,
              qx = null == jp ? void 0 : jp.devicePixelRatio;
            og(cx) || (Ix.userAgentDataPlatform = cx), og(vx) || (Ix.maxTouchPoints = vx), og(dx) || (Ix.screenWidth = dx), og(Yx) || (Ix.screenHeight = Yx), og(qx) || (Ix.devicePixelRatio = qx);
            const hx = Vb(Sb({
              $os: kx,
              $os_version: sx,
              $browser: iZ(bg, navigator.vendor, Nx, lx),
              $webview_app: ax,
              $webview_app_version: wx,
              $device: RZ(bg),
              $device_type: AZ(bg, Ix),
              $timezone: Df(),
              $timezone_offset: Pz()
            }), {
              $current_url: Vf(Zx ? sP(null == pg ? void 0 : pg.href) : null == pg ? void 0 : pg.href, zx, uf),
              $host: null == pg ? void 0 : pg.host,
              $pathname: null == pg ? void 0 : pg.pathname,
              $raw_user_agent: bg.length > 1e3 ? bg.substring(0, 997) + "..." : bg,
              $browser_version: mZ(bg, navigator.vendor, Nx, lx),
              $browser_language: Rf(),
              $browser_language_prefix: Af(),
              $screen_height: null == jp ? void 0 : jp.screen.height,
              $screen_width: null == jp ? void 0 : jp.screen.width,
              $viewport_height: null == jp ? void 0 : jp.innerHeight,
              $viewport_width: null == jp ? void 0 : jp.innerWidth,
              $lib: Px.LIB_NAME,
              $lib_version: Px.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Px.SDK_DIST_CHANNEL && (hx.$sdk_dist_channel = Px.SDK_DIST_CHANNEL), hx
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: xx,
              windowId: px
            } = this.sessionManager.checkAndGetSessionAndWindowId(Ux, gx.getTime(), !0);
            Fx.$session_id = xx, Fx.$window_id = px
          }
          this.sessionPropsManager && Vb(Fx, this.sessionPropsManager.getSessionProps());
          try {
            var zx;
            if (this.sessionRecording) {
              const px = this.sessionRecording.sdkDebugProperties,
                gx = !this._replayDebugPropertiesPaused && Ks(xx);
              for (const xx in px)(gx || wg(Ds, xx)) && (Fx[xx] = px[xx])
            }
            Fx.$sdk_debug_retry_queue_size = null === (zx = this._retryQueue) || void 0 === zx ? void 0 : zx.length
          } catch (xx) {
            Fx.$sdk_debug_error_capturing_properties = String(xx)
          }
          let kx;
          if (this.requestRouter.region === fs && (Fx.$lib_custom_api_host = this.config.api_host), kx = "$pageview" !== xx || Ux ? "$pageleave" !== xx || Ux ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(gx) : this.pageViewManager.doPageView(gx, Zx), Fx = Vb(Fx, kx), "$pageview" === xx && xg && (Fx.title = xg.title), !og(bx)) {
            const xx = gx.getTime() - bx;
            Fx.$duration = parseFloat((xx / 1e3).toFixed(3))
          }
          bg && this.config.opt_out_useragent_filter && (Fx.$browser_type = this._is_bot() ? "bot" : "browser");
          const sx = this.persistence.properties(),
            ax = this.sessionPersistence.properties(),
            wx = Fx.$groups,
            Nx = sx.$groups;
          hg(wx) && !ng(wx) && (Fx.$groups = dP(dP({}, hg(Nx) ? Nx : {}), wx)), Ob(["$referrer", "$referring_domain"], (xx => {
            xx in sx && delete ax[xx]
          }));
          const lx = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Px of this._extensionEventPropertyProducers.slice()) try {
              Vb(lx, Px())
            } catch (xx) {
              Kb.error("Failed to produce browser extension event properties", xx)
            }
          Fx = Vb({}, fx, sx, ax, dP(dP({}, lx), Fx)), Fx.$is_identified = this._isIdentified(), Yg(this.config.property_denylist) ? Ob(this.config.property_denylist, (function(xx) {
            delete Fx[xx]
          })) : Kb.error(ys + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Ix = this.config.sanitize_properties;
          Ix && (Kb.error(Xs), Fx = Ix(Fx, xx));
          const cx = this._hasPersonProcessing();
          return Fx.$process_person_profile = cx, cx && !Ux && this._requirePersonProcessing("_calculate_event_properties"), Fx
        }
        _calculate_set_once_properties(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Zx;
          if (!this.persistence || !this._hasPersonProcessing()) return xx;
          if (this._personProcessingSetOncePropertiesSent && !gx) return xx;
          const Px = this.persistence.get_initial_props(),
            Ux = null === (Zx = this.sessionPropsManager) || void 0 === Zx ? void 0 : Zx.getSetOnceProps();
          let bx = Vb({}, Px, Ux || {}, xx || {});
          const Fx = this.config.sanitize_properties;
          return Fx && (Kb.error(Xs), bx = Fx(bx, "$set_once")), px && (this._personProcessingSetOncePropertiesSent = !0), ng(bx) ? void 0 : bx
        }
        register(xx, px) {
          var gx;
          null === (gx = this.persistence) || void 0 === gx || gx.register(xx, px)
        }
        register_once(xx, px, gx) {
          var Zx;
          null === (Zx = this.persistence) || void 0 === Zx || Zx.register_once(xx, px, gx)
        }
        register_for_session(xx) {
          var px, gx;
          null === (px = this.persistence) || void 0 === px || px.syncCookieProperties(), this._processCookieIdentityChange(), null === (gx = this.sessionPersistence) || void 0 === gx || gx.register(xx), Object.keys(xx).forEach((xx => this._sessionRegisteredPropKeys.add(xx))), this._persistSessionRegisteredPropKeys()
        }
        unregister(xx) {
          var px;
          null === (px = this.persistence) || void 0 === px || px.unregister(xx)
        }
        unregister_for_session(xx) {
          var px;
          null === (px = this.sessionPersistence) || void 0 === px || px.unregister(xx), this._sessionRegisteredPropKeys.delete(xx), this._persistSessionRegisteredPropKeys()
        }
        _register_single(xx, px) {
          this.register({
            [xx]: px
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((xx => {
            var px;
            null === (px = this.sessionPersistence) || void 0 === px || px.unregister(xx)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var xx;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (xx = this.sessionPersistence) || void 0 === xx ? void 0 : xx._disabled) || !oF._is_supported()) return void oF._remove(this._sessionRegisteredPropertiesStorageKey);
          const px = [];
          this._sessionRegisteredPropKeys.forEach((xx => px.push(xx))), px.length > 0 ? oF._set(this._sessionRegisteredPropertiesStorageKey, px) : oF._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(xx, px) {
          var gx;
          return null === (gx = this.featureFlags) || void 0 === gx ? void 0 : gx.getFeatureFlag(xx, px)
        }
        getFeatureFlagPayload(xx) {
          var px;
          return null === (px = this.featureFlags) || void 0 === px ? void 0 : px.getFeatureFlagPayload(xx)
        }
        getFeatureFlagResult(xx, px) {
          var gx;
          return null === (gx = this.featureFlags) || void 0 === gx ? void 0 : gx.getFeatureFlagResult(xx, px)
        }
        getAllFeatureFlags() {
          var xx, px;
          return null !== (xx = null === (px = this.featureFlags) || void 0 === px ? void 0 : px.getAllFeatureFlags()) && void 0 !== xx ? xx : []
        }
        isFeatureEnabled(xx, px) {
          var gx, Zx;
          return null !== (gx = null === (Zx = this.featureFlags) || void 0 === Zx ? void 0 : Zx.isFeatureEnabled(xx, px)) && void 0 !== gx ? gx : null == px ? void 0 : px.defaultValue
        }
        reloadFeatureFlags() {
          var xx;
          null === (xx = this.featureFlags) || void 0 === xx || xx.reloadFeatureFlags()
        }
        updateFlags(xx, px, gx) {
          var Zx;
          null === (Zx = this.featureFlags) || void 0 === Zx || Zx.updateFlags(xx, px, gx)
        }
        updateEarlyAccessFeatureEnrollment(xx, px, gx) {
          var Zx;
          null === (Zx = this.featureFlags) || void 0 === Zx || Zx.updateEarlyAccessFeatureEnrollment(xx, px, gx)
        }
        getEarlyAccessFeatures(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 ? arguments[2] : void 0;
          var Zx;
          return null === (Zx = this.featureFlags) || void 0 === Zx ? void 0 : Zx.getEarlyAccessFeatures(xx, px, gx)
        }
        on(xx, px) {
          return this._internalEventEmitter.on(xx, px)
        }
        onFeatureFlags(xx) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(xx) : (xx([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(xx) {
          return this.surveys ? this.surveys.onSurveysLoaded(xx) : (xx([], {
            isLoaded: !1,
            error: es
          }), () => {})
        }
        onSessionId(xx) {
          var px, gx;
          return null !== (px = null === (gx = this.sessionManager) || void 0 === gx ? void 0 : gx.onSessionId(xx)) && void 0 !== px ? px : () => {}
        }
        getSurveys(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(xx, px) : xx([], {
            isLoaded: !1,
            error: es
          })
        }
        getActiveMatchingSurveys(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(xx, px) : xx([], {
            isLoaded: !1,
            error: es
          })
        }
        onActiveMatchingSurveysChanged(xx) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(xx) : (xx([], {
            isLoaded: !1,
            error: es
          }), () => {})
        }
        renderSurvey(xx, px) {
          var gx;
          null === (gx = this.surveys) || void 0 === gx || gx.renderSurvey(xx, px)
        }
        displaySurvey(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Is;
          var gx;
          null === (gx = this.surveys) || void 0 === gx || gx.displaySurvey(xx, px)
        }
        cancelPendingSurvey(xx) {
          var px;
          null === (px = this.surveys) || void 0 === px || px.cancelPendingSurvey(xx)
        }
        canRenderSurvey(xx) {
          var px, gx;
          return null !== (px = null === (gx = this.surveys) || void 0 === gx ? void 0 : gx.canRenderSurvey(xx)) && void 0 !== px ? px : {
            visible: !1,
            disabledReason: es
          }
        }
        canRenderSurveyAsync(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var gx, Zx;
          return null !== (gx = null === (Zx = this.surveys) || void 0 === Zx ? void 0 : Zx.canRenderSurveyAsync(xx, px)) && void 0 !== gx ? gx : Promise.resolve({
            visible: !1,
            disabledReason: es
          })
        }
        _validateIdentifyId(xx) {
          return !xx || Tg(xx) ? (Kb.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === xx ? (Kb.critical(`The string "${xx}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(xx.toLowerCase()) && !["undefined", "null"].includes(xx.toLowerCase()) || (Kb.critical(`The string "${xx}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(xx, px, gx) {
          if (!this.__loaded || !this.persistence) return Kb.uninitializedWarning("posthog.identify");
          if (Bg(xx) && (xx = xx.toString(), Kb.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(xx)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Zx = this.get_distinct_id(),
            Px = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Zx,
            Ux = this._processCookieIdentityChange(!1),
            bx = this.persistence._beginCookieSyncSuppression();
          let Fx = !1;
          try {
            const Zx = this.get_distinct_id();
            this.register({
              $user_id: xx
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Zx
            }, ""), xx !== Zx && xx !== this.get_property("__alias") && (this.unregister(Tx), this.register({
              distinct_id: xx
            }));
            const bx = (this.persistence.get_property("$user_state") || "anonymous") === Vp,
              zx = xx !== Zx,
              kx = !zx && bx;
            if (zx && bx) {
              var fx;
              const Px = this.config.reuseAnonymousId ? {
                distinct_id: xx
              } : {
                distinct_id: xx,
                $anon_distinct_id: Zx
              };
              this.persistence.set_property(vp, Mp), this.setPersonPropertiesForFlags({
                $set: px || {},
                $set_once: gx || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Px, {
                $set: px || {},
                $set_once: gx || {}
              }) && (this._cachedPersonProperties = Fs(xx, px, gx)), null === (fx = this.featureFlags) || void 0 === fx || fx.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Zx)
            } else if (kx) {
              this.persistence.set_property(vp, Mp);
              const Zx = px || {},
                Px = gx || {};
              this.setPersonPropertiesForFlags({
                $set: Zx,
                $set_once: Px
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Zx,
                $set_once: Px
              }) && (this._cachedPersonProperties = Fs(xx, px, gx))
            } else(px || gx) && this.setPersonProperties(px, gx);
            zx || Px || Ux ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Ix)) : kx && (px || gx) && this.reloadFeatureFlags(), Fx = !0
          } finally {
            bx && this.persistence._endCookieSyncSuppression(Fx)
          }
        }
        setPersonProperties(xx, px) {
          if (!xx && !px) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const gx = Fs(this.get_distinct_id(), xx, px);
          this._cachedPersonProperties !== gx ? (this.setPersonPropertiesForFlags({
            $set: xx || {},
            $set_once: px || {}
          }, !0), this.capture("$set", {
            $set: xx || {},
            $set_once: px || {}
          }) && (this._cachedPersonProperties = gx)) : Kb.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(xx) {
          var px;
          const gx = (Yg(xx) ? xx : [xx]).filter((xx => Lg(xx) && xx.length > 0));
          0 !== gx.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (px = this.featureFlags) || void 0 === px || px.unsetPersonPropertiesForFlags(gx, !0), this.capture("$set", {
            $unset: gx
          }), this._cachedPersonProperties = null)
        }
        group(xx, px, gx) {
          var Zx;
          if (!xx || !px) return void Kb.error("posthog.group requires a group type and group key");
          null === (Zx = this.persistence) || void 0 === Zx || Zx.syncCookieProperties(), this._processCookieIdentityChange();
          const Px = this.getGroups(),
            Ux = Px[xx] !== px;
          if (Ux && this.resetGroupPropertiesForFlags(xx), this.register({
              $groups: dP(dP({}, Px), {}, {
                [xx]: px
              })
            }), (Ux || gx) && this._hasPersonProcessing()) {
            const Zx = {
              $group_type: xx,
              $group_key: px
            };
            gx && (Zx.$group_set = gx), this.capture(Ep, Zx)
          }
          gx && this.setGroupPropertiesForFlags({
            [xx]: gx
          }), Ux && !gx && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var gx;
          null === (gx = this.featureFlags) || void 0 === gx || gx.setPersonPropertiesForFlags(xx, px)
        }
        resetPersonPropertiesForFlags() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var px;
          null === (px = this.featureFlags) || void 0 === px || px.resetPersonPropertiesForFlags(xx)
        }
        setGroupPropertiesForFlags(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var gx;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (gx = this.featureFlags) || void 0 === gx || gx.setGroupPropertiesForFlags(xx, px))
        }
        resetGroupPropertiesForFlags(xx) {
          var px;
          null === (px = this.featureFlags) || void 0 === px || px.resetGroupPropertiesForFlags(xx)
        }
        reset(xx) {
          const px = Xg(xx) ? xx : null == xx ? void 0 : xx.resetDeviceID,
            gx = Xg(xx) || null == xx ? void 0 : xx.bootstrap;
          this._reset(px, !1, gx)
        }
        _reset(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 ? arguments[2] : void 0;
          var Zx, Px, Ux, bx, Fx, fx;
          if (Kb.info("reset"), !this.__loaded) return Kb.uninitializedWarning("posthog.reset");
          const zx = null == gx ? void 0 : gx.sessionID;
          this.config.bootstrap = gx || (null === (Zx = this._originalUserConfig) || void 0 === Zx ? void 0 : Zx.bootstrap) || {}, null === (Px = this.featureFlags) || void 0 === Px || null === (Ux = Px.updateConfig) || void 0 === Ux || Ux.call(Px, this.config, this._shouldDisableFlags());
          const kx = this.get_property(ox),
            sx = this.get_property(Lx),
            ax = this.get_property(Sx);
          null === (bx = this.sessionRecording) || void 0 === bx || bx.flushBeforeIdentityReset();
          const wx = this.is_capturing();
          px || this.consent.reset(), px || !wx || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Nx = null === (Fx = this.persistence) || void 0 === Fx || null === (fx = Fx._beginCookieSyncSuppression) || void 0 === fx ? void 0 : fx.call(Fx),
            lx = this._isConsentTransition;
          this._isConsentTransition = lx || px;
          let Ix = !1;
          try {
            var cx, vx, dx, Yx, qx, hx, nx, Tx, Cx, Hx, Bx, ex, Xx;
            if (null === (cx = this.persistence) || void 0 === cx || cx.clear(), null === (vx = this.sessionPersistence) || void 0 === vx || vx.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), og(ax) || null === (Hx = this.persistence) || void 0 === Hx || Hx.register({
                $session_recording_remote_config: ax
              }), null === (dx = this.surveys) || void 0 === dx || dx.reset(), null === (Yx = this.featureFlags) || void 0 === Yx || Yx.reset(), null === (qx = this.conversations) || void 0 === qx || qx.reset(), null === (hx = this.logs) || void 0 === hx || hx.reset(), null === (nx = this.metrics) || void 0 === nx || nx.reset(), null === (Tx = this.persistence) || void 0 === Tx || Tx.set_property("$user_state", "anonymous"), null === (Cx = this.sessionManager) || void 0 === Cx || Cx.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Lp,
              $device_id: null
            }, "");
            else {
              const px = this.config.get_device_id(ZF());
              this.register_once({
                distinct_id: px,
                $device_id: xx ? px : kx
              }, ""), xx || og(sx) || this.register({
                [Lx]: sx
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), gx && (gx.distinctID && !this._inCookielessMode() && (null === (Xx = this.persistence) || void 0 === Xx || Xx.set_property("$user_state", gx.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: gx.distinctID
              })), null === (Bx = this.featureFlags) || void 0 === Bx || Bx.initialize(), !Hg(zx) && !(null === (ex = this.sessionManager) || void 0 === ex ? void 0 : ex.setBootstrapSessionId(zx, !0)))) {
              const xx = dP({}, gx);
              delete xx.sessionID, this.config.bootstrap = xx
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Ix = !0
          } finally {
            var yx, Dx;
            this._isConsentTransition = lx, Nx && (null === (yx = this.persistence) || void 0 === yx || null === (Dx = yx._endCookieSyncSuppression) || void 0 === Dx || Dx.call(yx, Ix))
          }
          this.reloadFeatureFlags()
        }
        shutdown(xx) {
          var px = this;
          return Sg((function*() {
            if (!px.__loaded) return void Kb.uninitializedWarning("posthog.shutdown");
            px._isShutdown = !0, clearTimeout(px._extensionInitTimeout), px._extensionInitTimeout = void 0;
            const xx = px._featureFlagsReloadingUnsubscribe;
            px._featureFlagsReloadingUnsubscribe = void 0;
            for (const gx of [() => {
                var xx;
                return null === (xx = px.sessionRecording) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = px.logs) || void 0 === xx ? void 0 : xx.flushLogs("sendBeacon")
              }, () => {
                var xx;
                return null === (xx = px.metrics) || void 0 === xx ? void 0 : xx.flush("sendBeacon")
              }, () => {
                var xx;
                return null === (xx = px.metrics) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = px.logs) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = px.surveys) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = px.autocapture) || void 0 === xx ? void 0 : xx.dispose()
              }, () => null == xx ? void 0 : xx(), () => {
                var xx;
                return null === (xx = px._requestQueue) || void 0 === xx ? void 0 : xx.unload()
              }, () => {
                var xx;
                return null === (xx = px._retryQueue) || void 0 === xx ? void 0 : xx.unload()
              }, () => {
                var xx;
                return null === (xx = px.featureFlags) || void 0 === xx ? void 0 : xx.destroy()
              }, () => {
                var xx;
                return null === (xx = px.persistence) || void 0 === xx ? void 0 : xx.destroy()
              }, () => {
                var xx;
                return null === (xx = px.sessionPersistence) || void 0 === xx ? void 0 : xx.destroy()
              }]) try {
              const xx = gx();
              xx && qg(xx.then) && xx.then(void 0, (xx => {
                Kb.error("Error during shutdown", xx)
              }))
            } catch (xx) {
              Kb.error("Error during shutdown", xx)
            }
          }))()
        }
        setIdentity(xx, px) {
          var gx;
          delete this.config.identity_claims, this.config.identity_distinct_id = xx, this.config.identity_hash = px, this.alias(xx), null === (gx = this.conversations) || void 0 === gx || gx._onIdentityChanged()
        }
        clearIdentity() {
          var xx;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (xx = this.conversations) || void 0 === xx || xx._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var xx, px;
          return null !== (xx = null === (px = this.sessionManager) || void 0 === px ? void 0 : px.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== xx ? xx : ""
        }
        get_session_replay_url(xx) {
          if (!this.sessionManager) return "";
          const {
            sessionId: px,
            sessionStartTimestamp: gx
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Zx = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${px}`);
          if ((null == xx ? void 0 : xx.withTimestamp) && gx) {
            var Px;
            const px = null !== (Px = xx.timestampLookBack) && void 0 !== Px ? Px : 10;
            if (!gx) return Zx;
            Zx += `?t=${Math.max(Math.floor(((new Date).getTime()-gx)/1e3)-px,0)}`
          }
          return Zx
        }
        alias(xx, px) {
          return xx === this.get_property("$people_distinct_id") ? (Kb.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (og(px) && (px = this.get_distinct_id()), xx !== px ? (this._register_single(Tx, xx), this.capture("$create_alias", {
            alias: xx,
            distinct_id: px
          })) : (Kb.warn("alias matches current distinct_id - skipping api call."), this.identify(xx), -1)) : void 0
        }
        set_config(xx) {
          const px = dP({}, this.config);
          if (hg(xx)) {
            var gx, Zx, Px, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix;
            Vb(this.config, is(xx));
            const qx = this._is_persistence_disabled();
            if (this.persistence) {
              const xx = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var cx, vx;
              if (xx && this.sessionPersistence !== this.persistence && (null === (cx = this.sessionPersistence) || void 0 === cx || cx.remove(), null === (vx = this.sessionPersistence) || void 0 === vx || vx.destroy()), this.persistence.update_config(this.config, px, qx), xx) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new cz(dP(dP({}, this.config), {}, {
                persistence: "sessionStorage"
              }), qx, !1);
              else {
                var dx;
                null === (dx = this.sessionPersistence) || void 0 === dx || dx.update_config(dP(dP({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), dP(dP({}, px), {}, {
                  persistence: "sessionStorage"
                }), qx)
              }
            }
            const hx = this._checkLocalStorageForDebug(this.config.debug);
            var Yx;
            Xg(hx) && (this.config.debug = hx), Xg(this.config.debug) && (this.config.debug ? (Ux.DEBUG = !0, kF._is_supported() && kF._set("ph_debug", !0), Kb.info("set_config", {
              config: xx,
              oldConfig: px,
              newConfig: dP({}, this.config)
            })) : (Ux.DEBUG = !1, kF._is_supported() && kF._remove("ph_debug"))), null === (gx = this.featureFlags) || void 0 === gx || null === (Zx = gx.updateConfig) || void 0 === Zx || Zx.call(gx, this.config, this._shouldDisableFlags()), null === (Px = this.exceptionObserver) || void 0 === Px || Px.onConfigChange(), null === (bx = this.exceptions) || void 0 === bx || bx.onConfigChange(), null === (Fx = this.metrics) || void 0 === Fx || Fx.onConfigChange(), null === (fx = this.webMCP) || void 0 === fx || fx.startIfEnabled(), null === (zx = this.sessionRecording) || void 0 === zx || zx.startIfEnabledOrStop(), null === (kx = this.tracingHeaders) || void 0 === kx || kx.startIfEnabledOrStop(), null === (sx = this.autocapture) || void 0 === sx || sx.startIfEnabled(), null === (ax = this.heatmaps) || void 0 === ax || ax.startIfEnabled(), ("capture_pageview" in xx || "disable_capture_url_hashes" in xx) && (null === (Yx = this.historyAutocapture) || void 0 === Yx || Yx.startIfEnabledOrStop()), null === (wx = this.exceptionObserver) || void 0 === wx || wx.startIfEnabledOrStop(), null === (Nx = this.deadClicksAutocapture) || void 0 === Nx || Nx.startIfEnabledOrStop(), null === (lx = this.surveys) || void 0 === lx || lx.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Ix = this.externalIntegrations) || void 0 === Ix || Ix.startIfEnabledOrStop(), !px.segment && this.config.segment && this.persistence && of(this, Hs, !1)
          }
        }
        _overrideSDKInfo(xx, px) {
          Ux.LIB_NAME = xx, Ux.LIB_VERSION = px
        }
        startSessionRecording(xx) {
          const px = !0 === xx,
            gx = {
              sampling: px || !!(null == xx ? void 0 : xx.sampling),
              linked_flag: px || !!(null == xx ? void 0 : xx.linked_flag),
              url_trigger: px || !!(null == xx ? void 0 : xx.url_trigger),
              event_trigger: px || !!(null == xx ? void 0 : xx.event_trigger)
            };
          var Zx, Px, Ux, bx, Fx;
          Object.values(gx).some(Boolean) && (null === (Zx = this.sessionManager) || void 0 === Zx || Zx.checkAndGetSessionAndWindowId(), gx.sampling && (null === (Px = this.sessionRecording) || void 0 === Px || Px.overrideSampling()), gx.linked_flag && (null === (Ux = this.sessionRecording) || void 0 === Ux || Ux.overrideLinkedFlag()), gx.url_trigger && (null === (bx = this.sessionRecording) || void 0 === bx || bx.overrideTrigger("url")), gx.event_trigger && (null === (Fx = this.sessionRecording) || void 0 === Fx || Fx.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var xx;
          return !!(null === (xx = this.sessionRecording) || void 0 === xx ? void 0 : xx.started)
        }
        captureException(xx, px) {
          try {
            if (!this.exceptions) return;
            const gx = this.exceptions.buildProperties(xx, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(dP(dP({}, gx), px))
          } catch (xx) {
            return
          }
        }
        addExceptionStep(xx, px) {
          var gx;
          null === (gx = this.exceptions) || void 0 === gx || gx.addExceptionStep(xx, px)
        }
        captureLog(xx) {
          var px;
          null === (px = this.logs) || void 0 === px || px.captureLog(xx)
        }
        get logger() {
          var px, gx;
          return null !== (px = null === (gx = this.logs) || void 0 === gx ? void 0 : gx.logger) && void 0 !== px ? px : xx._noopLogger
        }
        startExceptionAutocapture(xx) {
          this.set_config({
            capture_exceptions: null == xx || xx
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(xx) {
          var px, gx;
          return null !== (px = null === (gx = this.toolbar) || void 0 === gx ? void 0 : gx.loadToolbar(xx)) && void 0 !== px && px
        }
        get_property(xx) {
          var px;
          return null === (px = this.persistence) || void 0 === px ? void 0 : px.props[xx]
        }
        getSessionProperty(xx) {
          var px;
          return null === (px = this.sessionPersistence) || void 0 === px ? void 0 : px.props[xx]
        }
        toString() {
          var xx;
          let px = null !== (xx = this.config.name) && void 0 !== xx ? xx : Ms;
          return px !== Ms && (px = "posthog." + px), px
        }
        _isIdentified() {
          var xx, px;
          return "identified" === (null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.get_property("$user_state")) || "identified" === (null === (px = this.sessionPersistence) || void 0 === px ? void 0 : px.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var xx, px;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && ng(this.getGroups()) && !(null === (xx = this.persistence) || void 0 === xx || null === (xx = xx.props) || void 0 === xx ? void 0 : xx.__alias) && !(null === (px = this.persistence) || void 0 === px || null === (px = px.props) || void 0 === px ? void 0 : px.$epp))
        }
        _shouldCapturePageleave() {
          return !0 === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && !!this.config.capture_pageview
        }
        createPersonProfile() {
          this._hasPersonProcessing() || this._requirePersonProcessing("posthog.createPersonProfile") && this.setPersonProperties({}, {})
        }
        setInternalOrTestUser() {
          this._requirePersonProcessing("posthog.setInternalOrTestUser") && this.setPersonProperties({
            $internal_or_test_user: !0
          })
        }
        _requirePersonProcessing(xx) {
          return "never" === this.config.person_profiles ? (Kb.error(xx + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(op, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const xx = this.consent.isOptedOut();
          return this.config.disable_persistence || xx && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var xx, px;
          const gx = this._is_persistence_disabled();
          var Zx, Px, Ux;
          return this.is_capturing() || null === (Zx = this.logs) || void 0 === Zx || Zx._onOptOut(), (null === (xx = this.persistence) || void 0 === xx ? void 0 : xx._disabled) !== gx && (null === (Px = this.persistence) || void 0 === Px || Px.set_disabled(gx)), (null === (px = this.sessionPersistence) || void 0 === px ? void 0 : px._disabled) !== gx && (null === (Ux = this.sessionPersistence) || void 0 === Ux || Ux.set_disabled(gx)), this._persistSessionRegisteredPropKeys(), gx
        }
        opt_in_capturing(px) {
          var gx;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Zx, Px, Ux, bx, Fx, fx;
              null === (Zx = this.sessionRecording) || void 0 === Zx || Zx.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Px = this.sessionManager) || void 0 === Px || Px.destroy(), null === (Ux = this.pageViewManager) || void 0 === Ux || Ux.destroy(), this.sessionManager = new Rk(this), this.pageViewManager = new Hf(this), this.persistence && (this.sessionPropsManager = new rk(this, this.sessionManager, this.persistence));
              const px = null !== (bx = null === (Fx = this.config.__extensionClasses) || void 0 === Fx ? void 0 : Fx.sessionRecording) && void 0 !== bx ? bx : null === (fx = xx.__defaultExtensionClasses) || void 0 === fx ? void 0 : fx.sessionRecording;
              var zx, kx;
              px && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new px(this)), this._lastRemoteConfig && (null === (zx = this.sessionRecording) || void 0 === zx || null === (kx = zx.onRemoteConfig) || void 0 === kx || kx.call(zx, this._lastRemoteConfig)))
            }
            var sx, ax;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (gx = this.sessionRecording) || void 0 === gx || gx.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (sx = this.surveys) || void 0 === sx || sx.loadIfEnabled()), (og(null == px ? void 0 : px.captureEventName) || (null == px ? void 0 : px.captureEventName)) && this.capture(null !== (ax = null == px ? void 0 : px.captureEventName) && void 0 !== ax ? ax : "$opt_in", null == px ? void 0 : px.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Kb.warn(Bs)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Kb.warn(Bs)
        }
        _enterCookielessMode() {
          var xx, px;
          const gx = this.sessionRecording;
          null == gx || gx.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Lp,
            $device_id: null
          }), this._removeExtension(gx), this.sessionRecording = void 0, null === (xx = this.sessionManager) || void 0 === xx || xx.destroy(), null === (px = this.pageViewManager) || void 0 === px || px.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const xx = this.consent.consent;
          return 1 === xx ? "granted" : 0 === xx ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Ap ? Ak(Ap, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          xg && ("visible" === xg.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(ip, {
            title: xg.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (xg.removeEventListener(qx, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), mb(xg, qx, this._visibilityStateListener)))
        }
        debug(xx) {
          !1 === xx ? (null == jp || jp.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == jp || jp.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const xx = this._originalUserConfig || {};
          return "advanced_disable_flags" in xx ? !!xx.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Kb.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(xx, px, gx, Zx, Px) {
            const Ux = px in xx && !Hg(xx[px]),
              bx = gx in xx && !Hg(xx[gx]);
            return Ux ? xx[px] : !!bx && (Px && Px.warn(`Config field '${gx}' is deprecated. Please use '${px}' instead. The old field will be removed in a future major version.`), xx[gx])
          }(xx, "advanced_disable_flags", "advanced_disable_decide", 0, Kb)
        }
        _runBeforeSend(xx) {
          var px;
          if (Hg(this.config.before_send)) return xx;
          const gx = Object.keys(null !== (px = xx.properties) && void 0 !== px ? px : {}).filter(Dg),
            Zx = Yg(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Px = xx;
          for (const Ux of Zx) try {
            if (Px = Ux(Px), Hg(Px)) {
              const px = `Event '${xx.event}' was rejected in beforeSend function`;
              return yg(xx.event) ? Kb.warn(`${px}. This can cause unexpected behavior.`) : Kb.info(px), null
            }
            Px.properties && !ng(Px.properties) || Kb.warn(`Event '${xx.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (px) {
            return Kb.error(`Error in beforeSend function for event '${xx.event}':`, px), null
          }
          for (const Ux of gx)
            if (Px.properties && Hg(Px.properties[Ux])) return Kb.warn(`Event '${xx.event}' had its '${Ux}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Px
        }
        getPageViewId() {
          var xx;
          return null === (xx = this.pageViewManager._currentPageview) || void 0 === xx ? void 0 : xx.pageViewId
        }
        captureTraceFeedback(xx, px) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(xx),
            $ai_feedback_text: px
          })
        }
        captureTraceMetric(xx, px, gx) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(xx),
            $ai_metric_name: px,
            $ai_metric_value: String(gx)
          })
        }
        _checkLocalStorageForDebug(xx) {
          const px = Xg(xx) && !xx,
            gx = kF._is_supported() && "true" === kF._get("ph_debug");
          return !px && (!!gx || xx)
        }
      };
    ms.__defaultExtensionClasses = {}, ms._noopLogger = (() => {
        const xx = () => {};
        return {
          trace: xx,
          debug: xx,
          info: xx,
          warn: xx,
          error: xx,
          fatal: xx
        }
      })(),
      function(xx, px) {
        for (let gx = 0; px.length > gx; gx++) xx.prototype[px[gx]] = Gb(xx.prototype[px[gx]])
      }(ms, ["identify"]);
    var Es = class {
      constructor(xx) {
        this.disabled = !1 === xx;
        const px = hg(xx) ? xx : {};
        this.thresholdPx = px.threshold_px || 30, this.timeoutMs = px.timeout_ms || 1e3, this.clickCount = px.click_count || 3, this.clicks = []
      }
      isRageClick(xx, px, gx) {
        if (this.disabled) return !1;
        const Zx = this.clicks[this.clicks.length - 1];
        if (Zx && Math.abs(xx - Zx.x) + Math.abs(px - Zx.y) < this.thresholdPx && this.timeoutMs > gx - Zx.timestamp) {
          if (this.clicks.push({
              x: xx,
              y: px,
              timestamp: gx
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: xx,
          y: px,
          timestamp: gx
        }];
        return !1
      }
    };
    const Rs = "$copy_autocapture",
      As = Wb("[AutoCapture]");

    function xa(xx, px) {
      return px.length > xx ? px.slice(0, xx) + "..." : px
    }

    function pa(xx) {
      if (xx.previousElementSibling) return xx.previousElementSibling;
      let px = xx;
      do {
        px = px.previousSibling
      } while (px && !HF(px));
      return px
    }
    var ga = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(xx) {
          var px;
          if (!Pf(xx)) return !0;
          const gx = null !== (px = this._refreshConfig().css_selector_ignorelist) && void 0 !== px ? px : GF,
            Zx = new Set;
          let Px = xx;
          for (; Px;) {
            if (Zx.size >= 1e3 || Zx.has(Px)) return !0;
            Zx.add(Px);
            const xx = Px,
              px = JF(xx);
            if (wg(px, "ph-no-capture") || wg(px, "ph-sensitive") || Uf(xx) || gx.some((px => OF(xx, px)))) return !0;
            const Ux = Px.parentNode;
            Px = XF(Ux) ? Ux.host : Ux && HF(Ux) ? Ux : null
          }
          return !1
        }
        _trackPointer(xx) {
          if (!this.isEnabled || "pointercancel" === xx.type) return void this._clearPointer();
          if ("pointerdown" === xx.type) {
            this._clearPointer();
            const gx = WF(xx);
            var px;
            return void(xx.isPrimary && 0 === xx.button && !xx.ctrlKey && gx && HF(gx) && (this._pointerDown = {
              target: gx,
              excluded: this._isExcludedPointerTarget(gx),
              id: xx.pointerId,
              x: xx.clientX,
              y: xx.clientY,
              released: !1,
              distinctId: null === (px = this._client) || void 0 === px ? void 0 : px.distinctId
            }))
          }
          const gx = this._pointerDown;
          gx && (xx.pointerId !== gx.id || Math.abs(xx.clientX - gx.x) > 5 || Math.abs(xx.clientY - gx.y) > 5 ? this._clearPointer() : "pointerup" === xx.type && (gx.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(xx) {
          var px;
          const gx = this._pointerDown;
          this._clearPointer();
          const Zx = WF(xx);
          if ((null == gx ? void 0 : gx.released) && gx.target.isConnected && gx.distinctId === (null === (px = this._client) || void 0 === px ? void 0 : px.distinctId) && xx.pointerId === gx.id && (xx.detail > 0 || "touch" === xx.pointerType || "pen" === xx.pointerType) && 0 === xx.button && 5 >= Math.abs(xx.clientX - gx.x) && 5 >= Math.abs(xx.clientY - gx.y) && Zx && (BF(Zx, "html") || BF(Zx, "body"))) {
            var Px;
            if (gx.excluded) return null;
            const xx = null !== (Px = this._refreshConfig().css_selector_ignorelist) && void 0 !== Px ? Px : GF;
            return [Zx, null == xg ? void 0 : xg.documentElement, null == xg ? void 0 : xg.body].some((px => {
              if (!px) return !1;
              const gx = JF(px);
              return wg(gx, "ph-no-capture") || wg(gx, "ph-sensitive") || !Pf(px) || Uf(px) || xx.some((xx => OF(px, xx)))
            })) ? null : gx.target
          }
        }
        constructor(xx) {
          this._configSource = xx, this.name = Ys, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Es(this._config.rageclick), this._elementSelectors = null
        }
        setup(xx) {
          this._compileUrlPatterns(), this._client = xx;
          const px = xx.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? px.dispose() : (this._remoteConfigSubscription = px, this.startIfEnabled())
        }
        dispose() {
          var xx;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var xx, px;
          return this._refreshConfig(), this._config.url_allowlist = null === (xx = this._config.url_allowlist) || void 0 === xx ? void 0 : xx.map((xx => new RegExp(xx))), this._config.url_ignorelist = null === (px = this._config.url_ignorelist) || void 0 === px ? void 0 : px.map((xx => new RegExp(xx))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void As.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!jp || !xg) return;
          const xx = this._domEventHandler = xx => {
            xx = xx || (null == jp ? void 0 : jp.event);
            try {
              if ("blur" === xx.type) return void this._clearPointer();
              if (0 === xx.type.indexOf("pointer")) return void this._trackPointer(xx);
              const px = "click" === xx.type ? this._recoverClickTarget(xx) : void 0;
              if (Cg(px)) return;
              this._captureEvent(xx, "$autocapture", px)
            } catch (xx) {
              As.error("Failed to capture event", xx)
            }
          };
          if (mb(jp, "blur", xx), mb(xg, "submit", xx, {
              capture: !0
            }), mb(xg, "change", xx, {
              capture: !0
            }), mb(xg, "click", xx, {
              capture: !0
            }), Ob(["pointerdown", "pointermove", "pointerup", "pointercancel"], (px => {
              mb(xg, px, xx, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const xx = this._copiedTextHandler = xx => {
              xx = xx || (null == jp ? void 0 : jp.event);
              try {
                this._captureEvent(xx, Rs)
              } catch (xx) {
                As.error("Failed to capture clipboard event", xx)
              }
            };
            mb(xg, "copy", xx, {
              capture: !0
            }), mb(xg, "cut", xx, {
              capture: !0
            }), mb(xg, "paste", xx, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == jp || jp.removeEventListener("blur", this._domEventHandler), Ob(["pointerdown", "pointermove", "pointerup", "pointercancel"], (xx => {
            null == xg || xg.removeEventListener(xx, this._domEventHandler, !0)
          })), null == xg || xg.removeEventListener("submit", this._domEventHandler, !0), null == xg || xg.removeEventListener("change", this._domEventHandler, !0), null == xg || xg.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == xg || xg.removeEventListener("copy", this._copiedTextHandler, !0), null == xg || xg.removeEventListener("cut", this._copiedTextHandler, !0), null == xg || xg.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(xx) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !xx.ok) return void this.startIfEnabled();
          const px = xx.config;
          px.elementsChainAsString && (this._elementsChainAsString = px.elementsChainAsString);
          const gx = px.autocapture_opt_out;
          var Zx;
          Xg(gx) && (null === (Zx = this._client) || void 0 === Zx || Zx.kv.set("$autocapture_disabled_server_side", gx), this._isDisabledServerSide = gx), this.startIfEnabled()
        }
        setElementSelectors(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          xx.size ? this._elementSelectorsByOwner.set(px, new Set(xx)) : this._elementSelectorsByOwner.delete(px);
          const gx = new Set;
          this._elementSelectorsByOwner.forEach((xx => {
            xx.forEach((xx => gx.add(xx)))
          })), this._elementSelectors = gx
        }
        getElementSelectors(xx, px) {
          var gx;
          const Zx = [];
          return null === (gx = this._elementSelectors) || void 0 === gx || gx.forEach((gx => {
            const Px = null == xg ? void 0 : xg.querySelectorAll(gx);
            null == Px || Px.forEach((Px => {
              xx !== Px && px !== Px || wg(Zx, gx) || Zx.push(gx)
            }))
          })), Zx
        }
        get isEnabled() {
          var xx, px;
          if (this._disposed) return !1;
          const gx = null === (xx = this._client) || void 0 === xx ? void 0 : xx.kv.get(Dx),
            Zx = this._isDisabledServerSide,
            Px = this._refreshConfig();
          if (!Px.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Ux = Px.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Cg(Zx) && !Xg(gx) && !Ux) return !1;
          const bx = null !== (px = this._isDisabledServerSide) && void 0 !== px ? px : !!gx;
          return !!Px.enabled && !bx
        }
        _captureEvent(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            gx = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Zx = gx || WF(xx);
          eF(Zx) && (Zx = Zx.parentNode || null);
          const Px = this._compileUrlPatterns();
          var Ux;
          "$autocapture" === px && "click" === xx.type && xx instanceof MouseEvent && Px.rageclick && (null === (Ux = this.rageclicks) || void 0 === Ux ? void 0 : Ux.isRageClick(xx.clientX, xx.clientY, xx.timeStamp || (new Date).getTime())) && pf(Zx, Px.rageclick) && this._captureEvent(xx, "$rageclick", gx);
          const bx = px === Rs,
            Fx = bx ? dP(dP({}, Px), {}, {
              dom_event_allowlist: void 0
            }) : Px;
          if (Zx && function(xx, px, gx, Zx, Px, Ux) {
              var bx;
              if (!jp || gf(xx)) return !1;
              if ((null == gx ? void 0 : gx.url_allowlist) && !DF(gx.url_allowlist, Ux)) return !1;
              if ((null == gx ? void 0 : gx.url_ignorelist) && DF(gx.url_ignorelist, Ux)) return !1;
              if (null == gx ? void 0 : gx.dom_event_allowlist) {
                const xx = gx.dom_event_allowlist;
                if (xx && !xx.some((xx => px.type === xx))) return !1
              }
              const {
                parentIsUsefulElement: Fx,
                targetElementList: fx
              } = Zf(xx, Zx);
              if (! function(xx, px) {
                  const gx = null == px ? void 0 : px.element_allowlist;
                  if (og(gx)) return !0;
                  for (const Zx of xx)
                    if (gx.some((xx => Zx.tagName.toLowerCase() === xx))) return !0;
                  return !1
                }(fx, gx)) return !1;
              if (!VF(fx, null == gx ? void 0 : gx.css_selector_allowlist)) return !1;
              if (VF(fx, null !== (bx = null == gx ? void 0 : gx.css_selector_ignorelist) && void 0 !== bx ? bx : GF)) return !1;
              try {
                const gx = jp.getComputedStyle(xx);
                if (gx && "pointer" === gx.getPropertyValue("cursor") && "click" === px.type) return !0
              } catch (xx) {}
              const zx = xx.tagName.toLowerCase();
              switch (zx) {
                case "html":
                  return !1;
                case "form":
                  return (Px || ["submit"]).indexOf(px.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Px || ["change", "click"]).indexOf(px.type) >= 0;
                default:
                  return Fx ? (Px || ["click"]).indexOf(px.type) >= 0 : (Px || ["click"]).indexOf(px.type) >= 0 && (tF.indexOf(zx) > -1 || "true" === xx.getAttribute("contenteditable"))
              }
            }(Zx, xx, Fx, bx, bx ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Px.getCurrentUrl
              }
            })) {
            var fx;
            const {
              props: gx,
              explicitNoCapture: Ux,
              target: bx
            } = function(xx, px) {
              let {
                e: gx,
                maskAllElementAttributes: Zx,
                maskAllText: Px,
                elementAttributeIgnoreList: Ux,
                elementsChainAsString: bx,
                disableCaptureUrlHashes: Fx
              } = px;
              var fx, zx;
              if (!HF(xx)) return {
                props: {}
              };
              const kx = [xx],
                sx = new Set([xx]);
              let ax = xx;
              for (; ax.parentNode && !BF(ax, "body") && 1e3 > kx.length;)
                if (XF(ax.parentNode)) {
                  const xx = ax.parentNode.host;
                  if (sx.has(xx)) break;
                  sx.add(xx), kx.push(xx), ax = xx
                } else {
                  if (!HF(ax.parentNode)) break;
                  if (sx.has(ax.parentNode)) break;
                  sx.add(ax.parentNode), kx.push(ax.parentNode), ax = ax.parentNode
                } const wx = "click" === gx.type && "http://www.w3.org/2000/svg" === xx.namespaceURI ? kx.findIndex((xx => BF(xx, "button") || BF(xx, "a"))) : -1;
              wx > 0 && (Px = Px || kx.slice(0, wx + 1).some((xx => !Pf(xx) || Uf(xx))));
              const Nx = [],
                lx = {};
              let Ix, cx = !1,
                vx = !1;
              if (Ob(kx, (xx => {
                  const px = Pf(xx);
                  if (BF(xx, "a") && !Zx && !(null == Ux ? void 0 : Ux.includes("href"))) {
                    const gx = xx.getAttribute("href");
                    cx = !!(px && gx && wf(gx)) && (Fx ? sP(gx) : gx)
                  }
                  wg(JF(xx), "ph-no-capture") && (vx = !0), Nx.push(function(xx, px, gx, Zx) {
                    let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Ux = xx.tagName.toLowerCase(),
                      bx = {
                        tag_name: Ux
                      };
                    tF.indexOf(Ux) > -1 && !gx && (bx.$el_text = "a" === Ux.toLowerCase() || "button" === Ux.toLowerCase() ? xa(1024, Nf(xx)) : xa(1024, KF(xx)));
                    const Fx = JF(xx);
                    px || (null == Zx ? void 0 : Zx.includes("class")) || 0 >= Fx.length || (bx.classes = Fx.filter((function(xx) {
                      return "" !== xx
                    }))), Ob(xx.attributes, (function(gx) {
                      var Ux;
                      if ((!Uf(xx) || -1 !== ["name", "id", "class", "aria-label"].indexOf(gx.name)) && !(null == Zx ? void 0 : Zx.includes(gx.name)) && !px && wf(gx.value) && (!Lg(Ux = gx.name) || "_ngcontent" !== Ux.substring(0, 10) && "_nghost" !== Ux.substring(0, 7))) {
                        let xx = gx.value;
                        "class" === gx.name && (xx = yF(xx).join(" ")), bx["attr__" + gx.name] = xa(1024, "href" === gx.name && Px ? sP(xx) : xx)
                      }
                    }));
                    let fx = 1,
                      zx = 1,
                      kx = xx;
                    for (; kx = pa(kx);) fx++, kx.tagName === xx.tagName && zx++;
                    return bx.nth_child = fx, bx.nth_of_type = zx, bx
                  }(xx, Zx, Px, Ux, Fx)), Ob(function(xx) {
                    if (!Pf(xx)) return {};
                    const px = {};
                    return Ob(xx.attributes, (function(xx) {
                      if (xx.name && 0 === xx.name.indexOf("data-ph-capture-attribute")) {
                        const gx = xx.name.replace("data-ph-capture-attribute-", ""),
                          Zx = xx.value;
                        gx && Zx && wf(Zx) && (px[gx] = Zx)
                      }
                    })), px
                  }(xx), ((xx, px) => {
                    ({}).hasOwnProperty.call(lx, px) || (lx[px] = xx)
                  }))
                })), vx) return {
                props: {},
                explicitNoCapture: vx
              };
              if (wx > 0 && (xx = kx[wx], Nx.splice(0, wx)), Px || (Nx[0].$el_text = BF(xx, "a") || BF(xx, "button") ? Nf(xx) : KF(xx)), cx) {
                var dx, Yx;
                Nx[0].attr__href = cx;
                const xx = null === (dx = tf(cx)) || void 0 === dx ? void 0 : dx.host,
                  px = null == jp || null === (Yx = jp.location) || void 0 === Yx ? void 0 : Yx.host;
                xx && px && xx !== px && (Ix = cx)
              }
              return {
                props: Vb((hx = gx.type, {
                  $event_type: hx,
                  $ce_version: 1
                }), bx ? {} : {
                  $elements: Nx
                }, {
                  $elements_chain: (qx = Nx, Yg(qx) ? function(xx) {
                    return xx.map((xx => {
                      var px, gx;
                      let Zx = "";
                      if (xx.tag_name && (Zx += xx.tag_name), xx.attr_class) {
                        xx.attr_class.sort();
                        for (const px of xx.attr_class) Zx += `.${px.replace(/"/g,"")}`
                      }
                      const Px = dP(dP(dP(dP({}, xx.text ? {
                          text: xx.text
                        } : {}), {}, {
                          "nth-child": null !== (px = xx.nth_child) && void 0 !== px ? px : 0,
                          "nth-of-type": null !== (gx = xx.nth_of_type) && void 0 !== gx ? gx : 0
                        }, xx.href ? {
                          href: xx.href
                        } : {}), xx.attr_id ? {
                          attr_id: xx.attr_id
                        } : {}), xx.attributes),
                        Ux = {};
                      return Mb(Px).sort(((xx, px) => {
                        let [gx] = xx, [Zx] = px;
                        return function(xx, px) {
                          return px > xx ? -1 : xx > px ? 1 : 0
                        }(gx, Zx)
                      })).forEach((xx => {
                        let [px, gx] = xx;
                        return Ux[If(px.toString())] = If(gx.toString())
                      })), Zx += ":", Zx += Mb(Ux).map((xx => {
                        let [px, gx] = xx;
                        return `${px}="${gx}"`
                      })).join(""), Zx
                    })).join(";")
                  }(function(xx) {
                    return xx.map((xx => {
                      var px, gx;
                      const Zx = {
                        text: null === (px = xx.$el_text) || void 0 === px ? void 0 : px.slice(0, 400),
                        tag_name: xx.tag_name,
                        href: null === (gx = xx.attr__href) || void 0 === gx ? void 0 : gx.slice(0, 2048),
                        attr_class: vf(xx),
                        attr_id: xx.attr__id,
                        nth_child: xx.nth_child,
                        nth_of_type: xx.nth_of_type,
                        attributes: {}
                      };
                      return Mb(xx).filter((xx => {
                        let [px] = xx;
                        return 0 === px.indexOf("attr__")
                      })).forEach((xx => {
                        let [px, gx] = xx;
                        return Zx.attributes[px] = gx
                      })), Zx
                    }))
                  }(qx)) : "")
                }, (null === (fx = Nx[0]) || void 0 === fx ? void 0 : fx.$el_text) ? {
                  $el_text: null === (zx = Nx[0]) || void 0 === zx ? void 0 : zx.$el_text
                } : {}, Ix && "click" === gx.type ? {
                  $external_click_url: Ix
                } : {}, lx),
                target: xx
              };
              var qx, hx
            }(Zx, {
              e: xx,
              maskAllElementAttributes: Px.maskAllElementAttributes,
              maskAllText: Px.maskAllText,
              elementAttributeIgnoreList: Px.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Px.disableCaptureUrlHashes
            });
            if (Ux) return !1;
            const Fx = this.getElementSelectors(Zx, bx);
            if (Fx && Fx.length > 0 && (gx.$element_selectors = Fx), px === Rs) {
              const px = xx.type || "clipboard";
              if ("paste" !== px) {
                var zx, kx;
                const xx = null == jp || null === (zx = jp.getSelection()) || void 0 === zx ? void 0 : zx.toString(),
                  px = QF(xx);
                if (!px) return !1;
                gx.$selected_content = px, gx.$clipboard_text_length = null !== (kx = null == xx ? void 0 : xx.length) && void 0 !== kx ? kx : 0
              }
              gx.$copy_type = px
            }
            return null === (fx = this._client) || void 0 === fx || fx.capture(px, gx), !0
          }
        }
        isBrowserSupported() {
          return qg(null == xg ? void 0 : xg.querySelectorAll)
        }
      },
      Za = class {
        constructor(xx) {
          this._instance = xx
        }
        refresh(xx) {
          const px = this._instance.config,
            gx = hg(px.autocapture) ? px.autocapture : void 0;
          xx.enabled = !!px.autocapture, xx.rageclick = px.rageclick, xx.maskAllElementAttributes = px.mask_all_element_attributes, xx.maskAllText = px.mask_all_text, xx.disableCaptureUrlHashes = px.disable_capture_url_hashes, xx.getCurrentUrl = px.get_current_url, xx.remoteRequestsDisabled = this._instance._shouldDisableFlags(), xx.url_allowlist = null == gx ? void 0 : gx.url_allowlist, xx.url_ignorelist = null == gx ? void 0 : gx.url_ignorelist, xx.dom_event_allowlist = null == gx ? void 0 : gx.dom_event_allowlist, xx.element_allowlist = null == gx ? void 0 : gx.element_allowlist, xx.css_selector_allowlist = null == gx ? void 0 : gx.css_selector_allowlist, xx.css_selector_ignorelist = null == gx ? void 0 : gx.css_selector_ignorelist, xx.element_attribute_ignorelist = null == gx ? void 0 : gx.element_attribute_ignorelist, xx.capture_copied_text = null == gx ? void 0 : gx.capture_copied_text
        }
      };
    const Pa = Wb("[ExceptionAutocapture]"),
      Ua = () => {},
      ba = xx => {
        var px;
        if (qg(xx)) return null !== (px = xx.__posthog_layer__) && void 0 !== px ? px : xx.__rrweb_layer__
      };

    function Fa(xx, px, gx) {
      try {
        if (!(px in xx)) return Ua;
        const Zx = {
            next: xx[px]
          },
          Px = gx((function() {
            for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
            return Zx.next.apply(this, px)
          }));
        return qg(Px) && (Px.prototype = Px.prototype || {}, Object.defineProperties(Px, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Zx
          }
        })), xx[px] = Px, () => {
          if (xx[px] === Px) return void(xx[px] = Zx.next);
          let gx = xx[px],
            Ux = ba(gx);
          for (; Ux;) {
            if (Ux.next === Px) return void(Ux.next = Zx.next);
            gx = Ux.next, Ux = ba(gx)
          }
        }
      } catch (xx) {
        return Ua
      }
    }
    const fa = Wb("[TracingHeaders]"),
      za = Wb("[Web Vitals]"),
      ka = 9e5,
      sa = ["CLS", "FCP", "INP", "LCP"],
      aa = ["INP", "LCP"],
      wa = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Na = "disabled",
      la = "lazy_loading",
      Ia = Wb("[SessionRecording]"),
      ca = [Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp],
      va = Wb("[Heatmaps]");

    function da(xx) {
      return hg(xx) && "clientX" in xx && "clientY" in xx && Bg(xx.clientX) && Bg(xx.clientY)
    }
    const Ya = Wb("[Product Tours]"),
      qa = xx => {
        var px;
        return !xx.config.disable_product_tours && !!(null === (px = xx.persistence) || void 0 === px ? void 0 : px.get_property(Vx))
      },
      ha = ["$set_once", "$set"],
      na = Wb("[SiteApps]"),
      oa = "Error while initializing PostHog app with config id ",
      La = (xx, px) => (null == xx ? void 0 : xx.then) ? xx.then(px) : px(xx),
      Ta = "SDK is not enabled or survey functionality is not yet loaded",
      Ca = "Disabled. Not loading surveys.";
    var Ha = class {
      constructor(xx, px) {
        this._configSource = xx, this._initialClientState = px, this.name = ns, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = xx => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!xx.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), ws.warn("Remote config unavailable. Not loading surveys.");
          const px = xx.config.surveys;
          if (Hg(px)) return ws.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Xg(px) ? px : px.length > 0, ws.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = xx => {
          this._activeMatchingSurveyCallbacks.slice().forEach((px => this._notifyActiveMatchingSurveyCallback(px, xx)))
        }
      }
      setup(xx) {
        if (!this._disposed) return this._initializingClient = xx, La(xx.kv.initialize(), (() => {
          if (this._initializingClient !== xx || this._disposed) return;
          this._initializingClient = void 0, this._client = xx;
          const px = xx.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? px.dispose() : (this._remoteConfigSubscription = px, this.loadIfEnabled())
        }))
      }
      dispose() {
        var xx, px, gx, Zx, Px;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, null === (px = this._surveyEventReceiver) || void 0 === px || px.dispose(), this._surveyEventReceiver = null, null === (gx = this._surveyManager) || void 0 === gx || null === (Zx = gx.dispose) || void 0 === Zx || Zx.call(gx), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((xx => {
          xx.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Px = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Px || Px.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((xx => clearTimeout(xx))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var xx, px;
        null === (xx = this._surveyManager) || void 0 === xx || null === (px = xx.clearInMemoryInProgressSurveyState) || void 0 === px || px.call(xx);
        try {
          var gx;
          null === (gx = this._surveyEventReceiver) || void 0 === gx || gx.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const xx = [];
          for (let px = 0; px < localStorage.length; px++) {
            const gx = localStorage.key(px);
            ((null == gx ? void 0 : gx.startsWith("seenSurvey_")) || (null == gx ? void 0 : gx.startsWith("inProgressSurvey_"))) && xx.push(gx)
          }
          xx.forEach((xx => localStorage.removeItem(xx)))
        } catch (xx) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const xx = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void ws.info("Already initializing surveys, skipping...");
        if (xx.disableSurveys) return void ws.info(Ca);
        if (xx.cookielessMode && this._configSource.isOptedOut()) return void ws.info("Not loading surveys in cookieless mode without consent.");
        const px = this._configSource.getExtensions();
        if (!px) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (og(this._isSurveysEnabled) && !xx.advancedEnableSurveys) return;
        const gx = this._isSurveysEnabled || xx.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const xx = px.generateSurveys;
          if (xx) return this._completeSurveyInitialization(xx, gx), void(this._isInitializingSurveys = !1);
          const Zx = px.loadExternalDependency;
          if (!Zx) return this._handleSurveyLoadError(Op), void(this._isInitializingSurveys = !1);
          Zx((xx => {
            try {
              if (this._disposed) return;
              const px = this._configSource.getExtensions();
              xx || !(null == px ? void 0 : px.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", xx) : this._completeSurveyInitialization(px.generateSurveys, gx)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (xx) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", xx), xx
        }
      }
      _completeSurveyInitialization(xx, px) {
        var gx, Zx;
        if (this._disposed) return;
        this._surveyManager = xx(px), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Px = null === (gx = null !== (Zx = this._client) && void 0 !== Zx ? Zx : this._initialClientState) || void 0 === gx ? void 0 : gx.kv.get(bp);
        Px && this._registerEventOrActionBasedSurveys(Px), ws.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(xx, px) {
        this._surveyInitializationFailed = !0, ws.error(xx, px), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: xx
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: xx
        })
      }
      onSurveysLoaded(xx) {
        return this._surveyCallbacks.push(xx), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((px => px !== xx))
        }
      }
      getSurveys(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var gx;
        const Zx = null !== (gx = this._client) && void 0 !== gx ? gx : this._initialClientState;
        if (!Zx || this._disposed) return;
        if (this._config.disableSurveys) return ws.info(Ca), xx([]);
        const Px = Zx.kv.get(bp);
        if (Px && !px) return xx(Px, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((px => {
          let {
            surveys: gx,
            context: Zx
          } = px;
          this._disposed || xx(gx, Zx)
        })).catch((xx => ws.error("Error in survey callback", xx)));
        const Ux = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Zx.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((xx => {
          try {
            return this._handleSurveyResponse(Zx, xx)
          } catch (xx) {
            return ws.error("Error processing surveys response", xx), this._handleSurveyResponse(Zx, {
              statusCode: 0,
              error: xx
            })
          }
        }), (xx => this._handleSurveyResponse(Zx, {
          statusCode: 0,
          error: xx
        })));
        this._getSurveysInFlightPromise = Ux;
        const bx = () => {
          this._getSurveysInFlightPromise === Ux && (this._getSurveysInFlightPromise = null)
        };
        Ux.then((px => {
          bx(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(px.context), xx(px.surveys, px.context))
        }), bx).catch((xx => ws.error("Error in survey callback", xx)))
      }
      _sendSurveysRequest(xx, px) {
        const gx = this._client;
        return gx ? gx.sendRequest(xx, px) : new Promise((xx => xx({
          statusCode: 0,
          error: new Error(Ta)
        })))
      }
      _handleSurveyResponse(xx, px) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Ta
          }
        };
        const gx = px.statusCode;
        if (200 !== gx || !px.json) {
          const xx = `Surveys API could not be loaded, status: ${gx}`;
          return 0 !== gx ? ws.error(xx) : px.error || ws.warn(xx), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: xx
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Zx = px.json.surveys || [];
        return xx.kv.set({
          [bp]: Zx,
          [Fp]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Zx), {
          surveys: Zx,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(xx) {
        var px;
        const gx = xx.filter((xx => function(xx) {
          return !(!xx.start_date || xx.end_date)
        }(xx) && (gs(xx) || function(xx) {
          var px;
          return !!(null === (px = xx.conditions) || void 0 === px || null === (px = px.actions) || void 0 === px || null === (px = px.values) || void 0 === px ? void 0 : px.length)
        }(xx))));
        null === (px = this._surveyEventReceiver) || void 0 === px || px.replace(gx)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var xx, px;
        const gx = null === (xx = null !== (px = this._client) && void 0 !== px ? px : this._initialClientState) || void 0 === xx ? void 0 : xx.kv.get(Fp);
        return Bg(gx) && Date.now() - gx > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Bg(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(xx, px) {
        var gx;
        const Zx = {
          id: xx,
          current_iteration: null !== (gx = null == px ? void 0 : px.iteration) && void 0 !== gx ? gx : null
        };
        Ns(Zx);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (xx) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(xx) {
        for (const px of this._surveyCallbacks) try {
          if (!xx.isLoaded) return px([], xx);
          this.getSurveys(px)
        } catch (xx) {
          ws.error("Error in survey callback", xx)
        }
      }
      getActiveMatchingSurveys(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Hg(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(xx, px);
        ws.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(xx) {
        var px, gx;
        if (this._disposed) return () => {};
        const Zx = {
          callback: xx,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Zx), this._startActiveMatchingSurveyConditions();
        const Px = null === (px = null !== (gx = this._client) && void 0 !== gx ? gx : this._initialClientState) || void 0 === px ? void 0 : px.kv.get(bp);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Px && !Hg(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Zx, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Zx), () => {
          var xx;
          Zx.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((xx => xx !== Zx)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (xx = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === xx || xx.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var xx, px, gx;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (xx = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== xx || (this._activeMatchingSurveyConditionsUnsubscribe = null === (px = (gx = this._configSource).onMatchingConditionsChanged) || void 0 === px ? void 0 : px.call(gx, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(xx, px) {
        if (this._disposed || !xx.active) return;
        const gx = ++xx.revision,
          Zx = Zx => {
            if (!this._disposed && xx.active && gx === xx.revision) try {
              const gx = null != px ? px : {
                  isLoaded: !0
                },
                Px = JSON.stringify([Zx, gx]);
              if (Px === xx.lastResult) return;
              xx.lastResult = Px, xx.callback(Zx, gx)
            } catch (xx) {
              ws.error("Error in active matching surveys callback", xx)
            }
          };
        try {
          px && !px.isLoaded ? Zx([]) : this.getActiveMatchingSurveys(Zx)
        } catch (xx) {
          ws.error("Error in active matching surveys callback", xx)
        }
      }
      _getSurveyById(xx) {
        let px = null;
        return this.getSurveys((gx => {
          var Zx;
          px = null !== (Zx = gx.find((px => px.id === xx))) && void 0 !== Zx ? Zx : null
        })), px
      }
      _checkSurveyEligibility(xx) {
        if (Hg(this._surveyManager)) return {
          eligible: !1,
          reason: Ta
        };
        const px = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        return px ? this._surveyManager.checkSurveyEligibility(px) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(xx) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Hg(this._surveyManager)) return {
          eligible: !1,
          reason: Ta
        };
        const px = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        return px ? this._surveyManager.checkSurveyRenderability(px) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(xx) {
        if (Hg(this._surveyManager)) return ws.warn("init was not called"), {
          visible: !1,
          disabledReason: Ta
        };
        const px = this._checkSurveyRenderability(xx);
        return {
          visible: px.eligible,
          disabledReason: px.reason
        }
      }
      canRenderSurveyAsync(xx, px) {
        return Hg(this._surveyManager) ? (ws.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Ta
        })) : new Promise((gx => {
          this.getSurveys((px => {
            var Zx;
            const Px = null !== (Zx = px.find((px => px.id === xx))) && void 0 !== Zx ? Zx : null;
            if (Px) {
              const xx = this._checkSurveyRenderability(Px);
              gx({
                visible: xx.eligible,
                disabledReason: xx.reason
              })
            } else gx({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), px)
        }))
      }
      renderSurvey(xx, px, gx) {
        var Zx;
        if (!this._configSource.isCapturing()) return;
        if (Hg(this._surveyManager)) return void ws.warn("init was not called");
        const Px = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        if (!(null == Px ? void 0 : Px.id)) return void ws.warn("Survey not found");
        if (!ls.includes(Px.type)) return void ws.warn(`Surveys of type ${Px.type} cannot be rendered in the app`);
        const Ux = null == xg ? void 0 : xg.querySelector(px);
        if (Ux) {
          if (null === (Zx = Px.appearance) || void 0 === Zx ? void 0 : Zx.surveyPopupDelaySeconds) {
            ws.info(`Rendering survey ${Px.id} with delay of ${Px.appearance.surveyPopupDelaySeconds} seconds`);
            const xx = setTimeout((() => {
              var px, Zx;
              this._renderTimeouts.delete(xx), !this._disposed && this._configSource.isCapturing() && (ws.info(`Rendering survey ${Px.id} with delay of ${null===(px=Px.appearance)||void 0===px?void 0:px.surveyPopupDelaySeconds} seconds`), null === (Zx = this._surveyManager) || void 0 === Zx || Zx.renderSurvey(Px, Ux, gx), ws.info(`Survey ${Px.id} rendered`))
            }), 1e3 * Px.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(xx)
          }
          this._surveyManager.renderSurvey(Px, Ux, gx)
        } else ws.warn("Survey element not found")
      }
      displaySurvey(xx, px) {
        var gx;
        if (!this._configSource.isCapturing()) return;
        if (Hg(this._surveyManager)) return void ws.warn("init was not called");
        const Zx = this._getSurveyById(xx);
        if (!Zx) return void ws.warn("Survey not found");
        let Px = Zx;
        if ((null === (gx = Zx.appearance) || void 0 === gx ? void 0 : gx.surveyPopupDelaySeconds) && px.ignoreDelay && (Px = dP(dP({}, Zx), {}, {
            appearance: dP(dP({}, Zx.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), px.displayType !== ez && px.initialResponses && ws.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === px.ignoreConditions) {
          const xx = this._checkSurveyEligibility(Zx);
          if (!xx.eligible) return void ws.warn("Survey is not eligible to be displayed: ", xx.reason)
        }
        px.displayType !== Xz ? this._surveyManager.handlePopoverSurvey(Px, px) : this.renderSurvey(Px, px.selector, px.properties)
      }
      cancelPendingSurvey(xx) {
        Hg(this._surveyManager) ? ws.warn("init was not called") : this._surveyManager.cancelSurvey(xx)
      }
      handlePageUnload() {
        var xx, px;
        null === (xx = this._surveyManager) || void 0 === xx || null === (px = xx.handlePageUnload) || void 0 === px || px.call(xx)
      }
    };

    function Ba(xx, px, gx) {
      if (Hg(xx)) return !1;
      switch (gx) {
        case "exact":
          return xx === px;
        case "contains": {
          const gx = px.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(gx, "i").test(xx)
        }
        case "regex":
          try {
            return new RegExp(px).test(xx)
          } catch (xx) {
            return !1
          }
        default:
          return !1
      }
    }
    var ea = class {
        constructor(xx) {
          this._instance = xx, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new mk, this._checkStep = (xx, px) => this._checkStepEvent(xx, px) && this._checkStepUrl(xx, px) && this._checkStepElement(xx, px) && this._checkStepProperties(xx, px), this._checkStepEvent = (xx, px) => !(null == px ? void 0 : px.event) || (null == xx ? void 0 : xx.event) === (null == px ? void 0 : px.event)
        }
        init() {
          var xx, px;
          og(null === (xx = this._instance) || void 0 === xx ? void 0 : xx._addCaptureHook) || (this._captureHookUnsubscribe = null === (px = this._instance) || void 0 === px ? void 0 : px._addCaptureHook(((xx, px) => {
            this.on(xx, px)
          })))
        }
        dispose() {
          var xx, px;
          null === (xx = this._captureHookUnsubscribe) || void 0 === xx || xx.call(this), this._captureHookUnsubscribe = void 0, null === (px = this._instance) || void 0 === px || null === (px = px.autocapture) || void 0 === px || px.setElementSelectors(new Set, this), this._debugEventEmitter = new mk
        }
        register(xx) {
          var px, gx;
          if (!og(null === (px = this._instance) || void 0 === px ? void 0 : px._addCaptureHook) && (xx.forEach((xx => {
              var px;
              this._actionRegistry.add(xx), null === (px = xx.steps) || void 0 === px || px.forEach((xx => {
                this._actionEvents.add((null == xx ? void 0 : xx.event) || "")
              }))
            })), null === (gx = this._instance) || void 0 === gx ? void 0 : gx.autocapture)) {
            const xx = new Set;
            this._actionRegistry.forEach((px => {
              var gx;
              null === (gx = px.steps) || void 0 === gx || gx.forEach((px => {
                (null == px ? void 0 : px.selector) && xx.add(px.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(xx, this)
          }
        }
        replace(xx) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(xx)
        }
        on(xx, px) {
          null != px && 0 != xx.length && (this._actionEvents.has(xx) || this._actionEvents.has(px.event)) && this._actionRegistry.forEach((xx => {
            this._checkAction(px, xx) && this._debugEventEmitter.emit("actionCaptured", xx.name)
          }))
        }
        _addActionHook(xx) {
          this.onAction("actionCaptured", (px => xx(px)))
        }
        _checkAction(xx, px) {
          if (null == (null == px ? void 0 : px.steps)) return !1;
          for (const gx of px.steps)
            if (this._checkStep(xx, gx)) return !0;
          return !1
        }
        onAction(xx, px) {
          return this._debugEventEmitter.on(xx, px)
        }
        _checkStepUrl(xx, px) {
          if (null == px ? void 0 : px.url) {
            var gx;
            const Zx = null == xx || null === (gx = xx.properties) || void 0 === gx ? void 0 : gx.$current_url;
            if (!Zx || "string" != typeof Zx) return !1;
            if (!Ba(Zx, px.url, px.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(xx, px) {
          return !!this._checkStepHref(xx, px) && !!this._checkStepText(xx, px) && !!this._checkStepSelector(xx, px)
        }
        _checkStepHref(xx, px) {
          var gx;
          if (!(null == px ? void 0 : px.href)) return !0;
          const Zx = this._getElementsList(xx);
          if (Zx.length > 0) return Zx.some((xx => Ba(xx.href, px.href, px.href_matching || "exact")));
          const Px = (null == xx || null === (gx = xx.properties) || void 0 === gx ? void 0 : gx.$elements_chain) || "";
          return !!Px && Ba(function(xx) {
            const px = xx.match(/(?::|")href="(.*?)"/);
            return px ? px[1] : ""
          }(Px), px.href, px.href_matching || "exact")
        }
        _checkStepText(xx, px) {
          var gx;
          if (!(null == px ? void 0 : px.text)) return !0;
          const Zx = this._getElementsList(xx);
          if (Zx.length > 0) return Zx.some((xx => Ba(xx.text, px.text, px.text_matching || "exact") || Ba(xx.$el_text, px.text, px.text_matching || "exact")));
          const Px = (null == xx || null === (gx = xx.properties) || void 0 === gx ? void 0 : gx.$elements_chain) || "";
          return !!Px && (Ux = function(xx) {
            const px = [],
              gx = /(?::|")text="(.*?)"/g;
            let Zx;
            for (; !Hg(Zx = gx.exec(xx));) px.includes(Zx[1]) || px.push(Zx[1]);
            return px
          }(Px), bx = px.text, Fx = px.text_matching || "exact", Ux.some((xx => Ba(xx, bx, Fx))));
          var Ux, bx, Fx
        }
        _checkStepSelector(xx, px) {
          var gx, Zx;
          if (!(null == px ? void 0 : px.selector)) return !0;
          const Px = null == xx || null === (gx = xx.properties) || void 0 === gx ? void 0 : gx.$element_selectors;
          if (null == Px ? void 0 : Px.includes(px.selector)) return !0;
          const Ux = (null == xx || null === (Zx = xx.properties) || void 0 === Zx ? void 0 : Zx.$elements_chain) || "";
          if (px.selector_regex && Ux) try {
            return new RegExp(px.selector_regex).test(Ux)
          } catch (xx) {
            return !1
          }
          return !1
        }
        _getElementsList(xx) {
          var px;
          return null == (null == xx || null === (px = xx.properties) || void 0 === px ? void 0 : px.$elements) ? [] : null == xx ? void 0 : xx.properties.$elements
        }
        _checkStepProperties(xx, px) {
          return !(null == px ? void 0 : px.properties) || 0 === px.properties.length || bs(px.properties.reduce(((xx, px) => {
            const gx = Yg(px.value) ? px.value.map(String) : null != px.value ? [String(px.value)] : [];
            return xx[px.key] = {
              values: gx,
              operator: px.operator || "exact"
            }, xx
          }), {}), null == xx ? void 0 : xx.properties)
        }
      },
      Xa = class {
        constructor(xx, px) {
          var gx, Zx;
          this._pendingActivatedItems = [], this._instance = xx, this._onActivationChanged = px, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (gx = this._instance) || void 0 === gx || null === (Zx = gx.onSessionId) || void 0 === Zx ? void 0 : Zx.call(gx, (xx => this._onSessionIdChanged(xx)))
        }
        _shouldPersistArmedActivation(xx) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(xx) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(xx, px) {
          return !!xx && bs(xx.propertyFilters, null == px ? void 0 : px.properties)
        }
        _buildEventToItemMap(xx, px) {
          const gx = new Map;
          return xx.forEach((xx => {
            var Zx;
            null === (Zx = xx.conditions) || void 0 === Zx || null === (Zx = Zx[px]) || void 0 === Zx || null === (Zx = Zx.values) || void 0 === Zx || Zx.forEach((px => {
              if (null == px ? void 0 : px.name) {
                const Zx = gx.get(px.name) || [];
                Zx.push(xx.id), gx.set(px.name, Zx)
              }
            }))
          })), gx
        }
        _getMatchingItems(xx, px, gx) {
          const Zx = (gx === dz ? this._eventToItems : this._cancelEventToItems).get(xx);
          let Px = [];
          return this._getItems((xx => {
            Px = xx.filter((xx => null == Zx ? void 0 : Zx.includes(xx.id)))
          })), Px.filter((Zx => {
            var Px;
            const Ux = null === (Px = Zx.conditions) || void 0 === Px || null === (Px = Px[gx]) || void 0 === Px || null === (Px = Px.values) || void 0 === Px ? void 0 : Px.find((px => px.name === xx));
            return this._doesEventMatchFilter(Ux, px)
          }))
        }
        register(xx) {
          this._register(xx, !1)
        }
        replace(xx) {
          this._register(xx, !0)
        }
        _register(xx, px) {
          var gx;
          og(null === (gx = this._instance) || void 0 === gx ? void 0 : gx._addCaptureHook) || (this._setupEventBasedItems(xx, px), this._setupActionBasedItems(xx, px))
        }
        _setupActionBasedItems(xx, px) {
          const gx = xx.filter((xx => {
            var px;
            return null === (px = xx.conditions) || void 0 === px || null === (px = px.actions) || void 0 === px || null === (px = px.values) || void 0 === px ? void 0 : px.length
          }));
          var Zx;
          if (px && this._actionToItems.clear(), 0 === gx.length) return void(px && (null === (Zx = this._actionMatcher) || void 0 === Zx || Zx.replace([])));
          this._actionMatcher || (this._actionMatcher = new ea(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((xx => this.onAction(xx))));
          const Px = [];
          gx.forEach((xx => {
            var px;
            null === (px = xx.conditions) || void 0 === px || null === (px = px.actions) || void 0 === px || px.values.forEach((px => {
              if (Px.push(px), px.name) {
                var gx;
                const Zx = null !== (gx = this._actionToItems.get(px.name)) && void 0 !== gx ? gx : [];
                Zx.includes(xx.id) || Zx.push(xx.id), this._actionToItems.set(px.name, Zx)
              }
            }))
          })), px ? this._actionMatcher.replace(Px) : this._actionMatcher.register(Px)
        }
        _mergeItemMaps(xx, px) {
          px.forEach(((px, gx) => {
            var Zx;
            const Px = null !== (Zx = xx.get(gx)) && void 0 !== Zx ? Zx : [];
            px.forEach((xx => {
              Px.includes(xx) || Px.push(xx)
            })), xx.set(gx, Px)
          }))
        }
        _setupEventBasedItems(xx, px) {
          var gx, Zx;
          const Px = xx.filter((xx => {
              var px, gx;
              return (null === (px = xx.conditions) || void 0 === px ? void 0 : px.events) && (null === (gx = xx.conditions) || void 0 === gx || null === (gx = gx.events) || void 0 === gx || null === (gx = gx.values) || void 0 === gx ? void 0 : gx.length) > 0
            })),
            Ux = xx.filter((xx => {
              var px, gx;
              return (null === (px = xx.conditions) || void 0 === px ? void 0 : px.cancelEvents) && (null === (gx = xx.conditions) || void 0 === gx || null === (gx = gx.cancelEvents) || void 0 === gx || null === (gx = gx.values) || void 0 === gx ? void 0 : gx.length) > 0
            })),
            bx = this._buildEventToItemMap(xx, dz),
            Fx = this._buildEventToItemMap(xx, Yz);
          px ? (this._eventToItems = bx, this._cancelEventToItems = Fx) : (this._mergeItemMaps(this._eventToItems, bx), this._mergeItemMaps(this._cancelEventToItems, Fx)), (0 !== Px.length || 0 !== Ux.length || xx.some((xx => {
            var px;
            return null === (px = xx.conditions) || void 0 === px || null === (px = px.actions) || void 0 === px || null === (px = px.values) || void 0 === px ? void 0 : px.length
          }))) && (null !== (gx = this._captureHookUnsubscribe) && void 0 !== gx || (this._captureHookUnsubscribe = null === (Zx = this._instance) || void 0 === Zx ? void 0 : Zx._addCaptureHook(((xx, px) => {
            this.onEvent(xx, px)
          }))))
        }
        onEvent(xx, px) {
          var gx, Zx;
          const Px = this._getLogger(),
            Ux = (null == px || null === (gx = px.properties) || void 0 === gx ? void 0 : gx.$survey_id) || (null == px || null === (Zx = px.properties) || void 0 === Zx ? void 0 : Zx.$product_tour_id);
          if (Ux && this.getActivatedIds().includes(Ux)) {
            const gx = this._activationOutcome(xx, Ux, px);
            if ("consume" === gx) return Px.info("event consumed activated item, removing it", {
              event: xx,
              itemId: Ux
            }), void this._deactivateItems([Ux]);
            if ("persist" === gx) return Px.info("shown item promoted to persisted activation", {
              event: xx,
              itemId: Ux
            }), this._persistActivation(Ux), void this._clearActivationTimestamps([Ux])
          }
          if (this._cancelEventToItems.has(xx)) {
            const gx = this._getMatchingItems(xx, px, Yz);
            gx.length > 0 && (Px.info("cancel event matched, cancelling items", {
              event: xx,
              itemsToCancel: gx.map((xx => xx.id))
            }), this._deactivateItems(gx.map((xx => xx.id))), gx.forEach((xx => this._cancelPendingItem(xx.id))))
          }
          if (!this._eventToItems.has(xx)) return;
          Px.info("event name matched", {
            event: xx,
            eventPayload: px,
            items: this._eventToItems.get(xx)
          });
          const bx = this._getMatchingItems(xx, px, dz);
          this._activateItems(bx.map((xx => xx.id)))
        }
        onAction(xx) {
          this._actionToItems.has(xx) && this._activateItems(this._actionToItems.get(xx) || [])
        }
        _activateItems(xx) {
          var px, gx;
          if (0 === xx.length) return;
          const Zx = !!(null === (px = this._instance) || void 0 === px || null === (gx = px.get_session_id) || void 0 === gx ? void 0 : gx.call(px)),
            Px = [];
          for (const Ux of xx) Zx && this._shouldPersistArmedActivation(Ux) ? this._persistActivation(Ux) && this._recordActivationTimestamp(Ux) : Px.push(Ux);
          Px.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Px])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(xx) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((px => px !== xx));
          const px = this._getPersistedActivatedIds();
          return !px.includes(xx) && (this._setActivatedItems([...px, xx]), this._stampActivationSession(), !0)
        }
        _deactivateItems(xx) {
          const px = new Set(xx);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((xx => !px.has(xx)));
          const gx = this._getRawPersistedActivatedIds(),
            Zx = gx.filter((xx => !px.has(xx)));
          Zx.length !== gx.length && (this._setActivatedItems(Zx), 0 === Zx.length && this._clearActivationSession()), this._clearActivationTimestamps(xx), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var xx;
            null === (xx = this._onActivationChanged) || void 0 === xx || xx.call(this)
          } catch (xx) {
            this._getLogger().error("Error while handling activated items change", xx)
          }
        }
        _getRawActivationTimestamps() {
          var xx;
          const px = this._getActivationTimestampsKey();
          if (!px) return {};
          const gx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[px];
          return gx && "object" == typeof gx ? gx : {}
        }
        _recordActivationTimestamp(xx) {
          if (!this._getActivationTimestampsKey()) return;
          const px = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(dP(dP({}, px), {}, {
            [xx]: Date.now()
          }))
        }
        _clearActivationTimestamps(xx) {
          if (!this._getActivationTimestampsKey()) return;
          const px = this._getRawActivationTimestamps(),
            gx = {};
          let Zx = !1;
          for (const [Px, Ux] of Object.entries(px)) xx.includes(Px) ? Zx = !0 : gx[Px] = Ux;
          Zx && (ng(gx) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(gx))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(xx) {
          if (!this._getPersistedActivatedIds().includes(xx)) return;
          const px = this._getRawActivationTimestamps()[xx];
          return Bg(px) ? px : void 0
        }
        _getRawPersistedActivatedIds() {
          var xx;
          const px = this._getActivatedKey();
          return (null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[px]) || []
        }
        _getPersistedActivatedIds() {
          var xx, px, gx;
          const Zx = this._getRawPersistedActivatedIds();
          if (0 === Zx.length) return [];
          const Px = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[this._getActivatedSessionKey()],
            Ux = null === (px = this._instance) || void 0 === px || null === (gx = px.get_session_id) || void 0 === gx ? void 0 : gx.call(px);
          return Ux && Px === Ux ? Zx : []
        }
        _stampActivationSession() {
          var xx, px;
          const gx = null === (xx = this._instance) || void 0 === xx || null === (px = xx.get_session_id) || void 0 === px ? void 0 : px.call(xx);
          gx && this._setActivatedSession(gx)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(xx) {
          var px;
          const gx = null === (px = this._instance) || void 0 === px || null === (px = px.persistence) || void 0 === px ? void 0 : px.props[this._getActivatedSessionKey()];
          if (gx && gx !== xx) {
            const xx = this._getRawPersistedActivatedIds(),
              px = this._getRawActivationTimestamps();
            xx.length > 0 && (this._setActivatedItems([]), xx.filter((xx => Bg(px[xx]))).forEach((xx => this._cancelPendingItem(xx)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), xx.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((xx => !this._isItemPermanentlyIneligible(xx)))
        }
        dispose() {
          var xx, px, gx;
          null === (xx = this._sessionIdUnsubscribe) || void 0 === xx || xx.call(this), this._sessionIdUnsubscribe = void 0, null === (px = this._captureHookUnsubscribe) || void 0 === px || px.call(this), this._captureHookUnsubscribe = void 0, null === (gx = this._actionMatcher) || void 0 === gx || gx.dispose(), this._actionMatcher = void 0
        }
        reset() {
          this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
        }
        getEventToItemsMap() {
          return this._eventToItems
        }
        _getActionMatcher() {
          return this._actionMatcher
        }
      },
      ya = class extends Xa {
        constructor(xx, px) {
          super(xx, px)
        }
        _getActivatedKey() {
          return fp
        }
        _getActivatedSessionKey() {
          return zp
        }
        _getActivationTimestampsKey() {
          return kp
        }
        _writeActivationTimestamps(xx) {
          var px;
          null === (px = this._instance) || void 0 === px || null === (px = px.persistence) || void 0 === px || px.register({
            $surveys_activated_timestamps: xx
          })
        }
        _clearActivationTimestampsStore() {
          var xx;
          null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx || xx.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(xx) {
          var px;
          let gx;
          this._getItems((px => {
            gx = px.find((px => px.id === xx))
          }));
          const Zx = null == gx || null === (px = gx.appearance) || void 0 === px ? void 0 : px.surveyPopupDelaySeconds;
          return Bg(Zx) && Zx > 0
        }
        _getShownEventName() {
          return oz
        }
        _getItems(xx) {
          var px;
          null === (px = this._instance) || void 0 === px || px.getSurveys(xx)
        }
        _cancelPendingItem(xx) {
          var px;
          null === (px = this._instance) || void 0 === px || px.cancelPendingSurvey(xx)
        }
        _getLogger() {
          return ws
        }
        _setActivatedItems(xx) {
          var px;
          null === (px = this._instance) || void 0 === px || null === (px = px.persistence) || void 0 === px || px.register({
            $surveys_activated: xx
          })
        }
        _setActivatedSession(xx) {
          var px;
          null === (px = this._instance) || void 0 === px || null === (px = px.persistence) || void 0 === px || px.register({
            $surveys_activated_session: xx
          })
        }
        _clearActivatedSession() {
          var xx;
          null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx || xx.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(xx, px, gx) {
          var Zx;
          if (xx === Tz && !1 === (null == gx || null === (Zx = gx.properties) || void 0 === Zx ? void 0 : Zx.$survey_completed)) return "ignore";
          let Px;
          return this._getItems((xx => {
            Px = xx.find((xx => xx.id === px))
          })), !Px || function(xx) {
            var px;
            return gs(xx) && !!(null === (px = xx.conditions) || void 0 === px || null === (px = px.events) || void 0 === px ? void 0 : px.repeatedActivation) || "always" === xx.schedule
          }(Px) ? xx === oz ? "consume" : "ignore" : xx === oz ? "persist" : xx === Lz || xx === Tz ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Da = class {
        constructor(xx) {
          this._instance = xx
        }
        initialize() {}
        get(xx) {
          if ("string" == typeof xx) return this._instance.get_property(xx);
          const px = {};
          for (const gx of xx) {
            const xx = this._instance.get_property(gx);
            og(xx) || (px[gx] = xx)
          }
          return px
        }
        set(xx, px) {
          this._instance.register("string" == typeof xx ? {
            [xx]: px
          } : xx)
        }
        remove(xx) {
          "string" != typeof xx ? xx.forEach((xx => this._instance.unregister(xx))) : this._instance.unregister(xx)
        }
      },
      Ja = class {
        constructor(xx) {
          this._instance = xx
        }
        get() {
          const xx = this._instance.config;
          return {
            disableSurveys: xx.disable_surveys,
            cookielessMode: !!xx.cookieless_mode,
            advancedEnableSurveys: xx.advanced_enable_surveys,
            requestTimeoutMs: xx.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const xx = null == fg ? void 0 : fg.__PosthogExtensions__;
          if (!xx) return;
          const {
            generateSurveys: px,
            loadExternalDependency: gx
          } = xx;
          return {
            generateSurveys: px ? xx => px(this._instance, xx) : void 0,
            loadExternalDependency: gx ? xx => gx(this._instance, "surveys", xx) : void 0
          }
        }
        createEventReceiver(xx) {
          return new ya(this._instance, xx)
        }
        onMatchingConditionsChanged(xx) {
          const px = this._instance._addCaptureHook((px => {
              "$pageview" !== px && px !== oz && px !== Lz && px !== Tz || xx()
            })),
            gx = () => xx();
          mb(jp, "PHSurveyShown", gx);
          let Zx = !1;
          const Px = this._instance.onFeatureFlags((() => {
            Zx && xx()
          }));
          return Zx = !0, () => {
            Zx = !1, px(), Px(), null == jp || jp.removeEventListener("PHSurveyShown", gx)
          }
        }
      };
    const Qa = (null == jp ? void 0 : jp.location) ? Mf(jp.location.hash, "__posthog") || Mf(location.hash, "state") : null,
      Ka = "_postHogToolbarParams",
      Wa = Wb("[Toolbar]"),
      ta = Wb("[FeatureFlags]"),
      Oa = Wb("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Va = "\" failed. Feature flags didn't load in time.",
      Ma = [502, 504],
      Ga = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Sa = "connection_error",
      ua = xx => {
        const px = {};
        for (let gx = 0; xx.length > gx; gx++) px[xx[gx]] = !0;
        return px
      },
      ia = xx => {
        const px = {};
        for (const [gx, Zx] of Mb(xx || {})) Zx && (px[gx] = Zx);
        return px
      };
    var ra = class {
      constructor(xx) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = ta, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const xx = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, xx && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var xx, px;
          const gx = this._refreshIntervalMs,
            Zx = null !== (xx = this._dueRefreshIntervalMs) && void 0 !== xx ? xx : gx;
          og(gx) || og(Zx) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (px = this._lastRefreshAt) && void 0 !== px ? px : 0) < Zx || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? gx : Math.min(2 * Zx, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var xx;
          "visible" === (null === (xx = this._document) || void 0 === xx ? void 0 : xx.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = xx
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(xx) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (xx) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = xx, this._logger = xx.logger.createLogger("[FeatureFlags]"), La(xx.kv.initialize(), (() => {
          this._initializingClient === xx && (this._initializingClient = void 0, this._client = xx, this._finishSetup(xx))
        }))
      }
      _finishSetup(xx) {
        var px;
        if (this._client === xx) return this._window && mb(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = xx.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (px = this._crossTabPersistence) || void 0 === px ? void 0 : px.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var xx;
        const px = this._config.refreshIntervalMs,
          gx = !this._config.remoteRequestsDisabled && this._document && !og(px) && px > 0 ? px : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = gx), gx !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), og(gx) || (this._refreshIntervalMs = gx, this._dueRefreshIntervalMs = gx, this._scheduleNextRefresh(), (null === (xx = this._document) || void 0 === xx ? void 0 : xx.addEventListener) && (mb(this._document, qx, this._onVisibilityChange), tb(Ga, (xx => {
          mb(this._document, xx, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        og(this._refreshIntervalMs) || (og(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var xx, px;
        og(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (xx = this._document) || void 0 === xx || null === (px = xx.removeEventListener) || void 0 === px || px.call(xx, "visibilitychange", this._onVisibilityChange), tb(Ga, (xx => {
          var px, gx;
          null === (px = this._document) || void 0 === px || null === (gx = px.removeEventListener) || void 0 === gx || gx.call(px, xx, this._onUserInteraction, {
            capture: !0
          })
        }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
      }
      destroy() {
        this._dispose()
      }
      dispose() {
        this._dispose()
      }
      _dispose() {
        var xx, px, gx;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Fx"), this._settleReloads(this._activeReloads, "Fx"), this._client && (this._clearDebouncer(), null === (xx = this._dynamicProperties) || void 0 === xx || xx.dispose(), this._dynamicProperties = void 0, null === (px = this._crossTabPersistenceUnsubscribe) || void 0 === px || px.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (gx = this._window) || void 0 === gx || gx.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(xx) {
        var px;
        return this._bootstrapState && xx in this._bootstrapState ? this._bootstrapState[xx] : null === (px = this._client) || void 0 === px ? void 0 : px.kv.get(xx)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var xx;
        return !og(null === (xx = this._client) || void 0 === xx ? void 0 : xx.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(xx) {
        this._persist((() => {
          var px;
          return null === (px = this._client) || void 0 === px ? void 0 : px.kv.set(xx)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(xx, px, gx) {
        if (!this._crossTabPersistence || !xx.$enabled_feature_flags) return;
        const Zx = this._prop("$enabled_feature_flags") || {},
          Px = xx.$enabled_feature_flags || {},
          Ux = px.flags || px.featureFlags,
          bx = px.flags ? Object.entries(px.flags).filter((xx => {
            let [, px] = xx;
            return !(null == px ? void 0 : px.failed)
          })).map((xx => {
            let [px] = xx;
            return px
          })) : [],
          zx = !!px.errorsWhileComputingFlags && !!px.flags,
          Nx = zx ? bx : gx && !Yg(Ux) ? Object.keys(Ux || {}) : Array.from(new Set([...Object.keys(Zx), ...Object.keys(Px)])),
          lx = this._prop("$feature_flag_payloads") || {},
          Ix = xx.$feature_flag_payloads || {},
          cx = zx || gx ? Nx : Array.from(new Set([...Object.keys(lx), ...Object.keys(Ix)])),
          dx = !zx && !gx,
          Yx = !!dx || Nx,
          qx = !!dx || cx,
          hx = {
            [Fx]: Yx,
            [wx]: Yx,
            [vx]: qx
          };
        xx.$feature_flag_details && (hx[fx] = Yx);
        for (const Fx of [sx, kx, ax]) og(xx[Fx]) || (hx[Fx] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(hx)
      }
      _remove(xx) {
        this._persist((() => {
          var px;
          return null === (px = this._client) || void 0 === px ? void 0 : px.kv.remove(xx)
        }))
      }
      _persist(xx) {
        try {
          xx()
        } catch (xx) {
          this._logger.error("Failed to update feature flag persistence", xx)
        }
      }
      _rebuildEventProperties() {
        const xx = {};
        for (const Zx of [Fx, vx, sx, dx]) {
          const px = this._prop(Zx);
          og(px) || (xx[Zx] = px)
        }
        this._baseEventProperties = xx;
        const px = dP({}, xx),
          gx = this._prop(wx);
        if (gx)
          for (const [Zx, Px] of Object.entries(gx)) px[`$feature/${Zx}`] = Px;
        this._eventPropertiesWithFlagValues = px
      }
      _isCacheStale() {
        const xx = this._config.cacheTtlMs;
        if (!xx || 0 >= xx) return !1;
        const px = this._prop(kx);
        return "number" != typeof px || Date.now() - px > xx
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const xx = this._config.evaluationContexts;
        return (null == xx ? void 0 : xx.length) ? xx.filter((xx => {
          const px = xx && "string" == typeof xx && xx.trim().length > 0;
          return px || this._logger.error("Invalid evaluation context found:", xx, "Expected non-empty string"), px
        })) : []
      }
      _getValidFlagKeys() {
        const xx = this._config.flagKeys;
        if (!og(xx)) return xx.filter((xx => {
          const px = xx && "string" == typeof xx && xx.trim().length > 0;
          return px || this._logger.error("Invalid flag key found:", xx, "Expected non-empty string"), px
        }))
      }
      initialize() {
        var xx, px;
        const gx = this._config,
          Zx = null !== (xx = null === (px = gx.bootstrap) || void 0 === px ? void 0 : px.featureFlags) && void 0 !== xx ? xx : {};
        if (Object.keys(Zx).length) {
          var Px, Ux;
          const xx = null !== (Px = null === (Ux = gx.bootstrap) || void 0 === Ux ? void 0 : Ux.featureFlagPayloads) && void 0 !== Px ? Px : {},
            px = Object.keys(Zx).filter((xx => !og(Zx[xx]))).reduce(((xx, px) => (xx[px] = Zx[px], xx)), {}),
            bx = Object.keys(xx).filter((xx => px[xx])).reduce(((px, gx) => (px[gx] = xx[gx], px)), {});
          return this._receivedFeatureFlags({
            featureFlags: px,
            featureFlagPayloads: bx
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(xx, px, gx) {
        var Zx, Px;
        const Ux = (null == gx ? void 0 : gx.merge) && null !== (Zx = this._prop("$enabled_feature_flags")) && void 0 !== Zx ? Zx : {},
          bx = (null == gx ? void 0 : gx.merge) && null !== (Px = this._prop("$feature_flag_payloads")) && void 0 !== Px ? Px : {},
          Fx = dP(dP({}, Ux), xx),
          fx = dP(dP({}, bx), px),
          zx = {};
        for (const [kx, sx] of Object.entries(Fx)) zx[kx] = {
          key: kx,
          enabled: NU(sx),
          variant: lU(sx),
          reason: void 0,
          metadata: og(null == fx ? void 0 : fx[kx]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: fx[kx]
          }
        };
        this._receivedFeatureFlags({
          flags: zx
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const xx = this._prop(fx),
          px = this._prop(dx),
          gx = this._prop(Yx);
        if (!gx && !px) return xx || {};
        const Zx = Vb({}, xx || {}),
          Px = [...new Set([...Object.keys(gx || {}), ...Object.keys(px || {})])];
        for (const Fx of Px) {
          var Ux, bx;
          const xx = Zx[Fx],
            Px = null == px ? void 0 : px[Fx],
            fx = og(Px) ? null !== (Ux = null == xx ? void 0 : xx.enabled) && void 0 !== Ux && Ux : !!Px,
            zx = og(Px) ? null == xx ? void 0 : xx.variant : "string" == typeof Px ? Px : void 0,
            kx = null == gx ? void 0 : gx[Fx],
            sx = dP(dP({}, xx), {}, {
              enabled: fx,
              variant: fx ? null != zx ? zx : null == xx ? void 0 : xx.variant : void 0
            });
          fx !== (null == xx ? void 0 : xx.enabled) && (sx.original_enabled = null == xx ? void 0 : xx.enabled), zx !== (null == xx ? void 0 : xx.variant) && (sx.original_variant = null == xx ? void 0 : xx.variant), kx && (sx.metadata = dP(dP({}, null == xx ? void 0 : xx.metadata), {}, {
            payload: kx,
            original_payload: null == xx || null === (bx = xx.metadata) || void 0 === bx ? void 0 : bx.payload
          })), Zx[Fx] = sx
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: xx,
          overriddenPayloads: gx,
          finalDetails: Zx
        }), this._override_warning = !0), Zx
      }
      getAllFeatureFlags() {
        const xx = this.getFlagVariants(),
          px = this.getFlagPayloads();
        return Object.keys(xx).map((gx => {
          const Zx = xx[gx];
          return {
            key: gx,
            enabled: NU(Zx),
            variant: lU(Zx),
            payload: wU(px[gx])
          }
        }))
      }
      getFlagVariants() {
        const xx = this._prop(wx),
          px = this._prop(dx);
        if (!px) return xx || {};
        const gx = Vb({}, xx || {}),
          Zx = Object.keys(px);
        for (let Px = 0; Zx.length > Px; Px++) gx[Zx[Px]] = px[Zx[Px]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: xx,
          overriddenFlags: px,
          finalFlags: gx
        }), this._override_warning = !0), gx
      }
      getFlagPayloads() {
        const xx = this._prop(vx),
          px = this._prop(Yx);
        if (!px) return xx || {};
        const gx = Vb({}, xx || {}),
          Zx = Object.keys(px);
        for (let Px = 0; Zx.length > Px; Px++) gx[Zx[Px]] = px[Zx[Px]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: xx,
          overriddenPayloads: px,
          finalPayloads: gx
        }), this._override_warning = !0), gx
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((xx => {
          try {
            xx()
          } catch (xx) {
            this._logger.error("Error while running feature flags reloading callback", xx)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((xx => {
          this._pendingReloads.add(xx), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(xx, px) {
        xx.forEach((xx => xx({
          status: px
        }))), xx.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(xx) {
        return this._reloadingHandlers.push(xx), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((px => px !== xx))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(xx) {
        this.$anon_distinct_id = xx
      }
      setReloadingPaused(xx) {
        this._reloadingDisabled = xx
      }
      resetFlagCallReported() {
        this._remove(Ix)
      }
      _callFlagsEndpoint(xx) {
        var px;
        this._clearDebouncer();
        const gx = this._client;
        if (!gx || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Zx = {
          token: gx.projectToken,
          distinct_id: gx.distinctId,
          groups: gx.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: dP(dP(dP({}, gx.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: gx.library.name,
            $lib_version: gx.library.version
          }),
          group_properties: this._prop(Nx),
          timezone: Df()
        };
        og(gx.deviceId) || (Zx.$device_id = gx.deviceId), ((null == xx ? void 0 : xx.disableFlags) || this._config.featureFlagsDisabled) && (Zx.disable_flags = !0);
        const Px = this._getValidEvaluationEnvironments();
        Px.length && (Zx.evaluation_contexts = Px);
        const Ux = this._getValidFlagKeys();
        og(Ux) || (Zx.flag_keys = Ux);
        const bx = this._config.onlyEvaluateSurveyFeatureFlags,
          Fx = "/flags/?v=2" + (bx ? "&only_evaluate_survey_feature_flags=true" : ""),
          fx = this._requestGeneration,
          kx = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = kx, this._requestInFlight = !0;
        const sx = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          ax = xx => {
            var px, gx;
            const Px = null !== (px = xx.json) && void 0 !== px ? px : {},
              Ux = 200 !== xx.statusCode;
            if (this._requestInFlight = !1, fx !== this._requestGeneration) return void sx();
            if (this._trackStatusZeroReachability(xx.statusCode), Ux || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Zx.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(kx, "skipped");
            this._flagsLoadedFromRemote = !Ux;
            const Fx = [];
            xx.error ? Fx.push(xx.error instanceof Error && "AbortError" === xx.error.name ? "timeout" : xx.error instanceof Error ? Sa : "unknown_error") : 200 !== xx.statusCode && Fx.push(`api_error_${xx.statusCode}`), Px.errorsWhileComputingFlags && Fx.push("errors_while_computing_flags");
            const ax = !!(null === (gx = Px.quotaLimited) || void 0 === gx ? void 0 : gx.includes("feature_flags"));
            ax && Fx.push("quota_limited"), this._set({
              [zx]: Fx
            }), ax ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Zx.disable_flags || this._receivedFeatureFlags(Px, Ux, {
              partialResponse: bx
            }), this._settleReloads(kx, Zx.disable_flags ? "skipped" : Fx.length || !Px.flags && !Px.featureFlags ? "error" : "loaded"), sx()
          },
          wx = xx => {
            this._requestInFlight = !1, fx === this._requestGeneration ? (this._set({
              [zx]: [Sa]
            }), this._logger.error("Feature flag request failed", xx), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(kx, "error"), sx()) : sx()
          };
        let lx = null !== (px = this._config.requestMaxRetries) && void 0 !== px ? px : 1;
        const Ix = () => lx > 0 && fx === this._requestGeneration,
          cx = () => {
            if (fx !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(kx, "skipped"), void sx();
            try {
              gx.sendRequest(Fx, {
                target: "flags",
                method: "POST",
                body: Zx,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((xx => {
                if ((xx => Ma.includes(xx.statusCode) || (xx => 0 === xx.statusCode && xx.error instanceof Error && "AbortError" === xx.error.name)(xx))(xx) && Ix()) return lx--, void setTimeout(cx, 500);
                ax(xx)
              })).catch(wx)
            } catch (xx) {
              wx(xx)
            }
          };
        cx()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Qf(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(xx) {
        this._consecutiveStatusZeroFailures = Kf(xx, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var gx;
        if (px.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + xx + Va);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Zx = this.getFeatureFlagResult(xx, px);
        return null !== (gx = null == Zx ? void 0 : Zx.variant) && void 0 !== gx ? gx : null == Zx ? void 0 : Zx.enabled
      }
      getFeatureFlagDetails(xx) {
        return this.getFlagsWithDetails()[xx]
      }
      getFeatureFlagPayload(xx) {
        const px = this.getFeatureFlagResult(xx, {
          send_event: !1
        });
        return null == px ? void 0 : px.payload
      }
      getFeatureFlagResult(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (px.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + xx + Va);
        if (this._checkAndTriggerStaleRefresh()) return;
        const gx = this.getFlagVariants(),
          Zx = xx in gx,
          Px = gx[xx],
          Ux = this.getFlagPayloads()[xx],
          bx = String(Px),
          Fx = this._prop("$feature_flag_request_id") || void 0,
          fx = this._prop("$feature_flag_evaluated_at") || void 0;
        let zx, kx = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var sx;
          const xx = null === (sx = this._client) || void 0 === sx || null === (sx = sx.session) || void 0 === sx ? void 0 : sx.sessionId,
            px = this._prop(cx);
          xx && xx !== px && (kx = {}, zx = xx)
        }
        if (!px.send_event && "send_event" in px) zx && this._set({
          [Ix]: kx,
          [cx]: zx
        });
        else if (xx in kx && kx[xx].includes(bx)) zx && this._set({
          [Ix]: kx,
          [cx]: zx
        });
        else {
          var ax, wx, Nx, lx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx;
          Yg(kx[xx]) ? kx[xx].push(bx) : kx[xx] = [bx], this._set(dP({
            [Ix]: kx
          }, zx ? {
            [cx]: zx
          } : {}));
          const px = this.getFeatureFlagDetails(xx),
            gx = [...null !== (ax = this._prop("$feature_flag_errors")) && void 0 !== ax ? ax : []];
          og(Px) && gx.push("flag_missing");
          const Zx = {
            $feature_flag: xx,
            $feature_flag_response: Px,
            $feature_flag_payload: null != Ux ? Ux : null,
            $feature_flag_request_id: Fx,
            $feature_flag_evaluated_at: fx,
            $feature_flag_bootstrapped_response: null !== (wx = null === (Nx = this._config.bootstrap) || void 0 === Nx || null === (Nx = Nx.featureFlags) || void 0 === Nx ? void 0 : Nx[xx]) && void 0 !== wx ? wx : null,
            $feature_flag_bootstrapped_payload: null !== (lx = null === (vx = this._config.bootstrap) || void 0 === vx || null === (vx = vx.featureFlagPayloads) || void 0 === vx ? void 0 : vx[xx]) && void 0 !== lx ? lx : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          og(null == px || null === (dx = px.metadata) || void 0 === dx ? void 0 : dx.has_experiment) || (Zx.$feature_flag_has_experiment = px.metadata.has_experiment), og(null == px || null === (Yx = px.metadata) || void 0 === Yx ? void 0 : Yx.version) || (Zx.$feature_flag_version = px.metadata.version);
          const sx = null !== (qx = null == px || null === (hx = px.reason) || void 0 === hx ? void 0 : hx.description) && void 0 !== qx ? qx : null == px || null === (nx = px.reason) || void 0 === nx ? void 0 : nx.code;
          sx && (Zx.$feature_flag_reason = sx), (null == px || null === (ox = px.metadata) || void 0 === ox ? void 0 : ox.id) && (Zx.$feature_flag_id = px.metadata.id), og(null == px ? void 0 : px.original_variant) && og(null == px ? void 0 : px.original_enabled) || (Zx.$feature_flag_original_response = og(px.original_variant) ? px.original_enabled : px.original_variant), (null == px || null === (Lx = px.metadata) || void 0 === Lx ? void 0 : Lx.original_payload) && (Zx.$feature_flag_original_payload = null == px || null === (Tx = px.metadata) || void 0 === Tx ? void 0 : Tx.original_payload), gx.length && (Zx.$feature_flag_error = gx.join(",")), this._captureFeatureFlagCalled(Zx)
        }
        return Zx ? {
          key: xx,
          enabled: !!Px,
          variant: "string" == typeof Px ? Px : void 0,
          payload: wU(Ux)
        } : void 0
      }
      _captureFeatureFlagCalled(xx) {
        try {
          var px;
          null === (px = this._client) || void 0 === px || px.capture("$feature_flag_called", xx)
        } catch (xx) {
          this._logger.error("Failed to capture feature flag call", xx)
        }
      }
      getRemoteConfigPayload(xx, px) {
        this._getRemoteConfigPayload(xx, px)
      }
      _getRemoteConfigPayload(xx, px) {
        var gx = this;
        return Sg((function*() {
          const Zx = gx._client;
          if (!Zx) return;
          const Px = {
              distinct_id: Zx.distinctId,
              token: Zx.projectToken,
              person_properties: {
                $lib: Zx.library.name,
                $lib_version: Zx.library.version
              }
            },
            Ux = gx._getValidEvaluationEnvironments();
          Ux.length && (Px.evaluation_contexts = Ux);
          const bx = gx._getValidFlagKeys();
          let Fx;
          og(bx) || (Px.flag_keys = bx);
          try {
            var fx;
            const px = null === (fx = (yield Zx.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Px,
              compression: gx._config.compression,
              sentAt: "body",
              timeoutMs: gx._config.requestTimeoutMs
            })).json) || void 0 === fx ? void 0 : fx.featureFlagPayloads;
            Fx = (null == px ? void 0 : px[xx]) || void 0
          } catch (xx) {
            return void gx._logger.error("Remote config feature flag request failed", xx)
          }
          try {
            px(Fx)
          } catch (xx) {
            gx._logger.error("Remote config feature flag callback failed", xx)
          }
        }))()
      }
      isFeatureEnabled(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (px.fresh && !this._flagsLoadedFromRemote) return px.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + xx + Va), px.defaultValue;
        const gx = this.getFeatureFlag(xx, px);
        return og(gx) ? px.defaultValue : !!gx
      }
      addFeatureFlagsHandler(xx) {
        this.featureFlagEventHandlers.push(xx)
      }
      removeFeatureFlagsHandler(xx) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((px => px !== xx))
      }
      receivedFeatureFlags(xx, px, gx) {
        this._receivedFeatureFlags(xx, px, gx)
      }
      _receivedFeatureFlags(xx, px, gx) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Zx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Px = arguments.length > 4 ? arguments[4] : void 0,
            Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ta;
          const bx = ((xx, px) => {
              const gx = xx.flags;
              if (gx) {
                const px = Object.fromEntries(Object.keys(gx).map((xx => {
                    var px;
                    return [xx, null !== (px = gx[xx].variant) && void 0 !== px ? px : gx[xx].enabled]
                  }))),
                  Zx = Object.fromEntries(Object.keys(gx).filter((xx => gx[xx].enabled)).filter((xx => {
                    var px;
                    return !og(null === (px = gx[xx].metadata) || void 0 === px ? void 0 : px.payload)
                  })).map((xx => {
                    var px;
                    return [xx, null === (px = gx[xx].metadata) || void 0 === px ? void 0 : px.payload]
                  })));
                return dP(dP({}, xx), {}, {
                  featureFlags: px,
                  featureFlagPayloads: Zx
                })
              }
              return xx.featureFlags && px.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), xx
            })(xx, Ux),
            zx = bx.flags,
            Nx = bx.featureFlags,
            lx = bx.featureFlagPayloads;
          if (!Nx) return;
          const Ix = xx.requestId,
            cx = xx.evaluatedAt;
          if (Yg(Nx)) {
            Ux.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const xx = {};
            if (Nx)
              for (let px = 0; Nx.length > px; px++) xx[Nx[px]] = !0;
            return {
              [Fx]: Nx,
              [wx]: xx,
              [ax]: !1
            }
          }
          let dx = Nx,
            Yx = lx,
            qx = zx;
          if (null == Px ? void 0 : Px.partialResponse) {
            const xx = Object.keys(dx),
              Px = Yx || {};
            dx = dP(dP({}, px), dx), Yx = dP(dP({}, gx), Px), xx.forEach((xx => {
              xx in Px || null == Yx || delete Yx[xx]
            })), qx = dP(dP({}, Zx), qx)
          } else if (xx.errorsWhileComputingFlags)
            if (zx) {
              const xx = new Set(Object.keys(zx).filter((xx => {
                var px;
                return !(null === (px = zx[xx]) || void 0 === px ? void 0 : px.failed)
              })));
              dx = dP(dP({}, px), Object.fromEntries(Object.entries(dx).filter((px => {
                let [gx] = px;
                return xx.has(gx)
              }))));
              const Px = Object.fromEntries(Object.entries(Yx || {}).filter((px => {
                let [gx] = px;
                return xx.has(gx)
              })));
              Yx = dP(dP({}, gx), Px), xx.forEach((xx => {
                xx in Px || null == Yx || delete Yx[xx]
              })), qx = dP(dP({}, Zx), Object.fromEntries(Object.entries(qx || {}).filter((px => {
                let [gx] = px;
                return xx.has(gx)
              }))))
            } else dx = dP(dP({}, px), dx), Yx = dP(dP({}, gx), Yx), qx = dP(dP({}, Zx), qx);
          return dP(dP({
            [Fx]: Object.keys(ia(dx)),
            [wx]: dx || {},
            [vx]: Yx || {},
            [fx]: qx || {},
            [ax]: !0 === xx.minimalFlagCalledEvents
          }, Ix ? {
            [sx]: Ix
          } : {}), cx ? {
            [kx]: cx
          } : {})
        }(xx, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), gx, this._logger);
        if (Zx)
          if (!1 === (null == gx ? void 0 : gx.persist)) {
            const xx = !og(this._client.kv.get(wx));
            this._bootstrapState = Zx, xx || this._set(Zx)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Zx, xx, !!(null == gx ? void 0 : gx.partialResponse)), this._set(Zx);
        else px && this._fallBackToPersistedFlags();
        px || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(px)
      }
      override(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: xx,
          suppressWarning: px
        })
      }
      overrideFeatureFlags(xx) {
        this._overrideFeatureFlags(xx)
      }
      _overrideFeatureFlags(xx) {
        if (this._client) {
          if (!1 === xx) return this._remove([dx, Yx]), this._fireFeatureFlagsCallbacks(), void Oa.info("All overrides cleared");
          if (Yg(xx)) return this._set({
            [dx]: ua(xx)
          }), this._fireFeatureFlagsCallbacks(), void Oa.info("Flag overrides set", {
            flags: xx
          });
          if (xx && "object" == typeof xx && ("flags" in xx || "payloads" in xx)) {
            var px;
            const gx = xx;
            this._override_warning = Boolean(null !== (px = gx.suppressWarning) && void 0 !== px && px);
            const Zx = {},
              Px = gx.flags,
              Ux = gx.payloads;
            return Px && (Zx[dx] = Yg(Px) ? ua(Px) : Px), Ux && (Zx[Yx] = Ux), Object.keys(Zx).length && this._set(Zx), !1 === Px && !1 === Ux ? this._remove([dx, Yx]) : !1 === Px ? this._remove(dx) : !1 === Ux && this._remove(Yx), this._fireFeatureFlagsCallbacks(), !1 === Px ? Oa.info("Flag overrides cleared") : Px && Oa.info("Flag overrides set", {
              flags: Px
            }), void(!1 === Ux ? Oa.info("Payload overrides cleared") : Ux && Oa.info("Payload overrides set", {
              payloads: Ux
            }))
          }
          if (xx && "object" == typeof xx) return this._set({
            [dx]: xx
          }), this._fireFeatureFlagsCallbacks(), void Oa.info("Flag overrides set", {
            flags: xx
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: xx
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(xx) {
        if (this.addFeatureFlagsHandler(xx), this._hasLoadedFlags) {
          const {
            flags: px,
            flagVariants: gx
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            xx(px, gx)
          } catch (xx) {
            this._logger.error("Error while running feature flags callback", xx)
          }
        }
        return () => this.removeFeatureFlagsHandler(xx)
      }
      updateEarlyAccessFeatureEnrollment(xx, px, gx) {
        var Zx;
        const Px = (this._prop("$early_access_features") || []).find((px => px.flagKey === xx)),
          Ux = {
            [`$feature_enrollment/${xx}`]: px
          },
          bx = {
            $feature_flag: xx,
            $feature_enrollment: px,
            $set: Ux
          };
        Px && (bx.$early_access_feature_name = Px.name), gx && (bx.$feature_enrollment_stage = gx);
        const fx = dP(dP({}, this.getFlagVariants()), {}, {
          [xx]: px
        });
        null === (Zx = this._crossTabPersistence) || void 0 === Zx || Zx.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [xx],
          $enabled_feature_flags: [xx],
          $stored_person_properties: Object.keys(Ux)
        }), this._set({
          [Fx]: Object.keys(ia(fx)),
          [wx]: fx,
          [lx]: dP(dP({}, this._prop("$stored_person_properties") || {}), Ux)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var zx;
          null === (zx = this._client) || void 0 === zx || zx.capture("$feature_enrollment_update", bx)
        } catch (xx) {
          this._logger.error("Failed to capture early access feature enrollment", xx)
        }
      }
      getEarlyAccessFeatures(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = this._prop(bx);
        !Zx || px ? this._getEarlyAccessFeatures(xx, gx) : xx(Zx)
      }
      _getEarlyAccessFeatures(xx, px) {
        var gx = this;
        return Sg((function*() {
          const Zx = gx._client;
          if (!Zx) return;
          const Px = px ? `&${px.map((xx=>`stage=${xx}`)).join("&")}` : "";
          let Ux;
          try {
            const xx = yield Zx.sendRequest(`/api/early_access_features/?token=${Zx.projectToken}${Px}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!xx.json) return;
            Ux = xx.json.earlyAccessFeatures, gx._set({
              [bx]: Ux
            })
          } catch (xx) {
            return void gx._logger.error("Early access feature request failed", xx)
          }
          try {
            xx(Ux)
          } catch (xx) {
            gx._logger.error("Early access feature callback failed", xx)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const xx = this.getFlags(),
          px = this.getFlagVariants();
        return {
          flags: xx.filter((xx => px[xx])),
          flagVariants: Object.keys(px).filter((xx => px[xx])).reduce(((xx, gx) => (xx[gx] = px[gx], xx)), {})
        }
      }
      _fireFeatureFlagsCallbacks(xx) {
        this._rebuildEventProperties();
        const {
          flags: px,
          flagVariants: gx
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Zx => {
          try {
            Zx(px, gx, {
              errorsLoading: xx
            })
          } catch (xx) {
            this._logger.error("Error while running feature flags callback", xx)
          }
        }))
      }
      setPersonPropertiesForFlags(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(xx, px)
      }
      _setPersonPropertiesForFlags(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = this._prop("$stored_person_properties") || {},
          Zx = (null == xx ? void 0 : xx.$set) || ((null == xx ? void 0 : xx.$set_once) ? {} : xx),
          Px = null == xx ? void 0 : xx.$set_once,
          Ux = {};
        if (Px)
          for (const bx in Px)({}).hasOwnProperty.call(Px, bx) && (bx in gx || (Ux[bx] = Px[bx]));
        this._set({
          [lx]: dP(dP(dP({}, gx), Ux), Zx)
        }), px && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = dP({}, this._prop("$stored_person_properties") || {});
        xx.forEach((xx => {
          delete gx[xx]
        })), this._set({
          [lx]: gx
        }), px && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(lx), xx && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = this._prop("$stored_group_properties") || {},
          Zx = dP({}, gx);
        for (const Px of Object.keys(xx)) Zx[Px] = dP(dP({}, gx[Px]), xx[Px]);
        this._set({
          [Nx]: Zx
        }), px && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(xx) {
        if (xx) {
          const px = this._prop("$stored_group_properties") || {};
          this._set({
            [Nx]: dP(dP({}, px), {}, {
              [xx]: {}
            })
          })
        } else this._remove(Nx)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Fx"), this._settleReloads(this._activeReloads, "Fx"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const ma = Wb("[FeatureFlags]");
    var Ea = class {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(xx, px)
      }
      update(xx, px) {
        this._snapshot = ((xx, px) => {
          var gx, Zx, Px, Ux, bx, Fx, fx, zx;
          return {
            bootstrap: {
              featureFlags: null !== (gx = null === (Zx = xx.bootstrap) || void 0 === Zx ? void 0 : Zx.featureFlags) && void 0 !== gx ? gx : void 0,
              featureFlagPayloads: null !== (Px = null === (Ux = xx.bootstrap) || void 0 === Ux ? void 0 : Ux.featureFlagPayloads) && void 0 !== Px ? Px : void 0
            },
            remoteRequestsDisabled: px,
            featureFlagsDisabled: !!xx.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!xx.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!xx.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: xx.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (bx = xx.remote_config_refresh_interval_ms) && void 0 !== bx ? bx : 3e5,
            idleRefreshBackoff: og(xx.remote_config_refresh_interval_ms),
            requestTimeoutMs: xx.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Fx = xx.feature_flag_request_max_retries) && void 0 !== Fx ? Fx : 1),
            compression: xx.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (fx = null !== (zx = xx.evaluation_contexts) && void 0 !== zx ? zx : xx.evaluation_environments) && void 0 !== fx ? fx : [],
            flagKeys: Yg(xx.flag_keys) ? xx.flag_keys : void 0
          }
        })(xx, px), !xx.evaluation_environments || xx.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (ma.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), og(xx.flag_keys) || Yg(xx.flag_keys) || ma.error("Invalid flag_keys found:", xx.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const ja = xx => Kg(xx) && ("RangeError" === xx.name && 0 === xx.message.indexOf("Maximum call stack size exceeded") || "InternalError" === xx.name && "too much recursion" === xx.message),
      Ra = Wb("[Error tracking]"),
      Aa = "webkit-masked-url:",
      xw = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      pw = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Aa],
      gw = ["__firefox__", "__gCrWeb"],
      Zw = "Refusing to render web experiment since the viewer is a likely bot",
      Pw = {
        icontains: (xx, px) => px.toLowerCase().indexOf(xx.toLowerCase()) > -1,
        not_icontains: (xx, px) => -1 === px.toLowerCase().indexOf(xx.toLowerCase()),
        regex: (xx, px) => Zs(px, xx),
        not_regex: (xx, px) => !Zs(px, xx),
        exact: (xx, px) => px === xx,
        is_not: (xx, px) => px !== xx
      },
      Uw = Wb("[Conversations]"),
      bw = "Conversations not available yet.";

    function Fw(xx, px) {
      var gx, Zx, Px, Ux, bx, Fx, fx;
      const zx = null !== (gx = null == xx ? void 0 : xx.flushIntervalMs) && void 0 !== gx ? gx : 3e3,
        kx = null !== (Zx = null == xx ? void 0 : xx.maxBufferSize) && void 0 !== Zx ? Zx : 100,
        sx = (null == px ? void 0 : px.consoleCapture) ? void 0 : null !== (Px = null == xx ? void 0 : xx.maxLogsPerInterval) && void 0 !== Px ? Px : 1e3,
        ax = og(sx) ? Math.max(kx, 2048) : Math.max(kx, sx),
        wx = dP(dP({}, function() {
          let xx = "",
            px = "";
          try {
            var gx;
            const Zx = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Px = null == Zx || null === (gx = Zx.navigator) || void 0 === gx ? void 0 : gx.userAgent;
            Px && ([xx, px] = jZ(Px))
          } catch (xx) {}
          return function(xx, px) {
            const gx = function(xx) {
              if (xx) return {}.hasOwnProperty.call(Yb, xx) ? Yb[xx] : xx
            }(xx);
            return dP(dP({}, gx ? {
              "os.name": gx
            } : {}), px ? {
              "os.version": px
            } : {})
          }(xx, px)
        }()), null == xx ? void 0 : xx.resourceAttributes);
      return {
        serviceName: null !== (Ux = null !== (bx = null == wx ? void 0 : wx["service.name"]) && void 0 !== bx ? bx : null == xx ? void 0 : xx.serviceName) && void 0 !== Ux ? Ux : null == px ? void 0 : px.serviceNameDefault,
        serviceVersion: null !== (Fx = null == wx ? void 0 : wx["service.version"]) && void 0 !== Fx ? Fx : null == xx ? void 0 : xx.serviceVersion,
        environment: null !== (fx = null == wx ? void 0 : wx["deployment.environment"]) && void 0 !== fx ? fx : null == xx ? void 0 : xx.environment,
        resourceAttributes: wx,
        beforeSend: null == xx ? void 0 : xx.beforeSend,
        flushIntervalMs: zx,
        maxBufferSize: kx,
        maxQueueSize: ax,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: zx,
        maxLogsPerInterval: sx,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const fw = ["debug", "log", "warn", "error", "info"],
      zw = xx => {
        for (; null == xx ? void 0 : xx.__rrweb_original__;) xx = xx.__rrweb_original__;
        return xx
      },
      kw = "console",
      sw = "__posthogHandledLogsRequestError",
      aw = (xx, px) => {
        const gx = xx instanceof Error ? xx : new Error(px);
        return gx[sw] = !0, gx
      },
      ww = xx => !!xx && "object" == typeof xx && !0 === xx[sw];
    var Nw = class {
      get _coreLogger() {
        var xx = this;
        return dP(dP({}, this._logger), {}, {
          error: function() {
            for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
            gx.some(ww) || xx._logger.error(...gx)
          }
        })
      }
      constructor(xx, px) {
        var gx;
        this._configSource = xx, this._getSdkContext = px, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Wb("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var xx, px;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (xx = this._core) || void 0 === xx || xx.onReconnect(), null === (px = this._consoleCore) || void 0 === px || px.onReconnect())
        }, this._isLogsEnabled = !!(null === (gx = xx.get()) || void 0 === gx ? void 0 : gx.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Zx) {
            this._window = void 0
          }
          this._window && (mb(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(xx, px, gx, Zx) {
        this._listenForReconnect();
        const Px = Fw(this._configSource.get(), gx);
        return [new eb(this._createHost(xx, px), Px, this._coreLogger, (() => this._getSdkContext()), (xx => xx()), void 0, Zx), Px]
      }
      _getCore() {
        const xx = this._configSource.get();
        var px;
        return this._core && this._resolvedFrom === xx || (null === (px = this._core) || void 0 === px || px.reset(), this._resolvedFrom = xx, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (xx => {
          this._queue = xx
        }))), this._core
      }
      _getConsoleCore() {
        const xx = this._configSource.get();
        var px;
        return this._consoleCore && this._consoleResolvedFrom === xx || (null === (px = this._consoleCore) || void 0 === px || px.reset(), this._consoleResolvedFrom = xx, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (xx => {
          this._consoleQueue = xx
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, kw)), this._consoleCore
      }
      setup(xx) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = xx, this._logger = xx.logger.createLogger("[logs]"), La(xx.kv.initialize(), (() => {
          this._disposed || this._finishSetup(xx)
        }))
      }
      _finishSetup(xx) {
        var px;
        this._listenForReconnect(), (null === (px = this._configSource.get()) || void 0 === px ? void 0 : px.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && xx.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let gx = !1;
        const Zx = xx.onRemoteConfig((xx => {
          var px;
          gx = xx.ok && !0 === (null === (px = xx.config.logs) || void 0 === px ? void 0 : px.captureConsoleLogs), this.onRemoteConfig(xx)
        }));
        this._disposed ? Zx.dispose() : (this._remoteConfigSubscription = Zx, gx || this.loadIfEnabled())
      }
      dispose() {
        var xx, px, gx, Zx, Px, Ux, bx;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (px = this._window) || void 0 === px || px.removeEventListener("online", this._onReconnect), null === (gx = this._consoleLogsDispose) || void 0 === gx || gx.call(this), this._consoleLogsDispose = void 0, null === (Zx = this._core) || void 0 === Zx || Zx.clearQueue(), null === (Px = this._consoleCore) || void 0 === Px || Px.clearQueue(), null === (Ux = this._core) || void 0 === Ux || Ux.reset(), null === (bx = this._consoleCore) || void 0 === bx || bx.reset())
      }
      onRemoteConfig(xx) {
        var px, gx;
        if (this._disposed) return;
        const Zx = xx.ok ? null === (px = xx.config.logs) || void 0 === px ? void 0 : px.captureConsoleLogs : void 0;
        Hg(Zx) ? this._stopRecorderStartedByPersistedHint() : (null === (gx = this._client) || void 0 === gx || gx.kv.set(this._configSource.captureHintKey, !!Zx), Zx ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var xx, px, gx, Zx;
        this._stopConsoleRecorder(), null === (xx = this._core) || void 0 === xx || xx.clearQueue(), this._queue = [], null === (px = this._core) || void 0 === px || px.reset(), null === (gx = this._consoleCore) || void 0 === gx || gx.clearQueue(), this._consoleQueue = [], null === (Zx = this._consoleCore) || void 0 === Zx || Zx.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(xx) {
        !this._disposed && this._client && this._getCore().captureLog(xx)
      }
      captureConsoleLog(xx) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(xx)
      }
      captureBufferedConsoleLog(xx, px, gx) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(xx, {
          context: px,
          occurredAtMs: gx
        })
      }
      _onOptOut() {
        var xx;
        this._stopConsoleRecorder(), null === (xx = this._consoleCore) || void 0 === xx || xx.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var xx, px = this;
        if (this._isRecordingConsole || !(null === (xx = this._window) || void 0 === xx ? void 0 : xx.console)) return;
        const gx = Fw(this._configSource.get()).maxBufferSize;
        let Zx = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Zx = !1
        }));
        for (const Px of fw) {
          let Ux;
          try {
            Ux = zw(this._window.console[Px])
          } catch (xx) {
            continue
          }
          Ux && this._consoleRecorderUnpatchers.push(Fa(this._window.console, Px, (xx => {
            const bx = function() {
              for (var Ux = arguments.length, bx = new Array(Ux), Fx = 0; Fx < Ux; Fx++) bx[Fx] = arguments[Fx];
              try {
                Zx && px._recordConsoleEntry(Px, bx, gx)
              } catch (Px) {}
              return xx.apply(px._window.console, bx)
            };
            return bx.__rrweb_original__ = Ux, bx
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(xx, px, gx) {
        var Zx;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== px.length)
          if (null === (Zx = this._client) || void 0 === Zx ? void 0 : Zx.canCapture) {
            if (gx > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: xx,
                  args: px,
                  occurredAtMs: Date.now(),
                  context: this._getSdkContext()
                })
              } finally {
                this._isRecordingConsoleEntry = !1
              }
            }
          } else this._stopConsoleRecorder()
      }
      _stopConsoleRecorder() {
        if (this._consoleBuffer = [], this._isRecordingConsole) {
          this._isRecordingConsole = !1, this._consoleRecorderTimeout && (clearTimeout(this._consoleRecorderTimeout), this._consoleRecorderTimeout = void 0);
          for (const xx of this._consoleRecorderUnpatchers) xx();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const xx = this._consoleBuffer;
        return this._stopConsoleRecorder(), xx
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (xx, px) => this.captureLog({
            body: xx,
            level: "trace",
            attributes: px
          }),
          debug: (xx, px) => this.captureLog({
            body: xx,
            level: "debug",
            attributes: px
          }),
          info: (xx, px) => this.captureLog({
            body: xx,
            level: "info",
            attributes: px
          }),
          warn: (xx, px) => this.captureLog({
            body: xx,
            level: "warn",
            attributes: px
          }),
          error: (xx, px) => this.captureLog({
            body: xx,
            level: "error",
            attributes: px
          }),
          fatal: (xx, px) => this.captureLog({
            body: xx,
            level: "fatal",
            attributes: px
          })
        }), this._capture_logger
      }
      flushLogs(xx) {
        this._client && (xx ? this._flushViaTransport(xx) : (this._core && this._core.flush().catch((xx => this._logFlushError(xx))), this._consoleCore && this._consoleCore.flush().catch((xx => this._logFlushError(xx)))))
      }
      flush() {
        var xx = this;
        return Sg((function*() {
          var px, gx;
          const Zx = null === (px = xx._core) || void 0 === px ? void 0 : px.flush().catch((px => xx._logFlushError(px))),
            Px = null === (gx = xx._consoleCore) || void 0 === gx ? void 0 : gx.flush().catch((px => xx._logFlushError(px)));
          yield Zx, yield Px
        }))()
      }
      _logFlushError(xx) {
        ww(xx) || this._logger.error("PostHog logs flush failed:", xx)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const xx = this._getConsoleLoader();
        if (xx) {
          this._isLoading = !0;
          try {
            xx(((xx, px) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (xx || !px) this._logger.error("Could not load logs script", xx), this._stopConsoleRecorder();
                else {
                  const xx = this._takeConsoleBuffer();
                  this._consoleLogsDispose = px.initialize(this._client), this._isLoaded = !0, xx.length > 0 && px.replay(this._client, xx)
                }
            }))
          } catch (xx) {
            throw this._isLoading = !1, xx
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(xx, px) {
        const gx = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !gx.canCapture
          },
          getPersistedProperty: px => px === zg.LogsQueue ? xx() : void 0,
          setPersistedProperty(xx, gx) {
            xx === zg.LogsQueue && px(null != gx ? gx : [])
          },
          _sendLogsBatch: xx => this._sendLogsBatch(xx),
          getLibraryId: () => gx.library.name,
          getLibraryVersion: () => gx.library.version
        }
      }
      _sendLogsBatch(xx) {
        return new Promise((px => {
          if (Qf(this._consecutiveStatusZeroFailures, 3)) return void px({
            kind: "fatal",
            error: aw(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let gx = !1;
          const Zx = xx => {
              gx || (gx = !0, clearTimeout(Px), px(xx))
            },
            Px = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Zx({
                kind: "retry-later",
                error: aw(void 0, "logs request timed out")
              })
            }), 9e4),
            Ux = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: xx,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((xx => {
            var px;
            const gx = xx.statusCode;
            this._trackEndpointReachability(gx, Ux), gx >= 200 && 300 > gx ? Zx({
              kind: "ok"
            }) : 413 === gx ? Zx({
              kind: "too-large"
            }) : 0 !== gx && 408 !== gx && 429 !== gx && 500 > gx ? Zx({
              kind: "fatal",
              error: new Error(`logs request failed with status ${gx}`)
            }) : 0 === gx ? (xx.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Zx({
              kind: "retry-later",
              error: aw(xx.error, "logs request failed before receiving an HTTP response")
            })) : Zx({
              kind: "retry-later",
              error: null !== (px = xx.error) && void 0 !== px ? px : new Error(`logs request failed with status ${gx}`)
            })
          }), (xx => {
            Zx({
              kind: "retry-later",
              error: xx
            })
          }))
        }))
      }
      _trackEndpointReachability(xx, px) {
        (0 !== xx || px) && (this._consecutiveStatusZeroFailures = Kf(xx, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(xx) {
        this._queue.length > 0 && this._drainQueueViaTransport(xx, this._queue, this._resolvedConfig, this._client.library.name, (xx => {
          this._queue = xx
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(xx, this._consoleQueue, this._consoleResolvedConfig, kw, (xx => {
          this._consoleQueue = xx
        }))
      }
      _drainQueueViaTransport(xx, px, gx, Zx, Px) {
        if (0 === px.length) return;
        const Ux = px.map((xx => xx.record));
        Px([]);
        const bx = Tb(Ux, Lb(gx, this._client.library.name, this._client.library.version), Zx, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: bx,
          compression: "best-available",
          transport: xx,
          timeoutMs: 6e4
        }).catch((xx => this._logFlushError(xx)))
      }
    };
    const lw = Wb("[NetworkMetrics]"),
      Iw = () => {
        var xx;
        return (null == jp || null === (xx = jp.performance) || void 0 === xx ? void 0 : xx.now) ? jp.performance.now() : Date.now()
      },
      vw = {
        "http:": 80,
        "https:": 443
      },
      dw = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Yw = (xx, px) => {
        var gx;
        const Zx = String(px);
        return {
          method: String(xx).toUpperCase(),
          url: (null === (gx = tf(Zx)) || void 0 === gx ? void 0 : gx.href) || Zx
        }
      },
      qw = function(xx, px, gx, Zx, Px, Ux) {
        let bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Fx, fx;
          const zx = Px();
          if (!zx) return;
          const kx = gx || void 0,
            sx = Iw() - Zx,
            ax = tf(px.url);
          if (ax && "http:" !== ax.protocol && "https:" !== ax.protocol) return;
          const wx = {
              url: (null == ax ? void 0 : ax.href) || px.url,
              method: px.method
            },
            Nx = qg(zx.name) ? zx.name(wx) : Lg(zx.name) ? zx.name : "http.client.request.duration";
          if (!Nx) return;
          const lx = bx && !kx ? void 0 : ((xx, px) => xx ? 400 > xx ? void 0 : String(xx) : (null == px ? void 0 : px.name) || "_OTHER")(kx, Ux),
            Ix = dP(dP(dP(dP(dP({}, (xx => {
              const px = dw.has(xx) ? xx : "_OTHER";
              return dP({
                "http.request.method": px
              }, "_OTHER" === px && xx !== px ? {
                "http.request.method_original": xx
              } : {})
            })(wx.method)), ax ? (xx => {
              return {
                "server.address": xx.hostname.startsWith("[") && xx.hostname.endsWith("]") ? xx.hostname.slice(1, -1) : xx.hostname,
                "server.port": Number(xx.port) || vw[xx.protocol],
                "url.scheme": xx.protocol.slice(0, -1),
                "url.template": (px = xx.pathname, px.split("/").map((xx => (xx => /^\d+$/.test(xx) || xx.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(xx))(xx) ? ":id" : xx)).join("/"))
              };
              var px
            })(ax) : {}), kx ? {
              "http.response.status_code": kx
            } : {}), lx ? {
              "error.type": lx
            } : {}), null === (Fx = zx.attributes) || void 0 === Fx ? void 0 : Fx.call(zx, wx, {
              status: kx,
              durationMs: sx
            }));
          null === (fx = xx.metrics) || void 0 === fx || fx.histogram(Nx, sx, {
            unit: "ms",
            attributes: Ix
          })
        } catch (xx) {
          lw.error("Failed to record network metric", xx)
        }
      },
      hw = () => {},
      nw = (xx, px) => qg(null == jp ? void 0 : jp.fetch) ? Fa(jp, "fetch", (gx => function() {
        for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
        const bx = Iw(),
          Fx = gx.apply(this, Px);
        if (!px()) return Fx;
        try {
          var fx, zx, kx;
          const [gx, Zx] = Px, Ux = Yw(null !== (fx = null !== (zx = null == Zx ? void 0 : Zx.method) && void 0 !== zx ? zx : null == gx ? void 0 : gx.method) && void 0 !== fx ? fx : "GET", null !== (kx = null == gx ? void 0 : gx.url) && void 0 !== kx ? kx : gx);
          return Fx.then((gx => (qw(xx, Ux, null == gx ? void 0 : gx.status, bx, px, void 0, !0), gx)), (gx => {
            throw qw(xx, Ux, void 0, bx, px, gx), gx
          }))
        } catch (xx) {
          return lw.error("Failed to observe fetch", xx), Fx
        }
      })) : hw,
      ow = (xx, px) => {
        var gx;
        const Zx = null == jp || null === (gx = jp.XMLHttpRequest) || void 0 === gx ? void 0 : gx.prototype;
        if (!Zx) return hw;
        const Px = new WeakMap,
          Ux = Fa(Zx, "open", (xx => function() {
            for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
            try {
              (() => Yk.has(this))() || Px.set(this, Yw(gx[0], gx[1]))
            } catch (xx) {
              lw.error("Failed to observe XHR open", xx)
            }
            return xx.apply(this, gx)
          })),
          bx = Fa(Zx, "send", (gx => function() {
            let Zx;
            try {
              const gx = Px.get(this);
              if (gx && px()) {
                const Px = Iw();
                Zx = () => {
                  this.removeEventListener("loadend", Zx), qw(xx, gx, this.status, Px, px)
                }, mb(this, "loadend", Zx)
              }
            } catch (xx) {
              lw.error("Failed to observe XHR send", xx)
            }
            try {
              for (var Ux = arguments.length, bx = new Array(Ux), Fx = 0; Fx < Ux; Fx++) bx[Fx] = arguments[Fx];
              return gx.apply(this, bx)
            } catch (xx) {
              throw Zx && this.removeEventListener("loadend", Zx), xx
            }
          }));
        return () => {
          Ux(), bx()
        }
      },
      Lw = new WeakMap,
      Tw = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Cw = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Hw(xx) {
      if (xx) return !0 === xx ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== xx.intent,
        model: !1 !== xx.model
      }
    }

    function Bw(xx, px) {
      return {}.hasOwnProperty.call(xx, px)
    }

    function ew(xx, px) {
      const gx = Object.create(xx);
      return px && Object.defineProperty(gx, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: px
      }), gx
    }

    function Xw(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Lg(xx)) return;
      const Zx = xx.trim();
      return Zx ? (gx ? function(xx, px) {
        return function(xx) {
          return xx.length >= 10240 && (HU.test(xx) || function(xx) {
            const px = XU.exec(xx);
            if (!px) return !1;
            let gx;
            try {
              gx = decodeURIComponent(xx.slice(px[0].length))
            } catch (xx) {
              return !1
            }
            return yU.test(gx.replace(/[\r\n]/g, ""))
          }(xx) || eU.test(xx) && BU.test(xx))
        }(xx) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(xx, px, gx) {
          const Zx = 4 * gx.maxStringLength;
          if (xx.length > Zx) {
            const Px = px(xx.slice(0, function(xx, px) {
              let gx = px;
              for (; gx > 0 && !KU.test(xx[gx - 1]);) gx--;
              return gx
            }(xx, Zx)));
            if (Px.length >= 2 * gx.maxStringLength) return Px + gx.truncationSuffix
          }
          return px(xx)
        }(xx, (xx => function(xx) {
          return fb(xx, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(xx) {
          let px = xx.replace(SU, " ");
          return px = px.replace(uU, CU), px = px.replace(iU, CU), px = px.replace(rU, `$1${CU}`), px = px.replace(EU, sb), px = px.replace(mU, CU), px = px.replace(RU, `$1${CU}`), px = px.replace(AU, `$1${CU}`), px
        }(zb(xx)))), px)
      }(Zx, Cw) : Zx).slice(0, px) : void 0
    }

    function yw(xx) {
      try {
        return hg(xx) && !0 === xx.isError
      } catch (xx) {
        return !1
      }
    }
    const Dw = {
        featureFlags: class extends ra {
          constructor(xx) {
            const px = new Ea(xx.config, xx._shouldDisableFlags());
            super(px), this.name = qs, this._instance = xx, this._mutableConfigSource = px
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(xx, px) {
            this._mutableConfigSource.update(xx, px), this._onConfigUpdated()
          }
        }
      },
      Jw = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var xx;
            return !!(null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx ? void 0 : xx.isStarted)
          }
          get status() {
            var xx, px;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (xx = null === (px = this._lazyLoadedSessionRecording) || void 0 === px ? void 0 : px.status) && void 0 !== xx ? xx : this._recordingStatus
          }
          constructor(xx) {
            if (this._instance = xx, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Na, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var xx, px;
                if (!(null == xg ? void 0 : xg.visibilityState) || "visible" === xg.visibilityState) return !0;
                const gx = null == jp || null === (xx = jp.performance) || void 0 === xx || null === (px = xx.getEntriesByType) || void 0 === px ? void 0 : px.call(xx, "visibility-state");
                return !(null == gx ? void 0 : gx.length) || gx.some((xx => "visible" === xx.name))
              })(), this._onVisibilityChange = () => {
                var xx, px;
                "visible" === (null == xg ? void 0 : xg.visibilityState) && (this._documentWasEverVisible = !0, null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || null === (px = xx.setDocumentWasEverVisible) || void 0 === px || px.call(xx, !0))
              }, !this._instance.sessionManager) throw Ia.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == xg ? void 0 : xg.addEventListener) && mb(xg, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: xx = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var px;
            this._sessionRecordingDisposed = !0, null == xg || null === (px = xg.removeEventListener) || void 0 === px || px.call(xg, "visibilitychange", this._onVisibilityChange), xx ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var xx;
            const px = !!(null === (xx = this._instance.get_property("$session_recording_remote_config")) || void 0 === xx ? void 0 : xx.enabled),
              gx = !this._config.disable_session_recording,
              Zx = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return jp && px && gx && !Zx
          }
          startIfEnabledOrStop(xx) {
            var px;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (px = this._lazyLoadedSessionRecording) || void 0 === px ? void 0 : px.isStarted)) return;
            const gx = !og(Object.assign) && !og(Array.from);
            this._isRecordingEnabled && gx ? (this._lazyLoadAndStart(xx), Ia.info("starting")) : (this._recordingStatus = Na, this.stopRecording())
          }
          _lazyLoadAndStart(xx) {
            var px, gx;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = la), (null == fg || null === (px = fg.__PosthogExtensions__) || void 0 === px || null === (px = px.rrweb) || void 0 === px ? void 0 : px.record) && (null === (gx = fg.__PosthogExtensions__) || void 0 === gx ? void 0 : gx.initSessionRecording)) this._onScriptLoaded(xx);
              else {
                var Zx, Px;
                const px = this._instance.sessionManager;
                null === (Zx = fg.__PosthogExtensions__) || void 0 === Zx || null === (Px = Zx.loadExternalDependency) || void 0 === Px || Px.call(Zx, this._instance, this._scriptName, (gx => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === px) return gx ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Ia.error("could not load recorder", gx)) : void this._onScriptLoaded(xx);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var xx, px;
            null === (xx = this._persistFlagsOnSessionListener) || void 0 === xx || xx.call(this), this._persistFlagsOnSessionListener = void 0, null === (px = this._lazyLoadedSessionRecording) || void 0 === px || px.stop()
          }
          _discardRecording() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var px, gx;
            null === (px = this._persistFlagsOnSessionListener) || void 0 === px || px.call(this), this._persistFlagsOnSessionListener = void 0, null === (gx = this._lazyLoadedSessionRecording) || void 0 === gx || gx.discard({
              discardProducerEvents: xx
            })
          }
          _resetSampling() {
            var xx, px;
            null === (xx = this._persistence) || void 0 === xx || xx.unregister("$session_is_sampled"), null === (px = this._persistence) || void 0 === px || px.unregister("$replay_sample_rate")
          }
          _validateSampleRate(xx, px) {
            if (Hg(xx)) return null;
            const gx = Bg(xx) ? xx : parseFloat(xx);
            return "number" != typeof(Zx = gx) || !Number.isFinite(Zx) || 0 > Zx || Zx > 1 ? (Ia.warn(`${px} must be between 0 and 1. Ignoring invalid value:`, xx), null) : gx;
            var Zx
          }
          _persistRemoteConfig(xx) {
            if (this._persistence) {
              var px, gx;
              const Zx = this._persistence,
                Px = () => {
                  var px;
                  const gx = !1 === xx.sessionRecording ? void 0 : xx.sessionRecording,
                    Px = this._validateSampleRate(null === (px = this._config.session_recording) || void 0 === px ? void 0 : px.sampleRate, "session_recording.sampleRate"),
                    Ux = this._validateSampleRate(null == gx ? void 0 : gx.sampleRate, "remote config sampleRate"),
                    bx = null != Px ? Px : Ux;
                  Hg(bx) && this._resetSampling();
                  const Fx = null == gx ? void 0 : gx.minimumDurationMilliseconds;
                  Zx.register({
                    [Sx]: dP(dP({
                      cache_timestamp: Date.now(),
                      enabled: !!gx
                    }, gx), {}, {
                      networkPayloadCapture: dP({
                        capturePerformance: xx.capturePerformance
                      }, null == gx ? void 0 : gx.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == gx ? void 0 : gx.recordCanvas,
                        fps: null == gx ? void 0 : gx.canvasFps,
                        quality: null == gx ? void 0 : gx.canvasQuality
                      },
                      sampleRate: bx,
                      minimumDurationMilliseconds: og(Fx) ? null : Fx,
                      endpoint: null == gx ? void 0 : gx.endpoint,
                      triggerMatchType: null == gx ? void 0 : gx.triggerMatchType,
                      masking: null == gx ? void 0 : gx.masking,
                      urlTriggers: null == gx ? void 0 : gx.urlTriggers,
                      version: null == gx ? void 0 : gx.version,
                      triggerGroups: null == gx ? void 0 : gx.triggerGroups
                    })
                  })
                };
              Px(), null === (px = this._persistFlagsOnSessionListener) || void 0 === px || px.call(this), this._persistFlagsOnSessionListener = null === (gx = this._instance.sessionManager) || void 0 === gx ? void 0 : gx.onSessionId(Px)
            }
          }
          onRemoteConfig(xx) {
            const px = xx.ok ? xx.config : void 0;
            return px && "sessionRecording" in px ? !1 === px.sessionRecording ? (this._persistRemoteConfig(px), void this._discardRecording()) : (this._persistRemoteConfig(px), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [ep]: !0
            }), Ia.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var gx;
            (null === (gx = this._lazyLoadedSessionRecording) || void 0 === gx ? void 0 : gx.log) ? this._lazyLoadedSessionRecording.log(xx, px): Ia.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var xx, px;
            const gx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.get_property(Sx);
            return (null == gx || null === (px = gx.scriptConfig) || void 0 === px ? void 0 : px.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const xx = this._instance.get_property(Sx);
            if (!xx) return !1;
            let px;
            try {
              px = "object" == typeof xx ? xx : JSON.parse(xx)
            } catch (xx) {
              return Ia.warn("persisted remote config for session recording is invalid and will be ignored", xx), !1
            }
            return !Hg(px.cache_timestamp) && 36e5 >= Date.now() - px.cache_timestamp
          }
          _onScriptLoaded(xx) {
            var px, gx, Zx;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (px = fg.__PosthogExtensions__) || void 0 === px ? void 0 : px.initSessionRecording)) return Ia.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Bp]: !0
              });
              var Px;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Px = fg.__PosthogExtensions__) || void 0 === Px ? void 0 : Px.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Ia.info("persisted remote config is stale, requesting fresh config before starting"), void new Oz(this._instance).load()
              }
              this._recordingStatus = la, null === (gx = (Zx = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === gx || gx.call(Zx, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(xx)
            } else this._recordingStatus = Na
          }
          onRRwebEmit(xx) {
            var px, gx;
            null === (px = this._lazyLoadedSessionRecording) || void 0 === px || null === (gx = px.onRRwebEmit) || void 0 === gx || gx.call(px, xx)
          }
          overrideLinkedFlag() {
            var xx, px;
            this._lazyLoadedSessionRecording || null === (px = this._persistence) || void 0 === px || px.register({
              $replay_override_linked_flag: !0
            }), null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || xx.overrideLinkedFlag()
          }
          overrideSampling() {
            var xx, px;
            this._lazyLoadedSessionRecording || null === (px = this._persistence) || void 0 === px || px.register({
              $replay_override_sampling: !0
            }), null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || xx.overrideSampling()
          }
          overrideTrigger(xx) {
            var px, gx;
            this._lazyLoadedSessionRecording || null === (gx = this._persistence) || void 0 === gx || gx.register({
              ["url" === xx ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (px = this._lazyLoadedSessionRecording) || void 0 === px || px.overrideTrigger(xx)
          }
          get sdkDebugProperties() {
            var xx;
            const px = {};
            for (const Zx of ca) {
              var gx;
              const xx = null === (gx = this._instance.sessionPersistence) || void 0 === gx ? void 0 : gx.get_property(Zx);
              og(xx) || (px[Zx] = xx)
            }
            return dP(dP({}, px), (null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx ? void 0 : xx.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(xx, px) {
            var gx;
            return !!(null === (gx = this._lazyLoadedSessionRecording) || void 0 === gx ? void 0 : gx.tryAddCustomEvent(xx, px))
          }
          flushBeforeIdentityReset() {
            var xx, px;
            null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || null === (px = xx.flushBeforeIdentityReset) || void 0 === px || px.call(xx)
          }
        }
      },
      Qw = {
        autocapture: class extends ga {
          constructor(xx) {
            super(new Za(xx)), this.instance = xx
          }
        },
        historyAutocapture: class {
          constructor(xx) {
            this._isFlushingPageview = !1, this._instance = xx, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const xx = this._getCaptureOptions();
            return !!(xx.path || xx.search || this._shouldCaptureHashChanges(xx))
          }
          startIfEnabled() {
            this.isEnabled && (Kb.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Kb.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            jp && jp.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(xx) {
            var px;
            if (!jp || (null === (px = jp.history[xx]) || void 0 === px ? void 0 : px.__posthog_wrapped__)) return;
            const gx = this;
            Fa(jp.history, xx, (px => function(Zx, Px, Ux) {
              var bx;
              gx._isUrlChanging(Ux) && gx._flushPendingPageview(), px.call(this, Zx, Px, Ux), gx._capturePageview(xx, !gx._isFlushingPageview && "popstate" !== (null == jp || null === (bx = jp.event) || void 0 === bx ? void 0 : bx.type))
            }))
          }
          _getCurrentLocation() {
            const xx = null == jp ? void 0 : jp.location;
            if (null == xx ? void 0 : xx.pathname) return {
              pathname: xx.pathname,
              search: xx.search,
              hash: xx.hash
            }
          }
          _getCaptureOptions() {
            const xx = this._instance.config.capture_pageview;
            return "history_change" === xx ? {
              path: !0
            } : hg(xx) ? xx : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(xx) {
            const px = this._getCaptureOptions(),
              gx = this._lastLocation;
            return !(!gx || !(px.path && xx.pathname !== gx.pathname || px.search && xx.search !== gx.search || this._shouldCaptureHashChanges(px) && xx.hash !== gx.hash))
          }
          _capturePageview(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              px || this._flushPendingPageview();
              const gx = this._getCurrentLocation();
              if (!gx) return;
              if (this._hasLocationChanged(gx)) {
                const gx = () => this._instance.capture(ip, {
                  navigation_type: xx
                });
                px ? (this._pendingPageview = gx, Promise.resolve().then((() => this._flushPendingPageview()))) : gx()
              }
              this._lastLocation = gx
            } catch (px) {
              Kb.error(`Error capturing ${xx} pageview`, px)
            }
          }
          _isUrlChanging(xx) {
            var px, gx;
            return !(Hg(xx) || !jp) && (null === (px = tf(String(xx))) || void 0 === px ? void 0 : px.href) !== (null === (gx = jp.location) || void 0 === gx ? void 0 : gx.href)
          }
          _flushPendingPageview() {
            const xx = this._pendingPageview;
            if (xx) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                xx()
              } catch (xx) {
                Kb.error("Error capturing deferred pageview", xx)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const xx = () => {
              this._capturePageview("popstate")
            };
            mb(jp, "popstate", xx), this._popstateListener = () => {
              jp && jp.removeEventListener("popstate", xx)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const xx = () => {
              this._capturePageview("hashchange")
            };
            mb(jp, "hashchange", xx), this._hashchangeListener = () => {
              jp && jp.removeEventListener("hashchange", xx)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(xx) {
            var px;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = xx, this._enabledServerSide = !!(null === (px = this.instance.persistence) || void 0 === px ? void 0 : px.props[Jx]), this.rageclicks = new Es(xx.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let xx = 5e3;
            return hg(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (xx = this._config.capture_heatmaps.flush_interval_milliseconds), xx
          }
          get isEnabled() {
            return Hg(this._config.capture_heatmaps) ? Hg(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              va.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var xx;
              clearInterval(null !== (xx = this._flushInterval) && void 0 !== xx ? xx : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const px = xx.config;
            if (!("heatmaps" in px)) return;
            const gx = !!px.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Jx]: gx
            }), this._enabledServerSide = gx, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const xx = this._buffer;
            return this._buffer = void 0, xx
          }
          _onDeadClick(xx) {
            da(xx.originalEvent) && this._onClick(xx.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == xg ? void 0 : xg.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            jp && xg && (this._flushHandler = this._flush.bind(this), mb(jp, Sp, this._flushHandler), this._onClickHandler = xx => this._onClick(xx || (null == jp ? void 0 : jp.event)), mb(xg, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = xx => this._onMouseMove(xx || (null == jp ? void 0 : jp.event)), mb(xg, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new hf(this.instance, Yf, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), mb(xg, qx, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var xx;
            jp && xg && (this._flushHandler && jp.removeEventListener(Sp, this._flushHandler), this._onClickHandler && xg.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && xg.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && xg.removeEventListener(qx, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (xx = this._deadClicksCapture) || void 0 === xx || xx.stop(), this._initialized = !1)
          }
          _getProperties(xx, px) {
            const gx = this.instance.scrollManager.scrollY(),
              Zx = this.instance.scrollManager.scrollX(),
              Px = this.instance.scrollManager.scrollElement(),
              Ux = function(xx, px, gx) {
                let Zx = xx;
                for (; Zx && HF(Zx) && !BF(Zx, "body");) {
                  if (Zx === gx) return !1;
                  let Fx;
                  try {
                    var Px, Ux, bx;
                    Fx = null === (Px = null !== (Ux = null === (bx = Zx.ownerDocument) || void 0 === bx ? void 0 : bx.defaultView) && void 0 !== Ux ? Ux : jp) || void 0 === Px ? void 0 : Px.getComputedStyle(Zx).position
                  } catch (xx) {
                    return !1
                  }
                  if (wg(px, Fx)) return !0;
                  Zx = MF(Zx)
                }
                return !1
              }(WF(xx), ["fixed", "sticky"], Px);
            return {
              x: xx.clientX + (Ux ? 0 : Zx),
              y: xx.clientY + (Ux ? 0 : gx),
              target_fixed: Ux,
              type: px
            }
          }
          _onClick(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var gx;
            if (CF(xx.target) || !da(xx)) return;
            const Zx = this._getProperties(xx, px);
            (null === (gx = this.rageclicks) || void 0 === gx ? void 0 : gx.isRageClick(xx.clientX, xx.clientY, (new Date).getTime())) && pf(WF(xx), this.instance.config.rageclick) && this._capture(dP(dP({}, Zx), {}, {
              type: "rageclick"
            })), this._capture(Zx)
          }
          _onMouseMove(xx) {
            !CF(xx.target) && da(xx) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(xx, "mousemove"))
            }), 500))
          }
          _capture(xx) {
            if (!jp) return;
            const px = this._config.disable_capture_url_hashes ? sP(jp.location.href) : jp.location.href,
              gx = this._config.custom_personal_data_properties,
              Zx = this._config.mask_personal_data_properties ? [...Gf, ...gx || []] : [],
              Px = Vf(px, Zx, uf);
            this._buffer = this._buffer || {}, this._buffer[Px] || (this._buffer[Px] = []), this._buffer[Px].push(xx)
          }
          _flush() {
            this._buffer && !ng(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: hf,
        webVitalsAutocapture: class {
          constructor(xx) {
            var px;
            this._instance = xx, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", dP({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((xx, px) => dP(dP({}, xx), {}, {
                [`$web_vitals_${px.name}_event`]: dP({}, px),
                [`$web_vitals_${px.name}_value`]: px.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = xx => {
              var px;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Hg(null == xx ? void 0 : xx.name) || Hg(null == xx ? void 0 : xx.value)) return void za.error("Invalid metric received", xx);
              const gx = "string" == typeof xx.navigationURL ? xx.navigationURL : void 0,
                Zx = this._maskedURL(gx);
              if (og(Zx)) return;
              const Px = Bg(xx.navigationId) || "string" == typeof xx.navigationId ? `navigation:${xx.navigationId}` : `url:${Zx}`;
              if (this._maxAllowedValue && xx.value >= this._maxAllowedValue) return void za.error("Ignoring metric with value >= " + this._maxAllowedValue, xx);
              this._buffer.navigationKey !== Px && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), og(this._buffer.navigationKey) && (this._buffer.navigationKey = Px, this._buffer.url = Zx), this._buffer.firstMetricTimestamp = og(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Ux = null === (px = this._instance.sessionManager) || void 0 === px ? void 0 : px.checkAndGetSessionAndWindowId(!0),
                bx = dP(dP(dP({}, xx), gx ? {
                  navigationURL: Zx
                } : {}), {}, {
                  $current_url: Zx,
                  timestamp: Date.now()
                });
              if (delete bx.entries, hg(xx.attribution) && this.attributionMetrics.indexOf(xx.name) > -1) {
                const px = {};
                for (const gx of wa) {
                  const Zx = "url" === gx && "string" == typeof xx.attribution[gx] ? this._maskedURL(xx.attribution[gx]) : xx.attribution[gx];
                  og(Zx) || (px[gx] = Zx)
                }
                bx.attribution = px
              } else delete bx.attribution;
              og(Ux) || (bx.$session_id = Ux.sessionId, bx.$window_id = Ux.windowId), this._buffer.metrics.push(bx), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let xx, px, gx, Zx, Px = !1;
              const Ux = fg.__PosthogExtensions__,
                bx = null == Ux ? void 0 : Ux.postHogWebVitalsCallbacksByFlavor,
                Fx = (null == bx ? void 0 : bx[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && og(bx) ? null == Ux ? void 0 : Ux.postHogWebVitalsCallbacks : void 0);
              if (!og(Fx)) {
                const Ux = Fx.withoutAttribution,
                  bx = this.attributionMetrics;
                Px = !og(Ux), xx = bx.indexOf("LCP") > -1 ? Fx.onLCP : (null == Ux ? void 0 : Ux.onLCP) || Fx.onLCP, px = bx.indexOf("CLS") > -1 ? Fx.onCLS : (null == Ux ? void 0 : Ux.onCLS) || Fx.onCLS, gx = bx.indexOf("FCP") > -1 ? Fx.onFCP : (null == Ux ? void 0 : Ux.onFCP) || Fx.onFCP, Zx = bx.indexOf("INP") > -1 ? Fx.onINP : (null == Ux ? void 0 : Ux.onINP) || Fx.onINP
              }
              if (!(xx && px && gx && Zx)) return void za.error("web vitals callbacks not loaded - not starting");
              const fx = {
                  reportSoftNavs: this.useSoftNavs
                },
                zx = Px && this.attributionMetrics.indexOf("INP") > -1 ? dP(dP({}, fx), {}, {
                  includeProcessedEventEntries: !1
                }) : fx;
              this.allowedMetrics.indexOf("LCP") > -1 && xx(this._addToBuffer.bind(this), fx), this.allowedMetrics.indexOf("CLS") > -1 && px(this._addToBuffer.bind(this), fx), this.allowedMetrics.indexOf("FCP") > -1 && gx(this._addToBuffer.bind(this), fx), this.allowedMetrics.indexOf("INP") > -1 && Zx(this._addToBuffer.bind(this), zx), this._initialized = !0
            }, this._enabledServerSide = !!(null === (px = this._instance.persistence) || void 0 === px ? void 0 : px.props[tx]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var xx, px;
            const gx = hg(this._perfConfig) ? null === (xx = this._perfConfig) || void 0 === xx ? void 0 : xx.web_vitals_allowed_metrics : void 0;
            return Hg(gx) ? (null === (px = this._instance.persistence) || void 0 === px ? void 0 : px.props.$web_vitals_allowed_metrics) || sa : gx
          }
          get flushToCaptureTimeoutMs() {
            return (hg(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const xx = hg(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Xg(xx) ? xx ? sa : [] : Yg(xx) ? xx : aa
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const xx = hg(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != xx && xx
          }
          get _maxAllowedValue() {
            const xx = hg(this._perfConfig) && Bg(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : ka;
            return xx > 0 && 6e4 >= xx ? ka : xx
          }
          get isEnabled() {
            const xx = null == pg ? void 0 : pg.protocol;
            if ("http:" !== xx && "https:" !== xx) return za.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const px = hg(this._perfConfig) ? this._perfConfig.web_vitals : Xg(this._perfConfig) ? this._perfConfig : void 0;
            return Xg(px) ? px : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (za.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const px = xx.config;
            if (!("capturePerformance" in px)) return;
            const gx = hg(px.capturePerformance) && !!px.capturePerformance.web_vitals,
              Zx = hg(px.capturePerformance) ? px.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [tx]: gx
            }), this._instance.persistence.register({
              [Gx]: Zx
            })), this._enabledServerSide = gx, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(xx) {
            var px;
            const gx = fg.__PosthogExtensions__,
              Zx = this._callbackFlavor,
              Px = null == gx ? void 0 : gx.postHogWebVitalsCallbacksByFlavor;
            (null == Px ? void 0 : Px[Zx]) || "web-vitals" === Zx && og(Px) && (null == gx ? void 0 : gx.postHogWebVitalsCallbacks) ? xx() : null == gx || null === (px = gx.loadExternalDependency) || void 0 === px || px.call(gx, this._instance, Zx, (px => {
              px ? za.error("failed to load script", px) : xx()
            }))
          }
          _maskedURL(xx) {
            const px = xx || (null == jp ? void 0 : jp.location.href);
            if (!px) return void za.error("Could not determine current URL");
            const gx = this._instance.config.disable_capture_url_hashes ? sP(px) : px,
              Zx = this._instance.config.custom_personal_data_properties,
              Px = this._instance.config.mask_personal_data_properties ? [...Gf, ...Zx || []] : [];
            return Vf(gx, Px, uf)
          }
        }
      },
      Kw = {
        exceptionObserver: class {
          constructor(xx) {
            var px;
            this._startCapturing = () => {
              var xx;
              if (!jp || !this.isEnabled || !(null === (xx = fg.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.errorWrappingFunctions)) return;
              const px = fg.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                gx = fg.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Zx = fg.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = px(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = gx(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Zx(this.captureException.bind(this)))
              } catch (xx) {
                Pa.error("failed to start", xx), this._stopCapturing()
              }
            }, this._instance = xx, this._remoteEnabled = !!(null === (px = this._instance.persistence) || void 0 === px ? void 0 : px.props[Qx]), this._rateLimiter = new Eg(dP(dP({}, function() {
              let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var px, gx, Zx, Px;
              return {
                refillRate: null !== (px = null !== (gx = xx.exceptionRateLimiterRefillRate) && void 0 !== gx ? gx : xx.__exceptionRateLimiterRefillRate) && void 0 !== px ? px : 1,
                bucketSize: null !== (Zx = null !== (Px = xx.exceptionRateLimiterBucketSize) && void 0 !== Px ? Px : xx.__exceptionRateLimiterBucketSize) && void 0 !== Zx ? Zx : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Pa
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const xx = this._instance.config.capture_exceptions;
            let px = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return hg(xx) ? px = dP(dP({}, px), xx) : (og(xx) ? this._remoteEnabled : xx) && (px = dP(dP({}, px), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), px
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Pa.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(xx) {
            var px, gx, Zx;
            (null === (px = fg.__PosthogExtensions__) || void 0 === px ? void 0 : px.errorWrappingFunctions) ? xx(): null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (Zx = gx.loadExternalDependency) || void 0 === Zx || Zx.call(gx, this._instance, "exception-autocapture", (px => {
              if (px) return Pa.error("failed to load script", px);
              xx()
            }))
          }
          _stopCapturing() {
            var xx, px, gx;
            null === (xx = this._unwrapOnError) || void 0 === xx || xx.call(this), this._unwrapOnError = void 0, null === (px = this._unwrapUnhandledRejection) || void 0 === px || px.call(this), this._unwrapUnhandledRejection = void 0, null === (gx = this._unwrapConsoleError) || void 0 === gx || gx.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const px = xx.config;
            "autocaptureExceptions" in px && (this._remoteEnabled = !!px.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Qx]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(xx) {
            try {
              var px, gx, Zx;
              const Px = null !== (px = null == xx || null === (gx = xx.$exception_list) || void 0 === gx || null === (gx = gx[0]) || void 0 === gx ? void 0 : gx.type) && void 0 !== px ? px : "Exception";
              if (this._rateLimiter.consumeRateLimit(Px)) return void Pa.info("Skipping exception capture because of client rate limiting.", {
                exception: Px
              });
              null === (Zx = this._instance.exceptions) || void 0 === Zx || Zx.sendExceptionEvent(xx)
            } catch (xx) {}
          }
        },
        exceptions: class {
          constructor(xx) {
            var px, gx;
            this._suppressionRules = [], this._errorPropertiesBuilder = new TP([new mP, new UU, new jP, new EP, new ZU, new gU, new AP, new PU], function(xx) {
              for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
              return function(px) {
                let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Px = [],
                  Ux = px.split("\n"),
                  bx = Math.min(Ux.length, Zx + 1e3),
                  Fx = [];
                for (let kx = Zx; bx > kx; kx++) {
                  const px = Ux[kx];
                  if (px.length > 1024) continue;
                  const Zx = OP.test(px) ? px.replace(OP, "$1") : px;
                  if (!Zx.match(/\S*Error: /)) {
                    for (const px of gx) {
                      const gx = px(Zx, xx);
                      if (gx) {
                        Px.push(gx);
                        const xx = MP(Px);
                        if (xx) {
                          for (let px = Fx.length - 1; px >= 0; px--) {
                            const gx = Fx[px];
                            if (xx.start >= gx.start + gx.length) break;
                            Fx.pop()
                          }
                          Fx.push(xx)
                        }
                        break
                      }
                    }
                    if (iP(Px, Fx) >= 50) break
                  }
                }
                const fx = [...Fx].sort(((xx, px) => px.start - xx.start)),
                  zx = fx[fx.length - 1];
                if (zx) {
                  const xx = SP(Px, zx);
                  Px.splice(zx.start - xx, xx);
                  for (const px of fx) px.start -= xx
                }
                for (const xx of fx) GP(Px, xx);
                return Fx.some((xx => 0 === xx.start && Px.length === xx.length)) && function(xx) {
                    const px = xx.map((xx => `${xx.function}|${xx.filename}|${xx.lineno}|${xx.colno}|${xx.module}`));
                    let gx = 0;
                    for (let Zx = 1; px.length > Zx; Zx++) rP(px, Zx, gx) && (gx = Zx);
                    xx.push(...xx.splice(0, gx))
                  }(Px),
                  function(xx) {
                    if (!xx.length) return [];
                    const px = Array.from(xx);
                    return px.reverse(), px.slice(0, 50).map((xx => {
                      return dP(dP({}, xx), {}, {
                        filename: xx.filename || (gx = px, gx[gx.length - 1] || {}).filename,
                        function: xx.function || "?"
                      });
                      var gx
                    }))
                  }(Px)
              }
            }("web:javascript", QP, tP)), this._instance = xx, this._suppressionRules = null !== (px = null === (gx = this._instance.persistence) || void 0 === gx ? void 0 : gx.get_property("$error_tracking_suppression_rules")) && void 0 !== px ? px : [], this._exceptionStepsConfig = kU(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new sU(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = kU(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(xx) {
            var px, gx, Zx;
            if (!xx.ok) return;
            const Px = xx.config;
            if (!("errorTracking" in Px)) return;
            const Ux = null !== (px = null === (gx = Px.errorTracking) || void 0 === gx ? void 0 : gx.suppressionRules) && void 0 !== px ? px : [],
              bx = null === (Zx = Px.errorTracking) || void 0 === Zx ? void 0 : Zx.captureExtensionExceptions;
            this._suppressionRules = Ux, this._instance.persistence && this._instance.persistence.register({
              [Kx]: this._suppressionRules,
              [Wx]: bx
            })
          }
          get _captureExtensionExceptions() {
            var xx;
            const px = !!this._instance.get_property(Wx),
              gx = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (xx = null != gx ? gx : px) && void 0 !== xx && xx
          }
          buildProperties(xx, px) {
            return this._errorPropertiesBuilder.buildFromUnknown(xx, {
              syntheticException: null == px ? void 0 : px.syntheticException,
              mechanism: {
                handled: null == px ? void 0 : px.handled
              }
            })
          }
          addExceptionStep(xx, px) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Lg(xx) || 0 === xx.trim().length) return void Ra.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: gx,
                droppedKeys: Zx
              } = function(xx) {
                if (!xx) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const px = [];
                return {
                  sanitizedProperties: Object.keys(xx).reduce(((gx, Zx) => fU.has(Zx) ? (px.push(Zx), gx) : (gx[Zx] = xx[Zx], gx)), {}),
                  droppedKeys: px
                }
              }(this._coerceExceptionStepProperties(px));
              Zx.length > 0 && Ra.warn("Ignoring reserved exception step fields", {
                droppedKeys: Zx
              }), this._exceptionStepsBuffer.add(dP({
                [bU]: xx,
                [FU]: (new Date).toISOString()
              }, gx))
            } catch (xx) {
              Ra.error("Failed to add exception step. Ignoring breadcrumb.", xx)
            }
          }
          sendExceptionEvent(xx) {
            try {
              const px = xx.$exception_list;
              if (this._isExceptionList(px)) {
                if (this._matchesSuppressionRule(px)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Ra.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(px)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Ra.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(px)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Ra.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(px)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Ra.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const gx = this._exceptionStepsConfig.enabled && Hg(xx.$exception_steps) ? this._addBufferedExceptionSteps(xx) : xx,
                Zx = function() {
                  if ("u" > typeof process) {
                    var xx;
                    const px = null === (xx = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === xx ? void 0 : xx.trim();
                    if (px) return px
                  }
                  const px = globalThis._posthogReleaseId;
                  return "string" == typeof px && px.length > 0 ? px : void 0
                }();
              Zx && (gx.$release_id = Zx);
              try {
                const xx = this._instance.capture("$exception", gx, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return xx && this._exceptionStepsBuffer.clear(), xx
              } catch (xx) {
                return ja(xx) || Ra.error("Failed to capture exception event. Dropping this exception.", xx), void this._exceptionStepsBuffer.clear()
              }
            } catch (xx) {
              return void(ja(xx) || Ra.error("Failed to process exception event. Ignoring this exception.", xx))
            }
          }
          _addBufferedExceptionSteps(xx) {
            try {
              const px = this._exceptionStepsBuffer.getAttachable();
              return 0 === px.length ? xx : dP(dP({}, xx), {}, {
                $exception_steps: px
              })
            } catch (Px) {
              return Ra.error("Failed to read buffered exception steps. Capturing exception without steps.", Px), xx
            }
          }
          _addDroppedExceptionStep(xx) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [bU]: xx,
              [FU]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(xx) {
            return hg(xx) ? dP({}, xx) : {}
          }
          _getExceptionStepsConfig() {
            var xx, px;
            return null !== (xx = null === (px = this._instance.config.error_tracking) || void 0 === px ? void 0 : px.exception_steps) && void 0 !== xx ? xx : {}
          }
          _matchesSuppressionRule(xx) {
            if (0 === xx.length) return !1;
            try {
              const px = xx.reduce(((xx, px) => {
                let {
                  type: gx,
                  value: Zx
                } = px;
                return Lg(gx) && gx.length > 0 && xx.$exception_types.push(gx), Lg(Zx) && Zx.length > 0 && xx.$exception_values.push(Zx), xx
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((xx => {
                const gx = xx.values.map((xx => {
                  const gx = Us[xx.operator],
                    Zx = px[xx.key];
                  if (!gx || !Zx) return !1;
                  const Px = Yg(xx.value) ? xx.value : [xx.value];
                  return Px.length > 0 && gx(Px, Zx)
                }));
                return "OR" === xx.type ? gx.some(Boolean) : gx.every(Boolean)
              }))
            } catch (xx) {
              return Ra.warn("Failed to evaluate suppression rules. Capturing the exception.", xx), !1
            }
          }
          _isExtensionException(xx) {
            const px = xx.flatMap((xx => {
                var px, gx;
                return null !== (px = null === (gx = xx.stacktrace) || void 0 === gx ? void 0 : gx.frames) && void 0 !== px ? px : []
              })),
              gx = px.filter((xx => {
                let {
                  filename: px
                } = xx;
                return !!px && pw.some((xx => px.startsWith(xx)))
              }));
            return 0 !== gx.length && (!gx.every((xx => {
              let {
                filename: px
              } = xx;
              return !!px && px.startsWith(Aa)
            })) || xx.some((xx => {
              let {
                type: px,
                value: gx
              } = xx;
              return "NoResponse" === px || Lg(gx) && xw.some((xx => {
                let {
                  value: px,
                  exact: Zx
                } = xx;
                return Zx ? gx === px : gx.includes(px)
              }))
            })) && !px.some((xx => {
              let {
                in_app: px,
                filename: gx
              } = xx;
              return px && !(null == gx ? void 0 : gx.startsWith(Aa))
            })))
          }
          _isInjectedBrowserScriptException(xx) {
            return xx.some((xx => {
              let {
                value: px
              } = xx;
              return Lg(px) && gw.some((xx => px.includes(xx)))
            }))
          }
          _isPostHogException(xx) {
            if (xx.length > 0) {
              var px, gx, Zx, Px;
              const Ux = null !== (px = null === (gx = xx[0].stacktrace) || void 0 === gx ? void 0 : gx.frames) && void 0 !== px ? px : [],
                bx = Ux[Ux.length - 1];
              return null !== (Zx = null == bx || null === (Px = bx.filename) || void 0 === Px ? void 0 : Px.includes("posthog.com/static")) && void 0 !== Zx && Zx
            }
            return !1
          }
          _isExceptionList(xx) {
            return !Hg(xx) && Yg(xx)
          }
        }
      },
      Ww = dP({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(xx) {
            this._productTourManager = null, this._cachedTours = null, this._instance = xx
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const px = xx.config;
            if ("productTours" in px) {
              var gx, Zx;
              if (this._persistence && this._persistence.register({
                  [Vx]: !!px.productTours
                }), !qa(this._instance)) return !this._productTourManager && Hg(null === (gx = this._persistence) || void 0 === gx ? void 0 : gx.props.ph_product_tours) || Ya.info("product tours disabled; stopping and clearing cached tours"), null === (Zx = this._productTourManager) || void 0 === Zx || Zx.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && qa(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(xx) {
            var px, gx, Zx;
            (null === (px = fg.__PosthogExtensions__) || void 0 === px ? void 0 : px.generateProductTours) ? xx(): null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (Zx = gx.loadExternalDependency) || void 0 === Zx || Zx.call(gx, this._instance, "product-tours", (px => {
              px ? Ya.error("Could not load product tours script", px) : xx()
            }))
          }
          _startProductTours() {
            var xx;
            !this._productTourManager && (null === (xx = fg.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.generateProductTours) && (this._productTourManager = fg.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Yg(this._cachedTours) && !px) return void xx(this._cachedTours, {
              isLoaded: !0
            });
            const gx = this._persistence;
            if (gx) {
              const Zx = gx.props[sp];
              if (Yg(Zx) && !px) return this._cachedTours = Zx, void xx(Zx, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: px => {
                if (!qa(this._instance)) return void xx([], {
                  isLoaded: !0
                });
                const Zx = px.statusCode;
                if (200 !== Zx || !px.json) {
                  const gx = `Product Tours API could not be loaded, status: ${Zx}`;
                  return 0 === Zx ? px.error || Ya.warn(gx) : Ya.error(gx), void xx([], {
                    isLoaded: !1,
                    error: gx
                  })
                }
                const Px = Yg(px.json.product_tours) ? px.json.product_tours : [];
                this._cachedTours = Px, gx && gx.register({
                  [sp]: Px
                }), xx(Px, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(xx) {
            Hg(this._productTourManager) ? xx([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(xx)
          }
          showProductTour(xx) {
            var px;
            null === (px = this._productTourManager) || void 0 === px || px.showTourById(xx)
          }
          previewTour(xx) {
            this._productTourManager ? this._productTourManager.previewTour(xx) : this._loadScript((() => {
              var px;
              this._startProductTours(), null === (px = this._productTourManager) || void 0 === px || px.previewTour(xx)
            }))
          }
          dismissProductTour() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.nextStep()
          }
          previousStep() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.previousStep()
          }
          clearCache() {
            var xx;
            this._cachedTours = null, null === (xx = this._persistence) || void 0 === xx || xx.unregister("ph_product_tours")
          }
          resetTour(xx) {
            var px;
            null === (px = this._productTourManager) || void 0 === px || px.resetTour(xx)
          }
          resetAllTours() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.resetAllTours()
          }
          cancelPendingTour(xx) {
            var px;
            null === (px = this._productTourManager) || void 0 === px || px.cancelPendingTour(xx)
          }
        }
      }, Dw),
      tw = {
        siteApps: class {
          constructor(xx) {
            this._instance = xx, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(xx, px) {
            if (!px) return;
            const gx = this.globalsForEvent(px);
            this._bufferedInvocations.push(gx), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var xx;
            return null === (xx = fg._POSTHOG_REMOTE_CONFIG) || void 0 === xx || null === (xx = xx[this._instance.config.token]) || void 0 === xx ? void 0 : xx.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const xx = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                xx(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(xx) {
            var px, gx, Zx, Px, Ux, bx, Fx;
            if (!xx) throw new Error("Event payload is required");
            const fx = {},
              zx = this._instance.get_property("$groups") || [],
              kx = this._instance.get_property("$stored_group_properties") || {};
            for (const [wx, Nx] of Object.entries(kx)) fx[wx] = {
              id: zx[wx],
              type: wx,
              properties: Nx
            };
            const {
              $set_once: sx,
              $set: ax
            } = xx;
            return {
              event: dP(dP({}, TU(xx, ha)), {}, {
                properties: dP(dP(dP({}, xx.properties), ax ? {
                  $set: dP(dP({}, null !== (px = null === (gx = xx.properties) || void 0 === gx ? void 0 : gx.$set) && void 0 !== px ? px : {}), ax)
                } : {}), sx ? {
                  $set_once: dP(dP({}, null !== (Zx = null === (Px = xx.properties) || void 0 === Px ? void 0 : Px.$set_once) && void 0 !== Zx ? Zx : {}), sx)
                } : {}),
                elements_chain: null !== (Ux = null === (bx = xx.properties) || void 0 === bx ? void 0 : bx.$elements_chain) && void 0 !== Ux ? Ux : "",
                distinct_id: null === (Fx = xx.properties) || void 0 === Fx ? void 0 : Fx.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: fx
            }
          }
          _prepareElementForSiteApp(xx) {
            var px;
            const gx = null === (px = xx.tagName) || void 0 === px ? void 0 : px.toLowerCase();
            return "style" === gx && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(xx) || (na.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === gx && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(xx) || (na.error("prepare_external_dependency_script returned null"), null) : xx
          }
          _patchSiteAppElementInsertionMethods() {
            var xx, px, gx, Zx, Px, Ux, bx, Fx;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const fx = null == xg ? void 0 : xg.defaultView,
              zx = null == fx || null === (xx = fx.Node) || void 0 === xx ? void 0 : xx.prototype;
            if (!fx || !zx) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const kx = [],
              sx = this,
              ax = new WeakSet,
              wx = (xx, px, gx) => {
                if (!(null == xx ? void 0 : xx[px])) return;
                const Zx = xx[px];
                xx[px] = gx(Zx), kx.push((() => {
                  xx[px] = Zx
                }))
              },
              Nx = xx => {
                if (ax.has(xx)) return xx;
                const px = sx._prepareElementForSiteApp(xx);
                return px && ax.add(px), px
              },
              lx = xx => xx.map((xx => "string" == typeof xx ? xx : Nx(xx))).filter((xx => !Cg(xx)));
            return wx(zx, "appendChild", (xx => function(px) {
              const gx = Nx(px);
              return gx ? xx.call(this, gx) : px
            })), wx(zx, "insertBefore", (xx => function(px, gx) {
              const Zx = Nx(px);
              return Zx ? xx.call(this, Zx, gx) : px
            })), wx(zx, "replaceChild", (xx => function(px, gx) {
              const Zx = Nx(px);
              return Zx ? xx.call(this, Zx, gx) : gx
            })), [null === (px = fx.Element) || void 0 === px ? void 0 : px.prototype, null === (gx = fx.Document) || void 0 === gx ? void 0 : gx.prototype, null === (Zx = fx.DocumentFragment) || void 0 === Zx ? void 0 : Zx.prototype].forEach((xx => {
              wx(xx, "append", (xx => function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                return xx.apply(this, lx(gx))
              })), wx(xx, "prepend", (xx => function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                return xx.apply(this, lx(gx))
              }))
            })), [null === (Px = fx.Element) || void 0 === Px ? void 0 : Px.prototype, null === (Ux = fx.CharacterData) || void 0 === Ux ? void 0 : Ux.prototype, null === (bx = fx.DocumentType) || void 0 === bx ? void 0 : bx.prototype].forEach((xx => {
              wx(xx, "before", (xx => function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                return xx.apply(this, lx(gx))
              })), wx(xx, "after", (xx => function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                return xx.apply(this, lx(gx))
              })), wx(xx, "replaceWith", (xx => function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                const Px = lx(gx);
                return gx.length && !Px.length ? void 0 : xx.apply(this, Px)
              }))
            })), wx(null === (Fx = fx.Element) || void 0 === Fx ? void 0 : Fx.prototype, "insertAdjacentElement", (xx => function(px, gx) {
              const Zx = Nx(gx);
              return Zx ? xx.call(this, px, Zx) : null
            })), this._restoreSiteAppElementPatches = () => {
              kx.forEach((xx => xx())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let xx = !1;
            return () => {
              var px;
              xx || (xx = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (px = this._restoreSiteAppElementPatches) || void 0 === px || px.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(xx) {
            let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const gx = this._patchSiteAppElementInsertionMethods();
            try {
              const Zx = xx(gx);
              return px && gx(), Zx
            } catch (xx) {
              throw gx(), xx
            }
          }
          setupSiteApp(xx) {
            const px = this.apps[xx.id],
              gx = () => {
                var gx;
                !px.errored && this._bufferedInvocations.length && (na.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${xx.id}`), this._bufferedInvocations.forEach((xx => this._runWithPreparedSiteAppElements((() => {
                  var gx;
                  return null === (gx = px.processEvent) || void 0 === gx ? void 0 : gx.call(px, xx)
                })))), px.processedBuffer = !0), Object.values(this.apps).every((xx => xx.processedBuffer || xx.errored)) && (null === (gx = this._stopBuffering) || void 0 === gx || gx.call(this))
              };
            let Zx = !1;
            const Px = Px => {
              px.errored = !Px, px.loaded = !0, na.info(`Site app with id ${xx.id} ${Px?"loaded":"errored"}`), Zx && gx()
            };
            try {
              const {
                processEvent: gx
              } = this._runWithPreparedSiteAppElements((px => xx.init({
                posthog: this._instance,
                callback(xx) {
                  px(), Px(xx)
                }
              })), !1);
              gx && (px.processEvent = gx), Zx = !0
            } catch (px) {
              na.error(oa + xx.id, px), Px(!1)
            }
            if (Zx && px.loaded) try {
              gx()
            } catch (gx) {
              na.error(`Error while processing buffered events PostHog app with config id ${xx.id}`, gx), px.errored = !0
            }
          }
          _setupSiteApps() {
            const xx = this.siteAppLoaders || [];
            for (const px of xx) this.apps[px.id] = {
              id: px.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const px of xx) this.setupSiteApp(px)
          }
          _onCapturedEvent(xx) {
            if (0 === Object.keys(this.apps).length) return;
            const px = this.globalsForEvent(xx);
            for (const gx of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var xx;
                return null === (xx = gx.processEvent) || void 0 === xx ? void 0 : xx.call(gx, px)
              }))
            } catch (px) {
              na.error(`Error while processing event ${xx.event} for site app ${gx.id}`, px)
            }
          }
          onRemoteConfig(xx) {
            var px, gx, Zx;
            if (null === (px = this.siteAppLoaders) || void 0 === px ? void 0 : px.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (xx => this._onCapturedEvent(xx)))) : void na.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (gx = this._stopBuffering) || void 0 === gx || gx.call(this), !xx.ok) return;
            const Px = xx.config;
            if (null === (Zx = Px.siteApps) || void 0 === Zx ? void 0 : Zx.length)
              if (this.isEnabled)
                for (const {
                    id: Fx,
                    url: fx
                  }
                  of Px.siteApps) {
                  var Ux, bx;
                  fg[`__$$ph_site_app_${Fx}`] = this._instance, null === (Ux = fg.__PosthogExtensions__) || void 0 === Ux || null === (bx = Ux.loadSiteApp) || void 0 === bx || bx.call(Ux, this._instance, fx, (xx => {
                    if (xx) return na.error(oa + Fx, xx)
                  }))
                } else na.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Ow = {
        tracingHeaders: class {
          constructor(xx) {
            this._instance = xx, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const xx = this._syncHostnamesForPatch();
              var px, gx;
              xx ? (og(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (px = fg.__PosthogExtensions__) || void 0 === px || null === (px = px.tracingHeadersPatchFns) || void 0 === px ? void 0 : px._patchXHR(xx, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), og(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (gx = gx.tracingHeadersPatchFns) || void 0 === gx ? void 0 : gx._patchFetch(xx, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(xx) {
            var px, gx, Zx;
            (null === (px = fg.__PosthogExtensions__) || void 0 === px ? void 0 : px.tracingHeadersPatchFns) ? xx(): null === (gx = fg.__PosthogExtensions__) || void 0 === gx || null === (Zx = gx.loadExternalDependency) || void 0 === Zx || Zx.call(gx, this._instance, "tracing-headers", (px => {
              if (px) return fa.error("failed to load script", px);
              xx()
            }))
          }
          _getConfiguredHostnames() {
            var xx, px;
            return null !== (xx = null !== (px = this._instance.config.tracing_headers) && void 0 !== px ? px : this._instance.config.addTracingHeaders) && void 0 !== xx ? xx : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const xx = this._getConfiguredHostnames();
            return Yg(xx) ? (Yg(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...xx) : this._hostnamesForPatch = [...xx], xx.length > 0 ? this._hostnamesForPatch : void 0) : (Yg(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = xx || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var xx, px;
            null === (xx = this._restoreXHRPatch) || void 0 === xx || xx.call(this), null === (px = this._restoreFetchPatch) || void 0 === px || px.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Vw = dP({
        surveys: class extends Ha {
          constructor(xx) {
            var px;
            super(new Ja(xx), (px = xx, {
              get projectToken() {
                return px.config.token
              },
              kv: new Da(px)
            })), this._instance = xx
          }
          _sendSurveysRequest(xx, px) {
            const gx = px.query ? Tk(xx, px.query) : xx;
            return new Promise((xx => {
              var Zx;
              this._instance._send_request({
                method: px.method,
                url: this._instance.requestRouter.endpointFor(null !== (Zx = px.target) && void 0 !== Zx ? Zx : "api", gx),
                data: px.body,
                headers: px.headers,
                timeout: px.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: px.transport,
                compression: px.compression,
                timestampMode: px.sentAt,
                callback: xx
              })
            }))
          }
        }
      }, Dw),
      Mw = {
        toolbar: class {
          constructor(xx) {
            this.instance = xx
          }
          _setToolbarState(xx) {
            fg.ph_toolbar_state = xx
          }
          _getToolbarState() {
            var xx;
            return null !== (xx = fg.ph_toolbar_state) && void 0 !== xx ? xx : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Zx, Px;
            if (Eb(this.instance.config)) return !1;
            if (!jp || !xg) return !1;
            xx = null !== (Zx = xx) && void 0 !== Zx ? Zx : jp.location, gx = null !== (Px = gx) && void 0 !== Px ? Px : jp.history;
            try {
              if (!px) {
                try {
                  jp.localStorage.setItem("test", "test"), jp.localStorage.removeItem("test")
                } catch (xx) {
                  return !1
                }
                px = null == jp ? void 0 : jp.localStorage
              }
              const Zx = Qa || Mf(xx.hash, "__posthog") || Mf(xx.hash, "state");
              let Px;
              const Ux = Zx ? aP((() => JSON.parse(atob(decodeURIComponent(Zx))))) || aP((() => JSON.parse(decodeURIComponent(Zx)))) : null;
              return Ux && "ph_authorize" === Ux.action ? (Px = Ux, Px.source = "url", Px && Object.keys(Px).length > 0 && (Ux.desiredHash ? xx.hash = Ux.desiredHash : gx ? gx.replaceState(gx.state, "", xx.pathname + xx.search) : xx.hash = "")) : (Px = JSON.parse(px.getItem(Ka) || "{}"), Px.source = "localstorage", delete Px.userIntent), !(!Px.token || this.instance.config.token !== Px.token || (this.loadToolbar(Px), 0))
            } catch (xx) {
              return !1
            }
          }
          _callLoadToolbar(xx) {
            const px = fg.ph_load_toolbar || fg.ph_load_editor;
            !Hg(px) && qg(px) ? px(xx, this.instance) : Wa.warn("No toolbar load function found")
          }
          loadToolbar(xx) {
            const px = !!(null == xg ? void 0 : xg.getElementById("__POSTHOG_TOOLBAR__"));
            if (!jp || px) return !1;
            const gx = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Zx = dP(dP({
                token: this.instance.config.token
              }, xx), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, gx ? {
                instrument: !1
              } : {});
            if (jp.localStorage.setItem(Ka, JSON.stringify(dP(dP({}, Zx), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Zx);
            else if (0 === this._getToolbarState()) {
              var Px, Ux;
              this._setToolbarState(1), null === (Px = fg.__PosthogExtensions__) || void 0 === Px || null === (Ux = Px.loadExternalDependency) || void 0 === Ux || Ux.call(Px, this.instance, "toolbar", (xx => {
                if (xx) return Wa.error("[Toolbar] Failed to load", xx), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Zx)
              })), mb(jp, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Zx)
              }))
            }
            return !0
          }
          _loadEditor(xx) {
            return this.loadToolbar(xx)
          }
          maybeLoadEditor() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(xx, px, gx)
          }
        }
      },
      Gw = dP({
        experiments: class xx {
          get _config() {
            return this._instance.config
          }
          constructor(px) {
            var gx = this;
            this._instance = px, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              gx.getWebExperiments((px => {
                xx._logInfo("retrieved web experiments from the server"), gx._flagToExperiments = new Map, px.forEach((px => {
                  if (px.feature_flag_key) {
                    var Zx;
                    gx._flagToExperiments && (xx._logInfo("setting flag key ", px.feature_flag_key, " to web experiment ", px), null === (Zx = gx._flagToExperiments) || void 0 === Zx || Zx.set(px.feature_flag_key, px));
                    const Px = gx._instance.getFeatureFlag(px.feature_flag_key);
                    Lg(Px) && px.variants[Px] && gx._applyTransforms(px.name, Px, px.variants[Px].transforms)
                  } else if (px.variants)
                    for (const Px in px.variants) {
                      const Zx = px.variants[Px];
                      xx._matchesTestVariant(Zx, gx._instance) && gx._applyTransforms(px.name, Px, Zx.transforms)
                    }
                }))
              }), px)
            }, this._instance.onFeatureFlags((xx => {
              this.onFeatureFlags(xx)
            }))
          }
          initialize() {}
          onFeatureFlags(px) {
            if (this._is_bot()) xx._logInfo(Zw);
            else if (!this._config.disable_web_experiments) {
              if (Hg(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              xx._logInfo("applying feature flags", px), px.forEach((xx => {
                var px;
                if (this._flagToExperiments && (null === (px = this._flagToExperiments) || void 0 === px ? void 0 : px.has(xx))) {
                  var gx;
                  const px = this._instance.getFeatureFlag(xx),
                    Zx = null === (gx = this._flagToExperiments) || void 0 === gx ? void 0 : gx.get(xx);
                  px && (null == Zx ? void 0 : Zx.variants[px]) && this._applyTransforms(Zx.name, px, Zx.variants[px].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const px = xx.getWindowLocation();
            if (null == px ? void 0 : px.search) {
              const gx = Of(null == px ? void 0 : px.search, "__experiment_id"),
                Zx = Of(null == px ? void 0 : px.search, "__experiment_variant");
              gx && Zx && (xx._logInfo(`previewing web experiments ${gx} && ${Zx}`), this.getWebExperiments((xx => {
                this._showPreviewWebExperiment(parseInt(gx), Zx, xx)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(xx, px, gx) {
            if (this._config.disable_web_experiments && !gx) return xx([]);
            const Zx = this._instance.get_property("$web_experiments");
            if (Zx && !px) return xx(Zx);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: px => xx(200 === px.statusCode && px.json && px.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(px, gx, Zx) {
            const Px = Zx.filter((xx => xx.id === px));
            Px && Px.length > 0 && (xx._logInfo(`Previewing web experiment [${Px[0].name}] with variant [${gx}]`), this._applyTransforms(Px[0].name, gx, Px[0].variants[gx].transforms))
          }
          static _matchesTestVariant(px, gx) {
            return !Hg(px.conditions) && xx._matchUrlConditions(px, gx) && xx._matchUTMConditions(px)
          }
          static _matchUrlConditions(px, gx) {
            var Zx;
            if (Hg(px.conditions) || Hg(null === (Zx = px.conditions) || void 0 === Zx ? void 0 : Zx.url)) return !0;
            const Px = xx.getWindowLocation();
            if (Px) {
              var Ux, bx, Fx;
              const xx = TF(gx, Px.href);
              return !(null === (Ux = px.conditions) || void 0 === Ux ? void 0 : Ux.url) || Pw[null !== (bx = null === (Fx = px.conditions) || void 0 === Fx ? void 0 : Fx.urlMatchType) && void 0 !== bx ? bx : "icontains"](px.conditions.url, xx)
            }
            return !1
          }
          static getWindowLocation() {
            return null == jp ? void 0 : jp.location
          }
          static _matchUTMConditions(xx) {
            var px;
            if (Hg(xx.conditions) || Hg(null === (px = xx.conditions) || void 0 === px ? void 0 : px.utm)) return !0;
            const gx = mf();
            if (gx.utm_source) {
              var Zx, Px, Ux, bx, Fx, fx, zx, kx;
              const px = !(null === (Zx = xx.conditions) || void 0 === Zx || null === (Zx = Zx.utm) || void 0 === Zx ? void 0 : Zx.utm_campaign) || (null === (Px = xx.conditions) || void 0 === Px || null === (Px = Px.utm) || void 0 === Px ? void 0 : Px.utm_campaign) == gx.utm_campaign,
                sx = !(null === (Ux = xx.conditions) || void 0 === Ux || null === (Ux = Ux.utm) || void 0 === Ux ? void 0 : Ux.utm_source) || (null === (bx = xx.conditions) || void 0 === bx || null === (bx = bx.utm) || void 0 === bx ? void 0 : bx.utm_source) == gx.utm_source,
                ax = !(null === (Fx = xx.conditions) || void 0 === Fx || null === (Fx = Fx.utm) || void 0 === Fx ? void 0 : Fx.utm_medium) || (null === (fx = xx.conditions) || void 0 === fx || null === (fx = fx.utm) || void 0 === fx ? void 0 : fx.utm_medium) == gx.utm_medium,
                wx = !(null === (zx = xx.conditions) || void 0 === zx || null === (zx = zx.utm) || void 0 === zx ? void 0 : zx.utm_term) || (null === (kx = xx.conditions) || void 0 === kx || null === (kx = kx.utm) || void 0 === kx ? void 0 : kx.utm_term) == gx.utm_term;
              return px && ax && wx && sx
            }
            return !1
          }
          static _logInfo(xx) {
            for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
            Kb.info(`[WebExperiments] ${xx}`, gx)
          }
          _applyTransforms(px, gx, Zx) {
            this._is_bot() ? xx._logInfo(Zw) : "control" !== gx ? Zx.forEach((Zx => {
              if (Zx.selector) {
                var Px;
                xx._logInfo(`applying transform of variant ${gx} for experiment ${px} `, Zx);
                const Ux = null === (Px = document) || void 0 === Px ? void 0 : Px.querySelectorAll(Zx.selector);
                null == Ux || Ux.forEach((xx => {
                  const px = xx;
                  Zx.html && (px.innerHTML = Zx.html), Zx.css && px.setAttribute("style", Zx.css)
                }))
              }
            })) : xx._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Ap && this._instance ? Ak(Ap, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Dw),
      Sw = {
        conversations: class {
          constructor(xx) {
            this._instance = xx, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(xx) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = xx.ok, !xx.ok) return;
            const px = xx.config.conversations;
            Hg(px) || (Xg(px) ? this._isConversationsEnabled = px : (this._isConversationsEnabled = px.enabled, this._remoteConfig = px), this.loadIfEnabled())
          }
          reset() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Eb(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const xx = null == fg ? void 0 : fg.__PosthogExtensions__;
            if (xx && !og(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const px = xx.initConversations;
                  if (px) return this._completeInitialization(px), void(this._isInitializing = !1);
                  const gx = xx.loadExternalDependency;
                  if (!gx) return void this._handleLoadError(Op);
                  gx(this._instance, "conversations", (px => {
                    px || !xx.initConversations ? this._handleLoadError("Could not load conversations script", px) : this._completeInitialization(xx.initConversations), this._isInitializing = !1
                  }))
                } catch (xx) {
                  this._handleLoadError("Error initializing conversations", xx), this._isInitializing = !1
                }
              } else Uw.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(xx) {
            if (this._remoteConfig) try {
              this._conversationsManager = xx(this._remoteConfig, this._instance), this._loadFailed = !1, Uw.info("Conversations loaded successfully")
            } catch (xx) {
              this._handleLoadError("Error completing conversations initialization", xx)
            } else Uw.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(xx, px) {
            Uw.error(xx, px), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Uw.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Cg(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Eb(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : og(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Hg(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == fg ? void 0 : fg.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var xx, px;
            return null !== (xx = null === (px = this._conversationsManager) || void 0 === px ? void 0 : px.isVisible()) && void 0 !== xx && xx
          }
          sendMessage(xx, px, gx) {
            var Zx = this;
            return Sg((function*() {
              return Zx._conversationsManager ? Zx._conversationsManager.sendMessage(xx, px, gx) : (Uw.warn(bw), null)
            }))()
          }
          getMessages(xx, px) {
            var gx = this;
            return Sg((function*() {
              return gx._conversationsManager ? gx._conversationsManager.getMessages(xx, px) : (Uw.warn(bw), null)
            }))()
          }
          markAsRead(xx) {
            var px = this;
            return Sg((function*() {
              return px._conversationsManager ? px._conversationsManager.markAsRead(xx) : (Uw.warn(bw), null)
            }))()
          }
          getTickets(xx) {
            var px = this;
            return Sg((function*() {
              return px._conversationsManager ? px._conversationsManager.getTickets(xx) : (Uw.warn(bw), null)
            }))()
          }
          requestRestoreLink(xx) {
            var px = this;
            return Sg((function*() {
              return px._conversationsManager ? px._conversationsManager.requestRestoreLink(xx) : (Uw.warn(bw), null)
            }))()
          }
          restoreFromToken(xx) {
            var px = this;
            return Sg((function*() {
              return px._conversationsManager ? px._conversationsManager.restoreFromToken(xx) : (Uw.warn(bw), null)
            }))()
          }
          restoreFromUrlToken() {
            var xx = this;
            return Sg((function*() {
              return xx._conversationsManager ? xx._conversationsManager.restoreFromUrlToken() : (Uw.warn(bw), null)
            }))()
          }
          getCurrentTicketId() {
            var xx, px;
            return null !== (xx = null === (px = this._conversationsManager) || void 0 === px ? void 0 : px.getCurrentTicketId()) && void 0 !== xx ? xx : null
          }
          getWidgetSessionId() {
            var xx, px;
            return null !== (xx = null === (px = this._conversationsManager) || void 0 === px ? void 0 : px.getWidgetSessionId()) && void 0 !== xx ? xx : null
          }
          _onIdentityChanged() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.setIdentity()
          }
          _onIdentityCleared() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.clearIdentity()
          }
        }
      },
      uw = {
        logs: class extends Nw {
          constructor(xx) {
            super({
              get() {
                var px;
                return null == xx || null === (px = xx.config) || void 0 === px ? void 0 : px.logs
              },
              captureHintKey: Mx,
              get remoteConfigWillArrive() {
                var px, gx;
                return !(null === (px = xx._shouldDisableFlags) || void 0 === px ? void 0 : px.call(xx)) || !!(null === (gx = fg._POSTHOG_REMOTE_CONFIG) || void 0 === gx || null === (gx = gx[xx.config.token]) || void 0 === gx ? void 0 : gx.config)
              }
            }, (() => function(xx) {
              var px;
              const gx = {};
              if (gx.distinctId = xx.get_distinct_id(), xx.sessionManager) {
                const {
                  sessionId: px,
                  windowId: Zx,
                  sessionStartTimestamp: Px,
                  lastActivityTimestamp: Ux
                } = xx.sessionManager.checkAndGetSessionAndWindowId(!0);
                gx.sessionId = px, gx.windowId = Zx, Hg(Px) || (gx.sessionStartTimestamp = Px), Hg(Ux) || (gx.lastActivityTimestamp = Ux)
              }
              if ((null == fg || null === (px = fg.location) || void 0 === px ? void 0 : px.href) && (gx.currentUrl = xx.config.disable_capture_url_hashes ? sP(fg.location.href) : fg.location.href), xx.featureFlags) {
                const px = xx.featureFlags.getFlags();
                px && px.length > 0 && (gx.activeFeatureFlags = px)
              }
              return gx
            }(xx))), this._instance = xx, this.name = hs, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const xx = Wb("[logs]"),
              px = null == fg ? void 0 : fg.__PosthogExtensions__;
            if (!px) return void xx.error("PostHog Extensions not found.");
            const gx = px.loadExternalDependency;
            if (gx) return xx => {
              gx(this._instance, "logs", (gx => {
                const Zx = px.logs;
                xx(gx, (null == Zx ? void 0 : Zx.initializeLogs) ? {
                  initialize: xx => Zx.initializeLogs(xx),
                  replay(xx, px) {
                    var gx;
                    return null === (gx = Zx.replayConsoleBuffer) || void 0 === gx ? void 0 : gx.call(Zx, xx, px)
                  }
                } : void 0)
              }))
            };
            xx.error(Op)
          }
        }
      },
      iw = {
        metrics: class {
          constructor(xx) {
            this._instance = xx, this._logger = Wb("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var xx;
            if (this._disposed) return;
            const px = !!(null === (xx = this._instance.config.metrics) || void 0 === xx ? void 0 : xx.network);
            px && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (xx => {
              let px = !0;
              const gx = () => px ? (xx => {
                  var px;
                  const gx = null === (px = xx.config.metrics) || void 0 === px ? void 0 : px.network;
                  return !0 === gx ? {} : gx || void 0
                })(xx) : void 0,
                Zx = nw(xx, gx),
                Px = ow(xx, gx);
              return () => {
                px = !1, Zx(), Px()
              }
            })(this._instance) : !px && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var xx;
            const px = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.config) || void 0 === xx ? void 0 : xx.metrics;
            var gx;
            return this._core && this._resolvedFrom === px || (null === (gx = this._core) || void 0 === gx || gx.reset(), this._resolvedFrom = px, this._core = new Jb(this._createHost(), function(xx) {
              var px, gx, Zx, Px, Ux;
              const bx = null == xx ? void 0 : xx.resourceAttributes;
              return {
                serviceName: null !== (px = null == bx ? void 0 : bx["service.name"]) && void 0 !== px ? px : null == xx ? void 0 : xx.serviceName,
                serviceVersion: null !== (gx = null == bx ? void 0 : bx["service.version"]) && void 0 !== gx ? gx : null == xx ? void 0 : xx.serviceVersion,
                environment: null !== (Zx = null == bx ? void 0 : bx["deployment.environment"]) && void 0 !== Zx ? Zx : null == xx ? void 0 : xx.environment,
                resourceAttributes: bx,
                beforeSend: null == xx ? void 0 : xx.beforeSend,
                flushIntervalMs: null !== (Px = null == xx ? void 0 : xx.flushIntervalMs) && void 0 !== Px ? Px : 1e4,
                maxSeriesPerFlush: null !== (Ux = null == xx ? void 0 : xx.maxSeriesPerFlush) && void 0 !== Ux ? Ux : 1e3
              }
            }(px), this._logger)), this._core
          }
          count(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              gx = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(xx, px, gx)
          }
          gauge(xx, px, gx) {
            this._getCore().gauge(xx, px, gx)
          }
          histogram(xx, px, gx) {
            this._getCore().histogram(xx, px, gx)
          }
          flush(xx) {
            if (!this._core) return Promise.resolve();
            if (xx) {
              const px = this._core.drainWindow();
              return px && this._sendMetricsBatch(px, xx), Promise.resolve()
            }
            return this._core.flush().catch((xx => this._logger.error("PostHog metrics flush failed:", xx)))
          }
          reset() {
            var xx;
            null === (xx = this._core) || void 0 === xx || xx.reset()
          }
          dispose() {
            var xx, px;
            this._disposed = !0, null === (xx = this._stopNetworkMetrics) || void 0 === xx || xx.call(this), this._stopNetworkMetrics = void 0, null === (px = this._core) || void 0 === px || px.reset()
          }
          _createHost() {
            const xx = this._instance,
              px = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !xx.is_capturing()
              },
              _sendMetricsBatch: xx => px._sendMetricsBatch(xx),
              getLibraryId: () => Ux.LIB_NAME,
              getLibraryVersion: () => Ux.LIB_VERSION
            }
          }
          _sendMetricsBatch(xx, px) {
            return new Promise((gx => {
              let Zx = !1;
              const Px = xx => {
                  Zx || (Zx = !0, clearTimeout(Ux), gx(xx))
                },
                Ux = setTimeout((() => Px({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(dP(dP({
                method: "POST",
                url: this._metricsUrl(),
                data: xx,
                compression: "best-available",
                batchKey: "metrics"
              }, px && {
                transport: px
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(xx) {
                  const px = xx.statusCode;
                  if (px >= 200 && 300 > px) Px({
                    kind: "ok"
                  });
                  else if (413 === px) Px({
                    kind: "too-large"
                  });
                  else if (0 !== px && 408 !== px && 429 !== px && 500 > px) Px({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${px}`)
                  });
                  else {
                    var gx;
                    Px({
                      kind: "retry-later",
                      error: null !== (gx = xx.error) && void 0 !== gx ? gx : new Error(`metrics request failed with status ${px}`)
                    })
                  }
                }
              }))
            }))
          }
          _metricsUrl() {
            return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token)
          }
        }
      },
      rw = {
        webMCP: class {
          constructor(xx) {
            this._instance = xx, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const xx = null == xg ? void 0 : xg.modelContext;
            if (!xx || !qg(xx.registerTool)) return;
            const px = Lw.get(xx);
            if (px) return px.instances.add(this._instance), void(this._isPatched = !0);
            const gx = {
                instances: new Set([this._instance])
              },
              Zx = xx.registerTool,
              Px = this;
            Fa(xx, "registerTool", (xx => {
              const px = xx;
              return function(xx) {
                let Zx = xx;
                for (var Ux = arguments.length, bx = new Array(Ux > 1 ? Ux - 1 : 0), Fx = 1; Fx < Ux; Fx++) bx[Fx - 1] = arguments[Fx];
                try {
                  Zx = Px._wrapTool(xx, gx)
                } catch (gx) {
                  return px.call(this, xx, ...bx)
                }
                return px.call(this, Zx, ...bx)
              }
            })), xx.registerTool !== Zx && (Lw.set(xx, gx), this._isPatched = !0)
          }
          _wrapTool(xx, px) {
            if (!xx || !qg(xx.execute)) return xx;
            const gx = xx.execute,
              Zx = this,
              {
                tool: Px,
                injected: Ux
              } = function(xx, px) {
                const gx = {
                    intent: !1,
                    model: !1
                  },
                  Zx = xx.inputSchema;
                if (! function(xx) {
                    return !!og(xx) || hg(xx) && Object.keys(xx).every((xx => Tw.has(xx) || xx.startsWith("x-"))) && !0 !== xx.additionalProperties && !hg(xx.additionalProperties) && (!xx.type || "object" === xx.type) && (!xx.properties || hg(xx.properties)) && (!xx.required || Yg(xx.required))
                  }(Zx)) return {
                  tool: ew(xx),
                  injected: gx
                };
                const Px = (null == Zx ? void 0 : Zx.properties) || {},
                  Ux = xx => Bw(Px, xx) || Yg(null == Zx ? void 0 : Zx.required) && Zx.required.includes(xx);
                if (gx.intent = px.intent && !Ux("context"), gx.model = px.model && !Ux("llm_model"), !gx.intent && !gx.model) return {
                  tool: ew(xx),
                  injected: gx
                };
                const bx = dP({}, Px),
                  Fx = Yg(null == Zx ? void 0 : Zx.required) ? [...Zx.required] : [];
                return gx.intent && (bx.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Fx.includes("context") || Fx.push("context")), gx.model && (bx.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Fx.includes("llm_model") || Fx.push("llm_model")), {
                  tool: ew(xx, dP(dP({}, Zx), {}, {
                    type: (null == Zx ? void 0 : Zx.type) || "object",
                    properties: bx,
                    required: Fx
                  })),
                  injected: gx
                }
              }(xx, function(xx) {
                const px = {
                  intent: !1,
                  model: !1
                };
                for (const gx of xx.instances) {
                  const xx = Hw(gx.config.capture_webmcp);
                  px.intent || (px.intent = !0 === (null == xx ? void 0 : xx.intent)), px.model || (px.model = !0 === (null == xx ? void 0 : xx.model))
                }
                return px
              }(px));
            return Object.defineProperty(Px, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var bx = arguments.length, Fx = new Array(bx), fx = 0; fx < bx; fx++) Fx[fx] = arguments[fx];
                const zx = new Date,
                  kx = function(xx, px) {
                    if (!hg(xx)) return {};
                    try {
                      const gx = px.intent ? Xw(xx.context, 2048, !0) : void 0,
                        Zx = px.model ? Xw(xx.llm_model, 256) : void 0;
                      return dP(dP({}, gx && "{}" !== gx ? {
                        intent: gx
                      } : {}), Zx && "unknown" !== Zx.toLowerCase() ? {
                        model: Zx
                      } : {})
                    } catch (xx) {
                      return {}
                    }
                  }(Fx[0], Ux),
                  sx = function(xx, px) {
                    const gx = xx[0];
                    if (!hg(gx)) return xx;
                    try {
                      const Zx = px.intent && Bw(gx, "context"),
                        Px = px.model && Bw(gx, "llm_model");
                      if (!Zx && !Px) return xx;
                      const Ux = dP({}, gx);
                      return Zx && delete Ux.context, Px && delete Ux.llm_model, [Ux, ...xx.slice(1)]
                    } catch (px) {
                      return xx
                    }
                  }(Fx, Ux);
                let ax;
                try {
                  ax = gx.apply(this === Px ? xx : this, sx)
                } catch (xx) {
                  throw Zx._captureToolCall(px, Px, zx, !0, kx), xx
                }
                return (wx = ax) && "function" == typeof wx.then ? Promise.resolve(ax).then((xx => (Zx._captureToolCall(px, Px, zx, yw(xx), kx), xx)), (xx => {
                  throw Zx._captureToolCall(px, Px, zx, !0, kx), xx
                })) : (Zx._captureToolCall(px, Px, zx, yw(ax), kx), ax);
                var wx
              }
            }), Px
          }
          _captureToolCall(xx, px, gx, Zx, Px) {
            const Ux = Date.now() - gx.getTime();
            for (const bx of xx.instances) {
              const Fx = Hw(bx.config.capture_webmcp);
              if (Fx) try {
                bx.capture("$mcp_tool_call", dP(dP({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: px.name,
                  $mcp_resource_name: px.name,
                  $mcp_tool_description: px.description,
                  $mcp_server_name: null == pg ? void 0 : pg.hostname,
                  $mcp_duration_ms: Ux,
                  $mcp_is_error: Zx
                }, Fx.intent && Px.intent ? {
                  $mcp_intent: Px.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Fx.model && Px.model ? {
                  $mcp_llm_model: Px.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: gx
                })
              } catch (xx) {
                continue
              }
            }
          }
        }
      };
    ms.__defaultExtensionClasses = dP({}, dP(dP(dP(dP(dP(dP(dP(dP(dP(dP(dP(dP(dP(dP({}, Dw), Jw), Qw), Kw), Ww), tw), Vw), Ow), Mw), Gw), Sw), uw), iw), rw));
    const mw = function() {
      Ux.SDK_DIST_CHANNEL = "npm";
      const xx = Ts[Ms] = new ms;
      return function() {
        function xx() {
          xx.done || (xx.done = !0, Ok = !1, Ob(Ts, (function(xx) {
            xx._dom_loaded()
          })))
        }(null == xg ? void 0 : xg.addEventListener) ? "complete" === xg.readyState ? xx() : mb(xg, "DOMContentLoaded", xx, {
          capture: !1
        }): jp && Kb.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), xx
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);